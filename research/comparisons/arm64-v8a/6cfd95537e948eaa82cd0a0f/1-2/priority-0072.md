# v16.0.4 → v16.1.0 · 最優先の変更候補 (72)

[一覧の目次](README.md)

<a id="compare-09d79413b8ac470b05c85987ed0e752f"></a>

### [`00bba2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md) → [`00bbdc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc38.md) _ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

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
      "definition_site": "00bbdc64",
      "incomplete_value": true,
      "site": "00bbdc64",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba328",
      "incomplete_value": true,
      "site": "00bba328",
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
            "const:658:8"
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
      "definition_site": "00bbdc4c",
      "incomplete_value": true,
      "site": "00bbdc4c",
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
      "definition_site": "00bba310",
      "incomplete_value": true,
      "site": "00bba310",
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
      "definition_site": "00bbdc54",
      "incomplete_value": false,
      "site": "00bbdc5c",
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
            "const:892:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba318",
      "incomplete_value": false,
      "site": "00bba320",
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
            "const:b5e:8"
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
      "00bbdc48",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdc54",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bbdc64",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdc48",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdc54",
      "PARAM",
      [
        "storage",
        "002ba892",
        null,
        "string"
      ]
    ],
    [
      "00bbdc64",
      "WRITE",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba320) · [`00bba328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba328) · [`00bba308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba308)
- 新版 [`00bbdc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc38.md#insn-00bbdc5c) · [`00bbdc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc38.md#insn-00bbdc64) · [`00bbdc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc38.md#insn-00bbdc44)

~~~diff
- 00bba320 ["INT_ADD", "register:40f0:8", ["const:bba320:8", "const:4:8"]]
- 00bba320 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbdc5c ["INT_ADD", "register:40f0:8", ["const:bbdc5c:8", "const:4:8"]]
+ 00bbdc5c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba320 bytes c8870294
+ 00bbdc5c bytes c1870294
- 00bba328 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bba328 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbdc64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:4c8:8"]]
+ 00bbdc64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba328 bytes 602e03f9
+ 00bbdc64 bytes 606602f9
- 00bba308 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bbdc44 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bba308 bytes 732b00b0
+ 00bbdc44 bytes d32c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e75e8fe1e36fd1dc9ca3131e5b00ff2"></a>

### [`00bba33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md) → [`00bbdc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc78.md) _ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bba33c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba340"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba340"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bba33c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bba340",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bbdc88",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdc78",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bbdc7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bbdc88",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba33c) · [`00bba340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba340) · [`00bba350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba350)
- 新版 [`00bbdc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdc78.md#insn-00bbdc8c)

~~~diff
- 00bba33c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bba33c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bba33c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bba33c bytes f30f1ef8
- 00bba340 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bba340 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bba340 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bba340 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bba340 bytes fd7b01a9
- 00bba350 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bba350 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00bbdc8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bbdc8c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bba350 bytes 080100b5
+ 00bbdc8c bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffb658052be285c591533d1b0dd03597"></a>

### [`00bba380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md) → [`00bbdcbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdcbc.md) _ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba380"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba384"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba384"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bba380",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bba384",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bbdccc",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdcbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bbdcc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bbdccc",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba380) · [`00bba384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba384) · [`00bba394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba394)
- 新版 [`00bbdcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdcbc.md#insn-00bbdcd0)

~~~diff
- 00bba380 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bba380 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bba380 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bba380 bytes f30f1ef8
- 00bba384 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bba384 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bba384 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bba384 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bba384 bytes fd7b01a9
- 00bba394 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bba394 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00bbdcd0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bbdcd0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bba394 bytes 080100b5
+ 00bbdcd0 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78879d52d079c53b880de86996ff1350"></a>

### [`00bba3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md) → [`00bbdd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdd0c.md) _ZN8firebase9messaging27registration_intent_service15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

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
      "site": "00bba428"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbdd64"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbdd40",
      "incomplete_value": true,
      "site": "00bbdd4c",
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
                "const:4c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba404",
      "incomplete_value": true,
      "site": "00bba410",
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
                "const:658:8"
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
      "unmatched:00bba3e4",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bba404",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bba428",
      "WRITE",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbdd20",
      "READ",
      [
        "storage",
        "011564d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbdd40",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdd64",
      "WRITE",
      [
        "storage",
        "011564d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md#insn-00bba410) · [`00bba428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md#insn-00bba428)
- 新版 [`00bbdd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdd0c.md#insn-00bbdd4c) · [`00bbdd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdd0c.md#insn-00bbdd64)

~~~diff
- 00bba410 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba410 ["INT_ADD", "register:40f0:8", ["const:bba410:8", "const:4:8"]]
- 00bba410 ["CALLIND", null, ["register:0:8"]]
+ 00bbdd4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bbdd4c ["INT_ADD", "register:40f0:8", ["const:bbdd4c:8", "const:4:8"]]
+ 00bbdd4c ["CALLIND", null, ["register:0:8"]]
- 00bba410 bytes 00013fd6
+ 00bbdd4c bytes 00013fd6
- 00bba428 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bba428 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:660:8"]]
- 00bba428 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bba428 bytes a0821939
+ 00bbdd64 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bbdd64 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:4d0:8"]]
+ 00bbdd64 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbdd64 bytes a0421339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1166d3f4c086ea9eb66267215963605a"></a>

### [`00bba43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md) → [`00bbdd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdd78.md) _ZN8firebase9messaging27registration_intent_service12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 14.29% / 新版 14.29%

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
      "site": "00bba478"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba498"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbddb4"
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
      "00bbdd8c",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdd90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bba49c"
      ]
    ],
    [
      "00bbdd98",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbdd8c",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdd90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbddd8"
      ]
    ],
    [
      "00bbdd98",
      "READ",
      [
        "storage",
        "011564d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba454) · [`00bba478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba478) · [`00bba480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba480)
- 新版 [`00bbdd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdd78.md#insn-00bbdd90)

~~~diff
- 00bba454 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bba454 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bbdd90 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bbdd90 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bba454 bytes 410200b4
+ 00bbdd90 bytes 410200b4
- 00bba478 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bba478 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bba478 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:660:8"]]
- 00bba478 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bba478 bytes bf821939
- 00bba480 ["INT_ADD", "register:40f0:8", ["const:bba480:8", "const:4:8"]]
- 00bba480 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bba480 bytes 84870294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a18694b2c4f8cc39ff2b5f3601cc5c1c"></a>

### [`00bba4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md) → [`00bbdde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdde8.md) _ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bba4ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbde28"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba4c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bba4c0",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bba4c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbde2c"
      ]
    ],
    [
      "unmatched:00bba4d0",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbddfc",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbde04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbde2c"
      ]
    ],
    [
      "00bbde0c",
      "PARAM",
      [
        "storage",
        "002ba892",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4c8) · [`00bba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4e4) · [`00bba4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4ec)
- 新版 [`00bbde20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdde8.md#insn-00bbde20)

~~~diff
- 00bba4c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bba4c8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bba4c8 bytes 410100b5
- 00bba4e4 ["INT_ADD", "register:40f0:8", ["const:bba4e4:8", "const:4:8"]]
- 00bba4e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbde20 ["INT_ADD", "register:40f0:8", ["const:bbde20:8", "const:4:8"]]
+ 00bbde20 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba4e4 bytes 57870294
+ 00bbde20 bytes 50870294
- 00bba4ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bba4ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba4ec bytes 802e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e01a2c7929d1491e56d114de266aed7"></a>

### [`00bba558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md) → [`00bbde94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde94.md) _ZN8firebase9messaging27registration_intent_service13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bbded4",
      "incomplete_value": true,
      "site": "00bbded4",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba598",
      "incomplete_value": true,
      "site": "00bba598",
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
            "const:658:8"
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
      "definition_site": "00bbdeb0",
      "incomplete_value": true,
      "site": "00bbdeb0",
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
      "definition_site": "00bba574",
      "incomplete_value": true,
      "site": "00bba574",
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
      "definition_site": "00bbdeb8",
      "incomplete_value": false,
      "site": "00bbdecc",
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
            "const:892:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba57c",
      "incomplete_value": false,
      "site": "00bba590",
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
            "const:b5e:8"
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
      "00bbdea8",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdeb8",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bbded4",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdea8",
      "READ",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdeb8",
      "PARAM",
      [
        "storage",
        "002ba892",
        null,
        "string"
      ]
    ],
    [
      "00bbded4",
      "WRITE",
      [
        "storage",
        "011564c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba590) · [`00bba598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba598) · [`00bba564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba564)
- 新版 [`00bbdecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde94.md#insn-00bbdecc) · [`00bbded4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde94.md#insn-00bbded4) · [`00bbdea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde94.md#insn-00bbdea0)

~~~diff
- 00bba590 ["INT_ADD", "register:40f0:8", ["const:bba590:8", "const:4:8"]]
- 00bba590 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbdecc ["INT_ADD", "register:40f0:8", ["const:bbdecc:8", "const:4:8"]]
+ 00bbdecc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba590 bytes 2c870294
+ 00bbdecc bytes 25870294
- 00bba598 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bba598 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbded4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:4c8:8"]]
+ 00bbded4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba598 bytes 802e03f9
+ 00bbded4 bytes 806602f9
- 00bba564 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bbdea0 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bba564 bytes 742b00b0
+ 00bbdea0 bytes d42c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2eb9610f5c66dace3dbff849d0c039d0"></a>

### [`00bba5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md) → [`00bbdf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf04.md) _ZN8firebase9messaging27registration_intent_service10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bbdf20",
      "incomplete_value": false,
      "site": "00bbdf24",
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
      "definition_site": "00bba5e4",
      "incomplete_value": false,
      "site": "00bba5e8",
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
      "definition_site": "00bbdf30",
      "incomplete_value": true,
      "site": "00bbdf3c",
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
      "definition_site": "00bba5f4",
      "incomplete_value": true,
      "site": "00bba600",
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
      "00bbdf20",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bbdf30",
      "DATA",
      [
        "storage",
        "01127670",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbdf20",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bbdf30",
      "DATA",
      [
        "storage",
        "011564e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5e8) · [`00bba5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5e0) · [`00bba5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5e4)
- 新版 [`00bbdf24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf04.md#insn-00bbdf24) · [`00bbdf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf04.md#insn-00bbdf1c) · [`00bbdf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf04.md#insn-00bbdf20)

~~~diff
- 00bba5e8 ["INT_ADD", "register:40f0:8", ["const:bba5e8:8", "const:4:8"]]
- 00bba5e8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbdf24 ["INT_ADD", "register:40f0:8", ["const:bbdf24:8", "const:4:8"]]
+ 00bbdf24 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bba5e8 bytes 52870294
+ 00bbdf24 bytes 4b870294
- 00bba5e0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bbdf1c ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bba5e0 bytes 60b7fff0
+ 00bbdf1c bytes 60b7ffb0
- 00bba5e4 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bba5e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba5e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba5e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bbdf20 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bbdf20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbdf20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbdf20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba5e4 bytes 003c1691
+ 00bbdf20 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb2cf42e9d53b6b7c83ad9fd66c8b742"></a>

### [`00bba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md) → [`00bbdf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf40.md) _ZN8firebase9messaging26illegal_argument_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bbdf6c",
      "incomplete_value": true,
      "site": "00bbdf6c",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba630",
      "incomplete_value": true,
      "site": "00bba630",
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
            "const:678:8"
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
      "definition_site": "00bbdf54",
      "incomplete_value": true,
      "site": "00bbdf54",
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
      "definition_site": "00bba618",
      "incomplete_value": true,
      "site": "00bba618",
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
      "definition_site": "00bbdf60",
      "incomplete_value": false,
      "site": "00bbdf64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:ba2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba624",
      "incomplete_value": false,
      "site": "00bba628",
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
            "const:ef8:8"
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
      "00bbdf50",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdf60",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bbdf6c",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdf50",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdf60",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ],
    [
      "00bbdf6c",
      "WRITE",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba628) · [`00bba630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba630) · [`00bba610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba610)
- 新版 [`00bbdf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf40.md#insn-00bbdf64) · [`00bbdf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf40.md#insn-00bbdf6c) · [`00bbdf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf40.md#insn-00bbdf4c)

~~~diff
- 00bba628 ["INT_ADD", "register:40f0:8", ["const:bba628:8", "const:4:8"]]
- 00bba628 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbdf64 ["INT_ADD", "register:40f0:8", ["const:bbdf64:8", "const:4:8"]]
+ 00bbdf64 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba628 bytes 06870294
+ 00bbdf64 bytes ff860294
- 00bba630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
- 00bba630 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbdf6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:4e8:8"]]
+ 00bbdf6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba630 bytes 603e03f9
+ 00bbdf6c bytes 607602f9
- 00bba610 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bbdf4c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bba610 bytes 732b00b0
+ 00bbdf4c bytes d32c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6204f0abe03f069020d4fa1c3f062f4"></a>

### [`00bba644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md) → [`00bbdf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf80.md) _ZN8firebase9messaging26illegal_argument_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bbdfac",
      "incomplete_value": true,
      "site": "00bbdfac",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba670",
      "incomplete_value": true,
      "site": "00bba670",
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
            "const:678:8"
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
      "definition_site": "00bbdf94",
      "incomplete_value": true,
      "site": "00bbdf94",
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
      "definition_site": "00bba658",
      "incomplete_value": true,
      "site": "00bba658",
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
      "definition_site": "00bbdf9c",
      "incomplete_value": false,
      "site": "00bbdfa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:ba2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba660",
      "incomplete_value": false,
      "site": "00bba668",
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
            "const:ef8:8"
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
      "00bbdf90",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdf9c",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bbdfac",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbdf90",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdf9c",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ],
    [
      "00bbdfac",
      "WRITE",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba668) · [`00bba670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba670) · [`00bba650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba650)
- 新版 [`00bbdfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf80.md#insn-00bbdfa4) · [`00bbdfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf80.md#insn-00bbdfac) · [`00bbdf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdf80.md#insn-00bbdf8c)

~~~diff
- 00bba668 ["INT_ADD", "register:40f0:8", ["const:bba668:8", "const:4:8"]]
- 00bba668 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbdfa4 ["INT_ADD", "register:40f0:8", ["const:bbdfa4:8", "const:4:8"]]
+ 00bbdfa4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba668 bytes f6860294
+ 00bbdfa4 bytes ef860294
- 00bba670 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
- 00bba670 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbdfac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:4e8:8"]]
+ 00bbdfac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba670 bytes 603e03f9
+ 00bbdfac bytes 607602f9
- 00bba650 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bbdf8c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bba650 bytes 732b00b0
+ 00bbdf8c bytes d32c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61f658c21cf529de97e8f5b55ef4f43d"></a>

### [`00bba684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md) → [`00bbdfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdfc0.md) _ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 33.33% / 新版 20.00%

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
      "site": "00bba6b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbdff0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbdfd4",
      "incomplete_value": true,
      "site": "00bbdfd4",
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
      "definition_site": "00bba698",
      "incomplete_value": true,
      "site": "00bba698",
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
      "00bbdfd0",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bba6a4",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bba6ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bbdfd0",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdfe0",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ],
    [
      "00bbdfe8",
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

- 旧版 [`00bba698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba698) · [`00bba6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba6ac) · [`00bba6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba6b4)
- 新版 [`00bbdfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbdfc0.md#insn-00bbdfd4)

~~~diff
- 00bba698 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bba698 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bbdfd4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bbdfd4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bba698 bytes 080100b5
+ 00bbdfd4 bytes 080100b5
- 00bba6ac ["INT_ADD", "register:40f0:8", ["const:bba6ac:8", "const:4:8"]]
- 00bba6ac ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba6ac bytes e5860294
- 00bba6b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
- 00bba6b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba6b4 bytes 603e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5bc53d3b4c176e6a1fe63a5bfbb7e0b"></a>

### [`00bba6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md) → [`00bbe004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe004.md) _ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00bba6f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbe034"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe018",
      "incomplete_value": true,
      "site": "00bbe018",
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
      "definition_site": "00bba6dc",
      "incomplete_value": true,
      "site": "00bba6dc",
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
      "00bbe014",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bba6fc"
      ]
    ],
    [
      "unmatched:00bba6e4",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbe014",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbe038"
      ]
    ],
    [
      "00bbe020",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba6f0) · [`00bba6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba6f8) · [`00bba708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba708)
- 新版 [`00bbe02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe004.md#insn-00bbe02c)

~~~diff
- 00bba6f0 ["INT_ADD", "register:40f0:8", ["const:bba6f0:8", "const:4:8"]]
- 00bba6f0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbe02c ["INT_ADD", "register:40f0:8", ["const:bbe02c:8", "const:4:8"]]
+ 00bbe02c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba6f0 bytes d4860294
+ 00bbe02c bytes cd860294
- 00bba6f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
- 00bba6f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba6f8 bytes 603e03f9
- 00bba708 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bba708 ["RETURN", null, ["register:0:8"]]
- 00bba708 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d7a2d7477af383e34cf824e5cc79e20"></a>

### [`00bba718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md) → [`00bbe054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe054.md) _ZN8firebase9messaging26illegal_argument_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bbe0ac",
      "incomplete_value": true,
      "site": "00bbe0ac",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba770",
      "incomplete_value": true,
      "site": "00bba770",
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
            "const:680:8"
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
      "definition_site": "00bbe088",
      "incomplete_value": true,
      "site": "00bbe094",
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
                "const:4e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba74c",
      "incomplete_value": true,
      "site": "00bba758",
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
                "const:678:8"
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
      "00bbe068",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbe088",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe0ac",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbe068",
      "READ",
      [
        "storage",
        "011564f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbe088",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe0ac",
      "WRITE",
      [
        "storage",
        "011564f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba758) · [`00bba770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba770) · [`00bba728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba728)
- 新版 [`00bbe094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe054.md#insn-00bbe094) · [`00bbe0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe054.md#insn-00bbe0ac) · [`00bbe064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe054.md#insn-00bbe064)

~~~diff
- 00bba758 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba758 ["INT_ADD", "register:40f0:8", ["const:bba758:8", "const:4:8"]]
- 00bba758 ["CALLIND", null, ["register:0:8"]]
+ 00bbe094 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bbe094 ["INT_ADD", "register:40f0:8", ["const:bbe094:8", "const:4:8"]]
+ 00bbe094 ["CALLIND", null, ["register:0:8"]]
- 00bba758 bytes 00013fd6
+ 00bbe094 bytes 00013fd6
- 00bba770 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bba770 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:680:8"]]
- 00bba770 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbe0ac ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bbe0ac ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:4f0:8"]]
+ 00bbe0ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bba770 bytes a0021a39
+ 00bbe0ac bytes a0c21339
- 00bba728 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bbe064 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bba728 bytes 752b00b0
+ 00bbe064 bytes d52c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f56ccc20e716e3045a24e5fdbfb94ff4"></a>

### [`00bba784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md) → [`00bbe0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe0c0.md) _ZN8firebase9messaging26illegal_argument_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 66.67% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba7c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbe11c",
      "incomplete_value": true,
      "site": "00bbe11c",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba7e0",
      "incomplete_value": true,
      "site": "00bba7e0",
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
            "const:678:8"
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
      "site": "00bbe0fc"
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
      "00bbe0d4",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe0e0",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bba7c0",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbe0d4",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe0e0",
      "READ",
      [
        "storage",
        "011564f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbe0fc",
      "WRITE",
      [
        "storage",
        "011564f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba79c) · [`00bba7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba7bc) · [`00bba7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba7c0)
- 新版 [`00bbe0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe0c0.md#insn-00bbe0d8)

~~~diff
- 00bba79c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bba79c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bbe0d8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bbe0d8 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00bba79c bytes 410200b4
+ 00bbe0d8 bytes 410200b4
- 00bba7bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba7bc ["INT_ADD", "register:40f0:8", ["const:bba7bc:8", "const:4:8"]]
- 00bba7bc ["CALLIND", null, ["register:0:8"]]
- 00bba7bc bytes 00013fd6
- 00bba7c0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bba7c0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bba7c0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:680:8"]]
- 00bba7c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bba7c0 bytes bf021a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-067fc66fee38f009d03fcda9d34372f9"></a>

### [`00bba7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md) → [`00bbe130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe130.md) _ZN8firebase9messaging26illegal_argument_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bba834"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbe170"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba810"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bba808",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bba810",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbe174"
      ]
    ],
    [
      "unmatched:00bba818",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbe144",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe14c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbe174"
      ]
    ],
    [
      "00bbe154",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba810) · [`00bba82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba82c) · [`00bba834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba834)
- 新版 [`00bbe168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe130.md#insn-00bbe168)

~~~diff
- 00bba810 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bba810 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bba810 bytes 410100b5
- 00bba82c ["INT_ADD", "register:40f0:8", ["const:bba82c:8", "const:4:8"]]
- 00bba82c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbe168 ["INT_ADD", "register:40f0:8", ["const:bbe168:8", "const:4:8"]]
+ 00bbe168 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba82c bytes 85860294
+ 00bbe168 bytes 7e860294
- 00bba834 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
- 00bba834 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba834 bytes 803e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85af4f10431b4c73901ff85006a0df6b"></a>

### [`00bba864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md) → [`00bbe1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1a0.md) _ZN8firebase9messaging26illegal_argument_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bbe1bc",
      "incomplete_value": false,
      "site": "00bbe1c0",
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
      "definition_site": "00bba880",
      "incomplete_value": false,
      "site": "00bba884",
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
      "definition_site": "00bbe1cc",
      "incomplete_value": true,
      "site": "00bbe1d8",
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
      "definition_site": "00bba890",
      "incomplete_value": true,
      "site": "00bba89c",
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
      "00bbe1bc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bbe1cc",
      "DATA",
      [
        "storage",
        "01127688",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbe1bc",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bbe1cc",
      "DATA",
      [
        "storage",
        "011564f8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba884) · [`00bba87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba87c) · [`00bba880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba880)
- 新版 [`00bbe1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1a0.md#insn-00bbe1c0) · [`00bbe1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1a0.md#insn-00bbe1b8) · [`00bbe1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1a0.md#insn-00bbe1bc)

~~~diff
- 00bba884 ["INT_ADD", "register:40f0:8", ["const:bba884:8", "const:4:8"]]
- 00bba884 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbe1c0 ["INT_ADD", "register:40f0:8", ["const:bbe1c0:8", "const:4:8"]]
+ 00bbe1c0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bba884 bytes ab860294
+ 00bbe1c0 bytes a4860294
- 00bba87c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bbe1b8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bba87c bytes 60b7ffd0
+ 00bbe1b8 bytes 40b7fff0
- 00bba880 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bba880 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba880 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba880 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bbe1bc ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bbe1bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbe1bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbe1bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba880 bytes 00600f91
+ 00bbe1bc bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-feacbe787dff34a8320f095343928791"></a>

### [`00bba8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md) → [`00bbe1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1dc.md) _ZN8firebase9messaging26illegal_argument_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bbe21c",
      "incomplete_value": true,
      "site": "00bbe21c",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba8e0",
      "incomplete_value": true,
      "site": "00bba8e0",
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
            "const:678:8"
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
      "definition_site": "00bbe1f8",
      "incomplete_value": true,
      "site": "00bbe1f8",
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
      "definition_site": "00bba8bc",
      "incomplete_value": true,
      "site": "00bba8bc",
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
      "definition_site": "00bbe200",
      "incomplete_value": false,
      "site": "00bbe214",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:ba2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba8c4",
      "incomplete_value": false,
      "site": "00bba8d8",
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
            "const:ef8:8"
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
      "00bbe1f0",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe200",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bbe21c",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe1f0",
      "READ",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe200",
      "PARAM",
      [
        "storage",
        "002a5ba2",
        null,
        "string"
      ]
    ],
    [
      "00bbe21c",
      "WRITE",
      [
        "storage",
        "011564e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8d8) · [`00bba8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8e0) · [`00bba8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8ac)
- 新版 [`00bbe214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1dc.md#insn-00bbe214) · [`00bbe21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1dc.md#insn-00bbe21c) · [`00bbe1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe1dc.md#insn-00bbe1e8)

~~~diff
- 00bba8d8 ["INT_ADD", "register:40f0:8", ["const:bba8d8:8", "const:4:8"]]
- 00bba8d8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bbe214 ["INT_ADD", "register:40f0:8", ["const:bbe214:8", "const:4:8"]]
+ 00bbe214 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bba8d8 bytes 5a860294
+ 00bbe214 bytes 53860294
- 00bba8e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
- 00bba8e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbe21c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:4e8:8"]]
+ 00bbe21c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba8e0 bytes 803e03f9
+ 00bbe21c bytes 807602f9
- 00bba8ac ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bbe1e8 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bba8ac bytes 742b00b0
+ 00bbe1e8 bytes d42c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f449f0a083a5e165e48ad9034eebb0d"></a>

### [`00bba910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md) → [`00bbe24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe24c.md) _ZN8firebase9messaging26illegal_argument_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bbe268",
      "incomplete_value": false,
      "site": "00bbe26c",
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
      "definition_site": "00bba92c",
      "incomplete_value": false,
      "site": "00bba930",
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
      "definition_site": "00bbe278",
      "incomplete_value": true,
      "site": "00bbe284",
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
      "definition_site": "00bba93c",
      "incomplete_value": true,
      "site": "00bba948",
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
      "00bbe268",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bbe278",
      "DATA",
      [
        "storage",
        "01127690",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbe268",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bbe278",
      "DATA",
      [
        "storage",
        "01156500",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba930) · [`00bba928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba928) · [`00bba92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba92c)
- 新版 [`00bbe26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe24c.md#insn-00bbe26c) · [`00bbe264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe24c.md#insn-00bbe264) · [`00bbe268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe24c.md#insn-00bbe268)

~~~diff
- 00bba930 ["INT_ADD", "register:40f0:8", ["const:bba930:8", "const:4:8"]]
- 00bba930 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbe26c ["INT_ADD", "register:40f0:8", ["const:bbe26c:8", "const:4:8"]]
+ 00bbe26c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bba930 bytes 80860294
+ 00bbe26c bytes 79860294
- 00bba928 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bbe264 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bba928 bytes 60b7fff0
+ 00bbe264 bytes 60b7ff90
- 00bba92c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bba92c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba92c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba92c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bbe268 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bbe268 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbe268 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbe268 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba92c bytes 003c1691
+ 00bbe268 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4d88f0c92243011142081c55392b516"></a>

### [`00bba980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba980.md) → [`00bbe2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe2bc.md) _ZN8firebase9messaging10FileLocker11AcquireLockEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8b0.md) · 呼出先 5件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bea0.md) [`00c5e910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e910.md) [`00c5e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e940.md)
- 新版 呼出元 1件 [`00c621d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621d0.md) · 呼出先 5件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7c0.md) [`00c62230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62230.md) [`00c62260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62260.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe2d4",
      "incomplete_value": true,
      "site": "00bbe2d4",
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
      "definition_site": "00bba998",
      "incomplete_value": true,
      "site": "00bba998",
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
    "new": null,
    "old": {
      "definition_site": "00bba9b0",
      "incomplete_value": false,
      "site": "00bba9bc",
      "value": [
        "leaf",
        "const:42:8"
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
      "00bbe2cc",
      "READ",
      [
        "storage",
        "01127698",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe2cc",
      "READ",
      [
        "storage",
        "01156508",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba980.md#insn-00bba9bc) · [`00bba98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba980.md#insn-00bba98c) · [`00bba990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba980.md#insn-00bba990)
- 新版 [`00bbe2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe2bc.md#insn-00bbe2f8) · [`00bbe2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe2bc.md#insn-00bbe2c8) · [`00bbe2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe2bc.md#insn-00bbe2cc)

~~~diff
- 00bba9bc ["INT_ADD", "register:40f0:8", ["const:bba9bc:8", "const:4:8"]]
- 00bba9bc ["CALL", null, ["callee:00c62260:8"]]
+ 00bbe2f8 ["INT_ADD", "register:40f0:8", ["const:bbe2f8:8", "const:4:8"]]
+ 00bbe2f8 ["CALL", null, ["callee:00c62260:8"]]
- 00bba9bc bytes e18f0294
+ 00bbe2f8 bytes da8f0294
- 00bba98c ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bbe2c8 ["COPY", "register:4040:8", ["const:1156000:8"]]
- 00bba98c bytes 682b00b0
+ 00bbe2c8 bytes c82c0090
- 00bba990 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:698:8"]]
- 00bba990 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe2cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:508:8"]]
+ 00bbe2cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba990 bytes 084d43f9
+ 00bbe2cc bytes 088542f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63de98b4bc0e5ac74b2ea25c8cce4a39"></a>

### [`00bba9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba9fc.md) → [`00bbe338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe338.md) _ZN8firebase9messaging10FileLocker11ReleaseLockEPKci

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md) [`00c5eeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eeb0.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_value, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 80.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `branch_value` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe360",
      "incomplete_value": true,
      "site": "00bbe360",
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
      "definition_site": "00bbaa24",
      "incomplete_value": true,
      "site": "00bbaa24",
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
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbaa3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bbe378"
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
      "00bbe35c",
      "READ",
      [
        "storage",
        "01127698",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe35c",
      "READ",
      [
        "storage",
        "01156508",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbaa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba9fc.md#insn-00bbaa3c) · [`00bbaa10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba9fc.md#insn-00bbaa10)
- 新版 [`00bbe378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe338.md#insn-00bbe378) · [`00bbe34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe338.md#insn-00bbe34c)

~~~diff
- 00bbaa3c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bbaa3c ["RETURN", null, ["register:0:8"]]
- 00bbaa3c bytes c0035fd6
+ 00bbe378 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bbe378 ["RETURN", null, ["register:0:8"]]
+ 00bbe378 bytes c0035fd6
- 00bbaa10 ["INT_ADD", "register:40f0:8", ["const:bbaa10:8", "const:4:8"]]
- 00bbaa10 ["CALL", null, ["callee:00c5eeb0:8"]]
+ 00bbe34c ["INT_ADD", "register:40f0:8", ["const:bbe34c:8", "const:4:8"]]
+ 00bbe34c ["CALL", null, ["callee:00c5eeb0:8"]]
- 00bbaa10 bytes e0820294
+ 00bbe34c bytes d9820294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e75948348643d268299353d5374f247"></a>

### [`00bbaa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md) → [`00bbe37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe37c.md) _ZN8firebase9messaging17NotifyListenerSetEPNS0_8ListenerE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e620.md) · 呼出先 6件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md) [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c61f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f40.md) · 呼出先 6件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md) [`00c5eeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eeb0.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 85.71% / 新版 90.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe394",
      "incomplete_value": true,
      "site": "00bbe394",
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
      "definition_site": "00bbaa58",
      "incomplete_value": true,
      "site": "00bbaa58",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe40c",
      "incomplete_value": true,
      "site": "00bbe40c",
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
      "definition_site": "00bbaad0",
      "incomplete_value": true,
      "site": "00bbaad0",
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbe3e0",
      "incomplete_value": false,
      "site": "00bbe3e4",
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
            "const:daa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbaaa4",
      "incomplete_value": false,
      "site": "00bbaaa8",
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
            "const:12a:8"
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
      "00bbe390",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe39c",
      "READ",
      [
        "storage",
        "011276d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe3c0",
      "READ",
      [
        "storage",
        "011276a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe390",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe39c",
      "READ",
      [
        "storage",
        "01156540",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe3c0",
      "READ",
      [
        "storage",
        "01156518",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbaa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaa58) · [`00bbaaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaaa8) · [`00bbaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaad0)
- 新版 [`00bbe394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe37c.md#insn-00bbe394) · [`00bbe3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe37c.md#insn-00bbe3e4) · [`00bbe40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe37c.md#insn-00bbe40c)

~~~diff
- 00bbaa58 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bbaa58 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
+ 00bbe394 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bbe394 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00bbaa58 bytes 080400b4
+ 00bbe394 bytes 080400b4
- 00bbaaa8 ["INT_ADD", "register:40f0:8", ["const:bbaaa8:8", "const:4:8"]]
- 00bbaaa8 ["CALL", null, ["callee:00c5ece0:8"]]
+ 00bbe3e4 ["INT_ADD", "register:40f0:8", ["const:bbe3e4:8", "const:4:8"]]
+ 00bbe3e4 ["CALL", null, ["callee:00c5ece0:8"]]
- 00bbaaa8 bytes 46820294
+ 00bbe3e4 bytes 3f820294
- 00bbaad0 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bbaad0 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
+ 00bbe40c ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bbe40c ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00bbaad0 bytes 400000b4
+ 00bbe40c bytes 400000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7ed843fbf565d6ad6291b10ea51ab42"></a>

### [`00bbaae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaae8.md) → [`00bbe424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe424.md) _ZN8firebase9messaging10FileLockerD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md) [`00c5eeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eeb0.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_value, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 40.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `branch_value` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe450",
      "incomplete_value": true,
      "site": "00bbe450",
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
      "definition_site": "00bbab14",
      "incomplete_value": true,
      "site": "00bbab14",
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
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbab24"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bbe460"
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
      "00bbe44c",
      "READ",
      [
        "storage",
        "01127698",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe44c",
      "READ",
      [
        "storage",
        "01156508",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaae8.md#insn-00bbab24) · [`00bbab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaae8.md#insn-00bbab00)
- 新版 [`00bbe460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe424.md#insn-00bbe460) · [`00bbe43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe424.md#insn-00bbe43c)

~~~diff
- 00bbab24 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bbab24 ["RETURN", null, ["register:0:8"]]
- 00bbab24 bytes c0035fd6
+ 00bbe460 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bbe460 ["RETURN", null, ["register:0:8"]]
+ 00bbe460 bytes c0035fd6
- 00bbab00 ["INT_ADD", "register:40f0:8", ["const:bbab00:8", "const:4:8"]]
- 00bbab00 ["CALL", null, ["callee:00c5eeb0:8"]]
+ 00bbe43c ["INT_ADD", "register:40f0:8", ["const:bbe43c:8", "const:4:8"]]
+ 00bbe43c ["CALL", null, ["callee:00c5eeb0:8"]]
- 00bbab00 bytes a4820294
+ 00bbe43c bytes 9d820294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0d345227b0b755d6255594d31c15e33"></a>

### [`00bbab2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md) → [`00bbe468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe468.md) _ZN8firebase9messaging17RequestPermissionEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c100.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9f0.md) [`00c5fa20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa20.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.49% / 新版 96.49%

CFGの説明率　旧版 83.33% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe494",
      "incomplete_value": true,
      "site": "00bbe494",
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
      "definition_site": "00bbab58",
      "incomplete_value": true,
      "site": "00bbab58",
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
      "definition_site": "00bbe514",
      "incomplete_value": false,
      "site": "00bbe518",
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
            "const:567:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbabd8",
      "incomplete_value": false,
      "site": "00bbabdc",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbac08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbe490",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe514",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbe490",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe514",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbabdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md#insn-00bbabdc) · [`00bbac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md#insn-00bbac08)
- 新版 [`00bbe518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe468.md#insn-00bbe518) · [`00bbe544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe468.md#insn-00bbe544)

~~~diff
- 00bbabdc ["INT_ADD", "register:40f0:8", ["const:bbabdc:8", "const:4:8"]]
- 00bbabdc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbe518 ["INT_ADD", "register:40f0:8", ["const:bbe518:8", "const:4:8"]]
+ 00bbe518 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbabdc bytes d5850294
+ 00bbe518 bytes ce850294
- 00bbac08 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bbac08 ["RETURN", null, ["register:0:8"]]
- 00bbac08 bytes c0035fd6
+ 00bbe544 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bbe544 ["RETURN", null, ["register:0:8"]]
+ 00bbe544 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c11e563d8d6bb182da1d5de8647ffb24"></a>

### [`00bbac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md) → [`00bbe590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe590.md) _ZN8firebase9messaging27RequestPermissionLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8e0.md) · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 1件 [`00c62200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62200.md) · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 28.57% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_condition` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbac70"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbe5ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbe5bc",
      "incomplete_value": true,
      "site": "00bbe5c0",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": null,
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
      "00bbe5a4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbac70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbe5fc"
      ]
    ],
    [
      "00bbe600",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbe5a4",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe5ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbe5fc"
      ]
    ],
    [
      "00bbe600",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbac70) · [`00bbac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbac84) · [`00bbac9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbac9c)
- 新版 [`00bbe5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe590.md#insn-00bbe5c0) · [`00bbe5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe590.md#insn-00bbe5d8)

~~~diff
- 00bbac70 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbac70 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bbac70 bytes 890200b4
- 00bbac84 ["INT_ADD", "register:40f0:8", ["const:bbac84:8", "const:4:8"]]
- 00bbac84 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbe5c0 ["INT_ADD", "register:40f0:8", ["const:bbe5c0:8", "const:4:8"]]
+ 00bbe5c0 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbac84 bytes 2b840294
+ 00bbe5c0 bytes 24840294
- 00bbac9c ["INT_ADD", "register:40f0:8", ["const:bbac9c:8", "const:4:8"]]
- 00bbac9c ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bbe5d8 ["INT_ADD", "register:40f0:8", ["const:bbe5d8:8", "const:4:8"]]
+ 00bbe5d8 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bbac9c bytes c1840294
+ 00bbe5d8 bytes ba840294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03195d5a394059ee7149c11224edd0ff"></a>

### [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) → [`00bbe664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe664.md) _ZN8firebase9messaging15ProcessMessagesEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8d0.md) · 呼出先 41件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00bbe468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe468.md) [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md)
- 新版 呼出元 1件 [`00c621f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621f0.md) · 呼出先 41件 [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00bc1da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da4.md) [`00bc1da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da8.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 68.43% / 新版 68.43%

CFGの説明率　旧版 28.65% / 新版 30.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 35件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 35件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbadb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbae7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbae7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbe690",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ],
    [
      "00bbe6a0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe6bc",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbe690",
      "PARAM",
      [
        "storage",
        "01156408",
        null,
        null
      ]
    ],
    [
      "00bbe6a0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe6bc",
      "PARAM",
      [
        "storage",
        "01156408",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbadb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbadb4) · [`00bbae7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbae7c) · [`00bbae80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbae80)

~~~diff
- 00bbadb4 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00bbadb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:6c8:8"]]
- 00bbadb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbadb4 bytes a8221b39
- 00bbae7c ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bbae7c ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00bbae7c ["COPY", "tmp:2:8", ["register:4050:8"]]
- 00bbae7c ["INT_ADD", "tmp:3:8", ["register:8:8", "const:60:8"]]
- 00bbae7c bytes ff2b06a9
- 00bbae80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c8:8"]]
- 00bbae80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bbae80 bytes 00818c3c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c77a8292e6b2f45d6b1f122bb1df3555"></a>

### [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) → [`00bbf278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf278.md) _ZN8firebase9messaging10InitializeERKNS_3AppEPNS0_8ListenerERKNS0_16MessagingOptionsE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8c0.md) · 呼出先 33件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) [`00bbbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md)
- 新版 呼出元 1件 [`00c621e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621e0.md) · 呼出先 33件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00b5f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md) [`00bbf7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md) [`00bbf85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf85c.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.79% / 新版 63.79%

CFGの説明率　旧版 44.26% / 新版 47.37%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 21件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 10件, `unresolved_store_alignment` 26件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbba10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbba68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbbaa4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbf2c8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf2d4",
      "PARAM",
      [
        "storage",
        "002a3b9c",
        null,
        "string"
      ]
    ],
    [
      "00bbf324",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbf2c8",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf2d4",
      "PARAM",
      [
        "storage",
        "002a4867",
        null,
        "string"
      ]
    ],
    [
      "00bbf324",
      "READ",
      [
        "storage",
        "01156458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbba10) · [`00bbba68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbba68) · [`00bbbaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbbaa4)

~~~diff
- 00bbba10 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:5e8:8"]]
- 00bbba10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bbba10 bytes 00f702f9
- 00bbba68 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:658:8"]]
- 00bbba68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bbba68 bytes a02e03f9
- 00bbbaa4 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:6a0:8"]]
- 00bbbaa4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 00bbbaa4 bytes f45203f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b29ee599d677a61f021cd8a717a2d59"></a>

### [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) → [`00bbf7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md) FUN_00bbf7a0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) [`00bbc36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 2件 [`00bbf278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf278.md) [`00bbfca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfca8.md) · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 65.96% / 新版 65.96%

CFGの説明率　旧版 66.67% / 新版 61.54%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbf7dc",
      "incomplete_value": true,
      "site": "00bbf7dc",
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
            "const:460:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbea0",
      "incomplete_value": true,
      "site": "00bbbea0",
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
            "const:5f0:8"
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
      "definition_site": "00bbf7fc",
      "incomplete_value": true,
      "site": "00bbf7fc",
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
            "const:458:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbec0",
      "incomplete_value": true,
      "site": "00bbbec0",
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
            "const:5e8:8"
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
    "new": null,
    "old": {
      "site": "00bbbeec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbf7b4",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf7c4",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbf7dc",
      "WRITE",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbf7b4",
      "READ",
      [
        "storage",
        "01156458",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf7c4",
      "READ",
      [
        "storage",
        "01156460",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbf7dc",
      "WRITE",
      [
        "storage",
        "01156460",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbea0) · [`00bbbebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbebc) · [`00bbbec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbec0)
- 新版 [`00bbf7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md#insn-00bbf7dc) · [`00bbf7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md#insn-00bbf7f8) · [`00bbf7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md#insn-00bbf7fc)

~~~diff
- 00bbbea0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bbbea0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bbbea0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:5f0:8"]]
- 00bbbea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bbf7dc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bbf7dc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bbf7dc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:460:8"]]
+ 00bbf7dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bbbea0 bytes bfc21739
+ 00bbf7dc bytes bf821139
- 00bbbebc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bbbebc ["INT_ADD", "register:40f0:8", ["const:bbbebc:8", "const:4:8"]]
- 00bbbebc ["CALLIND", null, ["register:0:8"]]
+ 00bbf7f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bbf7f8 ["INT_ADD", "register:40f0:8", ["const:bbf7f8:8", "const:4:8"]]
+ 00bbf7f8 ["CALLIND", null, ["register:0:8"]]
- 00bbbebc bytes 00013fd6
+ 00bbf7f8 bytes 00013fd6
- 00bbbec0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
- 00bbbec0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bbbec0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bbf7fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:458:8"]]
+ 00bbf7fc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bbf7fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bbbec0 bytes 9ff602f9
+ 00bbf7fc bytes 9f2e02f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bc39a267cb336d231375e4443fcd2fd"></a>

### [`00bbbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md) → [`00bbf85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf85c.md) FUN_00bbf85c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) · 呼出先 11件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00bbf278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf278.md) · 呼出先 11件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 92.47% / 新版 92.47%

CFGの説明率　旧版 93.33% / 新版 90.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbf89c",
      "incomplete_value": true,
      "site": "00bbf89c",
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
      "definition_site": "00bbbf60",
      "incomplete_value": true,
      "site": "00bbbf60",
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
      "definition_site": "00bbf888",
      "incomplete_value": false,
      "site": "00bbf890",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1156000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbf4c",
      "incomplete_value": false,
      "site": "00bbbf54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:598:8"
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
      "definition_site": "00bbf8b4",
      "incomplete_value": false,
      "site": "00bbf8b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1156000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbf78",
      "incomplete_value": false,
      "site": "00bbbf7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:598:8"
          ]
        ]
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
      "00bbf888",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ],
    [
      "00bbf898",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf8b4",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbf888",
      "PARAM",
      [
        "storage",
        "01156408",
        null,
        null
      ]
    ],
    [
      "00bbf898",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbf8b4",
      "PARAM",
      [
        "storage",
        "01156408",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbbf54) · [`00bbbf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbbf7c) · [`00bbc048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbc048)
- 新版 [`00bbf890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf85c.md#insn-00bbf890) · [`00bbf8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf85c.md#insn-00bbf8b8) · [`00bbf984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf85c.md#insn-00bbf984)

~~~diff
- 00bbbf54 ["INT_ADD", "register:40f0:8", ["const:bbbf54:8", "const:4:8"]]
- 00bbbf54 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbf890 ["INT_ADD", "register:40f0:8", ["const:bbf890:8", "const:4:8"]]
+ 00bbf890 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbbf54 bytes 777f0294
+ 00bbf890 bytes 707f0294
- 00bbbf7c ["INT_ADD", "register:40f0:8", ["const:bbbf7c:8", "const:4:8"]]
- 00bbbf7c ["CALL", null, ["callee:00c5f660:8"]]
+ 00bbf8b8 ["INT_ADD", "register:40f0:8", ["const:bbf8b8:8", "const:4:8"]]
+ 00bbf8b8 ["CALL", null, ["callee:00c5f660:8"]]
- 00bbbf7c bytes 717f0294
+ 00bbf8b8 bytes 6a7f0294
- 00bbc048 ["INT_ADD", "register:40f0:8", ["const:bbc048:8", "const:4:8"]]
- 00bbc048 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00bbf984 ["INT_ADD", "register:40f0:8", ["const:bbf984:8", "const:4:8"]]
+ 00bbf984 ["CALL", null, ["callee:00c5fd80:8"]]
- 00bbc048 bytes 06810294
+ 00bbf984 bytes ff800294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-813f55470289e930f68909e19ef4caa2"></a>

### [`00bbc0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md) → [`00bbf9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf9f4.md) _ZN8firebase9messaging33SetTokenRegistrationOnInitEnabledEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5be10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be10.md) · 呼出先 6件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5f730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f730.md) · 呼出先 6件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00bbfba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfba0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 52.50% / 新版 52.50%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc1b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbfaf0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc0d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbc0d0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbc0d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbfae0"
      ]
    ],
    [
      "unmatched:00bbc0e0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fcd0"
      ]
    ]
  ],
  "added": [
    [
      "00bbfa0c",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfa14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbfae0"
      ]
    ],
    [
      "00bbfa1c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fcd0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc0d8) · [`00bbc0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc0e0) · [`00bbc0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc0ec)

~~~diff
- 00bbc0d8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bbc0d8 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bbc0d8 bytes 680600b4
- 00bbc0e0 ["INT_ADD", "register:40f0:8", ["const:bbc0e0:8", "const:4:8"]]
- 00bbc0e0 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bbc0e0 bytes b4800294
- 00bbc0ec ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bbc0ec ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bbc0ec bytes 280100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89386ddc8d0c2c46239166003bd707a7"></a>

### [`00bbc1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md) → [`00bbfb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfb34.md) _ZN8firebase9messaging32IsTokenRegistrationOnInitEnabledEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 74.07% / 新版 74.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbfb48",
      "incomplete_value": true,
      "site": "00bbfb48",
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
      "definition_site": "00bbc20c",
      "incomplete_value": true,
      "site": "00bbc20c",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbfb68",
      "incomplete_value": true,
      "site": "00bbfb68",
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
      "definition_site": "00bbc22c",
      "incomplete_value": true,
      "site": "00bbc22c",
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
      "definition_site": "00bbfb50",
      "incomplete_value": false,
      "site": "00bbfb54",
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
            "const:567:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc214",
      "incomplete_value": false,
      "site": "00bbc218",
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
            "const:908:8"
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
      "00bbfb44",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfb50",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ],
    [
      "00bbfb5c",
      "PARAM",
      [
        "storage",
        "002b0767",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbfb44",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfb50",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ],
    [
      "00bbfb5c",
      "PARAM",
      [
        "storage",
        "002b141e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc218) · [`00bbc224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc224) · [`00bbc244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc244)
- 新版 [`00bbfb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfb34.md#insn-00bbfb54) · [`00bbfb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfb34.md#insn-00bbfb60) · [`00bbfb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfb34.md#insn-00bbfb80)

~~~diff
- 00bbc218 ["INT_ADD", "register:40f0:8", ["const:bbc218:8", "const:4:8"]]
- 00bbc218 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bbfb54 ["INT_ADD", "register:40f0:8", ["const:bbfb54:8", "const:4:8"]]
+ 00bbfb54 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bbc218 bytes 6e7f0294
+ 00bbfb54 bytes 677f0294
- 00bbc224 ["INT_ADD", "register:40f0:8", ["const:bbc224:8", "const:4:8"]]
- 00bbc224 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbfb60 ["INT_ADD", "register:40f0:8", ["const:bbfb60:8", "const:4:8"]]
+ 00bbfb60 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbc224 bytes 43800294
+ 00bbfb60 bytes 3c800294
- 00bbc244 ["INT_ADD", "register:40f0:8", ["const:bbc244:8", "const:4:8"]]
- 00bbc244 ["CALL", null, ["callee:00499fe8:8"]]
+ 00bbfb80 ["INT_ADD", "register:40f0:8", ["const:bbfb80:8", "const:4:8"]]
+ 00bbfb80 ["CALL", null, ["callee:00499fe8:8"]]
- 00bbc244 bytes dd6ee397
+ 00bbfb80 bytes 1a69e397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9232c368f59c96dba3db6349aeccf375"></a>

### [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) → [`00bbfba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfba0.md) FUN_00bbfba0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) [`00bbc0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md) · 呼出先 11件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00bbe688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe688.md) [`00bbe6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6a0.md) [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00bbf278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf278.md) [`00bbf9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf9f4.md) · 呼出先 11件 [`0087ef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087ef10.md) [`00bc1fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fc4.md) [`00bc1fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fdc.md) [`00bc1fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fe8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 77.78% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bbfbf0",
      "incomplete_value": false,
      "site": "00bbfbf0",
      "value": [
        "leaf",
        "const:bc1fe8:8"
      ]
    },
    "old": {
      "definition_site": "00bbc2b4",
      "incomplete_value": false,
      "site": "00bbc2b4",
      "value": [
        "leaf",
        "const:bbe6ac:8"
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc288"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbfbc4"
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
      "unmatched:00bbc284",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbc288",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbfc3c"
      ]
    ],
    [
      "00bbfbf0",
      "DATA",
      [
        "storage",
        "00bbe6ac",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbfbc0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfbc4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbfc3c"
      ]
    ],
    [
      "00bbfbf0",
      "DATA",
      [
        "storage",
        "00bc1fe8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc288) · [`00bbc2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc2e8) · [`00bbc308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc308)
- 新版 [`00bbfc24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfba0.md#insn-00bbfc24) · [`00bbfc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfba0.md#insn-00bbfc44)

~~~diff
- 00bbc288 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bbc288 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bbc288 bytes c80300b4
- 00bbc2e8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bbc2e8 ["INT_ADD", "register:40f0:8", ["const:bbc2e8:8", "const:4:8"]]
- 00bbc2e8 ["CALLIND", null, ["register:0:8"]]
+ 00bbfc24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bbfc24 ["INT_ADD", "register:40f0:8", ["const:bbfc24:8", "const:4:8"]]
+ 00bbfc24 ["CALLIND", null, ["register:0:8"]]
- 00bbc2e8 bytes 20013fd6
+ 00bbfc24 bytes 20013fd6
- 00bbc308 ["INT_ADD", "register:40f0:8", ["const:bbc308:8", "const:4:8"]]
- 00bbc308 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bbfc44 ["INT_ADD", "register:40f0:8", ["const:bbfc44:8", "const:4:8"]]
+ 00bbfc44 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bbc308 bytes 327f0294
+ 00bbfc44 bytes 2b7f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75f43b7c9f3f1086ba9cf6b38640f2a0"></a>

### [`00bbc36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md) → [`00bbfca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfca8.md) _ZN8firebase9messaging9TerminateEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e770.md) · 呼出先 23件 [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 1件 [`00c62090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62090.md) · 呼出先 23件 [`00bbf7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbf7a0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.50% / 新版 74.50%

CFGの説明率　旧版 64.00% / 新版 63.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 8件, `store_destination` 2件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 7件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 3件, `call_argument_candidate` 2件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbfcf8",
      "incomplete_value": true,
      "site": "00bbfcf8",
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
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc3bc",
      "incomplete_value": true,
      "site": "00bbc3bc",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc4d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc4f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbfcc4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfcd0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfcdc",
      "PARAM",
      [
        "storage",
        "0030e841",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbfcc4",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfcd0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbfcdc",
      "PARAM",
      [
        "storage",
        "0030fd99",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc3bc) · [`00bbc478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc478) · [`00bbc4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc4c0)
- 新版 [`00bbfcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfca8.md#insn-00bbfcf8) · [`00bbfdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfca8.md#insn-00bbfdb4) · [`00bbfdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfca8.md#insn-00bbfdfc)

~~~diff
- 00bbc3bc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:6a0:8"]]
- 00bbc3bc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bbc3bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bbfcf8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:510:8"]]
+ 00bbfcf8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bbfcf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bbc3bc bytes bf5203f9
+ 00bbfcf8 bytes bf8a02f9
- 00bbc478 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bbc478 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
+ 00bbfdb4 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bbfdb4 ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00bbc478 bytes 400000b4
+ 00bbfdb4 bytes 400000b4
- 00bbc4c0 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00bbc4c0 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
+ 00bbfdfc ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00bbfdfc ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00bbc4c0 bytes b40000b4
+ 00bbfdfc bytes b40000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43a75b64274b04e5ca9784cdffd17d6c"></a>

### [`00bbc6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md) → [`00bc001c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc001c.md) _ZN8firebase9messaging9SubscribeEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00bc02ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc02ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, store_condition, unresolved_call_alignment

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 24.00% / 新版 20.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc0050",
      "incomplete_value": true,
      "site": "00bc0050",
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
      "definition_site": "00bbc714",
      "incomplete_value": true,
      "site": "00bbc714",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc013c",
      "incomplete_value": true,
      "site": "00bc013c",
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
      "definition_site": "00bbc800",
      "incomplete_value": true,
      "site": "00bbc800",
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc0060",
      "incomplete_value": true,
      "site": "00bc0064",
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
                "const:520:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc724",
      "incomplete_value": true,
      "site": "00bbc728",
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
                "const:6b0:8"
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
      "00bc004c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0058",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc009c",
      "READ",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc004c",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0058",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc009c",
      "READ",
      [
        "storage",
        "011565b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc714) · [`00bbc728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc728) · [`00bbc744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc744)
- 新版 [`00bc0050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc001c.md#insn-00bc0050) · [`00bc0064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc001c.md#insn-00bc0064) · [`00bc0080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc001c.md#insn-00bc0080)

~~~diff
- 00bbc714 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbc714 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc0050 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00bc0050 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bbc714 bytes 490300b4
+ 00bc0050 bytes 490300b4
- 00bbc728 ["INT_ADD", "register:40f0:8", ["const:bbc728:8", "const:4:8"]]
- 00bbc728 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc0064 ["INT_ADD", "register:40f0:8", ["const:bc0064:8", "const:4:8"]]
+ 00bc0064 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbc728 bytes 827d0294
+ 00bc0064 bytes 7b7d0294
- 00bbc744 ["INT_ADD", "register:40f0:8", ["const:bbc744:8", "const:4:8"]]
- 00bbc744 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00bc0080 ["INT_ADD", "register:40f0:8", ["const:bc0080:8", "const:4:8"]]
+ 00bc0080 ["CALL", null, ["callee:00c5fa90:8"]]
- 00bbc744 bytes 8b7e0294
+ 00bc0080 bytes 847e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c6ad47cf5936ec6c17d21262f6bf39d"></a>

### [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) → [`00bc02ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc02ec.md) FUN_00bc02ec

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bbc6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md) [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00bc001c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc001c.md) [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc20b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc20b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.68% / 新版 84.68%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc9c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc9c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbc9e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbc9c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbc9dc",
      "PARAM",
      [
        "storage",
        "002ae3b7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bbc9e4",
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
      "00bc02fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc0318",
      "PARAM",
      [
        "storage",
        "002af06e",
        null,
        "string"
      ]
    ],
    [
      "00bc0320",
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

- 旧版 [`00bbc9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbc9c0) · [`00bbc9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbc9e4) · [`00bbc9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbc9e8)
- 新版 [`00bc0324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc02ec.md#insn-00bc0324)

~~~diff
- 00bbc9c0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bbc9c0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bbc9c0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00bbc9c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbc9c0 bytes fd7b07a9
- 00bbc9e4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00bbc9e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bbc9e4 bytes e81f00f9
- 00bbc9e8 ["INT_ADD", "register:40f0:8", ["const:bbc9e8:8", "const:4:8"]]
- 00bbc9e8 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00bc0324 ["INT_ADD", "register:40f0:8", ["const:bc0324:8", "const:4:8"]]
+ 00bc0324 ["CALL", null, ["callee:00c5fd80:8"]]
- 00bbc9e8 bytes 9e7e0294
+ 00bc0324 bytes 977e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe9865b336778a2165b64b45b1f8d3e9"></a>

### [`00bbcbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md) → [`00bc04e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc04e8.md) _ZN8firebase9messaging19SubscribeLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc0504",
      "incomplete_value": true,
      "site": "00bc0504",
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
      "definition_site": "00bbcbc8",
      "incomplete_value": true,
      "site": "00bbcbc8",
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
      "definition_site": "00bc0558",
      "incomplete_value": false,
      "site": "00bc055c",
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
            "const:567:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcc1c",
      "incomplete_value": false,
      "site": "00bbcc20",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bbcbc8"
      ],
      [
        "FALL_THROUGH",
        "00bc0504"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc0504",
      "incomplete_value": true,
      "site": "00bc0538",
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
      "definition_site": "00bbcbc8",
      "incomplete_value": true,
      "site": "00bbcbfc",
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
    "ordinal": 6,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc04fc",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0558",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc04fc",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0558",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcc20) · [`00bbcbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcbbc) · [`00bbcbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcbc0)
- 新版 [`00bc055c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc04e8.md#insn-00bc055c) · [`00bc04f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc04e8.md#insn-00bc04f8) · [`00bc04fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc04e8.md#insn-00bc04fc)

~~~diff
- 00bbcc20 ["INT_ADD", "register:40f0:8", ["const:bbcc20:8", "const:4:8"]]
- 00bbcc20 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc055c ["INT_ADD", "register:40f0:8", ["const:bc055c:8", "const:4:8"]]
+ 00bc055c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbcc20 bytes c47d0294
+ 00bc055c bytes bd7d0294
- 00bbcbbc ["COPY", "register:4048:8", ["const:1127000:8"]]
+ 00bc04f8 ["COPY", "register:4048:8", ["const:1156000:8"]]
- 00bbcbbc bytes 492b00f0
+ 00bc04f8 bytes a92c00d0
- 00bbcbc0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
- 00bbcbc0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc04fc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:510:8"]]
+ 00bc04fc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbcbc0 bytes 295143f9
+ 00bc04fc bytes 298942f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de7a47d3873dd1673736d5734bf056b4"></a>

### [`00bbcc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md) → [`00bc05c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc05c0.md) _ZN8firebase9messaging11UnsubscribeEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00bc0890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 89.13% / 新版 89.13%

CFGの説明率　旧版 31.03% / 新版 32.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbcc98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbcc98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbccac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbcc98",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbccac",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00bc05f0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc05d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc05e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00bc05f0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbcc98) · [`00bbccac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbccac) · [`00bbccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbccb8)
- 新版 [`00bc05f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc05c0.md#insn-00bc05f4)

~~~diff
- 00bbcc98 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bbcc98 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bbcc98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00bbcc98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbcc98 bytes fd7b0aa9
- 00bbccac ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bbccac ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffb8:8"]]
- 00bbccac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bbccac bytes a9831bf8
- 00bbccb8 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbccb8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bc05f4 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00bc05f4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bbccb8 bytes 490300b4
+ 00bc05f4 bytes 490300b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43c7ce0b9de87df5ba737c24b7d7769c"></a>

### [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) → [`00bc0890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md) FUN_00bc0890

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bbcc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md) [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00bc05c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc05c0.md) [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc20b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc20b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 21.43% / 新版 21.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc08bc",
      "incomplete_value": false,
      "site": "00bc08c8",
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
            "const:8e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcf80",
      "incomplete_value": false,
      "site": "00bbcf8c",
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
            "const:c1d:8"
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
      "definition_site": "00bc08d0",
      "incomplete_value": true,
      "site": "00bc08d4",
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
                "const:510:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcf94",
      "incomplete_value": true,
      "site": "00bbcf98",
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
                "const:6a0:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc08f4",
      "incomplete_value": true,
      "site": "00bc0908",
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
                "const:548:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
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
      "unmatched:00bbcf80",
      "PARAM",
      [
        "storage",
        "002c0c1d",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bbcf94",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbcfb8",
      "READ",
      [
        "storage",
        "011276d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc08bc",
      "PARAM",
      [
        "storage",
        "002c18e9",
        null,
        "string"
      ]
    ],
    [
      "00bc08d0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc08f4",
      "READ",
      [
        "storage",
        "01156548",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbcf8c) · [`00bbcf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbcf98) · [`00bbcfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbcfcc)
- 新版 [`00bc08c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md#insn-00bc08c8) · [`00bc08d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md#insn-00bc08d4) · [`00bc0908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md#insn-00bc0908)

~~~diff
- 00bbcf8c ["INT_ADD", "register:40f0:8", ["const:bbcf8c:8", "const:4:8"]]
- 00bbcf8c ["CALL", null, ["callee:00c5fd80:8"]]
+ 00bc08c8 ["INT_ADD", "register:40f0:8", ["const:bc08c8:8", "const:4:8"]]
+ 00bc08c8 ["CALL", null, ["callee:00c5fd80:8"]]
- 00bbcf8c bytes 357d0294
+ 00bc08c8 bytes 2e7d0294
- 00bbcf98 ["INT_ADD", "register:40f0:8", ["const:bbcf98:8", "const:4:8"]]
- 00bbcf98 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00bc08d4 ["INT_ADD", "register:40f0:8", ["const:bc08d4:8", "const:4:8"]]
+ 00bc08d4 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bbcf98 bytes 067d0294
+ 00bc08d4 bytes ff7c0294
- 00bbcfcc ["INT_ADD", "register:40f0:8", ["const:bbcfcc:8", "const:4:8"]]
- 00bbcfcc ["CALL", null, ["callee:00499dd4:8"]]
+ 00bc0908 ["INT_ADD", "register:40f0:8", ["const:bc0908:8", "const:4:8"]]
+ 00bc0908 ["CALL", null, ["callee:00499dd4:8"]]
- 00bbcfcc bytes f66ae397
+ 00bc0908 bytes 3365e397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07033da1b79bce193967d8f6557d81ea"></a>

### [`00bbd150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md) → [`00bc0a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0a8c.md) _ZN8firebase9messaging21UnsubscribeLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 16.67% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd150"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd150"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd154"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbd150",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd154",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd158",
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
      "00bc0a8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bc0a90",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc0a94",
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

- 旧版 [`00bbd150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd150) · [`00bbd154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd154) · [`00bbd158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd158)

~~~diff
- 00bbd150 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bbd150 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bbd150 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bbd150 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bbd150 bytes f657bda9
- 00bbd154 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bbd154 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bbd154 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bbd154 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd154 bytes f44f01a9
- 00bbd158 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bbd158 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bbd158 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bbd158 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd158 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bc2677ff8bbf32fad5bef084af26b2a"></a>

### [`00bbd228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md) → [`00bc0b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0b64.md) _ZN8firebase9messaging38DeliveryMetricsExportToBigQueryEnabledEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd238"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc0b74"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd23c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc0b70",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd238",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc0ba0"
      ]
    ],
    [
      "unmatched:00bbd23c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fcd0"
      ]
    ]
  ],
  "added": [
    [
      "00bc0b70",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0b74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc0ba0"
      ]
    ],
    [
      "00bc0b78",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fcd0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd238) · [`00bbd23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd23c) · [`00bbd250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd250)
- 新版 [`00bc0b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0b64.md#insn-00bc0b8c)

~~~diff
- 00bbd238 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bbd238 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bbd238 bytes 600100b4
- 00bbd23c ["INT_ADD", "register:40f0:8", ["const:bbd23c:8", "const:4:8"]]
- 00bbd23c ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bbd23c bytes 5d7c0294
- 00bbd250 ["INT_ADD", "register:40f0:8", ["const:bbd250:8", "const:4:8"]]
- 00bbd250 ["CALL", null, ["callee:00499fe8:8"]]
+ 00bc0b8c ["INT_ADD", "register:40f0:8", ["const:bc0b8c:8", "const:4:8"]]
+ 00bc0b8c ["CALL", null, ["callee:00499fe8:8"]]
- 00bbd250 bytes da6ae397
+ 00bc0b8c bytes 1765e397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f94d09325786033c24f46d857095fcfd"></a>

### [`00bbd27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd27c.md) → [`00bc0bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0bb8.md) _ZN8firebase9messaging34SetDeliveryMetricsExportToBigQueryEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_value, cfg_edge_inventory, constant, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_destination

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc0c0c",
      "incomplete_value": false,
      "site": "00bc0c0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1156000:8"
          ],
          [
            "leaf",
            "const:5b4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd2d0",
      "incomplete_value": false,
      "site": "00bbd2d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:744:8"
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
      "definition_site": "00bc0bd0",
      "incomplete_value": true,
      "site": "00bc0bd0",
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
      "definition_site": "00bbd294",
      "incomplete_value": true,
      "site": "00bbd294",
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
    "guard": [
      [
        "CONDITIONAL_JUMP",
        "00bbd294"
      ],
      [
        "CONDITIONAL_JUMP",
        "00bc0bd0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc0bd0",
      "incomplete_value": true,
      "site": "00bc0c0c",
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
      "definition_site": "00bbd294",
      "incomplete_value": true,
      "site": "00bbd2d0",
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
      "00bc0bc8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd2a8",
      "READ",
      [
        "storage",
        "011276d8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd2ac",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc0bc8",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0be4",
      "READ",
      [
        "storage",
        "01156548",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0be8",
      "READ",
      [
        "storage",
        "01156498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd27c.md#insn-00bbd2d0) · [`00bbd288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd27c.md#insn-00bbd288) · [`00bbd28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd27c.md#insn-00bbd28c)
- 新版 [`00bc0c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0bb8.md#insn-00bc0c0c) · [`00bc0bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0bb8.md#insn-00bc0bc4) · [`00bc0bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0bb8.md#insn-00bc0bc8)

~~~diff
- 00bbd2d0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:744:8"]]
- 00bbd2d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00bc0c0c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:5b4:8"]]
+ 00bc0c0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00bbd2d0 bytes 284507b9
+ 00bc0c0c bytes 28b505b9
- 00bbd288 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bc0bc4 ["COPY", "register:4040:8", ["const:1156000:8"]]
- 00bbd288 bytes 482b00d0
+ 00bc0bc4 bytes a82c00d0
- 00bbd28c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6a0:8"]]
- 00bbd28c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc0bc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:510:8"]]
+ 00bc0bc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbd28c bytes 085143f9
+ 00bc0bc8 bytes 088942f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14520de5e07a3b13bcdc0ada88f4557b"></a>

### [`00bbd2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md) → [`00bc0c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0c24.md) _ZN8firebase9messaging27IsRegistrationOnInitEnabledEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 42.86% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc0c38",
      "incomplete_value": true,
      "site": "00bc0c38",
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
      "definition_site": "00bbd2fc",
      "incomplete_value": true,
      "site": "00bbd2fc",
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
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd31c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc0c58"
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
      "00bc0c34",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd304",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bbd308",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f8f0"
      ]
    ]
  ],
  "added": [
    [
      "00bc0c34",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc0c40",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ],
    [
      "00bc0c44",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f8f0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd2fc) · [`00bbd308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd308) · [`00bbd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd314)
- 新版 [`00bc0c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0c24.md#insn-00bc0c38)

~~~diff
- 00bbd2fc ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bbd2fc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc0c38 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bc0c38 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bbd2fc bytes 200100b5
+ 00bc0c38 bytes 200100b5
- 00bbd308 ["INT_ADD", "register:40f0:8", ["const:bbd308:8", "const:4:8"]]
- 00bbd308 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bbd308 bytes 327b0294
- 00bbd314 ["INT_ADD", "register:40f0:8", ["const:bbd314:8", "const:4:8"]]
- 00bbd314 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbd314 bytes 077c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dea95ff8acfcbd5bf7a44e43368d048f"></a>

### [`00bbd354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md) → [`00bc0c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0c90.md) _ZN8firebase9messaging8RegisterEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc0ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0ef8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.34% / 新版 80.34%

CFGの説明率　旧版 23.53% / 新版 8.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 9件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd358"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd358"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd35c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbd358",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd35c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd360",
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
      "00bc0c94",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bc0c98",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bc0c9c",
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

- 旧版 [`00bbd358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd358) · [`00bbd35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd35c) · [`00bbd360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd360)

~~~diff
- 00bbd358 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bbd358 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bbd358 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00bbd358 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd358 bytes f85f05a9
- 00bbd35c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bbd35c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bbd35c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00bbd35c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd35c bytes f65706a9
- 00bbd360 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bbd360 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bbd360 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00bbd360 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd360 bytes f44f07a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a66c7743f169994a653ba0f2d6732e8"></a>

### [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) → [`00bc0ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0ef8.md) FUN_00bc0ef8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00bbd354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md) [`00bbd7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md) [`00bbe128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md) · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md)
- 新版 呼出元 3件 [`00bc0c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0c90.md) [`00bc10e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc10e8.md) [`00bc1a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1a64.md) · 呼出先 8件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 15.38% / 新版 11.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd5c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd5c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd5c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbd5c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd5c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbd5c8",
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
      "00bc0efc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bc0f00",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bc0f04",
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

- 旧版 [`00bbd5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd5c0) · [`00bbd5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd5c4) · [`00bbd5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd5c8)

~~~diff
- 00bbd5c0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00bbd5c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00bbd5c0 bytes f71300f9
- 00bbd5c4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bbd5c4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bbd5c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bbd5c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd5c4 bytes f65703a9
- 00bbd5c8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bbd5c8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bbd5c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bbd5c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbd5c8 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c55341e245e97a8c845069058eb393c"></a>

### [`00bbd6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md) → [`00bc1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1010.md) _ZN8firebase9messaging18RegisterLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc102c",
      "incomplete_value": true,
      "site": "00bc102c",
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
      "definition_site": "00bbd6f0",
      "incomplete_value": true,
      "site": "00bbd6f0",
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
      "definition_site": "00bc103c",
      "incomplete_value": true,
      "site": "00bc1040",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd700",
      "incomplete_value": true,
      "site": "00bbd704",
      "value": [
        "live",
        "register:40a8:8"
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
      "definition_site": "00bbd728",
      "incomplete_value": true,
      "site": "00bbd72c",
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
      "00bc1024",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd744",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc1024",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1080",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd704) · [`00bbd72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd72c) · [`00bbd748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd748)
- 新版 [`00bc1040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1010.md#insn-00bc1040) · [`00bc1068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1010.md#insn-00bc1068) · [`00bc1084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1010.md#insn-00bc1084)

~~~diff
- 00bbd704 ["INT_ADD", "register:40f0:8", ["const:bbd704:8", "const:4:8"]]
- 00bbd704 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc1040 ["INT_ADD", "register:40f0:8", ["const:bc1040:8", "const:4:8"]]
+ 00bc1040 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbd704 bytes 8b790294
+ 00bc1040 bytes 84790294
- 00bbd72c ["INT_ADD", "register:40f0:8", ["const:bbd72c:8", "const:4:8"]]
- 00bbd72c ["CALL", null, ["callee:00c5fa60:8"]]
+ 00bc1068 ["INT_ADD", "register:40f0:8", ["const:bc1068:8", "const:4:8"]]
+ 00bc1068 ["CALL", null, ["callee:00c5fa60:8"]]
- 00bbd72c bytes 857a0294
+ 00bc1068 bytes 7e7a0294
- 00bbd748 ["INT_ADD", "register:40f0:8", ["const:bbd748:8", "const:4:8"]]
- 00bbd748 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc1084 ["INT_ADD", "register:40f0:8", ["const:bc1084:8", "const:4:8"]]
+ 00bc1084 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbd748 bytes fa7a0294
+ 00bc1084 bytes f37a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2446927e12797d43a4fe063b51218d0b"></a>

### [`00bbd7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md) → [`00bc10e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc10e8.md) _ZN8firebase9messaging10UnregisterEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc0ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0ef8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 85.47% / 新版 85.47%

CFGの説明率　旧版 25.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbd7dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc1118"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc1124",
      "incomplete_value": true,
      "site": "00bc1128",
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
                "const:520:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd7e8",
      "incomplete_value": true,
      "site": "00bbd7ec",
      "value": [
        "live",
        "register:4098:8"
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
      "unmatched:00bbd7d8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbd7dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc11e8"
      ]
    ],
    [
      "unmatched:00bbd7e4",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc1114",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1118",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc11e8"
      ]
    ],
    [
      "00bc1120",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd7dc) · [`00bbd7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd7ec) · [`00bbd824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd824)
- 新版 [`00bc1128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc10e8.md#insn-00bc1128)

~~~diff
- 00bbd7dc ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbd7dc ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bbd7dc bytes 890600b4
- 00bbd7ec ["INT_ADD", "register:40f0:8", ["const:bbd7ec:8", "const:4:8"]]
- 00bbd7ec ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc1128 ["INT_ADD", "register:40f0:8", ["const:bc1128:8", "const:4:8"]]
+ 00bc1128 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbd7ec bytes 51790294
+ 00bc1128 bytes 4a790294
- 00bbd824 ["INT_ADD", "register:40f0:8", ["const:bbd824:8", "const:4:8"]]
- 00bbd824 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bbd824 bytes e37a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6eeaeb28aaf49c4785de1dcbb881c14a"></a>

### [`00bbda14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbda14.md) → [`00bc1350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1350.md) _ZN8firebase9messaging20UnregisterLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 80.95% / 新版 80.95%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbda30"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc136c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbda34"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc1364",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbda30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc13bc"
      ]
    ],
    [
      "unmatched:00bbda34",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c61ec0"
      ]
    ]
  ],
  "added": [
    [
      "00bc1364",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc136c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc13bc"
      ]
    ],
    [
      "00bc1370",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c61ec0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbda30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbda14.md#insn-00bbda30) · [`00bbda34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbda14.md#insn-00bbda34) · [`00bbda44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbda14.md#insn-00bbda44)
- 新版 [`00bc1380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1350.md#insn-00bc1380)

~~~diff
- 00bbda30 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbda30 ["CBRANCH", null, ["local:b22:8", "tmp:0:1"]]
- 00bbda30 bytes 890200b4
- 00bbda34 ["INT_ADD", "register:40f0:8", ["const:bbda34:8", "const:4:8"]]
- 00bbda34 ["CALL", null, ["callee:00c61ec0:8"]]
- 00bbda34 bytes db820294
- 00bbda44 ["INT_ADD", "register:40f0:8", ["const:bbda44:8", "const:4:8"]]
- 00bbda44 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc1380 ["INT_ADD", "register:40f0:8", ["const:bc1380:8", "const:4:8"]]
+ 00bc1380 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbda44 bytes bb780294
+ 00bc1380 bytes b4780294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fd94cbef9042a2059a65f88c2d69ad8"></a>

### [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) → [`00bc1428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1428.md) _ZN8firebase9messaging8GetTokenEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8f0.md) · 呼出先 22件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b452cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md) [`00bbddc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62210.md) · 呼出先 22件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00b48c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48c08.md) [`00bc1704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1704.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 79.41% / 新版 79.41%

CFGの説明率　旧版 16.67% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `store_condition` 4件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbdb00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbdb00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbdb18"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbdb00",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbdb18",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbdb1c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc143c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc1454",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00bc1458",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbdb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb00) · [`00bbdb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb18) · [`00bbdb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb20)

~~~diff
- 00bbdb00 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bbdb00 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bbdb00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00bbdb00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbdb00 bytes fd7b0aa9
- 00bbdb18 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bbdb18 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffb8:8"]]
- 00bbdb18 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bbdb18 bytes a9831bf8
- 00bbdb20 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbdb20 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00bbdb20 bytes 090800b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dbe24721433d633f90044cc1d199fe9"></a>

### [`00bbddc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md) → [`00bc1704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1704.md) FUN_00bc1704

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) · 呼出先 15件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00bc1428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1428.md) · 呼出先 15件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.27% / 新版 95.27%

CFGの説明率　旧版 89.58% / 新版 86.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbdf40"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc187c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc1738",
      "incomplete_value": false,
      "site": "00bc1750",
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
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbddfc",
      "incomplete_value": false,
      "site": "00bbde14",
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
            "const:3ce:8"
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
      "00bc1738",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc17b8",
      "PARAM",
      [
        "storage",
        "011275c0",
        null,
        null
      ]
    ],
    [
      "00bc180c",
      "PARAM",
      [
        "storage",
        "002ac17b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc1738",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc17b8",
      "PARAM",
      [
        "storage",
        "01156430",
        null,
        null
      ]
    ],
    [
      "00bc180c",
      "PARAM",
      [
        "storage",
        "002acdfb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbde14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbde14) · [`00bbde80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbde80) · [`00bbded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbded4)
- 新版 [`00bc1750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1704.md#insn-00bc1750) · [`00bc17bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1704.md#insn-00bc17bc) · [`00bc1810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1704.md#insn-00bc1810)

~~~diff
- 00bbde14 ["INT_ADD", "register:40f0:8", ["const:bbde14:8", "const:4:8"]]
- 00bbde14 ["CALL", null, ["callee:00c60210:8"]]
+ 00bc1750 ["INT_ADD", "register:40f0:8", ["const:bc1750:8", "const:4:8"]]
+ 00bc1750 ["CALL", null, ["callee:00c60210:8"]]
- 00bbde14 bytes b77a0294
+ 00bc1750 bytes b07a0294
- 00bbde80 ["INT_ADD", "register:40f0:8", ["const:bbde80:8", "const:4:8"]]
- 00bbde80 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc17bc ["INT_ADD", "register:40f0:8", ["const:bc17bc:8", "const:4:8"]]
+ 00bc17bc ["CALL", null, ["callee:00c5f650:8"]]
- 00bbde80 bytes ac770294
+ 00bc17bc bytes a5770294
- 00bbded4 ["INT_ADD", "register:40f0:8", ["const:bbded4:8", "const:4:8"]]
- 00bbded4 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00bc1810 ["INT_ADD", "register:40f0:8", ["const:bc1810:8", "const:4:8"]]
+ 00bc1810 ["CALL", null, ["callee:00c5fa30:8"]]
- 00bbded4 bytes 8f780294
+ 00bc1810 bytes 88780294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bed1edf5e6c588c454930234815b18b9"></a>

### [`00bbe050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe050.md) → [`00bc198c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc198c.md) _ZN8firebase9messaging18GetTokenLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 12.50% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc19a8",
      "incomplete_value": true,
      "site": "00bc19a8",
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
      "definition_site": "00bbe06c",
      "incomplete_value": true,
      "site": "00bbe06c",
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
    "new": null,
    "old": {
      "definition_site": "00bbe090",
      "incomplete_value": true,
      "site": "00bbe098",
      "value": [
        "live",
        "register:4098:8"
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
      "definition_site": "00bbe094",
      "incomplete_value": false,
      "site": "00bbe098",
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
      "00bc19a0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe0c0",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc19a0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc19fc",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe050.md#insn-00bbe06c) · [`00bbe098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe050.md#insn-00bbe098) · [`00bbe0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe050.md#insn-00bbe0c4)
- 新版 [`00bc19a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc198c.md#insn-00bc19a8) · [`00bc19d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc198c.md#insn-00bc19d4) · [`00bc1a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc198c.md#insn-00bc1a00)

~~~diff
- 00bbe06c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbe06c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bc19a8 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00bc19a8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bbe06c bytes 890200b4
+ 00bc19a8 bytes 890200b4
- 00bbe098 ["INT_ADD", "register:40f0:8", ["const:bbe098:8", "const:4:8"]]
- 00bbe098 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bc19d4 ["INT_ADD", "register:40f0:8", ["const:bc19d4:8", "const:4:8"]]
+ 00bc19d4 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bbe098 bytes c2770294
+ 00bc19d4 bytes bb770294
- 00bbe0c4 ["INT_ADD", "register:40f0:8", ["const:bbe0c4:8", "const:4:8"]]
- 00bbe0c4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc1a00 ["INT_ADD", "register:40f0:8", ["const:bc1a00:8", "const:4:8"]]
+ 00bc1a00 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbe0c4 bytes 9b780294
+ 00bc1a00 bytes 94780294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc0665755db4a8cc50242800004ddf24"></a>

### [`00bbe128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md) → [`00bc1a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1a64.md) _ZN8firebase9messaging11DeleteTokenEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc0ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0ef8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 86.32% / 新版 86.32%

CFGの説明率　旧版 50.00% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe158"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc1a94"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc1aa0",
      "incomplete_value": true,
      "site": "00bc1aa4",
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
                "const:520:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe164",
      "incomplete_value": true,
      "site": "00bbe168",
      "value": [
        "live",
        "register:4098:8"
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
      "unmatched:00bbe154",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe158",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc1b64"
      ]
    ],
    [
      "unmatched:00bbe160",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc1a90",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1a94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc1b64"
      ]
    ],
    [
      "00bc1a9c",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe158) · [`00bbe168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe168) · [`00bbe1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe1a0)
- 新版 [`00bc1aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1a64.md#insn-00bc1aa4)

~~~diff
- 00bbe158 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbe158 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bbe158 bytes 890600b4
- 00bbe168 ["INT_ADD", "register:40f0:8", ["const:bbe168:8", "const:4:8"]]
- 00bbe168 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc1aa4 ["INT_ADD", "register:40f0:8", ["const:bc1aa4:8", "const:4:8"]]
+ 00bc1aa4 ["CALL", null, ["callee:00c5f650:8"]]
- 00bbe168 bytes f2760294
+ 00bc1aa4 bytes eb760294
- 00bbe1a0 ["INT_ADD", "register:40f0:8", ["const:bbe1a0:8", "const:4:8"]]
- 00bbe1a0 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bbe1a0 bytes 84780294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac810738699308c3a8a390629f126862"></a>

### [`00bbe390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md) → [`00bc1ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1ccc.md) _ZN8firebase9messaging21DeleteTokenLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe3ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc1ce8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc1d20",
      "incomplete_value": true,
      "site": "00bc1d24",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": {
      "definition_site": "00bbe3e4",
      "incomplete_value": true,
      "site": "00bbe3e8",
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
      "unmatched:00bbe3a4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe3ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc1d38"
      ]
    ],
    [
      "unmatched:00bbe400",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc1ce0",
      "READ",
      [
        "storage",
        "01156510",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1ce8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc1d38"
      ]
    ],
    [
      "00bc1d3c",
      "PARAM",
      [
        "storage",
        "002a3567",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe3ac) · [`00bbe3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe3e8) · [`00bbe404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe404)
- 新版 [`00bc1d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1ccc.md#insn-00bc1d24) · [`00bc1d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1ccc.md#insn-00bc1d40)

~~~diff
- 00bbe3ac ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bbe3ac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bbe3ac bytes 890200b4
- 00bbe3e8 ["INT_ADD", "register:40f0:8", ["const:bbe3e8:8", "const:4:8"]]
- 00bbe3e8 ["CALL", null, ["callee:00c5fa60:8"]]
+ 00bc1d24 ["INT_ADD", "register:40f0:8", ["const:bc1d24:8", "const:4:8"]]
+ 00bc1d24 ["CALL", null, ["callee:00c5fa60:8"]]
- 00bbe3e8 bytes 56770294
+ 00bc1d24 bytes 4f770294
- 00bbe404 ["INT_ADD", "register:40f0:8", ["const:bbe404:8", "const:4:8"]]
- 00bbe404 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc1d40 ["INT_ADD", "register:40f0:8", ["const:bc1d40:8", "const:4:8"]]
+ 00bc1d40 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bbe404 bytes cb770294
+ 00bc1d40 bytes c4770294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-190de02b8d60a063eb18fffbabe5e3c8"></a>

### [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md) → [`00bc1da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da8.md) FUN_00bc1da8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6e0.md)
- 新版 呼出元 1件 [`00bbe664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe664.md) · 呼出先 4件 [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c62000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62000.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe498"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc1dd4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc1dc0",
      "incomplete_value": true,
      "site": "00bc1dc0",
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
      "definition_site": "00bbe484",
      "incomplete_value": true,
      "site": "00bbe484",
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
      "00bc1db8",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe498",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc1db8",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1dd4",
      "WRITE",
      [
        "storage",
        "011565b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md#insn-00bbe484) · [`00bbe498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md#insn-00bbe498)
- 新版 [`00bc1dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da8.md#insn-00bc1dc0) · [`00bc1dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da8.md#insn-00bc1dd4)

~~~diff
- 00bbe484 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00bbe484 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc1dc0 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00bc1dc0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bbe484 bytes 340100b4
+ 00bc1dc0 bytes 340100b4
- 00bbe498 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe498 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
- 00bbe498 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe498 bytes 09211d39
+ 00bc1dd4 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bc1dd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:5b8:8"]]
+ 00bc1dd4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc1dd4 bytes 09e11639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4ee0a2c3e92e7dc51490aac508b88d0"></a>

### [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) → [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) FUN_00bc1e10

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md) [`00bbe61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md) [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) · 呼出先 4件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 3件 [`00bc1da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1da8.md) [`00bc1f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1f58.md) [`00bc1fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fe8.md) · 呼出先 4件 [`00bc02ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc02ec.md) [`00bc0890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 43.90% / 新版 43.90%

CFGの説明率　旧版 13.04% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 4件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc1e28",
      "incomplete_value": true,
      "site": "00bc1e28",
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
      "definition_site": "00bbe4ec",
      "incomplete_value": true,
      "site": "00bbe4ec",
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
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe520"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe528"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc1e24",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1e38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bbe524"
      ]
    ],
    [
      "unmatched:00bbe510",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc1e24",
      "READ",
      [
        "storage",
        "01156528",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1e38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc1e60"
      ]
    ],
    [
      "00bc1e4c",
      "READ",
      [
        "storage",
        "01156528",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe4ec) · [`00bbe520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe520) · [`00bbe528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe528)
- 新版 [`00bc1e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md#insn-00bc1e28)

~~~diff
- 00bbe4ec ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00bbe4ec ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
+ 00bc1e28 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00bc1e28 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00bbe4ec bytes 740400b4
+ 00bc1e28 bytes 740400b4
- 00bbe520 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 00bbe520 bytes a0000054
- 00bbe528 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00bbe528 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00bbe528 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00bbe528 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 00bbe528 bytes e8fe0736
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e89d467412843a3185005e64be202ca6"></a>

### [`00bbe61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md) → [`00bc1f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1f58.md) FUN_00bc1f58

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6f0.md)
- 新版 呼出元 1件 [`00bbe664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe664.md) · 呼出先 4件 [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c62010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62010.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc1f84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc1f70",
      "incomplete_value": true,
      "site": "00bc1f70",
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
      "definition_site": "00bbe634",
      "incomplete_value": true,
      "site": "00bbe634",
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
      "00bc1f68",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe648",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc1f68",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc1f84",
      "WRITE",
      [
        "storage",
        "011565b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md#insn-00bbe634) · [`00bbe648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md#insn-00bbe648)
- 新版 [`00bc1f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1f58.md#insn-00bc1f70) · [`00bc1f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1f58.md#insn-00bc1f84)

~~~diff
- 00bbe634 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00bbe634 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc1f70 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00bc1f70 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bbe634 bytes 340100b4
+ 00bc1f70 bytes 340100b4
- 00bbe648 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe648 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
- 00bbe648 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe648 bytes 09211d39
+ 00bc1f84 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bc1f84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:5b8:8"]]
+ 00bc1f84 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc1f84 bytes 09e11639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e561775101d7a43db9270c174825b1e"></a>

### [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) → [`00bc1fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fe8.md) FUN_00bc1fe8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6e0.md)
- 新版 呼出元 1件 [`00bbfba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbf/00bbfba0.md) · 呼出先 4件 [`00bc1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1e10.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c62000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62000.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 75.00% / 新版 81.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe6d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc2014"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc2000",
      "incomplete_value": true,
      "site": "00bc2000",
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
      "definition_site": "00bbe6c4",
      "incomplete_value": true,
      "site": "00bbe6c4",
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
      "00bc1ff8",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bbe6d8",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc1ff8",
      "READ",
      [
        "storage",
        "01156520",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2014",
      "WRITE",
      [
        "storage",
        "011565b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md#insn-00bbe6c4) · [`00bbe6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md#insn-00bbe6d8)
- 新版 [`00bc2000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fe8.md#insn-00bc2000) · [`00bc2014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1fe8.md#insn-00bc2014)

~~~diff
- 00bbe6c4 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00bbe6c4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc2000 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00bc2000 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bbe6c4 bytes 340100b4
+ 00bc2000 bytes 340100b4
- 00bbe6d8 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe6d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
- 00bbe6d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe6d8 bytes 09211d39
+ 00bc2014 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bc2014 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:5b8:8"]]
+ 00bc2014 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc2014 bytes 09e11639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-962d64ffb1be06b3208eab5c4bb8fdbd"></a>

### [`00bbe830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md) → [`00bc216c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc216c.md) _ZNSt6__ndk16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase16SafeFutureHandleIvEEEENS5_ISB_EEE21__push

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e900.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf90.md)
- 新版 呼出元 1件 [`00c62220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62220.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md) [`00c608b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608b0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 42.42% / 新版 53.85%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe91c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe920"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe924"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbe96c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc22c8"
      ]
    ],
    [
      "unmatched:00bbe9b8",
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
      "00bc22a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc22c8"
      ]
    ],
    [
      "00bc22f4",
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

- 旧版 [`00bbe91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe91c) · [`00bbe920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe920) · [`00bbe924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe924)

~~~diff
- 00bbe91c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bbe91c ["INT_ADD", "tmp:1:8", ["register:4050:8", "const:ffffffffffffffe8:8"]]
- 00bbe91c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bbe91c bytes 49811ef8
- 00bbe920 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:ffffffffffffffd8:8"]]
- 00bbe920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bbe920 bytes 40819d3c
- 00bbe924 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bbe924 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bbe924 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00bbe924 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00bbe924 bytes 1f7d3ea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7da0376424ffb2aa3341a5b55434dcdd"></a>

### [`00bbe9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md) → [`00bc2310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc2310.md) _INIT_286

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b6a160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a160.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 62.07% / 新版 62.07%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 5件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe9d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe9d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe9d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbe9d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbe9d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbe9dc",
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
      "00bc2310",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bc2314",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc2318",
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

- 旧版 [`00bbe9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbe9d4) · [`00bbe9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbe9d8) · [`00bbe9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbe9dc)

~~~diff
- 00bbe9d4 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bbe9d4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bbe9d4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bbe9d4 bytes f50f1df8
- 00bbe9d8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bbe9d8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bbe9d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bbe9d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbe9d8 bytes f44f01a9
- 00bbe9dc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bbe9dc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bbe9dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bbe9dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbe9dc bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f50e03b627f9faabe78f11c26880cc03"></a>

### [`00bbed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbed60.md) → [`00bc269c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc269c.md) _ZNK8firebase9messaging8internal13MessageReader14ConsumeMessageEPKN3com6google8firebase9messaging3cpp17SerializedMessageE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e870.md) · 呼出先 13件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00c62190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62190.md) · 呼出先 13件 [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.82% / 新版 83.82%

CFGの説明率　旧版 37.97% / 新版 40.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 18件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 43件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbeda0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbeda0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbeda4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbeda0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbeda4",
      "WRITE",
      [
        "storage",
        "Stack[-0x1a0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbeda8",
      "WRITE",
      [
        "storage",
        "Stack[-0x180]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc26dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c0]",
        null,
        null
      ]
    ],
    [
      "00bc26e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1a0]",
        null,
        null
      ]
    ],
    [
      "00bc26e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x180]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbeda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbed60.md#insn-00bbeda0) · [`00bbeda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbed60.md#insn-00bbeda4) · [`00bbeda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbed60.md#insn-00bbeda8)

~~~diff
- 00bbeda0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:180:8"]]
- 00bbeda0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bbeda0 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00bbeda0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00bbeda0 bytes e0030cad
- 00bbeda4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:1a0:8"]]
- 00bbeda4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bbeda4 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00bbeda4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00bbeda4 bytes e0030dad
- 00bbeda8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bbeda8 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00bbeda8 ["COPY", "tmp:2:8", ["register:4048:8"]]
- 00bbeda8 ["INT_ADD", "tmp:3:8", ["register:8:8", "const:1c0:8"]]
- 00bbeda8 bytes ff271ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f205457ee57c15733229f7b68fc6c1f"></a>

### [`00bbff30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbff30.md) → [`00bc386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc3/00bc386c.md) _ZNK3com6google8firebase9messaging3cpp15SerializedEvent6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e800.md) · 呼出先 4件 [`00c5e810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e810.md) [`00c5e830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e830.md) [`00c5e840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e840.md) [`00c5e850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e850.md)
- 新版 呼出元 1件 [`00c62120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62120.md) · 呼出先 4件 [`00c62130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62130.md) [`00c62150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62150.md) [`00c62160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62160.md) [`00c62170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62170.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 88.64% / 新版 88.64%

CFGの説明率　旧版 56.04% / 新版 54.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc003c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc0088"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc0090"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc39c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc3950"
      ]
    ],
    [
      "00bc396c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc008c"
      ]
    ],
    [
      "unmatched:00bc003c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc39a4"
      ]
    ]
  ],
  "added": [
    [
      "00bc38ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc3950"
      ]
    ],
    [
      "00bc396c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc39c8"
      ]
    ],
    [
      "00bc3978",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc39a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc0020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbff30.md#insn-00bc0020) · [`00bc003c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbff30.md#insn-00bc003c) · [`00bc0088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbff30.md#insn-00bc0088)

~~~diff
- 00bc0020 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bc0020 ["RETURN", null, ["register:0:8"]]
- 00bc0020 bytes c0035fd6
- 00bc003c ["CBRANCH", null, ["local:b31:8", "register:101:1"]]
- 00bc003c bytes 60010054
- 00bc0088 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bc0088 ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00bc0088 bytes 43fcff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e32d268c650c9e89b830db6f3dda989f"></a>

### [`00bc1170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc1/00bc1170.md) → [`00bc4aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc4/00bc4aac.md) _ZNK3com6google8firebase9messaging3cpp22SerializedNotification6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e820.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c62140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62140.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 36.27% / 新版 36.27%

CFGの説明率　旧版 12.09% / 新版 12.37%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件

アドレスに依存する影響 `unresolved_branch_alignment` 172件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc1198"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc11a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc120c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc1198",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ],
    [
      "unmatched:00bc11a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ],
    [
      "unmatched:00bc120c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ]
  ],
  "added": [
    [
      "00bc4ad4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ],
    [
      "00bc4ae0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ],
    [
      "00bc4b48",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc57e4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc1198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc1/00bc1170.md#insn-00bc1198) · [`00bc11a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc1/00bc1170.md#insn-00bc11a4) · [`00bc120c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc1/00bc1170.md#insn-00bc120c)

~~~diff
- 00bc1198 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bc1198 ["CBRANCH", null, ["local:b334:8", "tmp:0:1"]]
- 00bc1198 bytes 83680054
- 00bc11a4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bc11a4 ["CBRANCH", null, ["local:b334:8", "tmp:0:1"]]
- 00bc11a4 bytes 23680054
- 00bc120c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bc120c ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bc120c ["CBRANCH", null, ["local:b334:8", "tmp:1:1"]]
- 00bc120c bytes e9640054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cfdab8e8183c99e4cbc1fa822368473"></a>

### [`00bc2628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md) → [`00bc5f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f64.md) _INIT_287

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bc2580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2580.md) [`00bc2588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2588.md) [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bc5ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5ebc.md) [`00bc5ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5ec4.md) [`00c5f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f810.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 41.67% / 新版 41.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 4件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc5f84",
      "incomplete_value": false,
      "site": "00bc5f84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1156000:8"
          ],
          [
            "leaf",
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:750:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc5f84",
      "incomplete_value": false,
      "site": "00bc5f84",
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
            "const:4e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc5f84",
      "incomplete_value": false,
      "site": "00bc5f84",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:5c0:8"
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
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:750:8"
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
      "00bc5f74",
      "PARAM",
      [
        "storage",
        "01127750",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc5f84",
      "WRITE",
      [
        "storage",
        "01127750",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc5f84",
      "DATA",
      [
        "storage",
        "002a9886",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc5f74",
      "PARAM",
      [
        "storage",
        "011565c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc5f84",
      "WRITE",
      [
        "storage",
        "011565c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc5f84",
      "DATA",
      [
        "storage",
        "002aa4e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc2628) · [`00bc262c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc262c) · [`00bc2630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc2630)
- 新版 [`00bc5f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f64.md#insn-00bc5f64) · [`00bc5f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f64.md#insn-00bc5f68) · [`00bc5f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f64.md#insn-00bc5f6c)

~~~diff
- 00bc2628 ["COPY", "register:4000:8", ["const:1127000:8"]]
+ 00bc5f64 ["COPY", "register:4000:8", ["const:1156000:8"]]
- 00bc2628 bytes 202b00b0
+ 00bc5f64 bytes 802c00b0
- 00bc262c ["COPY", "register:4040:8", ["const:2a9000:8"]]
+ 00bc5f68 ["COPY", "register:4040:8", ["const:2aa000:8"]]
- 00bc262c bytes 28b7fff0
+ 00bc5f68 bytes 28b7ffb0
- 00bc2630 ["COPY", "register:4048:8", ["const:bc2000:8"]]
+ 00bc5f6c ["COPY", "register:4048:8", ["const:bc5000:8"]]
- 00bc2630 bytes 09000090
+ 00bc5f6c bytes 09000090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6effea08181c4ca3c2a1ef547bfc14b2"></a>

### [`00bc2660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md) → [`00bc5f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f9c.md) _ZN8firebase13remote_config12RemoteConfig11GetInstanceEPNS_3AppE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be60.md) · 呼出先 11件 [`00bc2d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md)
- 新版 呼出元 1件 [`00c5f780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f780.md) · 呼出先 11件 [`00bc66b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66b4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f840.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.45% / 新版 98.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc5fd8",
      "incomplete_value": true,
      "site": "00bc5fd8",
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
      "definition_site": "00bc269c",
      "incomplete_value": true,
      "site": "00bc269c",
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
      "definition_site": "00bc5fbc",
      "incomplete_value": true,
      "site": "00bc5fc0",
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
                "const:980:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2680",
      "incomplete_value": true,
      "site": "00bc2684",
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
                "const:c60:8"
              ]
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
      "definition_site": "00bc6018",
      "incomplete_value": true,
      "site": "00bc601c",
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
                "const:980:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc26dc",
      "incomplete_value": true,
      "site": "00bc26e0",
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
                "const:c60:8"
              ]
            ]
          ]
        ]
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
      "00bc5fb4",
      "READ",
      [
        "storage",
        "00c9cc60",
        null,
        "pointer"
      ]
    ],
    [
      "00bc5fbc",
      "PARAM",
      [
        "storage",
        "01127790",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc5fc4",
      "PARAM",
      [
        "storage",
        "01127790",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bc5fb4",
      "READ",
      [
        "storage",
        "00ca0980",
        null,
        "pointer"
      ]
    ],
    [
      "00bc5fbc",
      "PARAM",
      [
        "storage",
        "01156600",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc5fc4",
      "PARAM",
      [
        "storage",
        "01156600",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc2684) · [`00bc26e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc26e0) · [`00bc2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc2700)
- 新版 [`00bc5fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f9c.md#insn-00bc5fc0) · [`00bc601c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f9c.md#insn-00bc601c) · [`00bc603c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f9c.md#insn-00bc603c)

~~~diff
- 00bc2684 ["INT_ADD", "register:40f0:8", ["const:bc2684:8", "const:4:8"]]
- 00bc2684 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc5fc0 ["INT_ADD", "register:40f0:8", ["const:bc5fc0:8", "const:4:8"]]
+ 00bc5fc0 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc2684 bytes ab650294
+ 00bc5fc0 bytes a4650294
- 00bc26e0 ["INT_ADD", "register:40f0:8", ["const:bc26e0:8", "const:4:8"]]
- 00bc26e0 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bc601c ["INT_ADD", "register:40f0:8", ["const:bc601c:8", "const:4:8"]]
+ 00bc601c ["CALL", null, ["callee:00c5f660:8"]]
- 00bc26e0 bytes 98650294
+ 00bc601c bytes 91650294
- 00bc2700 ["INT_ADD", "register:40f0:8", ["const:bc2700:8", "const:4:8"]]
- 00bc2700 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc603c ["INT_ADD", "register:40f0:8", ["const:bc603c:8", "const:4:8"]]
+ 00bc603c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc2700 bytes 0c670294
+ 00bc603c bytes 05670294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3810c9fff9b809473d60804a5fa2cb85"></a>

### [`00bc2948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2948.md) → [`00bc6284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6284.md) _ZN8firebase13remote_config12RemoteConfig14DeleteInternalEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9e0.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c62300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62300.md) · 呼出先 8件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f840.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 88.89% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc62e8",
      "incomplete_value": true,
      "site": "00bc62e8",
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
      "definition_site": "00bc29ac",
      "incomplete_value": true,
      "site": "00bc29ac",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc2a2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bc6368"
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
      "00bc6298",
      "READ",
      [
        "storage",
        "00c9cc60",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6298",
      "PARAM",
      [
        "storage",
        "01127790",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc62e0",
      "READ",
      [
        "storage",
        "00c9cc68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bc6298",
      "READ",
      [
        "storage",
        "00ca0980",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6298",
      "PARAM",
      [
        "storage",
        "01156600",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc62e0",
      "READ",
      [
        "storage",
        "00ca0988",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2948.md#insn-00bc2960) · [`00bc29ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2948.md#insn-00bc29ac) · [`00bc2a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2948.md#insn-00bc2a2c)
- 新版 [`00bc629c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6284.md#insn-00bc629c) · [`00bc62e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6284.md#insn-00bc62e8)

~~~diff
- 00bc2960 ["INT_ADD", "register:40f0:8", ["const:bc2960:8", "const:4:8"]]
- 00bc2960 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc629c ["INT_ADD", "register:40f0:8", ["const:bc629c:8", "const:4:8"]]
+ 00bc629c ["CALL", null, ["callee:00c5f650:8"]]
- 00bc2960 bytes f4640294
+ 00bc629c bytes ed640294
- 00bc29ac ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bc29ac ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
+ 00bc62e8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bc62e8 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00bc29ac bytes 800500b4
+ 00bc62e8 bytes 800500b4
- 00bc2a2c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bc2a2c ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00bc2a2c bytes 61ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cdd835e8da45c2e6a12d5f18cf79c8f"></a>

### [`00bc2a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md) → [`00bc63d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc63d0.md) _ZN8firebase13remote_config12RemoteConfigC2EPNS_3AppE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5eba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eba0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c624c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c624c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc63f0",
      "incomplete_value": false,
      "site": "00bc63f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b3000:8"
          ],
          [
            "leaf",
            "const:2cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2ab4",
      "incomplete_value": false,
      "site": "00bc2ab8",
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
            "const:5c8:8"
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
      "00bc63f0",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc63f0",
      "PARAM",
      [
        "storage",
        "002b32cc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ab8) · [`00bc2ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ab0) · [`00bc2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ab4)
- 新版 [`00bc63f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc63d0.md#insn-00bc63f4) · [`00bc63ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc63d0.md#insn-00bc63ec) · [`00bc63f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc63d0.md#insn-00bc63f0)

~~~diff
- 00bc2ab8 ["INT_ADD", "register:40f0:8", ["const:bc2ab8:8", "const:4:8"]]
- 00bc2ab8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc63f4 ["INT_ADD", "register:40f0:8", ["const:bc63f4:8", "const:4:8"]]
+ 00bc63f4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc2ab8 bytes 1e660294
+ 00bc63f4 bytes 17660294
- 00bc2ab0 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bc63ec ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bc2ab0 bytes 80b7ff90
+ 00bc63ec bytes 60b7ffb0
- 00bc2ab4 ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 00bc2ab4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2ab4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2ab4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc63f0 ["COPY", "tmp:0:8", ["const:2cc:8"]]
+ 00bc63f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc63f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc63f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2ab4 bytes 00201791
+ 00bc63f0 bytes 00300b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8272db1380609c2a31dd52fa4060b7ed"></a>

### [`00bc2bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2bb8.md) → [`00bc64f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc64f4.md) _ZN8firebase13remote_config12RemoteConfig11SetDefaultsEPKNS0_14ConfigKeyValueEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62320.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc2bbc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c62320"
      ]
    ]
  ],
  "added": [
    [
      "00bc64f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c62320"
      ]
    ]
  ]
}
~~~


<a id="compare-35f2d0731001cd066651b31122ccf93e"></a>

### [`00bc2d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md) → [`00bc66b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66b4.md) FUN_00bc66b4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bc2660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md) · 呼出先 2件 [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5e9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9e0.md)
- 新版 呼出元 1件 [`00bc5f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f9c.md) · 呼出先 2件 [`00c5fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa30.md) [`00c62300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62300.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc66cc",
      "incomplete_value": false,
      "site": "00bc66d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:e37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2d90",
      "incomplete_value": false,
      "site": "00bc2d98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:1b7:8"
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
      "unmatched:00bc2d90",
      "PARAM",
      [
        "storage",
        "002ac1b7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc66cc",
      "PARAM",
      [
        "storage",
        "002ace37",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md#insn-00bc2d98) · [`00bc2d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md#insn-00bc2d90)
- 新版 [`00bc66d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66b4.md#insn-00bc66d4) · [`00bc66cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66b4.md#insn-00bc66cc)

~~~diff
- 00bc2d98 ["INT_ADD", "register:40f0:8", ["const:bc2d98:8", "const:4:8"]]
- 00bc2d98 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00bc66d4 ["INT_ADD", "register:40f0:8", ["const:bc66d4:8", "const:4:8"]]
+ 00bc66d4 ["CALL", null, ["callee:00c5fa30:8"]]
- 00bc2d98 bytes de640294
+ 00bc66d4 bytes d7640294
- 00bc2d90 ["COPY", "tmp:0:8", ["const:1b7:8"]]
- 00bc2d90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2d90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2d90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2d90 bytes 00dc0691
+ 00bc66cc ["COPY", "tmp:0:8", ["const:e37:8"]]
+ 00bc66cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc66cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc66cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc66cc bytes 00dc3891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65aee97cba699b4dd5c495897c295377"></a>

### [`00bc2dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md) → [`00bc66e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66e8.md) _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebe0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebe0.md)
- 新版 呼出元 1件 [`00c62500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62500.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62500.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md#insn-00bc2dac) · [`00bc2dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md#insn-00bc2dc8) · [`00bc2dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md#insn-00bc2dd4)
- 新版 [`00bc66e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66e8.md#insn-00bc66e8) · [`00bc6704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66e8.md#insn-00bc6704) · [`00bc6710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc66e8.md#insn-00bc6710)

~~~diff
- 00bc2dac ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc2dac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc66e8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc66e8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc2dac bytes e10100b4
+ 00bc66e8 bytes e10100b4
- 00bc2dc8 ["INT_ADD", "register:40f0:8", ["const:bc2dc8:8", "const:4:8"]]
- 00bc2dc8 ["CALL", null, ["callee:00c62500:8"]]
+ 00bc6704 ["INT_ADD", "register:40f0:8", ["const:bc6704:8", "const:4:8"]]
+ 00bc6704 ["CALL", null, ["callee:00c62500:8"]]
- 00bc2dc8 bytes 866f0294
+ 00bc6704 bytes 7f6f0294
- 00bc2dd4 ["INT_ADD", "register:40f0:8", ["const:bc2dd4:8", "const:4:8"]]
- 00bc2dd4 ["CALL", null, ["callee:00c62500:8"]]
+ 00bc6710 ["INT_ADD", "register:40f0:8", ["const:bc6710:8", "const:4:8"]]
+ 00bc6710 ["CALL", null, ["callee:00c62500:8"]]
- 00bc2dd4 bytes 836f0294
+ 00bc6710 bytes 7c6f0294
~~~


<a id="compare-1438f2a898306c73a5d78d127853f590"></a>

### [`00bc2dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md) → [`00bc6728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6728.md) _INIT_288

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00bc2658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2658.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00b6a160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a160.md) [`00bc5f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5f94.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 62.96% / 新版 62.96%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc2dec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc2dec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc2df0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc2dec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc2df0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6738",
      "READ",
      [
        "storage",
        "00c9cc68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bc6728",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc672c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6738",
      "READ",
      [
        "storage",
        "00ca0988",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2dec) · [`00bc2df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2df0) · [`00bc2e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2e10)

~~~diff
- 00bc2dec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bc2dec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bc2dec ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc2dec ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc2dec bytes f44fbea9
- 00bc2df0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc2df0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc2df0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc2df0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc2df0 bytes fd7b01a9
- 00bc2e10 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bc2e10 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00bc2e10 ["INT_ADD", "register:4040:8", ["register:4040:8", "const:8:8"]]
- 00bc2e10 ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 00bc2e10 bytes 1f8d00f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3af6396f33f8a815999c42d8bbffc3a5"></a>

### [`00bc2e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md) → [`00bc6794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6794.md) _ZN8firebase13remote_config8internal6config19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allo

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
      "site": "00bc2e84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc67c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc67a8",
      "incomplete_value": true,
      "site": "00bc67a8",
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
      "definition_site": "00bc2e6c",
      "incomplete_value": true,
      "site": "00bc2e6c",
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
      "00bc67a4",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc67a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc2e88"
      ]
    ],
    [
      "unmatched:00bc2e78",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc67a4",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc67a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc67c4"
      ]
    ],
    [
      "00bc67b4",
      "PARAM",
      [
        "storage",
        "002b2348",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e7c) · [`00bc2e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e84) · [`00bc2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e94)

~~~diff
- 00bc2e7c ["INT_ADD", "register:40f0:8", ["const:bc2e7c:8", "const:4:8"]]
- 00bc2e7c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc2e7c bytes f1640294
- 00bc2e84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00bc2e84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2e84 bytes 60de03f9
- 00bc2e94 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bc2e94 ["RETURN", null, ["register:0:8"]]
- 00bc2e94 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5443e7e4beb88f1a16ee40ea6242ad3"></a>

### [`00bc2ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md) → [`00bc6814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6814.md) _ZN8firebase13remote_config8internal6config10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc6844",
      "incomplete_value": true,
      "site": "00bc6844",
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
            "const:628:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2f08",
      "incomplete_value": true,
      "site": "00bc2f08",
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
            "const:7b8:8"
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
      "definition_site": "00bc6828",
      "incomplete_value": true,
      "site": "00bc6828",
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
      "definition_site": "00bc2eec",
      "incomplete_value": true,
      "site": "00bc2eec",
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
      "definition_site": "00bc6834",
      "incomplete_value": false,
      "site": "00bc683c",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2ef8",
      "incomplete_value": false,
      "site": "00bc2f00",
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
            "const:686:8"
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
      "00bc6824",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6834",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc6844",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6824",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6834",
      "PARAM",
      [
        "storage",
        "002b2348",
        null,
        "string"
      ]
    ],
    [
      "00bc6844",
      "WRITE",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2f00) · [`00bc2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2f08) · [`00bc2ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2ee4)
- 新版 [`00bc683c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6814.md#insn-00bc683c) · [`00bc6844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6814.md#insn-00bc6844) · [`00bc6820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6814.md#insn-00bc6820)

~~~diff
- 00bc2f00 ["INT_ADD", "register:40f0:8", ["const:bc2f00:8", "const:4:8"]]
- 00bc2f00 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc683c ["INT_ADD", "register:40f0:8", ["const:bc683c:8", "const:4:8"]]
+ 00bc683c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc2f00 bytes d0640294
+ 00bc683c bytes c9640294
- 00bc2f08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00bc2f08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6844 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
+ 00bc6844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2f08 bytes 60de03f9
+ 00bc6844 bytes 601603f9
- 00bc2ee4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc6820 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc2ee4 bytes 332b00b0
+ 00bc6820 bytes 932c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4384bc16cbcfd3b65fdc387137207101"></a>

### [`00bc2f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md) → [`00bc6858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6858.md) _ZN8firebase13remote_config8internal6config10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc6888",
      "incomplete_value": true,
      "site": "00bc6888",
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
            "const:628:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2f4c",
      "incomplete_value": true,
      "site": "00bc2f4c",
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
            "const:7b8:8"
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
      "definition_site": "00bc686c",
      "incomplete_value": true,
      "site": "00bc686c",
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
      "definition_site": "00bc2f30",
      "incomplete_value": true,
      "site": "00bc2f30",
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
      "definition_site": "00bc6874",
      "incomplete_value": false,
      "site": "00bc6880",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2f38",
      "incomplete_value": false,
      "site": "00bc2f44",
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
            "const:686:8"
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
      "00bc6868",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6874",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc6888",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6868",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6874",
      "PARAM",
      [
        "storage",
        "002b2348",
        null,
        "string"
      ]
    ],
    [
      "00bc6888",
      "WRITE",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f44) · [`00bc2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f4c) · [`00bc2f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f28)
- 新版 [`00bc6880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6858.md#insn-00bc6880) · [`00bc6888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6858.md#insn-00bc6888) · [`00bc6864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6858.md#insn-00bc6864)

~~~diff
- 00bc2f44 ["INT_ADD", "register:40f0:8", ["const:bc2f44:8", "const:4:8"]]
- 00bc2f44 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6880 ["INT_ADD", "register:40f0:8", ["const:bc6880:8", "const:4:8"]]
+ 00bc6880 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc2f44 bytes bf640294
+ 00bc6880 bytes b8640294
- 00bc2f4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00bc2f4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6888 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
+ 00bc6888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2f4c bytes 60de03f9
+ 00bc6888 bytes 601603f9
- 00bc2f28 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc6864 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc2f28 bytes 332b00b0
+ 00bc6864 bytes 932c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed4f2ac3e682b49ad175568466e79450"></a>

### [`00bc2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md) → [`00bc68a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc68a8.md) _ZN8firebase13remote_config8internal6config15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc2fc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6900"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc68dc",
      "incomplete_value": true,
      "site": "00bc68e8",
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
                "const:628:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2fa0",
      "incomplete_value": true,
      "site": "00bc2fac",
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
                "const:7b8:8"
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
      "00bc68bc",
      "READ",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bc2fa0",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc2fc4",
      "WRITE",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc68bc",
      "READ",
      [
        "storage",
        "01156630",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc68dc",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6900",
      "WRITE",
      [
        "storage",
        "01156630",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md#insn-00bc2fac) · [`00bc2fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md#insn-00bc2fc4)
- 新版 [`00bc68e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc68a8.md#insn-00bc68e8) · [`00bc6900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc68a8.md#insn-00bc6900)

~~~diff
- 00bc2fac ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc2fac ["INT_ADD", "register:40f0:8", ["const:bc2fac:8", "const:4:8"]]
- 00bc2fac ["CALLIND", null, ["register:0:8"]]
+ 00bc68e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc68e8 ["INT_ADD", "register:40f0:8", ["const:bc68e8:8", "const:4:8"]]
+ 00bc68e8 ["CALLIND", null, ["register:0:8"]]
- 00bc2fac bytes 00013fd6
+ 00bc68e8 bytes 00013fd6
- 00bc2fc4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc2fc4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7c0:8"]]
- 00bc2fc4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc2fc4 bytes a0021f39
+ 00bc6900 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc6900 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:630:8"]]
+ 00bc6900 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc6900 bytes a0c21839
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b7a551dbfac2da1356e73f1af8cf822"></a>

### [`00bc2fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md) → [`00bc6914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6914.md) _ZN8firebase13remote_config8internal6config12ReleaseClassEP7_JNIEnv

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
      "site": "00bc3014"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3034"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6950"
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
      "00bc6928",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6934",
      "READ",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc693c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc3018"
      ]
    ]
  ],
  "added": [
    [
      "00bc6928",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6934",
      "READ",
      [
        "storage",
        "01156630",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc693c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6954"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc2ff0) · [`00bc3014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc3014) · [`00bc301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc301c)
- 新版 [`00bc692c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6914.md#insn-00bc692c)

~~~diff
- 00bc2ff0 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc2ff0 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bc692c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc692c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc2ff0 bytes 410200b4
+ 00bc692c bytes 410200b4
- 00bc3014 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3014 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3014 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:7c0:8"]]
- 00bc3014 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3014 bytes bf021f39
- 00bc301c ["INT_ADD", "register:40f0:8", ["const:bc301c:8", "const:4:8"]]
- 00bc301c ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bc301c bytes 9d640294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3557f80a634c8ca3c08bf2e98014930"></a>

### [`00bc3048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md) → [`00bc6984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6984.md) _ZN8firebase13remote_config8internal6config14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bc3088"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc69c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3064"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc305c",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3064",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc69c8"
      ]
    ],
    [
      "unmatched:00bc306c",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc6998",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc69a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc69c8"
      ]
    ],
    [
      "00bc69a8",
      "PARAM",
      [
        "storage",
        "002b2348",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc3064) · [`00bc3080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc3080) · [`00bc3088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc3088)
- 新版 [`00bc69bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6984.md#insn-00bc69bc)

~~~diff
- 00bc3064 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3064 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc3064 bytes 410100b5
- 00bc3080 ["INT_ADD", "register:40f0:8", ["const:bc3080:8", "const:4:8"]]
- 00bc3080 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc69bc ["INT_ADD", "register:40f0:8", ["const:bc69bc:8", "const:4:8"]]
+ 00bc69bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3080 bytes 70640294
+ 00bc69bc bytes 69640294
- 00bc3088 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00bc3088 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3088 bytes 80de03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed870792f05ca040004779dd1b670def"></a>

### [`00bc30f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md) → [`00bc6a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6a30.md) _ZN8firebase13remote_config8internal6config13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc6a70",
      "incomplete_value": true,
      "site": "00bc6a70",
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
            "const:628:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3134",
      "incomplete_value": true,
      "site": "00bc3134",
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
            "const:7b8:8"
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
      "definition_site": "00bc6a4c",
      "incomplete_value": true,
      "site": "00bc6a4c",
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
      "definition_site": "00bc3110",
      "incomplete_value": true,
      "site": "00bc3110",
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
      "definition_site": "00bc6a54",
      "incomplete_value": false,
      "site": "00bc6a68",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3118",
      "incomplete_value": false,
      "site": "00bc312c",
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
            "const:686:8"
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
      "00bc6a44",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6a54",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc6a70",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6a44",
      "READ",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6a54",
      "PARAM",
      [
        "storage",
        "002b2348",
        null,
        "string"
      ]
    ],
    [
      "00bc6a70",
      "WRITE",
      [
        "storage",
        "01156628",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc312c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc312c) · [`00bc3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc3134) · [`00bc3100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc3100)
- 新版 [`00bc6a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6a30.md#insn-00bc6a68) · [`00bc6a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6a30.md#insn-00bc6a70) · [`00bc6a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6a30.md#insn-00bc6a3c)

~~~diff
- 00bc312c ["INT_ADD", "register:40f0:8", ["const:bc312c:8", "const:4:8"]]
- 00bc312c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6a68 ["INT_ADD", "register:40f0:8", ["const:bc6a68:8", "const:4:8"]]
+ 00bc6a68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc312c bytes 45640294
+ 00bc6a68 bytes 3e640294
- 00bc3134 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00bc3134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6a70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
+ 00bc6a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3134 bytes 80de03f9
+ 00bc6a70 bytes 801603f9
- 00bc3100 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc6a3c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc3100 bytes 342b0090
+ 00bc6a3c bytes 942c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45f7627cc416da319e5b3460e110f9c9"></a>

### [`00bc3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md) → [`00bc6aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6aa0.md) _ZN8firebase13remote_config8internal6config10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc6abc",
      "incomplete_value": false,
      "site": "00bc6ac0",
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
      "definition_site": "00bc3180",
      "incomplete_value": false,
      "site": "00bc3184",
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
      "definition_site": "00bc6acc",
      "incomplete_value": true,
      "site": "00bc6ad8",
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
      "definition_site": "00bc3190",
      "incomplete_value": true,
      "site": "00bc319c",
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
      "00bc6abc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc6acc",
      "DATA",
      [
        "storage",
        "01127858",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc6abc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc6acc",
      "DATA",
      [
        "storage",
        "011566c8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc3184) · [`00bc317c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc317c) · [`00bc3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc3180)
- 新版 [`00bc6ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6aa0.md#insn-00bc6ac0) · [`00bc6ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6aa0.md#insn-00bc6ab8) · [`00bc6abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6aa0.md#insn-00bc6abc)

~~~diff
- 00bc3184 ["INT_ADD", "register:40f0:8", ["const:bc3184:8", "const:4:8"]]
- 00bc3184 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc6ac0 ["INT_ADD", "register:40f0:8", ["const:bc6ac0:8", "const:4:8"]]
+ 00bc6ac0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3184 bytes 6b640294
+ 00bc6ac0 bytes 64640294
- 00bc317c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc6ab8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc317c bytes 20b7ffd0
+ 00bc6ab8 bytes 20b7ff90
- 00bc3180 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc3180 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3180 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3180 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc6abc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc6abc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc6abc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc6abc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3180 bytes 003c1691
+ 00bc6abc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a009bca52649e8c2f1fb5e1929242d7"></a>

### [`00bc31a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md) → [`00bc6adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6adc.md) _ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00bc31cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6b08"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc6af0",
      "incomplete_value": true,
      "site": "00bc6af0",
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
      "definition_site": "00bc31b4",
      "incomplete_value": true,
      "site": "00bc31b4",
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
      "00bc6aec",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc31c0",
      "PARAM",
      [
        "storage",
        "002c1d54",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc31c4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bc6aec",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6afc",
      "PARAM",
      [
        "storage",
        "002c29ff",
        null,
        "string"
      ]
    ],
    [
      "00bc6b00",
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

- 旧版 [`00bc31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31b4) · [`00bc31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31c4) · [`00bc31cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31cc)
- 新版 [`00bc6af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6adc.md#insn-00bc6af0)

~~~diff
- 00bc31b4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc31b4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc6af0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc6af0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc31b4 bytes e80000b5
+ 00bc6af0 bytes e80000b5
- 00bc31c4 ["INT_ADD", "register:40f0:8", ["const:bc31c4:8", "const:4:8"]]
- 00bc31c4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc31c4 bytes 1f640294
- 00bc31cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
- 00bc31cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc31cc bytes 603204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da8b95b45a0e2efc663e4ed63db3728d"></a>

### [`00bc31e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md) → [`00bc6b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b1c.md) _ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bc6b48",
      "incomplete_value": true,
      "site": "00bc6b48",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc320c",
      "incomplete_value": true,
      "site": "00bc320c",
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
            "const:860:8"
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
      "definition_site": "00bc6b30",
      "incomplete_value": true,
      "site": "00bc6b30",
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
      "definition_site": "00bc31f4",
      "incomplete_value": true,
      "site": "00bc31f4",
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
      "definition_site": "00bc6b38",
      "incomplete_value": false,
      "site": "00bc6b40",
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
            "const:9ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc31fc",
      "incomplete_value": false,
      "site": "00bc3204",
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
            "const:d54:8"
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
      "00bc6b2c",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6b38",
      "PARAM",
      [
        "storage",
        "002c1d54",
        null,
        "string"
      ]
    ],
    [
      "00bc6b48",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6b2c",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6b38",
      "PARAM",
      [
        "storage",
        "002c29ff",
        null,
        "string"
      ]
    ],
    [
      "00bc6b48",
      "WRITE",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc3204) · [`00bc320c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc320c) · [`00bc31ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc31ec)
- 新版 [`00bc6b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b1c.md#insn-00bc6b40) · [`00bc6b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b1c.md#insn-00bc6b48) · [`00bc6b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b1c.md#insn-00bc6b28)

~~~diff
- 00bc3204 ["INT_ADD", "register:40f0:8", ["const:bc3204:8", "const:4:8"]]
- 00bc3204 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6b40 ["INT_ADD", "register:40f0:8", ["const:bc6b40:8", "const:4:8"]]
+ 00bc6b40 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3204 bytes 0f640294
+ 00bc6b40 bytes 08640294
- 00bc320c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
- 00bc320c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6b48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6d0:8"]]
+ 00bc6b48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc320c bytes 603204f9
+ 00bc6b48 bytes 606a03f9
- 00bc31ec ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc6b28 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc31ec bytes 332b0090
+ 00bc6b28 bytes 932c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1dcf75153f22b941c414512b2d5e958"></a>

### [`00bc3220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md) → [`00bc6b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b5c.md) _ZN8firebase13remote_config8internal12config_value10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bc3220"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3224"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3224"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3220",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3224",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6b6c",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6b5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc6b60",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6b6c",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3220) · [`00bc3224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3224) · [`00bc3234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3234)
- 新版 [`00bc6b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6b5c.md#insn-00bc6b70)

~~~diff
- 00bc3220 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bc3220 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc3220 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc3220 bytes f30f1ef8
- 00bc3224 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc3224 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc3224 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc3224 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc3224 bytes fd7b01a9
- 00bc3234 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc3234 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc6b70 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc6b70 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc3234 bytes 080100b5
+ 00bc6b70 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-366faa8a69ac0ae6c0ddc1036743e2a7"></a>

### [`00bc3264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md) → [`00bc6ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ba0.md) _ZN8firebase13remote_config8internal12config_value10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3264"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3268"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3268"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3264",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3268",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3274",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6ba0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc6ba4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6bb0",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc3264) · [`00bc3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc3268) · [`00bc3278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc3278)

~~~diff
- 00bc3264 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bc3264 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc3264 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc3264 bytes f30f1ef8
- 00bc3268 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc3268 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc3268 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc3268 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc3268 bytes fd7b01a9
- 00bc3278 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc3278 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc3278 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e19cfdaf21436666b891af1967cc951e"></a>

### [`00bc32b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md) → [`00bc6bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6bf0.md) _ZN8firebase13remote_config8internal12config_value15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call, call_count, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc32bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc32bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc6c48",
      "incomplete_value": true,
      "site": "00bc6c48",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc330c",
      "incomplete_value": true,
      "site": "00bc330c",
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
            "const:868:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc32bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc32c8",
      "READ",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bc32e8",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6bf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6c04",
      "READ",
      [
        "storage",
        "011566d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6c24",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc32bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc32bc) · [`00bc32f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc32f4) · [`00bc330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc330c)
- 新版 [`00bc6c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6bf0.md#insn-00bc6c48)

~~~diff
- 00bc32bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc32bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc32bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bc32bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc32bc bytes fd7b02a9
- 00bc32f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc32f4 ["INT_ADD", "register:40f0:8", ["const:bc32f4:8", "const:4:8"]]
- 00bc32f4 ["CALLIND", null, ["register:0:8"]]
- 00bc32f4 bytes 00013fd6
- 00bc330c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc330c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:868:8"]]
- 00bc330c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc6c48 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc6c48 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:6d8:8"]]
+ 00bc6c48 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc330c bytes a0a22139
+ 00bc6c48 bytes a0621b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41f0b234214e965eb79084e899741ff1"></a>

### [`00bc3320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md) → [`00bc6c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6c5c.md) _ZN8firebase13remote_config8internal12config_value12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc6c98",
      "incomplete_value": true,
      "site": "00bc6c98",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc335c",
      "incomplete_value": true,
      "site": "00bc335c",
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
            "const:868:8"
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
      "definition_site": "00bc6cb8",
      "incomplete_value": true,
      "site": "00bc6cb8",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc337c",
      "incomplete_value": true,
      "site": "00bc337c",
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
            "const:860:8"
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
      "definition_site": "00bc6c74",
      "incomplete_value": true,
      "site": "00bc6c74",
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
      "definition_site": "00bc3338",
      "incomplete_value": true,
      "site": "00bc3338",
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
      "00bc6c70",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6c7c",
      "READ",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6c98",
      "WRITE",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc6c70",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6c7c",
      "READ",
      [
        "storage",
        "011566d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6c98",
      "WRITE",
      [
        "storage",
        "011566d8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc335c) · [`00bc3378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc3378) · [`00bc337c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc337c)
- 新版 [`00bc6c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6c5c.md#insn-00bc6c98) · [`00bc6cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6c5c.md#insn-00bc6cb4) · [`00bc6cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6c5c.md#insn-00bc6cb8)

~~~diff
- 00bc335c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc335c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc335c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:868:8"]]
- 00bc335c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc6c98 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc6c98 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc6c98 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:6d8:8"]]
+ 00bc6c98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc335c bytes bfa22139
+ 00bc6c98 bytes bf621b39
- 00bc3378 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3378 ["INT_ADD", "register:40f0:8", ["const:bc3378:8", "const:4:8"]]
- 00bc3378 ["CALLIND", null, ["register:0:8"]]
+ 00bc6cb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc6cb4 ["INT_ADD", "register:40f0:8", ["const:bc6cb4:8", "const:4:8"]]
+ 00bc6cb4 ["CALLIND", null, ["register:0:8"]]
- 00bc3378 bytes 00013fd6
+ 00bc6cb4 bytes 00013fd6
- 00bc337c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
- 00bc337c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc337c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc6cb8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6d0:8"]]
+ 00bc6cb8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc6cb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc337c bytes 9f3204f9
+ 00bc6cb8 bytes 9f6a03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b43ad9ddc584a4e161438e0b82b9433c"></a>

### [`00bc3390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md) → [`00bc6ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ccc.md) _ZN8firebase13remote_config8internal12config_value14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 33.33% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc33d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6d0c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc33ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc33a4",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc33ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6d10"
      ]
    ],
    [
      "unmatched:00bc33b4",
      "PARAM",
      [
        "storage",
        "002c1d54",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc6ce0",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6ce8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6d10"
      ]
    ],
    [
      "00bc6cf0",
      "PARAM",
      [
        "storage",
        "002c29ff",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc33ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33ac) · [`00bc33c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33c8) · [`00bc33d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33d0)
- 新版 [`00bc6d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ccc.md#insn-00bc6d04)

~~~diff
- 00bc33ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc33ac ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc33ac bytes 410100b5
- 00bc33c8 ["INT_ADD", "register:40f0:8", ["const:bc33c8:8", "const:4:8"]]
- 00bc33c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6d04 ["INT_ADD", "register:40f0:8", ["const:bc6d04:8", "const:4:8"]]
+ 00bc6d04 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc33c8 bytes 9e630294
+ 00bc6d04 bytes 97630294
- 00bc33d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
- 00bc33d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc33d0 bytes 803204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42cfeaee605d48b9b49e99378a3752ff"></a>

### [`00bc343c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md) → [`00bc6d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6d78.md) _ZN8firebase13remote_config8internal12config_value13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bc347c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6db8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3458"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3450",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3458",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6dbc"
      ]
    ],
    [
      "unmatched:00bc3460",
      "PARAM",
      [
        "storage",
        "002c1d54",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc6d8c",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6d94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6dbc"
      ]
    ],
    [
      "00bc6d9c",
      "PARAM",
      [
        "storage",
        "002c29ff",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc3458) · [`00bc3474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc3474) · [`00bc347c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc347c)
- 新版 [`00bc6db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6d78.md#insn-00bc6db0)

~~~diff
- 00bc3458 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3458 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc3458 bytes 410100b5
- 00bc3474 ["INT_ADD", "register:40f0:8", ["const:bc3474:8", "const:4:8"]]
- 00bc3474 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6db0 ["INT_ADD", "register:40f0:8", ["const:bc6db0:8", "const:4:8"]]
+ 00bc6db0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3474 bytes 73630294
+ 00bc6db0 bytes 6c630294
- 00bc347c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
- 00bc347c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc347c bytes 803204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-503155f318c104923ac8ffcc269313ba"></a>

### [`00bc34ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md) → [`00bc6de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6de8.md) _ZN8firebase13remote_config8internal12config_value10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc6e04",
      "incomplete_value": false,
      "site": "00bc6e08",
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
      "definition_site": "00bc34c8",
      "incomplete_value": false,
      "site": "00bc34cc",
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
      "definition_site": "00bc6e14",
      "incomplete_value": true,
      "site": "00bc6e20",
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
      "definition_site": "00bc34d8",
      "incomplete_value": true,
      "site": "00bc34e4",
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
      "00bc6e04",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc6e14",
      "DATA",
      [
        "storage",
        "011278a0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc6e04",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc6e14",
      "DATA",
      [
        "storage",
        "01156710",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc34cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34cc) · [`00bc34c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34c4) · [`00bc34c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34c8)
- 新版 [`00bc6e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6de8.md#insn-00bc6e08) · [`00bc6e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6de8.md#insn-00bc6e00) · [`00bc6e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6de8.md#insn-00bc6e04)

~~~diff
- 00bc34cc ["INT_ADD", "register:40f0:8", ["const:bc34cc:8", "const:4:8"]]
- 00bc34cc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc6e08 ["INT_ADD", "register:40f0:8", ["const:bc6e08:8", "const:4:8"]]
+ 00bc6e08 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc34cc bytes 99630294
+ 00bc6e08 bytes 92630294
- 00bc34c4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc6e00 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc34c4 bytes 20b7ffd0
+ 00bc6e00 bytes 20b7ff90
- 00bc34c8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc34c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc34c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc34c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc6e04 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc6e04 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc6e04 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc6e04 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc34c8 bytes 003c1691
+ 00bc6e04 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc2d12a235fbac2f5a7c29bac42770e1"></a>

### [`00bc34e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md) → [`00bc6e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e24.md) _ZN8firebase13remote_config8internal11config_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.25% / 新版 56.25%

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
      "site": "00bc34e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc34ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc34ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc34e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc34ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6e34",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6e24",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc6e28",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc6e34",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc34e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc34e8) · [`00bc34ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc34ec) · [`00bc34fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc34fc)
- 新版 [`00bc6e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e24.md#insn-00bc6e38)

~~~diff
- 00bc34e8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bc34e8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc34e8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc34e8 bytes f30f1ef8
- 00bc34ec ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc34ec ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc34ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc34ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc34ec bytes fd7b01a9
- 00bc34fc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc34fc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc6e38 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc6e38 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc34fc bytes e80000b5
+ 00bc6e38 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15448a91e4cc93bbb45db0f0bfab3dde"></a>

### [`00bc3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md) → [`00bc6e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e64.md) _ZN8firebase13remote_config8internal11config_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7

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
      "definition_site": "00bc6e90",
      "incomplete_value": true,
      "site": "00bc6e90",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3554",
      "incomplete_value": true,
      "site": "00bc3554",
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
            "const:8a8:8"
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
      "definition_site": "00bc6e78",
      "incomplete_value": true,
      "site": "00bc6e78",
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
      "definition_site": "00bc353c",
      "incomplete_value": true,
      "site": "00bc353c",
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
      "definition_site": "00bc6e80",
      "incomplete_value": false,
      "site": "00bc6e88",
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
            "const:97:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3544",
      "incomplete_value": false,
      "site": "00bc354c",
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
            "const:3cc:8"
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
      "00bc6e74",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6e80",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc6e90",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6e74",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6e80",
      "PARAM",
      [
        "storage",
        "002a8097",
        null,
        "string"
      ]
    ],
    [
      "00bc6e90",
      "WRITE",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc354c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc354c) · [`00bc3554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc3554) · [`00bc3534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc3534)
- 新版 [`00bc6e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e64.md#insn-00bc6e88) · [`00bc6e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e64.md#insn-00bc6e90) · [`00bc6e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6e64.md#insn-00bc6e70)

~~~diff
- 00bc354c ["INT_ADD", "register:40f0:8", ["const:bc354c:8", "const:4:8"]]
- 00bc354c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6e88 ["INT_ADD", "register:40f0:8", ["const:bc6e88:8", "const:4:8"]]
+ 00bc6e88 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc354c bytes 3d630294
+ 00bc6e88 bytes 36630294
- 00bc3554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
- 00bc3554 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6e90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
+ 00bc6e90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3554 bytes 605604f9
+ 00bc6e90 bytes 608e03f9
- 00bc3534 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc6e70 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3534 bytes 332b0090
+ 00bc6e70 bytes 932c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89c66ccce72bf792ce81e935367c8c6f"></a>

### [`00bc35ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md) → [`00bc6ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ee8.md) _ZN8firebase13remote_config8internal11config_info10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc6f18",
      "incomplete_value": true,
      "site": "00bc6f18",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc35dc",
      "incomplete_value": true,
      "site": "00bc35dc",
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
            "const:8a8:8"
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
      "definition_site": "00bc6efc",
      "incomplete_value": true,
      "site": "00bc6efc",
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
      "definition_site": "00bc35c0",
      "incomplete_value": true,
      "site": "00bc35c0",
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
      "definition_site": "00bc6f04",
      "incomplete_value": false,
      "site": "00bc6f10",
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
            "const:97:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc35c8",
      "incomplete_value": false,
      "site": "00bc35d4",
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
            "const:3cc:8"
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
      "00bc6ef8",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6f04",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc6f18",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6ef8",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6f04",
      "PARAM",
      [
        "storage",
        "002a8097",
        null,
        "string"
      ]
    ],
    [
      "00bc6f18",
      "WRITE",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc35d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35d4) · [`00bc35dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35dc) · [`00bc35b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35b8)
- 新版 [`00bc6f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ee8.md#insn-00bc6f10) · [`00bc6f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ee8.md#insn-00bc6f18) · [`00bc6ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6ee8.md#insn-00bc6ef4)

~~~diff
- 00bc35d4 ["INT_ADD", "register:40f0:8", ["const:bc35d4:8", "const:4:8"]]
- 00bc35d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc6f10 ["INT_ADD", "register:40f0:8", ["const:bc6f10:8", "const:4:8"]]
+ 00bc6f10 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc35d4 bytes 1b630294
+ 00bc6f10 bytes 14630294
- 00bc35dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
- 00bc35dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc6f18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
+ 00bc6f18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc35dc bytes 605604f9
+ 00bc6f18 bytes 608e03f9
- 00bc35b8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc6ef4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc35b8 bytes 332b0090
+ 00bc6ef4 bytes 932c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-faa18ddbc577d63d6b699ee6043aa3fc"></a>

### [`00bc35fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md) → [`00bc6f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6f38.md) _ZN8firebase13remote_config8internal11config_info15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 25.00% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3654"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6f90"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6f6c",
      "incomplete_value": true,
      "site": "00bc6f78",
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
      "definition_site": "00bc3630",
      "incomplete_value": true,
      "site": "00bc363c",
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc6f4c",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6f58",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc3658"
      ]
    ],
    [
      "unmatched:00bc3630",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6f4c",
      "READ",
      [
        "storage",
        "01156720",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6f58",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6f94"
      ]
    ],
    [
      "00bc6f6c",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc363c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc363c) · [`00bc3654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc3654) · [`00bc3664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc3664)
- 新版 [`00bc6f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6f38.md#insn-00bc6f78)

~~~diff
- 00bc363c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc363c ["INT_ADD", "register:40f0:8", ["const:bc363c:8", "const:4:8"]]
- 00bc363c ["CALLIND", null, ["register:0:8"]]
+ 00bc6f78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc6f78 ["INT_ADD", "register:40f0:8", ["const:bc6f78:8", "const:4:8"]]
+ 00bc6f78 ["CALLIND", null, ["register:0:8"]]
- 00bc363c bytes 00013fd6
+ 00bc6f78 bytes 00013fd6
- 00bc3654 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3654 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8b0:8"]]
- 00bc3654 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3654 bytes a0c22239
- 00bc3664 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bc3664 ["RETURN", null, ["register:0:8"]]
- 00bc3664 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6580e2450f27dcee9727482d60e0737a"></a>

### [`00bc3668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md) → [`00bc6fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6fa4.md) _ZN8firebase13remote_config8internal11config_info12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00bc36a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc36c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc6fe0"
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
      "00bc6fb8",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6fc4",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6fcc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc36a8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6fb8",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc6fc4",
      "READ",
      [
        "storage",
        "01156720",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc6fcc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc6fe4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc3680) · [`00bc36a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc36a0) · [`00bc36a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc36a4)
- 新版 [`00bc6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6fa4.md#insn-00bc6fbc)

~~~diff
- 00bc3680 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3680 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00bc6fbc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc6fbc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc3680 bytes 410200b4
+ 00bc6fbc bytes 410200b4
- 00bc36a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc36a0 ["INT_ADD", "register:40f0:8", ["const:bc36a0:8", "const:4:8"]]
- 00bc36a0 ["CALLIND", null, ["register:0:8"]]
- 00bc36a0 bytes 00013fd6
- 00bc36a4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc36a4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc36a4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8b0:8"]]
- 00bc36a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc36a4 bytes bfc22239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-924b15b31f5040b478cad6531b019328"></a>

### [`00bc36d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md) → [`00bc7014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7014.md) _ZN8firebase13remote_config8internal11config_info14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc7054",
      "incomplete_value": true,
      "site": "00bc7054",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3718",
      "incomplete_value": true,
      "site": "00bc3718",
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
            "const:8a8:8"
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
      "definition_site": "00bc7030",
      "incomplete_value": true,
      "site": "00bc7030",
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
      "definition_site": "00bc36f4",
      "incomplete_value": true,
      "site": "00bc36f4",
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
      "definition_site": "00bc7038",
      "incomplete_value": false,
      "site": "00bc704c",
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
            "const:97:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc36fc",
      "incomplete_value": false,
      "site": "00bc3710",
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
            "const:3cc:8"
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
      "00bc7028",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7038",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc7054",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7028",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7038",
      "PARAM",
      [
        "storage",
        "002a8097",
        null,
        "string"
      ]
    ],
    [
      "00bc7054",
      "WRITE",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc3710) · [`00bc3718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc3718) · [`00bc36e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc36e4)
- 新版 [`00bc704c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7014.md#insn-00bc704c) · [`00bc7054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7014.md#insn-00bc7054) · [`00bc7020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7014.md#insn-00bc7020)

~~~diff
- 00bc3710 ["INT_ADD", "register:40f0:8", ["const:bc3710:8", "const:4:8"]]
- 00bc3710 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc704c ["INT_ADD", "register:40f0:8", ["const:bc704c:8", "const:4:8"]]
+ 00bc704c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3710 bytes cc620294
+ 00bc704c bytes c5620294
- 00bc3718 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
- 00bc3718 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7054 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
+ 00bc7054 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3718 bytes 805604f9
+ 00bc7054 bytes 808e03f9
- 00bc36e4 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc7020 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc36e4 bytes 342b0090
+ 00bc7020 bytes 742c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f118bcc762bc8e539657cd785542b08e"></a>

### [`00bc3784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md) → [`00bc70c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc70c0.md) _ZN8firebase13remote_config8internal11config_info13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3788"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3784",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3788",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3798",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc70c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc70c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc70d4",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc3784) · [`00bc3788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc3788) · [`00bc37a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc37a0)

~~~diff
- 00bc3784 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bc3784 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bc3784 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc3784 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc3784 bytes f44fbea9
- 00bc3788 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc3788 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc3788 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc3788 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc3788 bytes fd7b01a9
- 00bc37a0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc37a0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc37a0 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-229675af3adec1b0aac0f020cfee88ea"></a>

### [`00bc37f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md) → [`00bc7130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7130.md) _ZN8firebase13remote_config8internal11config_info10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc714c",
      "incomplete_value": false,
      "site": "00bc7150",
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
      "definition_site": "00bc3810",
      "incomplete_value": false,
      "site": "00bc3814",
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
      "definition_site": "00bc715c",
      "incomplete_value": true,
      "site": "00bc7168",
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
      "definition_site": "00bc3820",
      "incomplete_value": true,
      "site": "00bc382c",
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
      "00bc714c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc715c",
      "DATA",
      [
        "storage",
        "011278d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc714c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc715c",
      "DATA",
      [
        "storage",
        "01156740",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc3814) · [`00bc380c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc380c) · [`00bc3810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc3810)
- 新版 [`00bc7150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7130.md#insn-00bc7150) · [`00bc7148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7130.md#insn-00bc7148) · [`00bc714c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7130.md#insn-00bc714c)

~~~diff
- 00bc3814 ["INT_ADD", "register:40f0:8", ["const:bc3814:8", "const:4:8"]]
- 00bc3814 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc7150 ["INT_ADD", "register:40f0:8", ["const:bc7150:8", "const:4:8"]]
+ 00bc7150 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3814 bytes c7620294
+ 00bc7150 bytes c0620294
- 00bc380c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc7148 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc380c bytes 20b7ffd0
+ 00bc7148 bytes 00b7fff0
- 00bc3810 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc3810 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3810 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3810 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc714c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc714c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc714c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc714c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3810 bytes 003c1691
+ 00bc714c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96dbce10c39a0eb0d4a425062d0e4236"></a>

### [`00bc3830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md) → [`00bc716c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc716c.md) _ZN8firebase13remote_config8internal15config_settings19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFile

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
      "definition_site": "00bc7198",
      "incomplete_value": true,
      "site": "00bc7198",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc385c",
      "incomplete_value": true,
      "site": "00bc385c",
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
            "const:8d8:8"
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
      "definition_site": "00bc7180",
      "incomplete_value": true,
      "site": "00bc7180",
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
      "definition_site": "00bc3844",
      "incomplete_value": true,
      "site": "00bc3844",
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
      "definition_site": "00bc718c",
      "incomplete_value": false,
      "site": "00bc7190",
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
            "const:91a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3850",
      "incomplete_value": false,
      "site": "00bc3854",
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
            "const:c07:8"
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
      "00bc717c",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc718c",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc7198",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc717c",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc718c",
      "PARAM",
      [
        "storage",
        "002b991a",
        null,
        "string"
      ]
    ],
    [
      "00bc7198",
      "WRITE",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc3854) · [`00bc385c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc385c) · [`00bc383c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc383c)
- 新版 [`00bc7190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc716c.md#insn-00bc7190) · [`00bc7198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc716c.md#insn-00bc7198) · [`00bc7178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc716c.md#insn-00bc7178)

~~~diff
- 00bc3854 ["INT_ADD", "register:40f0:8", ["const:bc3854:8", "const:4:8"]]
- 00bc3854 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7190 ["INT_ADD", "register:40f0:8", ["const:bc7190:8", "const:4:8"]]
+ 00bc7190 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3854 bytes 7b620294
+ 00bc7190 bytes 74620294
- 00bc385c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bc385c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7198 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:748:8"]]
+ 00bc7198 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc385c bytes 606e04f9
+ 00bc7198 bytes 60a603f9
- 00bc383c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7178 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc383c bytes 332b0090
+ 00bc7178 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d16c20460d699a68dac01b5179f4bf2"></a>

### [`00bc38b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md) → [`00bc71ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc71ec.md) _ZN8firebase13remote_config8internal15config_settings10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00bc38e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc721c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7200",
      "incomplete_value": true,
      "site": "00bc7200",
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
      "definition_site": "00bc38c4",
      "incomplete_value": true,
      "site": "00bc38c4",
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
      "00bc71fc",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc38d0",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc38d8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bc71fc",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc720c",
      "PARAM",
      [
        "storage",
        "002b991a",
        null,
        "string"
      ]
    ],
    [
      "00bc7214",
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

- 旧版 [`00bc38c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38c4) · [`00bc38d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38d8) · [`00bc38e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38e0)
- 新版 [`00bc7200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc71ec.md#insn-00bc7200)

~~~diff
- 00bc38c4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc38c4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc7200 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc7200 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc38c4 bytes 080100b5
+ 00bc7200 bytes 080100b5
- 00bc38d8 ["INT_ADD", "register:40f0:8", ["const:bc38d8:8", "const:4:8"]]
- 00bc38d8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc38d8 bytes 5a620294
- 00bc38e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bc38e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc38e0 bytes 606e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c43828ebc285771773ee67e1db6d4bca"></a>

### [`00bc38f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md) → [`00bc7230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7230.md) _ZN8firebase13remote_config8internal15config_settings10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc7260",
      "incomplete_value": true,
      "site": "00bc7260",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3924",
      "incomplete_value": true,
      "site": "00bc3924",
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
            "const:8d8:8"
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
      "definition_site": "00bc7244",
      "incomplete_value": true,
      "site": "00bc7244",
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
      "definition_site": "00bc3908",
      "incomplete_value": true,
      "site": "00bc3908",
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
      "definition_site": "00bc724c",
      "incomplete_value": false,
      "site": "00bc7258",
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
            "const:91a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3910",
      "incomplete_value": false,
      "site": "00bc391c",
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
            "const:c07:8"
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
      "00bc7240",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc724c",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc7260",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7240",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc724c",
      "PARAM",
      [
        "storage",
        "002b991a",
        null,
        "string"
      ]
    ],
    [
      "00bc7260",
      "WRITE",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc391c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc391c) · [`00bc3924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc3924) · [`00bc3900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc3900)
- 新版 [`00bc7258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7230.md#insn-00bc7258) · [`00bc7260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7230.md#insn-00bc7260) · [`00bc723c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7230.md#insn-00bc723c)

~~~diff
- 00bc391c ["INT_ADD", "register:40f0:8", ["const:bc391c:8", "const:4:8"]]
- 00bc391c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7258 ["INT_ADD", "register:40f0:8", ["const:bc7258:8", "const:4:8"]]
+ 00bc7258 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc391c bytes 49620294
+ 00bc7258 bytes 42620294
- 00bc3924 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bc3924 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7260 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:748:8"]]
+ 00bc7260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3924 bytes 606e04f9
+ 00bc7260 bytes 60a603f9
- 00bc3900 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc723c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3900 bytes 332b0090
+ 00bc723c bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21dfc2325718c23768dc6af873b8bd78"></a>

### [`00bc3944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md) → [`00bc7280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7280.md) _ZN8firebase13remote_config8internal15config_settings15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc72d8",
      "incomplete_value": true,
      "site": "00bc72d8",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc399c",
      "incomplete_value": true,
      "site": "00bc399c",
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
            "const:8e0:8"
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
      "definition_site": "00bc72b4",
      "incomplete_value": true,
      "site": "00bc72c0",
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
                "const:748:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3978",
      "incomplete_value": true,
      "site": "00bc3984",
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
                "const:8d8:8"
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
      "00bc7294",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc72b4",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc72d8",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7294",
      "READ",
      [
        "storage",
        "01156750",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc72b4",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc72d8",
      "WRITE",
      [
        "storage",
        "01156750",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc3984) · [`00bc399c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc399c) · [`00bc3954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc3954)
- 新版 [`00bc72c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7280.md#insn-00bc72c0) · [`00bc72d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7280.md#insn-00bc72d8) · [`00bc7290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7280.md#insn-00bc7290)

~~~diff
- 00bc3984 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3984 ["INT_ADD", "register:40f0:8", ["const:bc3984:8", "const:4:8"]]
- 00bc3984 ["CALLIND", null, ["register:0:8"]]
+ 00bc72c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc72c0 ["INT_ADD", "register:40f0:8", ["const:bc72c0:8", "const:4:8"]]
+ 00bc72c0 ["CALLIND", null, ["register:0:8"]]
- 00bc3984 bytes 00013fd6
+ 00bc72c0 bytes 00013fd6
- 00bc399c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc399c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8e0:8"]]
- 00bc399c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc72d8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc72d8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:750:8"]]
+ 00bc72d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc399c bytes a0822339
+ 00bc72d8 bytes a0421d39
- 00bc3954 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bc7290 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bc3954 bytes 352b0090
+ 00bc7290 bytes 752c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad69a1301bc795f5490a85f7082e9135"></a>

### [`00bc39b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md) → [`00bc72ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc72ec.md) _ZN8firebase13remote_config8internal15config_settings12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 28.57% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc39ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7348",
      "incomplete_value": true,
      "site": "00bc7348",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3a0c",
      "incomplete_value": true,
      "site": "00bc3a0c",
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
            "const:8d8:8"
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
      "site": "00bc7328"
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
      "00bc7300",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc730c",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bc39ec",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7300",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc730c",
      "READ",
      [
        "storage",
        "01156750",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7328",
      "WRITE",
      [
        "storage",
        "01156750",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc39c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc39c8) · [`00bc39ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc39ec) · [`00bc3a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc3a08)
- 新版 [`00bc7304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc72ec.md#insn-00bc7304) · [`00bc7344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc72ec.md#insn-00bc7344)

~~~diff
- 00bc39c8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc39c8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bc7304 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc7304 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc39c8 bytes 410200b4
+ 00bc7304 bytes 410200b4
- 00bc39ec ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc39ec ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc39ec ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8e0:8"]]
- 00bc39ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc39ec bytes bf822339
- 00bc3a08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3a08 ["INT_ADD", "register:40f0:8", ["const:bc3a08:8", "const:4:8"]]
- 00bc3a08 ["CALLIND", null, ["register:0:8"]]
+ 00bc7344 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc7344 ["INT_ADD", "register:40f0:8", ["const:bc7344:8", "const:4:8"]]
+ 00bc7344 ["CALLIND", null, ["register:0:8"]]
- 00bc3a08 bytes 00013fd6
+ 00bc7344 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58a3fd0cf3e5dd45cc42aadfe7be1033"></a>

### [`00bc3a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md) → [`00bc735c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc735c.md) _ZN8firebase13remote_config8internal15config_settings14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc739c",
      "incomplete_value": true,
      "site": "00bc739c",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3a60",
      "incomplete_value": true,
      "site": "00bc3a60",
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
            "const:8d8:8"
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
      "definition_site": "00bc7378",
      "incomplete_value": true,
      "site": "00bc7378",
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
      "definition_site": "00bc3a3c",
      "incomplete_value": true,
      "site": "00bc3a3c",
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
      "definition_site": "00bc7380",
      "incomplete_value": false,
      "site": "00bc7394",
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
            "const:91a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3a44",
      "incomplete_value": false,
      "site": "00bc3a58",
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
            "const:c07:8"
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
      "00bc7370",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7380",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc739c",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7370",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7380",
      "PARAM",
      [
        "storage",
        "002b991a",
        null,
        "string"
      ]
    ],
    [
      "00bc739c",
      "WRITE",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a58) · [`00bc3a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a60) · [`00bc3a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a2c)
- 新版 [`00bc7394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc735c.md#insn-00bc7394) · [`00bc739c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc735c.md#insn-00bc739c) · [`00bc7368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc735c.md#insn-00bc7368)

~~~diff
- 00bc3a58 ["INT_ADD", "register:40f0:8", ["const:bc3a58:8", "const:4:8"]]
- 00bc3a58 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7394 ["INT_ADD", "register:40f0:8", ["const:bc7394:8", "const:4:8"]]
+ 00bc7394 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3a58 bytes fa610294
+ 00bc7394 bytes f3610294
- 00bc3a60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bc3a60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc739c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:748:8"]]
+ 00bc739c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3a60 bytes 806e04f9
+ 00bc739c bytes 80a603f9
- 00bc3a2c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc7368 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc3a2c bytes 342b0090
+ 00bc7368 bytes 742c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-febfdd42571cddd835a5968f40da8df8"></a>

### [`00bc3a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md) → [`00bc73cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc73cc.md) _ZN8firebase13remote_config8internal15config_settings11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc73e8",
      "incomplete_value": false,
      "site": "00bc73ec",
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
      "definition_site": "00bc3aac",
      "incomplete_value": false,
      "site": "00bc3ab0",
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
      "definition_site": "00bc73f8",
      "incomplete_value": true,
      "site": "00bc7404",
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
      "definition_site": "00bc3abc",
      "incomplete_value": true,
      "site": "00bc3ac8",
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
      "00bc73e8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc73f8",
      "DATA",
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
      "00bc73e8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bc73f8",
      "DATA",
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

- 旧版 [`00bc3ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3ab0) · [`00bc3aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3aa8) · [`00bc3aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3aac)
- 新版 [`00bc73ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc73cc.md#insn-00bc73ec) · [`00bc73e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc73cc.md#insn-00bc73e4) · [`00bc73e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc73cc.md#insn-00bc73e8)

~~~diff
- 00bc3ab0 ["INT_ADD", "register:40f0:8", ["const:bc3ab0:8", "const:4:8"]]
- 00bc3ab0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc73ec ["INT_ADD", "register:40f0:8", ["const:bc73ec:8", "const:4:8"]]
+ 00bc73ec ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3ab0 bytes 20620294
+ 00bc73ec bytes 19620294
- 00bc3aa8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bc73e4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bc3aa8 bytes 20b7ffb0
+ 00bc73e4 bytes 00b7ffd0
- 00bc3aac ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bc3aac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3aac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3aac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc73e8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bc73e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc73e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc73e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3aac bytes 00600f91
+ 00bc73e8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


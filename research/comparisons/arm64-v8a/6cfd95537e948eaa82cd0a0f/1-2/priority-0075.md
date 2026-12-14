# v16.0.4 → v16.1.0 · 最優先の変更候補 (75)

[一覧の目次](README.md)

<a id="compare-5f18e8b2f1091691c5ea91ecb0adf6ba"></a>

### [`00bd23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md) → [`00bd5d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d34.md) _ZN8firebase4auth21action_code_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "site": "00bd2424"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd5d60"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd5d48",
      "incomplete_value": true,
      "site": "00bd5d48",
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
      "definition_site": "00bd240c",
      "incomplete_value": true,
      "site": "00bd240c",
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
      "00bd5d44",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd2414",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd241c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd5d44",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d50",
      "PARAM",
      [
        "storage",
        "002a5c9d",
        null,
        "string"
      ]
    ],
    [
      "00bd5d58",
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

- 旧版 [`00bd240c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd240c) · [`00bd241c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd241c) · [`00bd2424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd2424)
- 新版 [`00bd5d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d34.md#insn-00bd5d48)

~~~diff
- 00bd240c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd240c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd5d48 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd5d48 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd240c bytes e80000b5
+ 00bd5d48 bytes e80000b5
- 00bd241c ["INT_ADD", "register:40f0:8", ["const:bd241c:8", "const:4:8"]]
- 00bd241c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd241c bytes 89270294
- 00bd2424 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
- 00bd2424 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2424 bytes 600606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d71e14239ccb343309bfda13de005fb"></a>

### [`00bd2438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md) → [`00bd5d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d74.md) _ZN8firebase4auth21action_code_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd5da4",
      "incomplete_value": true,
      "site": "00bd5da4",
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
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2468",
      "incomplete_value": true,
      "site": "00bd2468",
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
            "const:c08:8"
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
      "definition_site": "00bd5d88",
      "incomplete_value": true,
      "site": "00bd5d88",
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
      "definition_site": "00bd244c",
      "incomplete_value": true,
      "site": "00bd244c",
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
      "definition_site": "00bd5d94",
      "incomplete_value": false,
      "site": "00bd5d9c",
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
            "const:c9d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2458",
      "incomplete_value": false,
      "site": "00bd2460",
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
            "const:ff3:8"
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
      "00bd5d84",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d94",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd5da4",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd5d84",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d94",
      "PARAM",
      [
        "storage",
        "002a5c9d",
        null,
        "string"
      ]
    ],
    [
      "00bd5da4",
      "WRITE",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2460) · [`00bd2468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2468) · [`00bd2444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2444)
- 新版 [`00bd5d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d74.md#insn-00bd5d9c) · [`00bd5da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d74.md#insn-00bd5da4) · [`00bd5d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5d74.md#insn-00bd5d80)

~~~diff
- 00bd2460 ["INT_ADD", "register:40f0:8", ["const:bd2460:8", "const:4:8"]]
- 00bd2460 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd5d9c ["INT_ADD", "register:40f0:8", ["const:bd5d9c:8", "const:4:8"]]
+ 00bd5d9c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2460 bytes 78270294
+ 00bd5d9c bytes 71270294
- 00bd2468 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
- 00bd2468 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd5da4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a78:8"]]
+ 00bd5da4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2468 bytes 600606f9
+ 00bd5da4 bytes 603e05f9
- 00bd2444 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd5d80 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2444 bytes b32a00b0
+ 00bd5d80 bytes 132c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1dd5676ffd26689f0d8d472a9e3599b"></a>

### [`00bd247c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md) → [`00bd5db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5db8.md) _ZN8firebase4auth21action_code_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd5de8",
      "incomplete_value": true,
      "site": "00bd5de8",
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
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd24ac",
      "incomplete_value": true,
      "site": "00bd24ac",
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
            "const:c08:8"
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
      "definition_site": "00bd5dcc",
      "incomplete_value": true,
      "site": "00bd5dcc",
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
      "definition_site": "00bd2490",
      "incomplete_value": true,
      "site": "00bd2490",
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
      "definition_site": "00bd5dd4",
      "incomplete_value": false,
      "site": "00bd5de0",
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
            "const:c9d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2498",
      "incomplete_value": false,
      "site": "00bd24a4",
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
            "const:ff3:8"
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
      "00bd5dc8",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5dd4",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd5de8",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd5dc8",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5dd4",
      "PARAM",
      [
        "storage",
        "002a5c9d",
        null,
        "string"
      ]
    ],
    [
      "00bd5de8",
      "WRITE",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd24a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd24a4) · [`00bd24ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd24ac) · [`00bd2488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd2488)
- 新版 [`00bd5de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5db8.md#insn-00bd5de0) · [`00bd5de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5db8.md#insn-00bd5de8) · [`00bd5dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5db8.md#insn-00bd5dc4)

~~~diff
- 00bd24a4 ["INT_ADD", "register:40f0:8", ["const:bd24a4:8", "const:4:8"]]
- 00bd24a4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd5de0 ["INT_ADD", "register:40f0:8", ["const:bd5de0:8", "const:4:8"]]
+ 00bd5de0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd24a4 bytes 67270294
+ 00bd5de0 bytes 60270294
- 00bd24ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
- 00bd24ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd5de8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a78:8"]]
+ 00bd5de8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd24ac bytes 600606f9
+ 00bd5de8 bytes 603e05f9
- 00bd2488 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd5dc4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2488 bytes b32a00b0
+ 00bd5dc4 bytes 132c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19c9404d8ad0e85096ff8f4c2c3e535f"></a>

### [`00bd2538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md) → [`00bd5e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5e74.md) _ZN8firebase4auth21action_code_exception12ReleaseClassEP7_JNIEnv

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
      "site": "00bd2574"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2594"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd5eb0"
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
      "00bd5e88",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5e94",
      "READ",
      [
        "storage",
        "01127c10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd5e9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd2578"
      ]
    ]
  ],
  "added": [
    [
      "00bd5e88",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5e94",
      "READ",
      [
        "storage",
        "01156a80",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd5e9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd5eb4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd2550) · [`00bd2574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd2574) · [`00bd257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd257c)
- 新版 [`00bd5e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5e74.md#insn-00bd5e8c)

~~~diff
- 00bd2550 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd2550 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bd5e8c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd5e8c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd2550 bytes 410200b4
+ 00bd5e8c bytes 410200b4
- 00bd2574 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2574 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2574 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c10:8"]]
- 00bd2574 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2574 bytes bf423039
- 00bd257c ["INT_ADD", "register:40f0:8", ["const:bd257c:8", "const:4:8"]]
- 00bd257c ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd257c bytes 45270294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c262de87efb62eeeb59197960bdf961"></a>

### [`00bd25a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md) → [`00bd5ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5ee4.md) _ZN8firebase4auth21action_code_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd25e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd5f24"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd25c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd25bc",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd25c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd5f28"
      ]
    ],
    [
      "unmatched:00bd25cc",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd5ef8",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5f00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd5f28"
      ]
    ],
    [
      "00bd5f08",
      "PARAM",
      [
        "storage",
        "002a5c9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd25c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25c4) · [`00bd25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25e0) · [`00bd25e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25e8)
- 新版 [`00bd5f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5ee4.md#insn-00bd5f1c)

~~~diff
- 00bd25c4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd25c4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd25c4 bytes 410100b5
- 00bd25e0 ["INT_ADD", "register:40f0:8", ["const:bd25e0:8", "const:4:8"]]
- 00bd25e0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd5f1c ["INT_ADD", "register:40f0:8", ["const:bd5f1c:8", "const:4:8"]]
+ 00bd5f1c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd25e0 bytes 18270294
+ 00bd5f1c bytes 11270294
- 00bd25e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
- 00bd25e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd25e8 bytes 800606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9ac88885a12e7b1175e35b6413e30c2"></a>

### [`00bd2618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md) → [`00bd5f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f54.md) _ZN8firebase4auth21action_code_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd5f70",
      "incomplete_value": false,
      "site": "00bd5f74",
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
      "definition_site": "00bd2634",
      "incomplete_value": false,
      "site": "00bd2638",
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
      "definition_site": "00bd5f80",
      "incomplete_value": true,
      "site": "00bd5f8c",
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
      "definition_site": "00bd2644",
      "incomplete_value": true,
      "site": "00bd2650",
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
      "00bd5f70",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd5f80",
      "DATA",
      [
        "storage",
        "01127c18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd5f70",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd5f80",
      "DATA",
      [
        "storage",
        "01156a88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2638) · [`00bd2630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2630) · [`00bd2634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2634)
- 新版 [`00bd5f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f54.md#insn-00bd5f74) · [`00bd5f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f54.md#insn-00bd5f6c) · [`00bd5f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f54.md#insn-00bd5f70)

~~~diff
- 00bd2638 ["INT_ADD", "register:40f0:8", ["const:bd2638:8", "const:4:8"]]
- 00bd2638 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd5f74 ["INT_ADD", "register:40f0:8", ["const:bd5f74:8", "const:4:8"]]
+ 00bd5f74 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd2638 bytes 3e270294
+ 00bd5f74 bytes 37270294
- 00bd2630 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd5f6c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd2630 bytes a0b6ffd0
+ 00bd5f6c bytes a0b6ff90
- 00bd2634 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd2634 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2634 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2634 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd5f70 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd5f70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd5f70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd5f70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2634 bytes 00600f91
+ 00bd5f70 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-387a7c8bf38e610aab7ca318f0e757d0"></a>

### [`00bd2654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md) → [`00bd5f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f90.md) _ZN8firebase4auth21action_code_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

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
      "site": "00bd2694"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd5fd0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2670"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd2668",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd2670",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd5fd4"
      ]
    ],
    [
      "unmatched:00bd2678",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd5fa4",
      "READ",
      [
        "storage",
        "01156a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5fac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd5fd4"
      ]
    ],
    [
      "00bd5fb4",
      "PARAM",
      [
        "storage",
        "002a5c9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd2670) · [`00bd268c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd268c) · [`00bd2694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd2694)
- 新版 [`00bd5fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5f90.md#insn-00bd5fc8)

~~~diff
- 00bd2670 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd2670 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd2670 bytes 410100b5
- 00bd268c ["INT_ADD", "register:40f0:8", ["const:bd268c:8", "const:4:8"]]
- 00bd268c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd5fc8 ["INT_ADD", "register:40f0:8", ["const:bd5fc8:8", "const:4:8"]]
+ 00bd5fc8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd268c bytes ed260294
+ 00bd5fc8 bytes e6260294
- 00bd2694 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
- 00bd2694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2694 bytes 800606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44c1cf9eaf35b72c757622c2d78d37ae"></a>

### [`00bd2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md) → [`00bd603c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd603c.md) _ZN8firebase4auth15email_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bd6068",
      "incomplete_value": true,
      "site": "00bd6068",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd272c",
      "incomplete_value": true,
      "site": "00bd272c",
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
            "const:c28:8"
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
      "definition_site": "00bd6050",
      "incomplete_value": true,
      "site": "00bd6050",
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
      "definition_site": "00bd2714",
      "incomplete_value": true,
      "site": "00bd2714",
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
      "definition_site": "00bd605c",
      "incomplete_value": false,
      "site": "00bd6060",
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
            "const:8f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2720",
      "incomplete_value": false,
      "site": "00bd2724",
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
            "const:c77:8"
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
      "00bd604c",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd605c",
      "PARAM",
      [
        "storage",
        "002a1c77",
        null,
        "string"
      ]
    ],
    [
      "00bd6068",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd604c",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd605c",
      "PARAM",
      [
        "storage",
        "002a28f7",
        null,
        "string"
      ]
    ],
    [
      "00bd6068",
      "WRITE",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd2724) · [`00bd272c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd272c) · [`00bd270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd270c)
- 新版 [`00bd6060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd603c.md#insn-00bd6060) · [`00bd6068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd603c.md#insn-00bd6068) · [`00bd6048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd603c.md#insn-00bd6048)

~~~diff
- 00bd2724 ["INT_ADD", "register:40f0:8", ["const:bd2724:8", "const:4:8"]]
- 00bd2724 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6060 ["INT_ADD", "register:40f0:8", ["const:bd6060:8", "const:4:8"]]
+ 00bd6060 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2724 bytes c7260294
+ 00bd6060 bytes c0260294
- 00bd272c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
- 00bd272c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6068 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
+ 00bd6068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd272c bytes 601606f9
+ 00bd6068 bytes 604e05f9
- 00bd270c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6048 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd270c bytes b32a00b0
+ 00bd6048 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fa833cc34e45d82b607c3cb86df0415"></a>

### [`00bd2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md) → [`00bd607c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd607c.md) _ZN8firebase4auth15email_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bd60a8",
      "incomplete_value": true,
      "site": "00bd60a8",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd276c",
      "incomplete_value": true,
      "site": "00bd276c",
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
            "const:c28:8"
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
      "definition_site": "00bd6090",
      "incomplete_value": true,
      "site": "00bd6090",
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
      "definition_site": "00bd2754",
      "incomplete_value": true,
      "site": "00bd2754",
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
      "definition_site": "00bd6098",
      "incomplete_value": false,
      "site": "00bd60a0",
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
            "const:8f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd275c",
      "incomplete_value": false,
      "site": "00bd2764",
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
            "const:c77:8"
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
      "00bd608c",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6098",
      "PARAM",
      [
        "storage",
        "002a1c77",
        null,
        "string"
      ]
    ],
    [
      "00bd60a8",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd608c",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6098",
      "PARAM",
      [
        "storage",
        "002a28f7",
        null,
        "string"
      ]
    ],
    [
      "00bd60a8",
      "WRITE",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd2764) · [`00bd276c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd276c) · [`00bd274c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd274c)
- 新版 [`00bd60a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd607c.md#insn-00bd60a0) · [`00bd60a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd607c.md#insn-00bd60a8) · [`00bd6088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd607c.md#insn-00bd6088)

~~~diff
- 00bd2764 ["INT_ADD", "register:40f0:8", ["const:bd2764:8", "const:4:8"]]
- 00bd2764 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd60a0 ["INT_ADD", "register:40f0:8", ["const:bd60a0:8", "const:4:8"]]
+ 00bd60a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2764 bytes b7260294
+ 00bd60a0 bytes b0260294
- 00bd276c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
- 00bd276c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd60a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
+ 00bd60a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd276c bytes 601606f9
+ 00bd60a8 bytes 604e05f9
- 00bd274c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6088 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd274c bytes b32a00b0
+ 00bd6088 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb501f65557186682925269881cfd080"></a>

### [`00bd2780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md) → [`00bd60bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd60bc.md) _ZN8firebase4auth15email_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd2780"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2784"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd2780",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd2784",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd60cc",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd60bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd60c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd60cc",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd2780) · [`00bd2784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd2784) · [`00bd2794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd2794)
- 新版 [`00bd60d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd60bc.md#insn-00bd60d0)

~~~diff
- 00bd2780 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd2780 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd2780 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd2780 bytes f30f1ef8
- 00bd2784 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd2784 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd2784 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd2784 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd2784 bytes fd7b01a9
- 00bd2794 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd2794 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bd60d0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd60d0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd2794 bytes 080100b5
+ 00bd60d0 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d0b23205b28b2c20a72d81163f719f8"></a>

### [`00bd27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md) → [`00bd6100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6100.md) _ZN8firebase4auth15email_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd27c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd27c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd27c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd27c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd27c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd6110",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6100",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd6104",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd6110",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27c4) · [`00bd27c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27c8) · [`00bd27d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27d8)
- 新版 [`00bd6114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6100.md#insn-00bd6114)

~~~diff
- 00bd27c4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd27c4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd27c4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd27c4 bytes f30f1ef8
- 00bd27c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd27c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd27c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd27c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd27c8 bytes fd7b01a9
- 00bd27d8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd27d8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd6114 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd6114 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd27d8 bytes 080100b5
+ 00bd6114 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc903365ef2289717366f8e1d9d9e762"></a>

### [`00bd2880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md) → [`00bd61bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd61bc.md) _ZN8firebase4auth15email_exception12ReleaseClassEP7_JNIEnv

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
      "site": "00bd28bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6218",
      "incomplete_value": true,
      "site": "00bd6218",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd28dc",
      "incomplete_value": true,
      "site": "00bd28dc",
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
            "const:c28:8"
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
      "site": "00bd61f8"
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
      "00bd61d0",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61dc",
      "READ",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bd28bc",
      "WRITE",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd61d0",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61dc",
      "READ",
      [
        "storage",
        "01156aa0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd61f8",
      "WRITE",
      [
        "storage",
        "01156aa0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd2898) · [`00bd28bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd28bc) · [`00bd28d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd28d8)
- 新版 [`00bd61d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd61bc.md#insn-00bd61d4) · [`00bd6214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd61bc.md#insn-00bd6214)

~~~diff
- 00bd2898 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd2898 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bd61d4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd61d4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd2898 bytes 410200b4
+ 00bd61d4 bytes 410200b4
- 00bd28bc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd28bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd28bc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c30:8"]]
- 00bd28bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd28bc bytes bfc23039
- 00bd28d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd28d8 ["INT_ADD", "register:40f0:8", ["const:bd28d8:8", "const:4:8"]]
- 00bd28d8 ["CALLIND", null, ["register:0:8"]]
+ 00bd6214 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd6214 ["INT_ADD", "register:40f0:8", ["const:bd6214:8", "const:4:8"]]
+ 00bd6214 ["CALLIND", null, ["register:0:8"]]
- 00bd28d8 bytes 00013fd6
+ 00bd6214 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-142754b1a7b7779ae9f00b45b9e8558d"></a>

### [`00bd28f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md) → [`00bd622c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd622c.md) _ZN8firebase4auth15email_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd626c",
      "incomplete_value": true,
      "site": "00bd626c",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2930",
      "incomplete_value": true,
      "site": "00bd2930",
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
            "const:c28:8"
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
      "definition_site": "00bd6248",
      "incomplete_value": true,
      "site": "00bd6248",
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
      "definition_site": "00bd290c",
      "incomplete_value": true,
      "site": "00bd290c",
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
      "definition_site": "00bd6250",
      "incomplete_value": false,
      "site": "00bd6264",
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
            "const:8f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2914",
      "incomplete_value": false,
      "site": "00bd2928",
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
            "const:c77:8"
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
      "00bd6240",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6250",
      "PARAM",
      [
        "storage",
        "002a1c77",
        null,
        "string"
      ]
    ],
    [
      "00bd626c",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6240",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6250",
      "PARAM",
      [
        "storage",
        "002a28f7",
        null,
        "string"
      ]
    ],
    [
      "00bd626c",
      "WRITE",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd2928) · [`00bd2930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd2930) · [`00bd28fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd28fc)
- 新版 [`00bd6264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd622c.md#insn-00bd6264) · [`00bd626c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd622c.md#insn-00bd626c) · [`00bd6238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd622c.md#insn-00bd6238)

~~~diff
- 00bd2928 ["INT_ADD", "register:40f0:8", ["const:bd2928:8", "const:4:8"]]
- 00bd2928 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6264 ["INT_ADD", "register:40f0:8", ["const:bd6264:8", "const:4:8"]]
+ 00bd6264 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2928 bytes 46260294
+ 00bd6264 bytes 3f260294
- 00bd2930 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
- 00bd2930 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd626c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a98:8"]]
+ 00bd626c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2930 bytes 801606f9
+ 00bd626c bytes 804e05f9
- 00bd28fc ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd6238 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd28fc bytes b42a00b0
+ 00bd6238 bytes 142c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15a5c56e44c9efcd58f52225d68d0cf7"></a>

### [`00bd2960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md) → [`00bd629c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd629c.md) _ZN8firebase4auth15email_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd62b8",
      "incomplete_value": false,
      "site": "00bd62bc",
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
      "definition_site": "00bd297c",
      "incomplete_value": false,
      "site": "00bd2980",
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
      "definition_site": "00bd62c8",
      "incomplete_value": true,
      "site": "00bd62d4",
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
      "definition_site": "00bd298c",
      "incomplete_value": true,
      "site": "00bd2998",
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
      "00bd62b8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd62c8",
      "DATA",
      [
        "storage",
        "01127c38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd62b8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd62c8",
      "DATA",
      [
        "storage",
        "01156aa8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd2980) · [`00bd2978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd2978) · [`00bd297c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd297c)
- 新版 [`00bd62bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd629c.md#insn-00bd62bc) · [`00bd62b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd629c.md#insn-00bd62b4) · [`00bd62b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd629c.md#insn-00bd62b8)

~~~diff
- 00bd2980 ["INT_ADD", "register:40f0:8", ["const:bd2980:8", "const:4:8"]]
- 00bd2980 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd62bc ["INT_ADD", "register:40f0:8", ["const:bd62bc:8", "const:4:8"]]
+ 00bd62bc ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd2980 bytes 6c260294
+ 00bd62bc bytes 65260294
- 00bd2978 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd62b4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd2978 bytes a0b6ffd0
+ 00bd62b4 bytes 80b6fff0
- 00bd297c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd297c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd297c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd297c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd62b8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd62b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd62b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd62b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd297c bytes 00600f91
+ 00bd62b8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bcb7230a3205dbc0edf36f075555ff4"></a>

### [`00bd299c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md) → [`00bd62d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd62d8.md) _ZN8firebase4auth15email_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6318",
      "incomplete_value": true,
      "site": "00bd6318",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29dc",
      "incomplete_value": true,
      "site": "00bd29dc",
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
            "const:c28:8"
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
      "definition_site": "00bd62f4",
      "incomplete_value": true,
      "site": "00bd62f4",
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
      "definition_site": "00bd29b8",
      "incomplete_value": true,
      "site": "00bd29b8",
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
      "definition_site": "00bd62fc",
      "incomplete_value": false,
      "site": "00bd6310",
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
            "const:8f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29c0",
      "incomplete_value": false,
      "site": "00bd29d4",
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
            "const:c77:8"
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
      "00bd62ec",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd62fc",
      "PARAM",
      [
        "storage",
        "002a1c77",
        null,
        "string"
      ]
    ],
    [
      "00bd6318",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd62ec",
      "READ",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd62fc",
      "PARAM",
      [
        "storage",
        "002a28f7",
        null,
        "string"
      ]
    ],
    [
      "00bd6318",
      "WRITE",
      [
        "storage",
        "01156a98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd29d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29d4) · [`00bd29dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29dc) · [`00bd29a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29a8)
- 新版 [`00bd6310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd62d8.md#insn-00bd6310) · [`00bd6318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd62d8.md#insn-00bd6318) · [`00bd62e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd62d8.md#insn-00bd62e4)

~~~diff
- 00bd29d4 ["INT_ADD", "register:40f0:8", ["const:bd29d4:8", "const:4:8"]]
- 00bd29d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6310 ["INT_ADD", "register:40f0:8", ["const:bd6310:8", "const:4:8"]]
+ 00bd6310 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd29d4 bytes 1b260294
+ 00bd6310 bytes 14260294
- 00bd29dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
- 00bd29dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6318 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a98:8"]]
+ 00bd6318 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd29dc bytes 801606f9
+ 00bd6318 bytes 804e05f9
- 00bd29a8 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd62e4 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd29a8 bytes b42a00b0
+ 00bd62e4 bytes 142c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da77e95e82ede61240b4cf96cfeefa7c"></a>

### [`00bd2a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md) → [`00bd6348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6348.md) _ZN8firebase4auth15email_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd6364",
      "incomplete_value": false,
      "site": "00bd6368",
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
      "definition_site": "00bd2a28",
      "incomplete_value": false,
      "site": "00bd2a2c",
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
      "definition_site": "00bd6374",
      "incomplete_value": true,
      "site": "00bd6380",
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
      "definition_site": "00bd2a38",
      "incomplete_value": true,
      "site": "00bd2a44",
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
      "00bd6364",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6374",
      "DATA",
      [
        "storage",
        "01127c40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6364",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd6374",
      "DATA",
      [
        "storage",
        "01156ab0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a2c) · [`00bd2a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a24) · [`00bd2a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a28)
- 新版 [`00bd6368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6348.md#insn-00bd6368) · [`00bd6360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6348.md#insn-00bd6360) · [`00bd6364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6348.md#insn-00bd6364)

~~~diff
- 00bd2a2c ["INT_ADD", "register:40f0:8", ["const:bd2a2c:8", "const:4:8"]]
- 00bd2a2c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd6368 ["INT_ADD", "register:40f0:8", ["const:bd6368:8", "const:4:8"]]
+ 00bd6368 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd2a2c bytes 41260294
+ 00bd6368 bytes 3a260294
- 00bd2a24 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd6360 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd2a24 bytes a0b6fff0
+ 00bd6360 bytes a0b6ff90
- 00bd2a28 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd2a28 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2a28 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2a28 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6364 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd6364 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6364 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6364 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2a28 bytes 003c1691
+ 00bd6364 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d304b5f97e33fd6228746d0239659712"></a>

### [`00bd2a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md) → [`00bd6384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6384.md) _ZN8firebase4auth23weak_password_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bd63b0",
      "incomplete_value": true,
      "site": "00bd63b0",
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
      "definition_site": "00bd2a74",
      "incomplete_value": true,
      "site": "00bd2a74",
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
      "definition_site": "00bd6398",
      "incomplete_value": true,
      "site": "00bd6398",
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
      "definition_site": "00bd2a5c",
      "incomplete_value": true,
      "site": "00bd2a5c",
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
      "definition_site": "00bd63a4",
      "incomplete_value": false,
      "site": "00bd63a8",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2a68",
      "incomplete_value": false,
      "site": "00bd2a6c",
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
            "const:55a:8"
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
      "00bd6394",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63a4",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd63b0",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6394",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63a4",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd63b0",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a6c) · [`00bd2a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a74) · [`00bd2a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a54)
- 新版 [`00bd63a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6384.md#insn-00bd63a8) · [`00bd63b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6384.md#insn-00bd63b0) · [`00bd6390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6384.md#insn-00bd6390)

~~~diff
- 00bd2a6c ["INT_ADD", "register:40f0:8", ["const:bd2a6c:8", "const:4:8"]]
- 00bd2a6c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd63a8 ["INT_ADD", "register:40f0:8", ["const:bd63a8:8", "const:4:8"]]
+ 00bd63a8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2a6c bytes f5250294
+ 00bd63a8 bytes ee250294
- 00bd2a74 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00bd2a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd63b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00bd63b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2a74 bytes 602606f9
+ 00bd63b0 bytes 605e05f9
- 00bd2a54 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6390 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2a54 bytes b32a00b0
+ 00bd6390 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0b712651f28da7196911aba82a58091"></a>

### [`00bd2a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md) → [`00bd63c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd63c4.md) _ZN8firebase4auth23weak_password_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bd63f0",
      "incomplete_value": true,
      "site": "00bd63f0",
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
      "definition_site": "00bd2ab4",
      "incomplete_value": true,
      "site": "00bd2ab4",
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
      "definition_site": "00bd63d8",
      "incomplete_value": true,
      "site": "00bd63d8",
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
      "definition_site": "00bd2a9c",
      "incomplete_value": true,
      "site": "00bd2a9c",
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
      "definition_site": "00bd63e0",
      "incomplete_value": false,
      "site": "00bd63e8",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2aa4",
      "incomplete_value": false,
      "site": "00bd2aac",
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
            "const:55a:8"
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
      "00bd63d4",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63e0",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd63f0",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd63d4",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63e0",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd63f0",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2aac) · [`00bd2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2ab4) · [`00bd2a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2a94)
- 新版 [`00bd63e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd63c4.md#insn-00bd63e8) · [`00bd63f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd63c4.md#insn-00bd63f0) · [`00bd63d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd63c4.md#insn-00bd63d0)

~~~diff
- 00bd2aac ["INT_ADD", "register:40f0:8", ["const:bd2aac:8", "const:4:8"]]
- 00bd2aac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd63e8 ["INT_ADD", "register:40f0:8", ["const:bd63e8:8", "const:4:8"]]
+ 00bd63e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2aac bytes e5250294
+ 00bd63e8 bytes de250294
- 00bd2ab4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00bd2ab4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd63f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00bd63f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2ab4 bytes 602606f9
+ 00bd63f0 bytes 605e05f9
- 00bd2a94 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd63d0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2a94 bytes b32a00b0
+ 00bd63d0 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db4c7a522b6ce9b604f4943bb28ba699"></a>

### [`00bd2ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md) → [`00bd6404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6404.md) _ZN8firebase4auth23weak_password_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6434",
      "incomplete_value": true,
      "site": "00bd6434",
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
      "definition_site": "00bd2af8",
      "incomplete_value": true,
      "site": "00bd2af8",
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
      "definition_site": "00bd6418",
      "incomplete_value": true,
      "site": "00bd6418",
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
      "definition_site": "00bd2adc",
      "incomplete_value": true,
      "site": "00bd2adc",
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
      "definition_site": "00bd6424",
      "incomplete_value": false,
      "site": "00bd642c",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ae8",
      "incomplete_value": false,
      "site": "00bd2af0",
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
            "const:55a:8"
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
      "00bd6414",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6424",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd6434",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6414",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6424",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd6434",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2af0) · [`00bd2af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2af8) · [`00bd2ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2ad4)
- 新版 [`00bd642c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6404.md#insn-00bd642c) · [`00bd6434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6404.md#insn-00bd6434) · [`00bd6410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6404.md#insn-00bd6410)

~~~diff
- 00bd2af0 ["INT_ADD", "register:40f0:8", ["const:bd2af0:8", "const:4:8"]]
- 00bd2af0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd642c ["INT_ADD", "register:40f0:8", ["const:bd642c:8", "const:4:8"]]
+ 00bd642c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2af0 bytes d4250294
+ 00bd642c bytes cd250294
- 00bd2af8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00bd2af8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6434 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00bd6434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2af8 bytes 602606f9
+ 00bd6434 bytes 605e05f9
- 00bd2ad4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6410 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2ad4 bytes b32a00b0
+ 00bd6410 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65a62063c747919aa75ebe60fcb86d4a"></a>

### [`00bd2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md) → [`00bd6448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6448.md) _ZN8firebase4auth23weak_password_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6478",
      "incomplete_value": true,
      "site": "00bd6478",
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
      "definition_site": "00bd2b3c",
      "incomplete_value": true,
      "site": "00bd2b3c",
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
      "definition_site": "00bd645c",
      "incomplete_value": true,
      "site": "00bd645c",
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
      "definition_site": "00bd2b20",
      "incomplete_value": true,
      "site": "00bd2b20",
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
      "definition_site": "00bd6464",
      "incomplete_value": false,
      "site": "00bd6470",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b28",
      "incomplete_value": false,
      "site": "00bd2b34",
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
            "const:55a:8"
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
      "00bd6458",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6464",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd6478",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6458",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6464",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd6478",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b34) · [`00bd2b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b3c) · [`00bd2b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b18)
- 新版 [`00bd6470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6448.md#insn-00bd6470) · [`00bd6478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6448.md#insn-00bd6478) · [`00bd6454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6448.md#insn-00bd6454)

~~~diff
- 00bd2b34 ["INT_ADD", "register:40f0:8", ["const:bd2b34:8", "const:4:8"]]
- 00bd2b34 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6470 ["INT_ADD", "register:40f0:8", ["const:bd6470:8", "const:4:8"]]
+ 00bd6470 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2b34 bytes c3250294
+ 00bd6470 bytes bc250294
- 00bd2b3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00bd2b3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6478 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00bd6478 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2b3c bytes 602606f9
+ 00bd6478 bytes 605e05f9
- 00bd2b18 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6454 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2b18 bytes b32a00b0
+ 00bd6454 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2c7b18ab532cef5fbeb5b915b78c416"></a>

### [`00bd2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md) → [`00bd6498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6498.md) _ZN8firebase4auth23weak_password_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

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
      "site": "00bd2bb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd64f0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd64cc",
      "incomplete_value": true,
      "site": "00bd64d8",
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
                "const:ab8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b90",
      "incomplete_value": true,
      "site": "00bd2b9c",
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
      "00bd64ac",
      "READ",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bd2b90",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd2bb4",
      "WRITE",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd64ac",
      "READ",
      [
        "storage",
        "01156ac0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd64cc",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd64f0",
      "WRITE",
      [
        "storage",
        "01156ac0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md#insn-00bd2b9c) · [`00bd2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md#insn-00bd2bb4)
- 新版 [`00bd64d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6498.md#insn-00bd64d8) · [`00bd64f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6498.md#insn-00bd64f0)

~~~diff
- 00bd2b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2b9c ["INT_ADD", "register:40f0:8", ["const:bd2b9c:8", "const:4:8"]]
- 00bd2b9c ["CALLIND", null, ["register:0:8"]]
+ 00bd64d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd64d8 ["INT_ADD", "register:40f0:8", ["const:bd64d8:8", "const:4:8"]]
+ 00bd64d8 ["CALLIND", null, ["register:0:8"]]
- 00bd2b9c bytes 00013fd6
+ 00bd64d8 bytes 00013fd6
- 00bd2bb4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd2bb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c50:8"]]
- 00bd2bb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd2bb4 bytes a0423139
+ 00bd64f0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd64f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ac0:8"]]
+ 00bd64f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd64f0 bytes a0022b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55c3da2adc7af21f4bcb2f949f0367fc"></a>

### [`00bd2bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md) → [`00bd6504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6504.md) _ZN8firebase4auth23weak_password_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 14.29% / 新版 14.29%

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
      "site": "00bd2c04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2c24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6540"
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
      "00bd6518",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd2be8",
      "READ",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd652c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd2c08"
      ]
    ]
  ],
  "added": [
    [
      "00bd6518",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6524",
      "READ",
      [
        "storage",
        "01156ac0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd652c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6544"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c04) · [`00bd2c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c0c) · [`00bd2c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c20)

~~~diff
- 00bd2c04 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2c04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2c04 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c50:8"]]
- 00bd2c04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2c04 bytes bf423139
- 00bd2c0c ["INT_ADD", "register:40f0:8", ["const:bd2c0c:8", "const:4:8"]]
- 00bd2c0c ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd2c0c bytes a1250294
- 00bd2c20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2c20 ["INT_ADD", "register:40f0:8", ["const:bd2c20:8", "const:4:8"]]
- 00bd2c20 ["CALLIND", null, ["register:0:8"]]
- 00bd2c20 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d046ded41c404e53cb86d236cf8f620"></a>

### [`00bd2c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md) → [`00bd6574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6574.md) _ZN8firebase4auth23weak_password_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd65b4",
      "incomplete_value": true,
      "site": "00bd65b4",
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
      "definition_site": "00bd2c78",
      "incomplete_value": true,
      "site": "00bd2c78",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd6590",
      "incomplete_value": true,
      "site": "00bd6590",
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
      "definition_site": "00bd2c54",
      "incomplete_value": true,
      "site": "00bd2c54",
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
      "definition_site": "00bd6598",
      "incomplete_value": false,
      "site": "00bd65ac",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2c5c",
      "incomplete_value": false,
      "site": "00bd2c70",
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
            "const:55a:8"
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
      "00bd6588",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6598",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd65b4",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6588",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6598",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd65b4",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c70) · [`00bd2c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c78) · [`00bd2c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c44)
- 新版 [`00bd65ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6574.md#insn-00bd65ac) · [`00bd65b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6574.md#insn-00bd65b4) · [`00bd6580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6574.md#insn-00bd6580)

~~~diff
- 00bd2c70 ["INT_ADD", "register:40f0:8", ["const:bd2c70:8", "const:4:8"]]
- 00bd2c70 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd65ac ["INT_ADD", "register:40f0:8", ["const:bd65ac:8", "const:4:8"]]
+ 00bd65ac ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2c70 bytes 74250294
+ 00bd65ac bytes 6d250294
- 00bd2c78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
- 00bd2c78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd65b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ab8:8"]]
+ 00bd65b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2c78 bytes 802606f9
+ 00bd65b4 bytes 805e05f9
- 00bd2c44 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd6580 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd2c44 bytes b42a00b0
+ 00bd6580 bytes 142c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1c7c9c19107cd3755115e01c0feeb00"></a>

### [`00bd2ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md) → [`00bd65e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd65e4.md) _ZN8firebase4auth23weak_password_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6600",
      "incomplete_value": false,
      "site": "00bd6604",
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
      "definition_site": "00bd2cc4",
      "incomplete_value": false,
      "site": "00bd2cc8",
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
      "definition_site": "00bd6610",
      "incomplete_value": true,
      "site": "00bd661c",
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
      "definition_site": "00bd2cd4",
      "incomplete_value": true,
      "site": "00bd2ce0",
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
      "00bd6600",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6610",
      "DATA",
      [
        "storage",
        "01127c58",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6600",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd6610",
      "DATA",
      [
        "storage",
        "01156ac8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cc8) · [`00bd2cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cc0) · [`00bd2cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cc4)
- 新版 [`00bd6604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd65e4.md#insn-00bd6604) · [`00bd65fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd65e4.md#insn-00bd65fc) · [`00bd6600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd65e4.md#insn-00bd6600)

~~~diff
- 00bd2cc8 ["INT_ADD", "register:40f0:8", ["const:bd2cc8:8", "const:4:8"]]
- 00bd2cc8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd6604 ["INT_ADD", "register:40f0:8", ["const:bd6604:8", "const:4:8"]]
+ 00bd6604 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd2cc8 bytes 9a250294
+ 00bd6604 bytes 93250294
- 00bd2cc0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd65fc ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd2cc0 bytes a0b6ffd0
+ 00bd65fc bytes 80b6fff0
- 00bd2cc4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd2cc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2cc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2cc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6600 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd6600 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6600 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6600 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2cc4 bytes 00600f91
+ 00bd6600 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a64b47762c849139b5d6614398219e3"></a>

### [`00bd2ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md) → [`00bd6620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6620.md) _ZN8firebase4auth23weak_password_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6660",
      "incomplete_value": true,
      "site": "00bd6660",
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
      "definition_site": "00bd2d24",
      "incomplete_value": true,
      "site": "00bd2d24",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd663c",
      "incomplete_value": true,
      "site": "00bd663c",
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
      "definition_site": "00bd2d00",
      "incomplete_value": true,
      "site": "00bd2d00",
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
      "definition_site": "00bd6644",
      "incomplete_value": false,
      "site": "00bd6658",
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
            "const:211:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d08",
      "incomplete_value": false,
      "site": "00bd2d1c",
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
            "const:55a:8"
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
      "00bd6634",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6644",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd6660",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6634",
      "READ",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6644",
      "PARAM",
      [
        "storage",
        "002b0211",
        null,
        "string"
      ]
    ],
    [
      "00bd6660",
      "WRITE",
      [
        "storage",
        "01156ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2d1c) · [`00bd2d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2d24) · [`00bd2cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2cf0)
- 新版 [`00bd6658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6620.md#insn-00bd6658) · [`00bd6660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6620.md#insn-00bd6660) · [`00bd662c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6620.md#insn-00bd662c)

~~~diff
- 00bd2d1c ["INT_ADD", "register:40f0:8", ["const:bd2d1c:8", "const:4:8"]]
- 00bd2d1c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6658 ["INT_ADD", "register:40f0:8", ["const:bd6658:8", "const:4:8"]]
+ 00bd6658 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2d1c bytes 49250294
+ 00bd6658 bytes 42250294
- 00bd2d24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
- 00bd2d24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6660 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ab8:8"]]
+ 00bd6660 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2d24 bytes 802606f9
+ 00bd6660 bytes 805e05f9
- 00bd2cf0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd662c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd2cf0 bytes b42a00b0
+ 00bd662c bytes 142c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-145005039966779b597e7af303cfb0e9"></a>

### [`00bd2d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md) → [`00bd6690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6690.md) _ZN8firebase4auth23weak_password_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd66ac",
      "incomplete_value": false,
      "site": "00bd66b0",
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
      "definition_site": "00bd2d70",
      "incomplete_value": false,
      "site": "00bd2d74",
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
      "definition_site": "00bd66bc",
      "incomplete_value": true,
      "site": "00bd66c8",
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
      "definition_site": "00bd2d80",
      "incomplete_value": true,
      "site": "00bd2d8c",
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
      "00bd66ac",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd66bc",
      "DATA",
      [
        "storage",
        "01127c60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd66ac",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd66bc",
      "DATA",
      [
        "storage",
        "01156ad0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d74) · [`00bd2d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d6c) · [`00bd2d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d70)
- 新版 [`00bd66b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6690.md#insn-00bd66b0) · [`00bd66a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6690.md#insn-00bd66a8) · [`00bd66ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6690.md#insn-00bd66ac)

~~~diff
- 00bd2d74 ["INT_ADD", "register:40f0:8", ["const:bd2d74:8", "const:4:8"]]
- 00bd2d74 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd66b0 ["INT_ADD", "register:40f0:8", ["const:bd66b0:8", "const:4:8"]]
+ 00bd66b0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd2d74 bytes 6f250294
+ 00bd66b0 bytes 68250294
- 00bd2d6c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd66a8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd2d6c bytes a0b6fff0
+ 00bd66a8 bytes a0b6ff90
- 00bd2d70 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd2d70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2d70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2d70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd66ac ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd66ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd66ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd66ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2d70 bytes 003c1691
+ 00bd66ac bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16f20986bae04623f7b6de61efe2ec96"></a>

### [`00bd2d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md) → [`00bd66cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd66cc.md) _ZN8firebase4auth29invalid_credentials_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_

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
      "definition_site": "00bd66f8",
      "incomplete_value": true,
      "site": "00bd66f8",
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
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2dbc",
      "incomplete_value": true,
      "site": "00bd2dbc",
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
            "const:c68:8"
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
      "definition_site": "00bd66e0",
      "incomplete_value": true,
      "site": "00bd66e0",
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
      "definition_site": "00bd2da4",
      "incomplete_value": true,
      "site": "00bd2da4",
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
      "definition_site": "00bd66ec",
      "incomplete_value": false,
      "site": "00bd66f0",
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
            "const:9a9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2db0",
      "incomplete_value": false,
      "site": "00bd2db4",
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
            "const:c75:8"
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
      "00bd66dc",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd66ec",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd66f8",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd66dc",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd66ec",
      "PARAM",
      [
        "storage",
        "002ba9a9",
        null,
        "string"
      ]
    ],
    [
      "00bd66f8",
      "WRITE",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2db4) · [`00bd2dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2dbc) · [`00bd2d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2d9c)
- 新版 [`00bd66f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd66cc.md#insn-00bd66f0) · [`00bd66f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd66cc.md#insn-00bd66f8) · [`00bd66d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd66cc.md#insn-00bd66d8)

~~~diff
- 00bd2db4 ["INT_ADD", "register:40f0:8", ["const:bd2db4:8", "const:4:8"]]
- 00bd2db4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd66f0 ["INT_ADD", "register:40f0:8", ["const:bd66f0:8", "const:4:8"]]
+ 00bd66f0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2db4 bytes 23250294
+ 00bd66f0 bytes 1c250294
- 00bd2dbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
- 00bd2dbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd66f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad8:8"]]
+ 00bd66f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2dbc bytes 603606f9
+ 00bd66f8 bytes 606e05f9
- 00bd2d9c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd66d8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2d9c bytes b32a00b0
+ 00bd66d8 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9448a41120d17623c5fe2bae1404b444"></a>

### [`00bd2dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md) → [`00bd670c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd670c.md) _ZN8firebase4auth29invalid_credentials_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_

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
      "definition_site": "00bd6738",
      "incomplete_value": true,
      "site": "00bd6738",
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
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2dfc",
      "incomplete_value": true,
      "site": "00bd2dfc",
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
            "const:c68:8"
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
      "definition_site": "00bd6720",
      "incomplete_value": true,
      "site": "00bd6720",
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
      "definition_site": "00bd2de4",
      "incomplete_value": true,
      "site": "00bd2de4",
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
      "definition_site": "00bd6728",
      "incomplete_value": false,
      "site": "00bd6730",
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
            "const:9a9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2dec",
      "incomplete_value": false,
      "site": "00bd2df4",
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
            "const:c75:8"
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
      "00bd671c",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6728",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd6738",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd671c",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6728",
      "PARAM",
      [
        "storage",
        "002ba9a9",
        null,
        "string"
      ]
    ],
    [
      "00bd6738",
      "WRITE",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2df4) · [`00bd2dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2dfc) · [`00bd2ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2ddc)
- 新版 [`00bd6730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd670c.md#insn-00bd6730) · [`00bd6738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd670c.md#insn-00bd6738) · [`00bd6718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd670c.md#insn-00bd6718)

~~~diff
- 00bd2df4 ["INT_ADD", "register:40f0:8", ["const:bd2df4:8", "const:4:8"]]
- 00bd2df4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6730 ["INT_ADD", "register:40f0:8", ["const:bd6730:8", "const:4:8"]]
+ 00bd6730 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2df4 bytes 13250294
+ 00bd6730 bytes 0c250294
- 00bd2dfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
- 00bd2dfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6738 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad8:8"]]
+ 00bd6738 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2dfc bytes 603606f9
+ 00bd6738 bytes 606e05f9
- 00bd2ddc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6718 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2ddc bytes b32a00b0
+ 00bd6718 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2f1d1f27ca573dde35198d84d1368dd"></a>

### [`00bd2e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md) → [`00bd674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd674c.md) _ZN8firebase4auth29invalid_credentials_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd677c",
      "incomplete_value": true,
      "site": "00bd677c",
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
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e40",
      "incomplete_value": true,
      "site": "00bd2e40",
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
            "const:c68:8"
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
      "definition_site": "00bd6760",
      "incomplete_value": true,
      "site": "00bd6760",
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
      "definition_site": "00bd2e24",
      "incomplete_value": true,
      "site": "00bd2e24",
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
      "definition_site": "00bd676c",
      "incomplete_value": false,
      "site": "00bd6774",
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
            "const:9a9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e30",
      "incomplete_value": false,
      "site": "00bd2e38",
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
            "const:c75:8"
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
      "00bd675c",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd676c",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd677c",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd675c",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd676c",
      "PARAM",
      [
        "storage",
        "002ba9a9",
        null,
        "string"
      ]
    ],
    [
      "00bd677c",
      "WRITE",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e38) · [`00bd2e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e40) · [`00bd2e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e1c)
- 新版 [`00bd6774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd674c.md#insn-00bd6774) · [`00bd677c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd674c.md#insn-00bd677c) · [`00bd6758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd674c.md#insn-00bd6758)

~~~diff
- 00bd2e38 ["INT_ADD", "register:40f0:8", ["const:bd2e38:8", "const:4:8"]]
- 00bd2e38 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6774 ["INT_ADD", "register:40f0:8", ["const:bd6774:8", "const:4:8"]]
+ 00bd6774 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2e38 bytes 02250294
+ 00bd6774 bytes fb240294
- 00bd2e40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
- 00bd2e40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd677c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad8:8"]]
+ 00bd677c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2e40 bytes 603606f9
+ 00bd677c bytes 606e05f9
- 00bd2e1c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6758 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd2e1c bytes b32a00b0
+ 00bd6758 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1cb310cd0975eea36948bba0a893ef1"></a>

### [`00bd2e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md) → [`00bd6790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6790.md) _ZN8firebase4auth29invalid_credentials_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2e54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2e58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2e58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd2e54",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd2e58",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd67a0",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6790",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd6794",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd67a0",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e54) · [`00bd2e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e58) · [`00bd2e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e68)
- 新版 [`00bd67a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6790.md#insn-00bd67a4)

~~~diff
- 00bd2e54 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd2e54 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd2e54 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd2e54 bytes f30f1ef8
- 00bd2e58 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd2e58 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd2e58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd2e58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd2e58 bytes fd7b01a9
- 00bd2e68 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd2e68 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd67a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd67a4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd2e68 bytes 080100b5
+ 00bd67a4 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa19ad2d7cf24123082b25d1f3f28edc"></a>

### [`00bd2ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md) → [`00bd67e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd67e0.md) _ZN8firebase4auth29invalid_credentials_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd6838",
      "incomplete_value": true,
      "site": "00bd6838",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2efc",
      "incomplete_value": true,
      "site": "00bd2efc",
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
            "const:c70:8"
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
      "definition_site": "00bd6814",
      "incomplete_value": true,
      "site": "00bd6820",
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
                "const:ad8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ed8",
      "incomplete_value": true,
      "site": "00bd2ee4",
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
                "const:c68:8"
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
      "00bd67f4",
      "READ",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6814",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6838",
      "WRITE",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd67f4",
      "READ",
      [
        "storage",
        "01156ae0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6814",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6838",
      "WRITE",
      [
        "storage",
        "01156ae0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2ee4) · [`00bd2efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2efc) · [`00bd2eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2eb4)
- 新版 [`00bd6820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd67e0.md#insn-00bd6820) · [`00bd6838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd67e0.md#insn-00bd6838) · [`00bd67f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd67e0.md#insn-00bd67f0)

~~~diff
- 00bd2ee4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2ee4 ["INT_ADD", "register:40f0:8", ["const:bd2ee4:8", "const:4:8"]]
- 00bd2ee4 ["CALLIND", null, ["register:0:8"]]
+ 00bd6820 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd6820 ["INT_ADD", "register:40f0:8", ["const:bd6820:8", "const:4:8"]]
+ 00bd6820 ["CALLIND", null, ["register:0:8"]]
- 00bd2ee4 bytes 00013fd6
+ 00bd6820 bytes 00013fd6
- 00bd2efc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd2efc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c70:8"]]
- 00bd2efc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd6838 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd6838 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ae0:8"]]
+ 00bd6838 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd2efc bytes a0c23139
+ 00bd6838 bytes a0822b39
- 00bd2eb4 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd67f0 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd2eb4 bytes b52a00b0
+ 00bd67f0 bytes 152c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d527d8641304ec8970133184688dd59"></a>

### [`00bd2f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md) → [`00bd684c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd684c.md) _ZN8firebase4auth29invalid_credentials_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 33.33% / 新版 28.57%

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
      "site": "00bd2f4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2f6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6888"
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
      "00bd6860",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd686c",
      "READ",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6874",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd2f50"
      ]
    ]
  ],
  "added": [
    [
      "00bd6860",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd686c",
      "READ",
      [
        "storage",
        "01156ae0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6874",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd688c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f28) · [`00bd2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f4c) · [`00bd2f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f54)
- 新版 [`00bd6864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd684c.md#insn-00bd6864)

~~~diff
- 00bd2f28 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd2f28 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bd6864 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd6864 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bd2f28 bytes 410200b4
+ 00bd6864 bytes 410200b4
- 00bd2f4c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2f4c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2f4c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c70:8"]]
- 00bd2f4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2f4c bytes bfc23139
- 00bd2f54 ["INT_ADD", "register:40f0:8", ["const:bd2f54:8", "const:4:8"]]
- 00bd2f54 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd2f54 bytes cf240294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bf4de6a04df0e97883074dc9b97643c"></a>

### [`00bd2f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md) → [`00bd68bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd68bc.md) _ZN8firebase4auth29invalid_credentials_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd2fc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd68fc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd2f9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd2f94",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd2f9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6900"
      ]
    ],
    [
      "unmatched:00bd2fa4",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd68d0",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd68d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6900"
      ]
    ],
    [
      "00bd68e0",
      "PARAM",
      [
        "storage",
        "002ba9a9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2f9c) · [`00bd2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2fb8) · [`00bd2fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2fc0)
- 新版 [`00bd68f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd68bc.md#insn-00bd68f4)

~~~diff
- 00bd2f9c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd2f9c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd2f9c bytes 410100b5
- 00bd2fb8 ["INT_ADD", "register:40f0:8", ["const:bd2fb8:8", "const:4:8"]]
- 00bd2fb8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd68f4 ["INT_ADD", "register:40f0:8", ["const:bd68f4:8", "const:4:8"]]
+ 00bd68f4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd2fb8 bytes a2240294
+ 00bd68f4 bytes 9b240294
- 00bd2fc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
- 00bd2fc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2fc0 bytes 803606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14fc4028d1760af05570e6bd827ec9f4"></a>

### [`00bd2ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md) → [`00bd692c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd692c.md) _ZN8firebase4auth29invalid_credentials_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6948",
      "incomplete_value": false,
      "site": "00bd694c",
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
      "definition_site": "00bd300c",
      "incomplete_value": false,
      "site": "00bd3010",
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
      "definition_site": "00bd6958",
      "incomplete_value": true,
      "site": "00bd6964",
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
      "definition_site": "00bd301c",
      "incomplete_value": true,
      "site": "00bd3028",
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
      "00bd6948",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6958",
      "DATA",
      [
        "storage",
        "01127c78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6948",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd6958",
      "DATA",
      [
        "storage",
        "01156ae8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd3010) · [`00bd3008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd3008) · [`00bd300c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd300c)
- 新版 [`00bd694c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd692c.md#insn-00bd694c) · [`00bd6944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd692c.md#insn-00bd6944) · [`00bd6948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd692c.md#insn-00bd6948)

~~~diff
- 00bd3010 ["INT_ADD", "register:40f0:8", ["const:bd3010:8", "const:4:8"]]
- 00bd3010 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd694c ["INT_ADD", "register:40f0:8", ["const:bd694c:8", "const:4:8"]]
+ 00bd694c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd3010 bytes c8240294
+ 00bd694c bytes c1240294
- 00bd3008 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd6944 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd3008 bytes a0b6ffb0
+ 00bd6944 bytes 80b6fff0
- 00bd300c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd300c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd300c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd300c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6948 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd6948 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6948 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6948 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd300c bytes 00600f91
+ 00bd6948 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a95faea9083d17914edc903eb4fcbb4"></a>

### [`00bd302c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md) → [`00bd6968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6968.md) _ZN8firebase4auth29invalid_credentials_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd306c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd69a8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3048"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3040",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3048",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd69ac"
      ]
    ],
    [
      "unmatched:00bd3050",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd697c",
      "READ",
      [
        "storage",
        "01156ad8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6984",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd69ac"
      ]
    ],
    [
      "00bd698c",
      "PARAM",
      [
        "storage",
        "002ba9a9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd3048) · [`00bd3064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd3064) · [`00bd306c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd306c)
- 新版 [`00bd69a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6968.md#insn-00bd69a0)

~~~diff
- 00bd3048 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3048 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3048 bytes 410100b5
- 00bd3064 ["INT_ADD", "register:40f0:8", ["const:bd3064:8", "const:4:8"]]
- 00bd3064 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd69a0 ["INT_ADD", "register:40f0:8", ["const:bd69a0:8", "const:4:8"]]
+ 00bd69a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3064 bytes 77240294
+ 00bd69a0 bytes 70240294
- 00bd306c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
- 00bd306c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd306c bytes 803606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e70e261f82d4174c06ab98c95d21fefb"></a>

### [`00bd309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md) → [`00bd69d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd69d8.md) _ZN8firebase4auth29invalid_credentials_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd69f4",
      "incomplete_value": false,
      "site": "00bd69f8",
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
      "definition_site": "00bd30b8",
      "incomplete_value": false,
      "site": "00bd30bc",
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
      "definition_site": "00bd6a04",
      "incomplete_value": true,
      "site": "00bd6a10",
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
      "definition_site": "00bd30c8",
      "incomplete_value": true,
      "site": "00bd30d4",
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
      "00bd69f4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6a04",
      "DATA",
      [
        "storage",
        "01127c80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd69f4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd6a04",
      "DATA",
      [
        "storage",
        "01156af0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd30bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30bc) · [`00bd30b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30b4) · [`00bd30b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30b8)
- 新版 [`00bd69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd69d8.md#insn-00bd69f8) · [`00bd69f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd69d8.md#insn-00bd69f0) · [`00bd69f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd69d8.md#insn-00bd69f4)

~~~diff
- 00bd30bc ["INT_ADD", "register:40f0:8", ["const:bd30bc:8", "const:4:8"]]
- 00bd30bc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd69f8 ["INT_ADD", "register:40f0:8", ["const:bd69f8:8", "const:4:8"]]
+ 00bd69f8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd30bc bytes 9d240294
+ 00bd69f8 bytes 96240294
- 00bd30b4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd69f0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd30b4 bytes a0b6ffd0
+ 00bd69f0 bytes a0b6ff90
- 00bd30b8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd30b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd30b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd30b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd69f4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd69f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd69f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd69f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd30b8 bytes 003c1691
+ 00bd69f4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac66f7b652d0694ce3a15c1440e3093a"></a>

### [`00bd30d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md) → [`00bd6a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a14.md) _ZN8firebase4auth22invalid_user_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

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
      "definition_site": "00bd6a40",
      "incomplete_value": true,
      "site": "00bd6a40",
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
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3104",
      "incomplete_value": true,
      "site": "00bd3104",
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
            "const:c88:8"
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
      "definition_site": "00bd6a28",
      "incomplete_value": true,
      "site": "00bd6a28",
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
      "definition_site": "00bd30ec",
      "incomplete_value": true,
      "site": "00bd30ec",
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
      "definition_site": "00bd6a34",
      "incomplete_value": false,
      "site": "00bd6a38",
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
            "const:92f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd30f8",
      "incomplete_value": false,
      "site": "00bd30fc",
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
            "const:caf:8"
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
      "00bd6a24",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a34",
      "PARAM",
      [
        "storage",
        "002a1caf",
        null,
        "string"
      ]
    ],
    [
      "00bd6a40",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6a24",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a34",
      "PARAM",
      [
        "storage",
        "002a292f",
        null,
        "string"
      ]
    ],
    [
      "00bd6a40",
      "WRITE",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd30fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd30fc) · [`00bd3104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd3104) · [`00bd30e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd30e4)
- 新版 [`00bd6a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a14.md#insn-00bd6a38) · [`00bd6a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a14.md#insn-00bd6a40) · [`00bd6a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a14.md#insn-00bd6a20)

~~~diff
- 00bd30fc ["INT_ADD", "register:40f0:8", ["const:bd30fc:8", "const:4:8"]]
- 00bd30fc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6a38 ["INT_ADD", "register:40f0:8", ["const:bd6a38:8", "const:4:8"]]
+ 00bd6a38 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd30fc bytes 51240294
+ 00bd6a38 bytes 4a240294
- 00bd3104 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
- 00bd3104 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6a40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:af8:8"]]
+ 00bd6a40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3104 bytes 604606f9
+ 00bd6a40 bytes 607e05f9
- 00bd30e4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6a20 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd30e4 bytes b32a0090
+ 00bd6a20 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bfacce145c0f101491cb6fe35e8d3ad"></a>

### [`00bd3118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md) → [`00bd6a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a54.md) _ZN8firebase4auth22invalid_user_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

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
      "definition_site": "00bd6a80",
      "incomplete_value": true,
      "site": "00bd6a80",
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
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3144",
      "incomplete_value": true,
      "site": "00bd3144",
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
            "const:c88:8"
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
      "definition_site": "00bd6a68",
      "incomplete_value": true,
      "site": "00bd6a68",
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
      "definition_site": "00bd312c",
      "incomplete_value": true,
      "site": "00bd312c",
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
      "definition_site": "00bd6a70",
      "incomplete_value": false,
      "site": "00bd6a78",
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
            "const:92f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3134",
      "incomplete_value": false,
      "site": "00bd313c",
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
            "const:caf:8"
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
      "00bd6a64",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a70",
      "PARAM",
      [
        "storage",
        "002a1caf",
        null,
        "string"
      ]
    ],
    [
      "00bd6a80",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6a64",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a70",
      "PARAM",
      [
        "storage",
        "002a292f",
        null,
        "string"
      ]
    ],
    [
      "00bd6a80",
      "WRITE",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd313c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd313c) · [`00bd3144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd3144) · [`00bd3124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd3124)
- 新版 [`00bd6a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a54.md#insn-00bd6a78) · [`00bd6a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a54.md#insn-00bd6a80) · [`00bd6a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a54.md#insn-00bd6a60)

~~~diff
- 00bd313c ["INT_ADD", "register:40f0:8", ["const:bd313c:8", "const:4:8"]]
- 00bd313c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6a78 ["INT_ADD", "register:40f0:8", ["const:bd6a78:8", "const:4:8"]]
+ 00bd6a78 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd313c bytes 41240294
+ 00bd6a78 bytes 3a240294
- 00bd3144 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
- 00bd3144 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6a80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:af8:8"]]
+ 00bd6a80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3144 bytes 604606f9
+ 00bd6a80 bytes 607e05f9
- 00bd3124 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6a60 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3124 bytes b32a0090
+ 00bd6a60 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7271c75113acdb0864f2e25ac4d19953"></a>

### [`00bd3158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md) → [`00bd6a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a94.md) _ZN8firebase4auth22invalid_user_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6ac4",
      "incomplete_value": true,
      "site": "00bd6ac4",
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
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3188",
      "incomplete_value": true,
      "site": "00bd3188",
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
            "const:c88:8"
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
      "definition_site": "00bd6aa8",
      "incomplete_value": true,
      "site": "00bd6aa8",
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
      "definition_site": "00bd316c",
      "incomplete_value": true,
      "site": "00bd316c",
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
      "definition_site": "00bd6ab4",
      "incomplete_value": false,
      "site": "00bd6abc",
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
            "const:92f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3178",
      "incomplete_value": false,
      "site": "00bd3180",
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
            "const:caf:8"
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
      "00bd6aa4",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ab4",
      "PARAM",
      [
        "storage",
        "002a1caf",
        null,
        "string"
      ]
    ],
    [
      "00bd6ac4",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6aa4",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ab4",
      "PARAM",
      [
        "storage",
        "002a292f",
        null,
        "string"
      ]
    ],
    [
      "00bd6ac4",
      "WRITE",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3180) · [`00bd3188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3188) · [`00bd3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3164)
- 新版 [`00bd6abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a94.md#insn-00bd6abc) · [`00bd6ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a94.md#insn-00bd6ac4) · [`00bd6aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6a94.md#insn-00bd6aa0)

~~~diff
- 00bd3180 ["INT_ADD", "register:40f0:8", ["const:bd3180:8", "const:4:8"]]
- 00bd3180 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6abc ["INT_ADD", "register:40f0:8", ["const:bd6abc:8", "const:4:8"]]
+ 00bd6abc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3180 bytes 30240294
+ 00bd6abc bytes 29240294
- 00bd3188 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
- 00bd3188 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6ac4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:af8:8"]]
+ 00bd6ac4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3188 bytes 604606f9
+ 00bd6ac4 bytes 607e05f9
- 00bd3164 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6aa0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3164 bytes b32a0090
+ 00bd6aa0 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bb138b15b4d755f3bc3bec80309bb3f"></a>

### [`00bd319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md) → [`00bd6ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ad8.md) _ZN8firebase4auth22invalid_user_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination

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
      "definition_site": "00bd6b08",
      "incomplete_value": true,
      "site": "00bd6b08",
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
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31cc",
      "incomplete_value": true,
      "site": "00bd31cc",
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
            "const:c88:8"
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
      "definition_site": "00bd6aec",
      "incomplete_value": true,
      "site": "00bd6aec",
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
      "definition_site": "00bd31b0",
      "incomplete_value": true,
      "site": "00bd31b0",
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
    "new": null,
    "old": {
      "definition_site": "00bd31bc",
      "incomplete_value": false,
      "site": "00bd31c4",
      "value": [
        "leaf",
        "const:0:8"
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
      "00bd6ae8",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd31b8",
      "PARAM",
      [
        "storage",
        "002a1caf",
        null,
        "string"
      ]
    ],
    [
      "00bd6b08",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6ae8",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6af4",
      "PARAM",
      [
        "storage",
        "002a292f",
        null,
        "string"
      ]
    ],
    [
      "00bd6b08",
      "WRITE",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31c4) · [`00bd31cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31cc) · [`00bd31a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31a8)
- 新版 [`00bd6b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ad8.md#insn-00bd6b00) · [`00bd6b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ad8.md#insn-00bd6b08) · [`00bd6ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ad8.md#insn-00bd6ae4)

~~~diff
- 00bd31c4 ["INT_ADD", "register:40f0:8", ["const:bd31c4:8", "const:4:8"]]
- 00bd31c4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6b00 ["INT_ADD", "register:40f0:8", ["const:bd6b00:8", "const:4:8"]]
+ 00bd6b00 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd31c4 bytes 1f240294
+ 00bd6b00 bytes 18240294
- 00bd31cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
- 00bd31cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6b08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:af8:8"]]
+ 00bd6b08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd31cc bytes 604606f9
+ 00bd6b08 bytes 607e05f9
- 00bd31a8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6ae4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd31a8 bytes b32a0090
+ 00bd6ae4 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baf88782e683c7952f727c9b0c9b6010"></a>

### [`00bd3258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md) → [`00bd6b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6b94.md) _ZN8firebase4auth22invalid_user_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 66.67% / 新版 57.14%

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
      "site": "00bd3294"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6bf0",
      "incomplete_value": true,
      "site": "00bd6bf0",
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
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd32b4",
      "incomplete_value": true,
      "site": "00bd32b4",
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
            "const:c88:8"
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
      "site": "00bd6bd0"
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
      "00bd6ba8",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6bb4",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bd3294",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6ba8",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6bb4",
      "READ",
      [
        "storage",
        "01156b00",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6bd0",
      "WRITE",
      [
        "storage",
        "01156b00",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd3270) · [`00bd3290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd3290) · [`00bd3294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd3294)
- 新版 [`00bd6bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6b94.md#insn-00bd6bac)

~~~diff
- 00bd3270 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3270 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bd6bac ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd6bac ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bd3270 bytes 410200b4
+ 00bd6bac bytes 410200b4
- 00bd3290 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3290 ["INT_ADD", "register:40f0:8", ["const:bd3290:8", "const:4:8"]]
- 00bd3290 ["CALLIND", null, ["register:0:8"]]
- 00bd3290 bytes 00013fd6
- 00bd3294 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3294 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3294 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c90:8"]]
- 00bd3294 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3294 bytes bf423239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11c8e373dee759a5f2b85525a2287d7d"></a>

### [`00bd32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md) → [`00bd6c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c04.md) _ZN8firebase4auth22invalid_user_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd3308"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6c44"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd32e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd32dc",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd32e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6c48"
      ]
    ],
    [
      "unmatched:00bd32ec",
      "PARAM",
      [
        "storage",
        "002a1caf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd6c18",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6c20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6c48"
      ]
    ],
    [
      "00bd6c28",
      "PARAM",
      [
        "storage",
        "002a292f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd32e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd32e4) · [`00bd3300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd3300) · [`00bd3308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd3308)
- 新版 [`00bd6c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c04.md#insn-00bd6c3c)

~~~diff
- 00bd32e4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd32e4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd32e4 bytes 410100b5
- 00bd3300 ["INT_ADD", "register:40f0:8", ["const:bd3300:8", "const:4:8"]]
- 00bd3300 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6c3c ["INT_ADD", "register:40f0:8", ["const:bd6c3c:8", "const:4:8"]]
+ 00bd6c3c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3300 bytes d0230294
+ 00bd6c3c bytes c9230294
- 00bd3308 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
- 00bd3308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3308 bytes 804606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4aa4ade1147be10aa77a972afd0f6f99"></a>

### [`00bd3338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md) → [`00bd6c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c74.md) _ZN8firebase4auth22invalid_user_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6c90",
      "incomplete_value": false,
      "site": "00bd6c94",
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
      "definition_site": "00bd3354",
      "incomplete_value": false,
      "site": "00bd3358",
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
      "definition_site": "00bd6ca0",
      "incomplete_value": true,
      "site": "00bd6cac",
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
      "definition_site": "00bd3364",
      "incomplete_value": true,
      "site": "00bd3370",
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
      "00bd6c90",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6ca0",
      "DATA",
      [
        "storage",
        "01127c98",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6c90",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd6ca0",
      "DATA",
      [
        "storage",
        "01156b08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3358) · [`00bd3350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3350) · [`00bd3354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3354)
- 新版 [`00bd6c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c74.md#insn-00bd6c94) · [`00bd6c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c74.md#insn-00bd6c8c) · [`00bd6c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6c74.md#insn-00bd6c90)

~~~diff
- 00bd3358 ["INT_ADD", "register:40f0:8", ["const:bd3358:8", "const:4:8"]]
- 00bd3358 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd6c94 ["INT_ADD", "register:40f0:8", ["const:bd6c94:8", "const:4:8"]]
+ 00bd6c94 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd3358 bytes f6230294
+ 00bd6c94 bytes ef230294
- 00bd3350 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd6c8c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd3350 bytes a0b6ffb0
+ 00bd6c8c bytes 80b6fff0
- 00bd3354 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd3354 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3354 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3354 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6c90 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd6c90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6c90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6c90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3354 bytes 00600f91
+ 00bd6c90 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d968d777edad1d15dc3c56e388253d69"></a>

### [`00bd3374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md) → [`00bd6cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6cb0.md) _ZN8firebase4auth22invalid_user_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd3374"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3374"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3378"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3374",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd3378",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd3388",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6cb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd6cb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd6cc4",
      "READ",
      [
        "storage",
        "01156af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd3374) · [`00bd3378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd3378) · [`00bd3390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd3390)

~~~diff
- 00bd3374 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd3374 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd3374 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd3374 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd3374 bytes f44fbea9
- 00bd3378 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd3378 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd3378 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd3378 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd3378 bytes fd7b01a9
- 00bd3390 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3390 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3390 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0d47f6b92c93cb5dae80a878e55c829"></a>

### [`00bd33e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md) → [`00bd6d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d20.md) _ZN8firebase4auth22invalid_user_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd6d3c",
      "incomplete_value": false,
      "site": "00bd6d40",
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
      "definition_site": "00bd3400",
      "incomplete_value": false,
      "site": "00bd3404",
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
      "definition_site": "00bd6d4c",
      "incomplete_value": true,
      "site": "00bd6d58",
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
      "definition_site": "00bd3410",
      "incomplete_value": true,
      "site": "00bd341c",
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
      "00bd6d3c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6d4c",
      "DATA",
      [
        "storage",
        "01127ca0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6d3c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd6d4c",
      "DATA",
      [
        "storage",
        "01156b10",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd3404) · [`00bd33fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd33fc) · [`00bd3400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd3400)
- 新版 [`00bd6d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d20.md#insn-00bd6d40) · [`00bd6d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d20.md#insn-00bd6d38) · [`00bd6d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d20.md#insn-00bd6d3c)

~~~diff
- 00bd3404 ["INT_ADD", "register:40f0:8", ["const:bd3404:8", "const:4:8"]]
- 00bd3404 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd6d40 ["INT_ADD", "register:40f0:8", ["const:bd6d40:8", "const:4:8"]]
+ 00bd6d40 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd3404 bytes cb230294
+ 00bd6d40 bytes c4230294
- 00bd33fc ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd6d38 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd33fc bytes a0b6ffd0
+ 00bd6d38 bytes a0b6ff90
- 00bd3400 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd3400 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3400 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3400 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6d3c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd6d3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6d3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6d3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3400 bytes 003c1691
+ 00bd6d3c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9712b97951b918b6fb912955139c679a"></a>

### [`00bd3420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md) → [`00bd6d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d5c.md) _ZN8firebase4auth31recent_login_required_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "site": "00bd344c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6d88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd6d70",
      "incomplete_value": true,
      "site": "00bd6d70",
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
      "definition_site": "00bd3434",
      "incomplete_value": true,
      "site": "00bd3434",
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
      "00bd6d6c",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3440",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd3444",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd6d6c",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6d7c",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ],
    [
      "00bd6d80",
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

- 旧版 [`00bd3434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd3434) · [`00bd3444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd3444) · [`00bd344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd344c)
- 新版 [`00bd6d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d5c.md#insn-00bd6d70)

~~~diff
- 00bd3434 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3434 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd6d70 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd6d70 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd3434 bytes e80000b5
+ 00bd6d70 bytes e80000b5
- 00bd3444 ["INT_ADD", "register:40f0:8", ["const:bd3444:8", "const:4:8"]]
- 00bd3444 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3444 bytes 7f230294
- 00bd344c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
- 00bd344c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd344c bytes 605606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffe90ca56bedfa7efa7631e2cdffc96d"></a>

### [`00bd3460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md) → [`00bd6d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d9c.md) _ZN8firebase4auth31recent_login_required_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bd6dc8",
      "incomplete_value": true,
      "site": "00bd6dc8",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd348c",
      "incomplete_value": true,
      "site": "00bd348c",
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
            "const:ca8:8"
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
      "definition_site": "00bd6db0",
      "incomplete_value": true,
      "site": "00bd6db0",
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
      "definition_site": "00bd3474",
      "incomplete_value": true,
      "site": "00bd3474",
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
      "definition_site": "00bd6db8",
      "incomplete_value": false,
      "site": "00bd6dc0",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd347c",
      "incomplete_value": false,
      "site": "00bd3484",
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
            "const:127:8"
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
      "00bd6dac",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6db8",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd6dc8",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6dac",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6db8",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ],
    [
      "00bd6dc8",
      "WRITE",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd3484) · [`00bd348c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd348c) · [`00bd346c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd346c)
- 新版 [`00bd6dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d9c.md#insn-00bd6dc0) · [`00bd6dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d9c.md#insn-00bd6dc8) · [`00bd6da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6d9c.md#insn-00bd6da8)

~~~diff
- 00bd3484 ["INT_ADD", "register:40f0:8", ["const:bd3484:8", "const:4:8"]]
- 00bd3484 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6dc0 ["INT_ADD", "register:40f0:8", ["const:bd6dc0:8", "const:4:8"]]
+ 00bd6dc0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3484 bytes 6f230294
+ 00bd6dc0 bytes 68230294
- 00bd348c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
- 00bd348c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6dc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b18:8"]]
+ 00bd6dc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd348c bytes 605606f9
+ 00bd6dc8 bytes 608e05f9
- 00bd346c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6da8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd346c bytes b32a0090
+ 00bd6da8 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5e5673f901b5ddc9afa0a8d78520e6e"></a>

### [`00bd34a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md) → [`00bd6ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ddc.md) _ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6e0c",
      "incomplete_value": true,
      "site": "00bd6e0c",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd34d0",
      "incomplete_value": true,
      "site": "00bd34d0",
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
            "const:ca8:8"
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
      "definition_site": "00bd6df0",
      "incomplete_value": true,
      "site": "00bd6df0",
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
      "definition_site": "00bd34b4",
      "incomplete_value": true,
      "site": "00bd34b4",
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
      "definition_site": "00bd6dfc",
      "incomplete_value": false,
      "site": "00bd6e04",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd34c0",
      "incomplete_value": false,
      "site": "00bd34c8",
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
            "const:127:8"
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
      "00bd6dec",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6dfc",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd6e0c",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6dec",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6dfc",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ],
    [
      "00bd6e0c",
      "WRITE",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd34c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34c8) · [`00bd34d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34d0) · [`00bd34ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34ac)
- 新版 [`00bd6e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ddc.md#insn-00bd6e04) · [`00bd6e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ddc.md#insn-00bd6e0c) · [`00bd6de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ddc.md#insn-00bd6de8)

~~~diff
- 00bd34c8 ["INT_ADD", "register:40f0:8", ["const:bd34c8:8", "const:4:8"]]
- 00bd34c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6e04 ["INT_ADD", "register:40f0:8", ["const:bd6e04:8", "const:4:8"]]
+ 00bd6e04 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd34c8 bytes 5e230294
+ 00bd6e04 bytes 57230294
- 00bd34d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
- 00bd34d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6e0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b18:8"]]
+ 00bd6e0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd34d0 bytes 605606f9
+ 00bd6e0c bytes 608e05f9
- 00bd34ac ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6de8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd34ac bytes b32a0090
+ 00bd6de8 bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6a9006b98e0650599b29e5c933b005a"></a>

### [`00bd34e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md) → [`00bd6e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6e20.md) _ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6e50",
      "incomplete_value": true,
      "site": "00bd6e50",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3514",
      "incomplete_value": true,
      "site": "00bd3514",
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
            "const:ca8:8"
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
      "definition_site": "00bd6e34",
      "incomplete_value": true,
      "site": "00bd6e34",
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
      "definition_site": "00bd34f8",
      "incomplete_value": true,
      "site": "00bd34f8",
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
      "definition_site": "00bd6e3c",
      "incomplete_value": false,
      "site": "00bd6e48",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3500",
      "incomplete_value": false,
      "site": "00bd350c",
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
            "const:127:8"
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
      "00bd6e30",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e3c",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd6e50",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6e30",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e3c",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ],
    [
      "00bd6e50",
      "WRITE",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd350c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd350c) · [`00bd3514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd3514) · [`00bd34f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd34f0)
- 新版 [`00bd6e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6e20.md#insn-00bd6e48) · [`00bd6e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6e20.md#insn-00bd6e50) · [`00bd6e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6e20.md#insn-00bd6e2c)

~~~diff
- 00bd350c ["INT_ADD", "register:40f0:8", ["const:bd350c:8", "const:4:8"]]
- 00bd350c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6e48 ["INT_ADD", "register:40f0:8", ["const:bd6e48:8", "const:4:8"]]
+ 00bd6e48 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd350c bytes 4d230294
+ 00bd6e48 bytes 46230294
- 00bd3514 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
- 00bd3514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6e50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b18:8"]]
+ 00bd6e50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3514 bytes 605606f9
+ 00bd6e50 bytes 608e05f9
- 00bd34f0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd6e2c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd34f0 bytes b32a0090
+ 00bd6e2c bytes 132c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3ee74e927eb1ba1e9a1f56b0d3dc642"></a>

### [`00bd35a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md) → [`00bd6edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6edc.md) _ZN8firebase4auth31recent_login_required_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00bd35dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd35fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6f18"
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
      "00bd6ef0",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6efc",
      "READ",
      [
        "storage",
        "01127cb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6f04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd35e0"
      ]
    ]
  ],
  "added": [
    [
      "00bd6ef0",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6efc",
      "READ",
      [
        "storage",
        "01156b20",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6f04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6f1c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd35b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35b8) · [`00bd35dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35dc) · [`00bd35e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35e4)
- 新版 [`00bd6ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6edc.md#insn-00bd6ef4)

~~~diff
- 00bd35b8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd35b8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bd6ef4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd6ef4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd35b8 bytes 410200b4
+ 00bd6ef4 bytes 410200b4
- 00bd35dc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd35dc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd35dc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cb0:8"]]
- 00bd35dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd35dc bytes bfc23239
- 00bd35e4 ["INT_ADD", "register:40f0:8", ["const:bd35e4:8", "const:4:8"]]
- 00bd35e4 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd35e4 bytes 2b230294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6138d6c4b634e00a67f8ffada0d1fdd2"></a>

### [`00bd3610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md) → [`00bd6f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6f4c.md) _ZN8firebase4auth31recent_login_required_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd3650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd6f8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd362c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3624",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd362c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6f90"
      ]
    ],
    [
      "unmatched:00bd3634",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd6f60",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6f68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd6f90"
      ]
    ],
    [
      "00bd6f70",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd362c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd362c) · [`00bd3648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd3648) · [`00bd3650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd3650)
- 新版 [`00bd6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6f4c.md#insn-00bd6f84)

~~~diff
- 00bd362c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd362c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd362c bytes 410100b5
- 00bd3648 ["INT_ADD", "register:40f0:8", ["const:bd3648:8", "const:4:8"]]
- 00bd3648 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd6f84 ["INT_ADD", "register:40f0:8", ["const:bd6f84:8", "const:4:8"]]
+ 00bd6f84 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3648 bytes fe220294
+ 00bd6f84 bytes f7220294
- 00bd3650 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
- 00bd3650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3650 bytes 805606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cc8ac14c002dfbf20ca5434a8cf6349"></a>

### [`00bd3680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md) → [`00bd6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6fbc.md) _ZN8firebase4auth31recent_login_required_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6fd8",
      "incomplete_value": false,
      "site": "00bd6fdc",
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
      "definition_site": "00bd369c",
      "incomplete_value": false,
      "site": "00bd36a0",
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
      "definition_site": "00bd6fe8",
      "incomplete_value": true,
      "site": "00bd6ff4",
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
      "definition_site": "00bd36ac",
      "incomplete_value": true,
      "site": "00bd36b8",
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
      "00bd6fd8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6fe8",
      "DATA",
      [
        "storage",
        "01127cb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6fd8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd6fe8",
      "DATA",
      [
        "storage",
        "01156b28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd36a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd36a0) · [`00bd3698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd3698) · [`00bd369c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd369c)
- 新版 [`00bd6fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6fbc.md#insn-00bd6fdc) · [`00bd6fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6fbc.md#insn-00bd6fd4) · [`00bd6fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6fbc.md#insn-00bd6fd8)

~~~diff
- 00bd36a0 ["INT_ADD", "register:40f0:8", ["const:bd36a0:8", "const:4:8"]]
- 00bd36a0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd6fdc ["INT_ADD", "register:40f0:8", ["const:bd6fdc:8", "const:4:8"]]
+ 00bd6fdc ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd36a0 bytes 24230294
+ 00bd6fdc bytes 1d230294
- 00bd3698 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd6fd4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd3698 bytes a0b6ffb0
+ 00bd6fd4 bytes 80b6fff0
- 00bd369c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd369c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd369c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd369c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6fd8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd6fd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6fd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6fd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd369c bytes 00600f91
+ 00bd6fd8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-401107307177c4a859cb7397856e76e1"></a>

### [`00bd36bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md) → [`00bd6ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ff8.md) _ZN8firebase4auth31recent_login_required_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7038",
      "incomplete_value": true,
      "site": "00bd7038",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36fc",
      "incomplete_value": true,
      "site": "00bd36fc",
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
            "const:ca8:8"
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
      "definition_site": "00bd7014",
      "incomplete_value": true,
      "site": "00bd7014",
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
      "definition_site": "00bd36d8",
      "incomplete_value": true,
      "site": "00bd36d8",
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
      "definition_site": "00bd701c",
      "incomplete_value": false,
      "site": "00bd7030",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36e0",
      "incomplete_value": false,
      "site": "00bd36f4",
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
            "const:127:8"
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
      "00bd700c",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd701c",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd7038",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd700c",
      "READ",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd701c",
      "PARAM",
      [
        "storage",
        "002bce3a",
        null,
        "string"
      ]
    ],
    [
      "00bd7038",
      "WRITE",
      [
        "storage",
        "01156b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd36f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36f4) · [`00bd36fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36fc) · [`00bd36c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36c8)
- 新版 [`00bd7030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ff8.md#insn-00bd7030) · [`00bd7038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ff8.md#insn-00bd7038) · [`00bd7004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd6/00bd6ff8.md#insn-00bd7004)

~~~diff
- 00bd36f4 ["INT_ADD", "register:40f0:8", ["const:bd36f4:8", "const:4:8"]]
- 00bd36f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7030 ["INT_ADD", "register:40f0:8", ["const:bd7030:8", "const:4:8"]]
+ 00bd7030 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd36f4 bytes d3220294
+ 00bd7030 bytes cc220294
- 00bd36fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
- 00bd36fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7038 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b18:8"]]
+ 00bd7038 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd36fc bytes 805606f9
+ 00bd7038 bytes 808e05f9
- 00bd36c8 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd7004 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd36c8 bytes b42a0090
+ 00bd7004 bytes f42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61b7ffaed7bdc2a0c42414138bbf218d"></a>

### [`00bd372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md) → [`00bd7068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7068.md) _ZN8firebase4auth31recent_login_required_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd7084",
      "incomplete_value": false,
      "site": "00bd7088",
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
      "definition_site": "00bd3748",
      "incomplete_value": false,
      "site": "00bd374c",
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
      "definition_site": "00bd7094",
      "incomplete_value": true,
      "site": "00bd70a0",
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
      "definition_site": "00bd3758",
      "incomplete_value": true,
      "site": "00bd3764",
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
      "00bd7084",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd7094",
      "DATA",
      [
        "storage",
        "01127cc0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7084",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd7094",
      "DATA",
      [
        "storage",
        "01156b30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd374c) · [`00bd3744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd3744) · [`00bd3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd3748)
- 新版 [`00bd7088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7068.md#insn-00bd7088) · [`00bd7080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7068.md#insn-00bd7080) · [`00bd7084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7068.md#insn-00bd7084)

~~~diff
- 00bd374c ["INT_ADD", "register:40f0:8", ["const:bd374c:8", "const:4:8"]]
- 00bd374c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd7088 ["INT_ADD", "register:40f0:8", ["const:bd7088:8", "const:4:8"]]
+ 00bd7088 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd374c bytes f9220294
+ 00bd7088 bytes f2220294
- 00bd3744 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd7080 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd3744 bytes a0b6ffd0
+ 00bd7080 bytes 80b6fff0
- 00bd3748 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd3748 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3748 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3748 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7084 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd7084 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7084 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7084 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3748 bytes 003c1691
+ 00bd7084 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-652fbe4a07387f253dd62b727b3a0d87"></a>

### [`00bd3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md) → [`00bd70a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70a4.md) _ZN8firebase4auth24user_collision_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allo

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
      "definition_site": "00bd70d0",
      "incomplete_value": true,
      "site": "00bd70d0",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3794",
      "incomplete_value": true,
      "site": "00bd3794",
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
            "const:cc8:8"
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
      "definition_site": "00bd70b8",
      "incomplete_value": true,
      "site": "00bd70b8",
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
      "definition_site": "00bd377c",
      "incomplete_value": true,
      "site": "00bd377c",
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
      "definition_site": "00bd70c4",
      "incomplete_value": false,
      "site": "00bd70c8",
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
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3788",
      "incomplete_value": false,
      "site": "00bd378c",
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
            "const:cea:8"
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
      "00bd70b4",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70c4",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd70d0",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd70b4",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70c4",
      "PARAM",
      [
        "storage",
        "002a3949",
        null,
        "string"
      ]
    ],
    [
      "00bd70d0",
      "WRITE",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd378c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd378c) · [`00bd3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd3794) · [`00bd3774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd3774)
- 新版 [`00bd70c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70a4.md#insn-00bd70c8) · [`00bd70d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70a4.md#insn-00bd70d0) · [`00bd70b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70a4.md#insn-00bd70b0)

~~~diff
- 00bd378c ["INT_ADD", "register:40f0:8", ["const:bd378c:8", "const:4:8"]]
- 00bd378c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd70c8 ["INT_ADD", "register:40f0:8", ["const:bd70c8:8", "const:4:8"]]
+ 00bd70c8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd378c bytes ad220294
+ 00bd70c8 bytes a6220294
- 00bd3794 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
- 00bd3794 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd70d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b38:8"]]
+ 00bd70d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3794 bytes 606606f9
+ 00bd70d0 bytes 609e05f9
- 00bd3774 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd70b0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3774 bytes b32a0090
+ 00bd70b0 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa8df3bca51313f16fc73104f927fb74"></a>

### [`00bd37a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md) → [`00bd70e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70e4.md) _ZN8firebase4auth24user_collision_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allo

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.75% / 新版 43.75%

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
      "site": "00bd37d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7110"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd70f8",
      "incomplete_value": true,
      "site": "00bd70f8",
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
      "definition_site": "00bd37bc",
      "incomplete_value": true,
      "site": "00bd37bc",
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
      "00bd70f4",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd37d8"
      ]
    ],
    [
      "unmatched:00bd37c4",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd70f4",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7114"
      ]
    ],
    [
      "00bd7100",
      "PARAM",
      [
        "storage",
        "002a3949",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd37bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37bc) · [`00bd37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37cc) · [`00bd37d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37d4)
- 新版 [`00bd70f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd70e4.md#insn-00bd70f8)

~~~diff
- 00bd37bc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd37bc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd70f8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd70f8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd37bc bytes e80000b5
+ 00bd70f8 bytes e80000b5
- 00bd37cc ["INT_ADD", "register:40f0:8", ["const:bd37cc:8", "const:4:8"]]
- 00bd37cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd37cc bytes 9d220294
- 00bd37d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
- 00bd37d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd37d4 bytes 606606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77bafd75e3eb09ccaec0c4962d3a2823"></a>

### [`00bd382c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md) → [`00bd7168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7168.md) _ZN8firebase4auth24user_collision_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd382c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3830"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3830"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd382c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd3830",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd7178",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7168",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd716c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd7178",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd382c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd382c) · [`00bd3830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd3830) · [`00bd3840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd3840)
- 新版 [`00bd717c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7168.md#insn-00bd717c)

~~~diff
- 00bd382c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd382c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd382c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd382c bytes f30f1ef8
- 00bd3830 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd3830 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd3830 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd3830 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd3830 bytes fd7b01a9
- 00bd3840 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3840 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd717c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd717c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd3840 bytes 080100b5
+ 00bd717c bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4940dd3881a5143874fb6b67eb90567b"></a>

### [`00bd387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md) → [`00bd71b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd71b8.md) _ZN8firebase4auth24user_collision_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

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
      "site": "00bd38d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7210"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd71ec",
      "incomplete_value": true,
      "site": "00bd71f8",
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
                "const:b38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd38b0",
      "incomplete_value": true,
      "site": "00bd38bc",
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
                "const:cc8:8"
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
      "unmatched:00bd3890",
      "READ",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bd38b0",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd38d4",
      "WRITE",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd71cc",
      "READ",
      [
        "storage",
        "01156b40",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd71ec",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7210",
      "WRITE",
      [
        "storage",
        "01156b40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd38bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md#insn-00bd38bc) · [`00bd38d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md#insn-00bd38d4)
- 新版 [`00bd71f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd71b8.md#insn-00bd71f8) · [`00bd7210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd71b8.md#insn-00bd7210)

~~~diff
- 00bd38bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd38bc ["INT_ADD", "register:40f0:8", ["const:bd38bc:8", "const:4:8"]]
- 00bd38bc ["CALLIND", null, ["register:0:8"]]
+ 00bd71f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd71f8 ["INT_ADD", "register:40f0:8", ["const:bd71f8:8", "const:4:8"]]
+ 00bd71f8 ["CALLIND", null, ["register:0:8"]]
- 00bd38bc bytes 00013fd6
+ 00bd71f8 bytes 00013fd6
- 00bd38d4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd38d4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cd0:8"]]
- 00bd38d4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd38d4 bytes a0423339
+ 00bd7210 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7210 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b40:8"]]
+ 00bd7210 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7210 bytes a0022d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b8d383636db578f95760f654c2e50c8"></a>

### [`00bd38e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md) → [`00bd7224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7224.md) _ZN8firebase4auth24user_collision_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00bd38e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd38ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd38ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd38e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd38ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd38f0",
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
      "00bd7224",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd7228",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd722c",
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

- 旧版 [`00bd38e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd38e8) · [`00bd38ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd38ec) · [`00bd38f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd38f0)

~~~diff
- 00bd38e8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd38e8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd38e8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd38e8 bytes f50f1df8
- 00bd38ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd38ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd38ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd38ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd38ec bytes f44f01a9
- 00bd38f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd38f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd38f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd38f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd38f0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da2ae87e81ea8fbb94cf845fe6f4325e"></a>

### [`00bd3958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md) → [`00bd7294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7294.md) _ZN8firebase4auth24user_collision_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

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
      "site": "00bd3998"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd72d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3974"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd396c",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3974",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd72d8"
      ]
    ],
    [
      "unmatched:00bd397c",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd72a8",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd72b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd72d8"
      ]
    ],
    [
      "00bd72b8",
      "PARAM",
      [
        "storage",
        "002a3949",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd3974) · [`00bd3990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd3990) · [`00bd3998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd3998)
- 新版 [`00bd72cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7294.md#insn-00bd72cc)

~~~diff
- 00bd3974 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3974 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd3974 bytes 410100b5
- 00bd3990 ["INT_ADD", "register:40f0:8", ["const:bd3990:8", "const:4:8"]]
- 00bd3990 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd72cc ["INT_ADD", "register:40f0:8", ["const:bd72cc:8", "const:4:8"]]
+ 00bd72cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3990 bytes 2c220294
+ 00bd72cc bytes 25220294
- 00bd3998 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
- 00bd3998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3998 bytes 806606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26863504b89be30a127063613b8bfde8"></a>

### [`00bd39c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md) → [`00bd7304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7304.md) _ZN8firebase4auth24user_collision_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7320",
      "incomplete_value": false,
      "site": "00bd7324",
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
      "definition_site": "00bd39e4",
      "incomplete_value": false,
      "site": "00bd39e8",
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
      "definition_site": "00bd7330",
      "incomplete_value": true,
      "site": "00bd733c",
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
      "definition_site": "00bd39f4",
      "incomplete_value": true,
      "site": "00bd3a00",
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
      "00bd7320",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7330",
      "DATA",
      [
        "storage",
        "01127cd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7320",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd7330",
      "DATA",
      [
        "storage",
        "01156b48",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd39e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39e8) · [`00bd39e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39e0) · [`00bd39e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39e4)
- 新版 [`00bd7324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7304.md#insn-00bd7324) · [`00bd731c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7304.md#insn-00bd731c) · [`00bd7320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7304.md#insn-00bd7320)

~~~diff
- 00bd39e8 ["INT_ADD", "register:40f0:8", ["const:bd39e8:8", "const:4:8"]]
- 00bd39e8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd7324 ["INT_ADD", "register:40f0:8", ["const:bd7324:8", "const:4:8"]]
+ 00bd7324 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd39e8 bytes 52220294
+ 00bd7324 bytes 4b220294
- 00bd39e0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd731c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd39e0 bytes a0b6ffb0
+ 00bd731c bytes 80b6ffd0
- 00bd39e4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd39e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd39e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd39e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7320 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd7320 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7320 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7320 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd39e4 bytes 00600f91
+ 00bd7320 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c600b48ae0c541eb46988002c758a66"></a>

### [`00bd3a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md) → [`00bd7340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7340.md) _ZN8firebase4auth24user_collision_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd3a44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7380"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3a20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3a18",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3a20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7384"
      ]
    ],
    [
      "unmatched:00bd3a28",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd7354",
      "READ",
      [
        "storage",
        "01156b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd735c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7384"
      ]
    ],
    [
      "00bd7364",
      "PARAM",
      [
        "storage",
        "002a3949",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a20) · [`00bd3a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a3c) · [`00bd3a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a44)
- 新版 [`00bd7378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7340.md#insn-00bd7378)

~~~diff
- 00bd3a20 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3a20 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3a20 bytes 410100b5
- 00bd3a3c ["INT_ADD", "register:40f0:8", ["const:bd3a3c:8", "const:4:8"]]
- 00bd3a3c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7378 ["INT_ADD", "register:40f0:8", ["const:bd7378:8", "const:4:8"]]
+ 00bd7378 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3a3c bytes 01220294
+ 00bd7378 bytes fa210294
- 00bd3a44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
- 00bd3a44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3a44 bytes 806606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88c4db77ee1d019f04c67a6dca237b0c"></a>

### [`00bd3a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md) → [`00bd73b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73b0.md) _ZN8firebase4auth24user_collision_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd73cc",
      "incomplete_value": false,
      "site": "00bd73d0",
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
      "definition_site": "00bd3a90",
      "incomplete_value": false,
      "site": "00bd3a94",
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
      "definition_site": "00bd73dc",
      "incomplete_value": true,
      "site": "00bd73e8",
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
      "definition_site": "00bd3aa0",
      "incomplete_value": true,
      "site": "00bd3aac",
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
      "00bd73cc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd73dc",
      "DATA",
      [
        "storage",
        "01127ce0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd73cc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd73dc",
      "DATA",
      [
        "storage",
        "01156b50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a94) · [`00bd3a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a8c) · [`00bd3a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a90)
- 新版 [`00bd73d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73b0.md#insn-00bd73d0) · [`00bd73c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73b0.md#insn-00bd73c8) · [`00bd73cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73b0.md#insn-00bd73cc)

~~~diff
- 00bd3a94 ["INT_ADD", "register:40f0:8", ["const:bd3a94:8", "const:4:8"]]
- 00bd3a94 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd73d0 ["INT_ADD", "register:40f0:8", ["const:bd73d0:8", "const:4:8"]]
+ 00bd73d0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd3a94 bytes 27220294
+ 00bd73d0 bytes 20220294
- 00bd3a8c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd73c8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd3a8c bytes a0b6ffd0
+ 00bd73c8 bytes 80b6fff0
- 00bd3a90 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd3a90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3a90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3a90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd73cc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd73cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd73cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd73cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3a90 bytes 003c1691
+ 00bd73cc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67831121e00a8c0a88a12a67223861b0"></a>

### [`00bd3ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md) → [`00bd73ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73ec.md) _ZN8firebase4auth21android_web_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bd7418",
      "incomplete_value": true,
      "site": "00bd7418",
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
      "definition_site": "00bd3adc",
      "incomplete_value": true,
      "site": "00bd3adc",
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
      "definition_site": "00bd7400",
      "incomplete_value": true,
      "site": "00bd7400",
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
      "definition_site": "00bd3ac4",
      "incomplete_value": true,
      "site": "00bd3ac4",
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
      "definition_site": "00bd740c",
      "incomplete_value": false,
      "site": "00bd7410",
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
            "const:9c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ad0",
      "incomplete_value": false,
      "site": "00bd3ad4",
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
            "const:d48:8"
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
      "00bd73fc",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd740c",
      "PARAM",
      [
        "storage",
        "002a0d48",
        null,
        "string"
      ]
    ],
    [
      "00bd7418",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd73fc",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd740c",
      "PARAM",
      [
        "storage",
        "002a19c8",
        null,
        "string"
      ]
    ],
    [
      "00bd7418",
      "WRITE",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3ad4) · [`00bd3adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3adc) · [`00bd3abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3abc)
- 新版 [`00bd7410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73ec.md#insn-00bd7410) · [`00bd7418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73ec.md#insn-00bd7418) · [`00bd73f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd73ec.md#insn-00bd73f8)

~~~diff
- 00bd3ad4 ["INT_ADD", "register:40f0:8", ["const:bd3ad4:8", "const:4:8"]]
- 00bd3ad4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7410 ["INT_ADD", "register:40f0:8", ["const:bd7410:8", "const:4:8"]]
+ 00bd7410 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3ad4 bytes db210294
+ 00bd7410 bytes d4210294
- 00bd3adc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00bd3adc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7418 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bd7418 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3adc bytes 607606f9
+ 00bd7418 bytes 60ae05f9
- 00bd3abc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd73f8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3abc bytes b32a0090
+ 00bd73f8 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70be57a393065724372d2e99c872a9cc"></a>

### [`00bd3af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md) → [`00bd742c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd742c.md) _ZN8firebase4auth21android_web_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "site": "00bd3af0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3af4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3af4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3af0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd3af4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd743c",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd742c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd7430",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd743c",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3af0) · [`00bd3af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3af4) · [`00bd3b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3b04)
- 新版 [`00bd7440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd742c.md#insn-00bd7440)

~~~diff
- 00bd3af0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd3af0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd3af0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd3af0 bytes f30f1ef8
- 00bd3af4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd3af4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd3af4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd3af4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd3af4 bytes fd7b01a9
- 00bd3b04 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3b04 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd7440 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd7440 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd3b04 bytes e80000b5
+ 00bd7440 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efd737bff3c453295141d6803c867b9a"></a>

### [`00bd3b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md) → [`00bd746c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd746c.md) _ZN8firebase4auth21android_web_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd749c",
      "incomplete_value": true,
      "site": "00bd749c",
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
      "definition_site": "00bd3b60",
      "incomplete_value": true,
      "site": "00bd3b60",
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
      "definition_site": "00bd7480",
      "incomplete_value": true,
      "site": "00bd7480",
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
      "definition_site": "00bd3b44",
      "incomplete_value": true,
      "site": "00bd3b44",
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
      "definition_site": "00bd748c",
      "incomplete_value": false,
      "site": "00bd7494",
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
            "const:9c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3b50",
      "incomplete_value": false,
      "site": "00bd3b58",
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
            "const:d48:8"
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
      "00bd747c",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd748c",
      "PARAM",
      [
        "storage",
        "002a0d48",
        null,
        "string"
      ]
    ],
    [
      "00bd749c",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd747c",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd748c",
      "PARAM",
      [
        "storage",
        "002a19c8",
        null,
        "string"
      ]
    ],
    [
      "00bd749c",
      "WRITE",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b58) · [`00bd3b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b60) · [`00bd3b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b3c)
- 新版 [`00bd7494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd746c.md#insn-00bd7494) · [`00bd749c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd746c.md#insn-00bd749c) · [`00bd7478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd746c.md#insn-00bd7478)

~~~diff
- 00bd3b58 ["INT_ADD", "register:40f0:8", ["const:bd3b58:8", "const:4:8"]]
- 00bd3b58 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7494 ["INT_ADD", "register:40f0:8", ["const:bd7494:8", "const:4:8"]]
+ 00bd7494 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3b58 bytes ba210294
+ 00bd7494 bytes b3210294
- 00bd3b60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00bd3b60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd749c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bd749c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3b60 bytes 607606f9
+ 00bd749c bytes 60ae05f9
- 00bd3b3c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7478 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3b3c bytes b32a0090
+ 00bd7478 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8422ca756db69cba4ce0a749e5b95b8a"></a>

### [`00bd3b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md) → [`00bd74b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd74b0.md) _ZN8firebase4auth21android_web_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd74e0",
      "incomplete_value": true,
      "site": "00bd74e0",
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
      "definition_site": "00bd3ba4",
      "incomplete_value": true,
      "site": "00bd3ba4",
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
      "definition_site": "00bd74c4",
      "incomplete_value": true,
      "site": "00bd74c4",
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
      "definition_site": "00bd3b88",
      "incomplete_value": true,
      "site": "00bd3b88",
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
      "definition_site": "00bd74cc",
      "incomplete_value": false,
      "site": "00bd74d8",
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
            "const:9c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3b90",
      "incomplete_value": false,
      "site": "00bd3b9c",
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
            "const:d48:8"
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
      "00bd74c0",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd74cc",
      "PARAM",
      [
        "storage",
        "002a0d48",
        null,
        "string"
      ]
    ],
    [
      "00bd74e0",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd74c0",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd74cc",
      "PARAM",
      [
        "storage",
        "002a19c8",
        null,
        "string"
      ]
    ],
    [
      "00bd74e0",
      "WRITE",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3b9c) · [`00bd3ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3ba4) · [`00bd3b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3b80)
- 新版 [`00bd74d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd74b0.md#insn-00bd74d8) · [`00bd74e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd74b0.md#insn-00bd74e0) · [`00bd74bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd74b0.md#insn-00bd74bc)

~~~diff
- 00bd3b9c ["INT_ADD", "register:40f0:8", ["const:bd3b9c:8", "const:4:8"]]
- 00bd3b9c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd74d8 ["INT_ADD", "register:40f0:8", ["const:bd74d8:8", "const:4:8"]]
+ 00bd74d8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3b9c bytes a9210294
+ 00bd74d8 bytes a2210294
- 00bd3ba4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00bd3ba4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd74e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bd74e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3ba4 bytes 607606f9
+ 00bd74e0 bytes 60ae05f9
- 00bd3b80 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd74bc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3b80 bytes b32a0090
+ 00bd74bc bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a69522a3b49f0262519651b79855d1a"></a>

### [`00bd3bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md) → [`00bd7500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7500.md) _ZN8firebase4auth21android_web_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7558",
      "incomplete_value": true,
      "site": "00bd7558",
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
      "definition_site": "00bd3c1c",
      "incomplete_value": true,
      "site": "00bd3c1c",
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
      "definition_site": "00bd7534",
      "incomplete_value": true,
      "site": "00bd7540",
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
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3bf8",
      "incomplete_value": true,
      "site": "00bd3c04",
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
      "00bd7514",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7534",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7558",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7514",
      "READ",
      [
        "storage",
        "01156b60",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7534",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7558",
      "WRITE",
      [
        "storage",
        "01156b60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3c04) · [`00bd3c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3c1c) · [`00bd3bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3bd4)
- 新版 [`00bd7540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7500.md#insn-00bd7540) · [`00bd7558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7500.md#insn-00bd7558) · [`00bd7510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7500.md#insn-00bd7510)

~~~diff
- 00bd3c04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3c04 ["INT_ADD", "register:40f0:8", ["const:bd3c04:8", "const:4:8"]]
- 00bd3c04 ["CALLIND", null, ["register:0:8"]]
+ 00bd7540 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7540 ["INT_ADD", "register:40f0:8", ["const:bd7540:8", "const:4:8"]]
+ 00bd7540 ["CALLIND", null, ["register:0:8"]]
- 00bd3c04 bytes 00013fd6
+ 00bd7540 bytes 00013fd6
- 00bd3c1c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3c1c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cf0:8"]]
- 00bd3c1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7558 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7558 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b60:8"]]
+ 00bd7558 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3c1c bytes a0c23339
+ 00bd7558 bytes a0822d39
- 00bd3bd4 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd7510 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd3bd4 bytes b52a0090
+ 00bd7510 bytes f52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb8ff605d8e4bf43a77865abd3a84e61"></a>

### [`00bd3c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md) → [`00bd756c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd756c.md) _ZN8firebase4auth21android_web_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd75a8",
      "incomplete_value": true,
      "site": "00bd75a8",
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
      "definition_site": "00bd3c6c",
      "incomplete_value": true,
      "site": "00bd3c6c",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd75c8",
      "incomplete_value": true,
      "site": "00bd75c8",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3c8c",
      "incomplete_value": true,
      "site": "00bd3c8c",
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
            "const:ce8:8"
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
      "definition_site": "00bd7584",
      "incomplete_value": true,
      "site": "00bd7584",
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
      "definition_site": "00bd3c48",
      "incomplete_value": true,
      "site": "00bd3c48",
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
      "00bd7580",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd758c",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd75a8",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7580",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd758c",
      "READ",
      [
        "storage",
        "01156b60",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd75a8",
      "WRITE",
      [
        "storage",
        "01156b60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c6c) · [`00bd3c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c88) · [`00bd3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c8c)
- 新版 [`00bd75a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd756c.md#insn-00bd75a8) · [`00bd75c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd756c.md#insn-00bd75c4) · [`00bd75c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd756c.md#insn-00bd75c8)

~~~diff
- 00bd3c6c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3c6c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3c6c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cf0:8"]]
- 00bd3c6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd75a8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd75a8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd75a8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b60:8"]]
+ 00bd75a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3c6c bytes bfc23339
+ 00bd75a8 bytes bf822d39
- 00bd3c88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3c88 ["INT_ADD", "register:40f0:8", ["const:bd3c88:8", "const:4:8"]]
- 00bd3c88 ["CALLIND", null, ["register:0:8"]]
+ 00bd75c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd75c4 ["INT_ADD", "register:40f0:8", ["const:bd75c4:8", "const:4:8"]]
+ 00bd75c4 ["CALLIND", null, ["register:0:8"]]
- 00bd3c88 bytes 00013fd6
+ 00bd75c4 bytes 00013fd6
- 00bd3c8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
- 00bd3c8c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3c8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd75c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bd75c8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd75c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3c8c bytes 9f7606f9
+ 00bd75c8 bytes 9fae05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab299ec682eebab4fd18bd3653fe086c"></a>

### [`00bd3ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md) → [`00bd75dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd75dc.md) _ZN8firebase4auth21android_web_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd761c",
      "incomplete_value": true,
      "site": "00bd761c",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ce0",
      "incomplete_value": true,
      "site": "00bd3ce0",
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
            "const:ce8:8"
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
      "definition_site": "00bd75f8",
      "incomplete_value": true,
      "site": "00bd75f8",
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
      "definition_site": "00bd3cbc",
      "incomplete_value": true,
      "site": "00bd3cbc",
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
      "definition_site": "00bd7600",
      "incomplete_value": false,
      "site": "00bd7614",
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
            "const:9c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3cc4",
      "incomplete_value": false,
      "site": "00bd3cd8",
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
            "const:d48:8"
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
      "00bd75f0",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7600",
      "PARAM",
      [
        "storage",
        "002a0d48",
        null,
        "string"
      ]
    ],
    [
      "00bd761c",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd75f0",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7600",
      "PARAM",
      [
        "storage",
        "002a19c8",
        null,
        "string"
      ]
    ],
    [
      "00bd761c",
      "WRITE",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3cd8) · [`00bd3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3ce0) · [`00bd3cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3cac)
- 新版 [`00bd7614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd75dc.md#insn-00bd7614) · [`00bd761c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd75dc.md#insn-00bd761c) · [`00bd75e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd75dc.md#insn-00bd75e8)

~~~diff
- 00bd3cd8 ["INT_ADD", "register:40f0:8", ["const:bd3cd8:8", "const:4:8"]]
- 00bd3cd8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7614 ["INT_ADD", "register:40f0:8", ["const:bd7614:8", "const:4:8"]]
+ 00bd7614 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3cd8 bytes 5a210294
+ 00bd7614 bytes 53210294
- 00bd3ce0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
- 00bd3ce0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd761c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bd761c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3ce0 bytes 807606f9
+ 00bd761c bytes 80ae05f9
- 00bd3cac ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd75e8 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd3cac bytes b42a0090
+ 00bd75e8 bytes f42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d62b1d376382e5291cd1583083deb794"></a>

### [`00bd3d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md) → [`00bd764c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd764c.md) _ZN8firebase4auth21android_web_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7668",
      "incomplete_value": false,
      "site": "00bd766c",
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
      "definition_site": "00bd3d2c",
      "incomplete_value": false,
      "site": "00bd3d30",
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
      "definition_site": "00bd7678",
      "incomplete_value": true,
      "site": "00bd7684",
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
      "definition_site": "00bd3d3c",
      "incomplete_value": true,
      "site": "00bd3d48",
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
      "00bd7668",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7678",
      "DATA",
      [
        "storage",
        "01127cf8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7668",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd7678",
      "DATA",
      [
        "storage",
        "01156b68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d30) · [`00bd3d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d28) · [`00bd3d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d2c)
- 新版 [`00bd766c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd764c.md#insn-00bd766c) · [`00bd7664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd764c.md#insn-00bd7664) · [`00bd7668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd764c.md#insn-00bd7668)

~~~diff
- 00bd3d30 ["INT_ADD", "register:40f0:8", ["const:bd3d30:8", "const:4:8"]]
- 00bd3d30 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd766c ["INT_ADD", "register:40f0:8", ["const:bd766c:8", "const:4:8"]]
+ 00bd766c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd3d30 bytes 80210294
+ 00bd766c bytes 79210294
- 00bd3d28 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd7664 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd3d28 bytes a0b6ffb0
+ 00bd7664 bytes 80b6ffd0
- 00bd3d2c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd3d2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3d2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3d2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7668 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd7668 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7668 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7668 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3d2c bytes 00600f91
+ 00bd7668 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f012d3b9fd05a17887fc49d01c384391"></a>

### [`00bd3d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md) → [`00bd7688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7688.md) _ZN8firebase4auth21android_web_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd3d8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd76c8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3d68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3d60",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3d68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd76cc"
      ]
    ],
    [
      "unmatched:00bd3d70",
      "PARAM",
      [
        "storage",
        "002a0d48",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd769c",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd76a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd76cc"
      ]
    ],
    [
      "00bd76ac",
      "PARAM",
      [
        "storage",
        "002a19c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d68) · [`00bd3d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d84) · [`00bd3d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d8c)
- 新版 [`00bd76c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7688.md#insn-00bd76c0)

~~~diff
- 00bd3d68 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd3d68 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3d68 bytes 410100b5
- 00bd3d84 ["INT_ADD", "register:40f0:8", ["const:bd3d84:8", "const:4:8"]]
- 00bd3d84 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd76c0 ["INT_ADD", "register:40f0:8", ["const:bd76c0:8", "const:4:8"]]
+ 00bd76c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3d84 bytes 2f210294
+ 00bd76c0 bytes 28210294
- 00bd3d8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
- 00bd3d8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3d8c bytes 807606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1eb2456c04c9dba35140f3b6e464c1f"></a>

### [`00bd3df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md) → [`00bd7734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7734.md) _ZN8firebase4auth23firebase_auth_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "site": "00bd3e24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7760"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd7748",
      "incomplete_value": true,
      "site": "00bd7748",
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
      "definition_site": "00bd3e0c",
      "incomplete_value": true,
      "site": "00bd3e0c",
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
      "00bd7744",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3e18",
      "PARAM",
      [
        "storage",
        "002be957",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd3e1c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd7744",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7754",
      "PARAM",
      [
        "storage",
        "002bf665",
        null,
        "string"
      ]
    ],
    [
      "00bd7758",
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

- 旧版 [`00bd3e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e0c) · [`00bd3e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e1c) · [`00bd3e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e24)
- 新版 [`00bd7748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7734.md#insn-00bd7748)

~~~diff
- 00bd3e0c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3e0c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bd7748 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd7748 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3e0c bytes e80000b5
+ 00bd7748 bytes e80000b5
- 00bd3e1c ["INT_ADD", "register:40f0:8", ["const:bd3e1c:8", "const:4:8"]]
- 00bd3e1c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3e1c bytes 09210294
- 00bd3e24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
- 00bd3e24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3e24 bytes 608606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-209c6591b7180a658039f5433e6eda7c"></a>

### [`00bd3e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md) → [`00bd7774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7774.md) _ZN8firebase4auth23firebase_auth_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "site": "00bd3e38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3e3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd3e3c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3e38",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd3e3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd7784",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7774",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd7778",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd7784",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e38) · [`00bd3e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e3c) · [`00bd3e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e4c)
- 新版 [`00bd7788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7774.md#insn-00bd7788)

~~~diff
- 00bd3e38 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd3e38 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd3e38 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd3e38 bytes f30f1ef8
- 00bd3e3c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd3e3c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd3e3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd3e3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd3e3c bytes fd7b01a9
- 00bd3e4c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3e4c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd7788 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd7788 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3e4c bytes e80000b5
+ 00bd7788 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f631ac0f82495078137e021c034a0a0"></a>

### [`00bd3e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md) → [`00bd77b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77b4.md) _ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd3ea8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd77e4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd77c8",
      "incomplete_value": true,
      "site": "00bd77c8",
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
      "definition_site": "00bd3e8c",
      "incomplete_value": true,
      "site": "00bd3e8c",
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
      "00bd77c4",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd3e98",
      "PARAM",
      [
        "storage",
        "002be957",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd3ea0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd77c4",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd77d4",
      "PARAM",
      [
        "storage",
        "002bf665",
        null,
        "string"
      ]
    ],
    [
      "00bd77dc",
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

- 旧版 [`00bd3e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3e8c) · [`00bd3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3ea0) · [`00bd3ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3ea8)
- 新版 [`00bd77c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77b4.md#insn-00bd77c8)

~~~diff
- 00bd3e8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd3e8c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd77c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd77c8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd3e8c bytes 080100b5
+ 00bd77c8 bytes 080100b5
- 00bd3ea0 ["INT_ADD", "register:40f0:8", ["const:bd3ea0:8", "const:4:8"]]
- 00bd3ea0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3ea0 bytes e8200294
- 00bd3ea8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
- 00bd3ea8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3ea8 bytes 608606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-138cbb28cd39e61a42384cef142082ce"></a>

### [`00bd3ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md) → [`00bd77f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77f8.md) _ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7828",
      "incomplete_value": true,
      "site": "00bd7828",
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
            "const:b78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3eec",
      "incomplete_value": true,
      "site": "00bd3eec",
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
            "const:d08:8"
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
      "definition_site": "00bd780c",
      "incomplete_value": true,
      "site": "00bd780c",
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
      "definition_site": "00bd3ed0",
      "incomplete_value": true,
      "site": "00bd3ed0",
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
      "definition_site": "00bd7814",
      "incomplete_value": false,
      "site": "00bd7820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:665:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ed8",
      "incomplete_value": false,
      "site": "00bd3ee4",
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
            "const:957:8"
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
      "00bd7808",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7814",
      "PARAM",
      [
        "storage",
        "002be957",
        null,
        "string"
      ]
    ],
    [
      "00bd7828",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7808",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7814",
      "PARAM",
      [
        "storage",
        "002bf665",
        null,
        "string"
      ]
    ],
    [
      "00bd7828",
      "WRITE",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3ee4) · [`00bd3eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3eec) · [`00bd3ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3ec8)
- 新版 [`00bd7820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77f8.md#insn-00bd7820) · [`00bd7828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77f8.md#insn-00bd7828) · [`00bd7804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd77f8.md#insn-00bd7804)

~~~diff
- 00bd3ee4 ["INT_ADD", "register:40f0:8", ["const:bd3ee4:8", "const:4:8"]]
- 00bd3ee4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7820 ["INT_ADD", "register:40f0:8", ["const:bd7820:8", "const:4:8"]]
+ 00bd7820 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd3ee4 bytes d7200294
+ 00bd7820 bytes d0200294
- 00bd3eec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
- 00bd3eec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b78:8"]]
+ 00bd7828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3eec bytes 608606f9
+ 00bd7828 bytes 60be05f9
- 00bd3ec8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7804 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd3ec8 bytes b32a0090
+ 00bd7804 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89e9e05aa856b4e7dcecd798d5690e61"></a>

### [`00bd3f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md) → [`00bd7848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7848.md) _ZN8firebase4auth23firebase_auth_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd78a0",
      "incomplete_value": true,
      "site": "00bd78a0",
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
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3f64",
      "incomplete_value": true,
      "site": "00bd3f64",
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
            "const:d10:8"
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
      "definition_site": "00bd787c",
      "incomplete_value": true,
      "site": "00bd7888",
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
                "const:b78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3f40",
      "incomplete_value": true,
      "site": "00bd3f4c",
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
                "const:d08:8"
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
      "00bd785c",
      "READ",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd787c",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78a0",
      "WRITE",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd785c",
      "READ",
      [
        "storage",
        "01156b80",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd787c",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78a0",
      "WRITE",
      [
        "storage",
        "01156b80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f4c) · [`00bd3f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f64) · [`00bd3f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f1c)
- 新版 [`00bd7888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7848.md#insn-00bd7888) · [`00bd78a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7848.md#insn-00bd78a0) · [`00bd7858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7848.md#insn-00bd7858)

~~~diff
- 00bd3f4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3f4c ["INT_ADD", "register:40f0:8", ["const:bd3f4c:8", "const:4:8"]]
- 00bd3f4c ["CALLIND", null, ["register:0:8"]]
+ 00bd7888 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7888 ["INT_ADD", "register:40f0:8", ["const:bd7888:8", "const:4:8"]]
+ 00bd7888 ["CALLIND", null, ["register:0:8"]]
- 00bd3f4c bytes 00013fd6
+ 00bd7888 bytes 00013fd6
- 00bd3f64 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3f64 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d10:8"]]
- 00bd3f64 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd78a0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd78a0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b80:8"]]
+ 00bd78a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3f64 bytes a0423439
+ 00bd78a0 bytes a0022e39
- 00bd3f1c ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd7858 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd3f1c bytes b52a0090
+ 00bd7858 bytes f52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e58b7f563e7ede4c5b31addf7f023eb0"></a>

### [`00bd3f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md) → [`00bd78b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd78b4.md) _ZN8firebase4auth23firebase_auth_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd78f0",
      "incomplete_value": true,
      "site": "00bd78f0",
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
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3fb4",
      "incomplete_value": true,
      "site": "00bd3fb4",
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
            "const:d10:8"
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
      "definition_site": "00bd7910",
      "incomplete_value": true,
      "site": "00bd7910",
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
            "const:b78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3fd4",
      "incomplete_value": true,
      "site": "00bd3fd4",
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
            "const:d08:8"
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
      "definition_site": "00bd78cc",
      "incomplete_value": true,
      "site": "00bd78cc",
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
      "definition_site": "00bd3f90",
      "incomplete_value": true,
      "site": "00bd3f90",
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
      "00bd78c8",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78d4",
      "READ",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd78f0",
      "WRITE",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd78c8",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78d4",
      "READ",
      [
        "storage",
        "01156b80",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd78f0",
      "WRITE",
      [
        "storage",
        "01156b80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fb4) · [`00bd3fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fd0) · [`00bd3fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fd4)
- 新版 [`00bd78f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd78b4.md#insn-00bd78f0) · [`00bd790c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd78b4.md#insn-00bd790c) · [`00bd7910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd78b4.md#insn-00bd7910)

~~~diff
- 00bd3fb4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3fb4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3fb4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d10:8"]]
- 00bd3fb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd78f0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd78f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd78f0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b80:8"]]
+ 00bd78f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3fb4 bytes bf423439
+ 00bd78f0 bytes bf022e39
- 00bd3fd0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3fd0 ["INT_ADD", "register:40f0:8", ["const:bd3fd0:8", "const:4:8"]]
- 00bd3fd0 ["CALLIND", null, ["register:0:8"]]
+ 00bd790c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd790c ["INT_ADD", "register:40f0:8", ["const:bd790c:8", "const:4:8"]]
+ 00bd790c ["CALLIND", null, ["register:0:8"]]
- 00bd3fd0 bytes 00013fd6
+ 00bd790c bytes 00013fd6
- 00bd3fd4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
- 00bd3fd4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3fd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7910 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b78:8"]]
+ 00bd7910 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7910 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3fd4 bytes 9f8606f9
+ 00bd7910 bytes 9fbe05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c2ceb10ae33c8910a2bd899618073cc"></a>

### [`00bd3fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md) → [`00bd7924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7924.md) _ZN8firebase4auth23firebase_auth_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd4028"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7964"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4004"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd3ffc",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd4004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7968"
      ]
    ],
    [
      "unmatched:00bd400c",
      "PARAM",
      [
        "storage",
        "002be957",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd7938",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7940",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7968"
      ]
    ],
    [
      "00bd7948",
      "PARAM",
      [
        "storage",
        "002bf665",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd4004) · [`00bd4020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd4020) · [`00bd4028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd4028)
- 新版 [`00bd795c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7924.md#insn-00bd795c)

~~~diff
- 00bd4004 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd4004 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd4004 bytes 410100b5
- 00bd4020 ["INT_ADD", "register:40f0:8", ["const:bd4020:8", "const:4:8"]]
- 00bd4020 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd795c ["INT_ADD", "register:40f0:8", ["const:bd795c:8", "const:4:8"]]
+ 00bd795c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4020 bytes 88200294
+ 00bd795c bytes 81200294
- 00bd4028 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
- 00bd4028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4028 bytes 808606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b90de796fa66c6f28d5cd06d69062ca8"></a>

### [`00bd4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md) → [`00bd7994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7994.md) _ZN8firebase4auth23firebase_auth_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd79b0",
      "incomplete_value": false,
      "site": "00bd79b4",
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
      "definition_site": "00bd4074",
      "incomplete_value": false,
      "site": "00bd4078",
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
      "definition_site": "00bd79c0",
      "incomplete_value": true,
      "site": "00bd79cc",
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
      "definition_site": "00bd4084",
      "incomplete_value": true,
      "site": "00bd4090",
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
      "00bd79b0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd79c0",
      "DATA",
      [
        "storage",
        "01127d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd79b0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd79c0",
      "DATA",
      [
        "storage",
        "01156b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4078) · [`00bd4070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4070) · [`00bd4074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4074)
- 新版 [`00bd79b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7994.md#insn-00bd79b4) · [`00bd79ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7994.md#insn-00bd79ac) · [`00bd79b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7994.md#insn-00bd79b0)

~~~diff
- 00bd4078 ["INT_ADD", "register:40f0:8", ["const:bd4078:8", "const:4:8"]]
- 00bd4078 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd79b4 ["INT_ADD", "register:40f0:8", ["const:bd79b4:8", "const:4:8"]]
+ 00bd79b4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd4078 bytes ae200294
+ 00bd79b4 bytes a7200294
- 00bd4070 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd79ac ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd4070 bytes a0b6ff90
+ 00bd79ac bytes 80b6ffd0
- 00bd4074 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd4074 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4074 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4074 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd79b0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd79b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd79b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd79b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4074 bytes 00600f91
+ 00bd79b0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdc705d72ed6e92d35eb0f48983ef0f5"></a>

### [`00bd4094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md) → [`00bd79d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd79d0.md) _ZN8firebase4auth23firebase_auth_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd40d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7a10"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd40b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd40a8",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd40b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7a14"
      ]
    ],
    [
      "unmatched:00bd40b8",
      "PARAM",
      [
        "storage",
        "002be957",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd79e4",
      "READ",
      [
        "storage",
        "01156b78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd79ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7a14"
      ]
    ],
    [
      "00bd79f4",
      "PARAM",
      [
        "storage",
        "002bf665",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd40b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40b0) · [`00bd40cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40cc) · [`00bd40d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40d4)
- 新版 [`00bd7a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd79d0.md#insn-00bd7a08)

~~~diff
- 00bd40b0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd40b0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd40b0 bytes 410100b5
- 00bd40cc ["INT_ADD", "register:40f0:8", ["const:bd40cc:8", "const:4:8"]]
- 00bd40cc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7a08 ["INT_ADD", "register:40f0:8", ["const:bd7a08:8", "const:4:8"]]
+ 00bd7a08 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd40cc bytes 5d200294
+ 00bd7a08 bytes 56200294
- 00bd40d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
- 00bd40d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd40d4 bytes 808606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b765e43b6a526a16d21a09c018307c7b"></a>

### [`00bd4104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md) → [`00bd7a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a40.md) _ZN8firebase4auth23firebase_auth_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd7a5c",
      "incomplete_value": false,
      "site": "00bd7a60",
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
      "definition_site": "00bd4120",
      "incomplete_value": false,
      "site": "00bd4124",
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
      "definition_site": "00bd7a6c",
      "incomplete_value": true,
      "site": "00bd7a78",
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
      "definition_site": "00bd4130",
      "incomplete_value": true,
      "site": "00bd413c",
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
      "00bd7a5c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd7a6c",
      "DATA",
      [
        "storage",
        "01127d20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7a5c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd7a6c",
      "DATA",
      [
        "storage",
        "01156b90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd4124) · [`00bd411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd411c) · [`00bd4120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd4120)
- 新版 [`00bd7a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a40.md#insn-00bd7a60) · [`00bd7a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a40.md#insn-00bd7a58) · [`00bd7a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a40.md#insn-00bd7a5c)

~~~diff
- 00bd4124 ["INT_ADD", "register:40f0:8", ["const:bd4124:8", "const:4:8"]]
- 00bd4124 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd7a60 ["INT_ADD", "register:40f0:8", ["const:bd7a60:8", "const:4:8"]]
+ 00bd7a60 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd4124 bytes 83200294
+ 00bd7a60 bytes 7c200294
- 00bd411c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd7a58 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd411c bytes a0b6ffb0
+ 00bd7a58 bytes 80b6fff0
- 00bd4120 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd4120 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4120 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4120 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7a5c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd7a5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7a5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7a5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4120 bytes 003c1691
+ 00bd7a5c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6135e920f047ff355d3e7da7ff3b6e83"></a>

### [`00bd4140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md) → [`00bd7a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a7c.md) _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd7aa8",
      "incomplete_value": true,
      "site": "00bd7aa8",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd416c",
      "incomplete_value": true,
      "site": "00bd416c",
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
            "const:d28:8"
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
      "definition_site": "00bd7a90",
      "incomplete_value": true,
      "site": "00bd7a90",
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
      "definition_site": "00bd4154",
      "incomplete_value": true,
      "site": "00bd4154",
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
      "definition_site": "00bd7a9c",
      "incomplete_value": false,
      "site": "00bd7aa0",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4160",
      "incomplete_value": false,
      "site": "00bd4164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:ae1:8"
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
      "00bd7a8c",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7a9c",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ],
    [
      "00bd7aa8",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7a8c",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7a9c",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ],
    [
      "00bd7aa8",
      "WRITE",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd4164) · [`00bd416c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd416c) · [`00bd414c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd414c)
- 新版 [`00bd7aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a7c.md#insn-00bd7aa0) · [`00bd7aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a7c.md#insn-00bd7aa8) · [`00bd7a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7a7c.md#insn-00bd7a88)

~~~diff
- 00bd4164 ["INT_ADD", "register:40f0:8", ["const:bd4164:8", "const:4:8"]]
- 00bd4164 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7aa0 ["INT_ADD", "register:40f0:8", ["const:bd7aa0:8", "const:4:8"]]
+ 00bd7aa0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4164 bytes 37200294
+ 00bd7aa0 bytes 30200294
- 00bd416c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd416c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7aa8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b98:8"]]
+ 00bd7aa8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd416c bytes 609606f9
+ 00bd7aa8 bytes 60ce05f9
- 00bd414c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7a88 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd414c bytes 932a00f0
+ 00bd7a88 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0da5c8c1f82780380813a34ecc8e028"></a>

### [`00bd4180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md) → [`00bd7abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7abc.md) _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd7ae8",
      "incomplete_value": true,
      "site": "00bd7ae8",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd41ac",
      "incomplete_value": true,
      "site": "00bd41ac",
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
            "const:d28:8"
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
      "definition_site": "00bd7ad0",
      "incomplete_value": true,
      "site": "00bd7ad0",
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
      "definition_site": "00bd4194",
      "incomplete_value": true,
      "site": "00bd4194",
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
      "definition_site": "00bd7ad8",
      "incomplete_value": false,
      "site": "00bd7ae0",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd419c",
      "incomplete_value": false,
      "site": "00bd41a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:ae1:8"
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
      "00bd7acc",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7ad8",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ],
    [
      "00bd7ae8",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7acc",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7ad8",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ],
    [
      "00bd7ae8",
      "WRITE",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd41a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd41a4) · [`00bd41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd41ac) · [`00bd418c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd418c)
- 新版 [`00bd7ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7abc.md#insn-00bd7ae0) · [`00bd7ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7abc.md#insn-00bd7ae8) · [`00bd7ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7abc.md#insn-00bd7ac8)

~~~diff
- 00bd41a4 ["INT_ADD", "register:40f0:8", ["const:bd41a4:8", "const:4:8"]]
- 00bd41a4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7ae0 ["INT_ADD", "register:40f0:8", ["const:bd7ae0:8", "const:4:8"]]
+ 00bd7ae0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd41a4 bytes 27200294
+ 00bd7ae0 bytes 20200294
- 00bd41ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd41ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7ae8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b98:8"]]
+ 00bd7ae8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd41ac bytes 609606f9
+ 00bd7ae8 bytes 60ce05f9
- 00bd418c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7ac8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd418c bytes 932a00f0
+ 00bd7ac8 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afd237b447f4635baebedb2a2045f9d5"></a>

### [`00bd41c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md) → [`00bd7afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7afc.md) _ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd7b2c",
      "incomplete_value": true,
      "site": "00bd7b2c",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd41f0",
      "incomplete_value": true,
      "site": "00bd41f0",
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
            "const:d28:8"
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
      "definition_site": "00bd7b10",
      "incomplete_value": true,
      "site": "00bd7b10",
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
      "definition_site": "00bd41d4",
      "incomplete_value": true,
      "site": "00bd41d4",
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
      "definition_site": "00bd7b1c",
      "incomplete_value": false,
      "site": "00bd7b24",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd41e0",
      "incomplete_value": false,
      "site": "00bd41e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:ae1:8"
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
      "00bd7b0c",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b1c",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ],
    [
      "00bd7b2c",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7b0c",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b1c",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ],
    [
      "00bd7b2c",
      "WRITE",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd41e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41e8) · [`00bd41f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41f0) · [`00bd41cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41cc)
- 新版 [`00bd7b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7afc.md#insn-00bd7b24) · [`00bd7b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7afc.md#insn-00bd7b2c) · [`00bd7b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7afc.md#insn-00bd7b08)

~~~diff
- 00bd41e8 ["INT_ADD", "register:40f0:8", ["const:bd41e8:8", "const:4:8"]]
- 00bd41e8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7b24 ["INT_ADD", "register:40f0:8", ["const:bd7b24:8", "const:4:8"]]
+ 00bd7b24 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd41e8 bytes 16200294
+ 00bd7b24 bytes 0f200294
- 00bd41f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd41f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7b2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b98:8"]]
+ 00bd7b2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd41f0 bytes 609606f9
+ 00bd7b2c bytes 60ce05f9
- 00bd41cc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7b08 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd41cc bytes 932a00f0
+ 00bd7b08 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c912c84043a90614be3b717f32d75787"></a>

### [`00bd4204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md) → [`00bd7b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b40.md) _ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7b70",
      "incomplete_value": true,
      "site": "00bd7b70",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4234",
      "incomplete_value": true,
      "site": "00bd4234",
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
            "const:d28:8"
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
      "definition_site": "00bd7b54",
      "incomplete_value": true,
      "site": "00bd7b54",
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
      "definition_site": "00bd4218",
      "incomplete_value": true,
      "site": "00bd4218",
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
      "definition_site": "00bd7b5c",
      "incomplete_value": false,
      "site": "00bd7b68",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4220",
      "incomplete_value": false,
      "site": "00bd422c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:ae1:8"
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
      "00bd7b50",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b5c",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ],
    [
      "00bd7b70",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7b50",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b5c",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ],
    [
      "00bd7b70",
      "WRITE",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd422c) · [`00bd4234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd4234) · [`00bd4210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd4210)
- 新版 [`00bd7b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b40.md#insn-00bd7b68) · [`00bd7b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b40.md#insn-00bd7b70) · [`00bd7b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b40.md#insn-00bd7b4c)

~~~diff
- 00bd422c ["INT_ADD", "register:40f0:8", ["const:bd422c:8", "const:4:8"]]
- 00bd422c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7b68 ["INT_ADD", "register:40f0:8", ["const:bd7b68:8", "const:4:8"]]
+ 00bd7b68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd422c bytes 05200294
+ 00bd7b68 bytes fe1f0294
- 00bd4234 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd4234 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7b70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b98:8"]]
+ 00bd7b70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4234 bytes 609606f9
+ 00bd7b70 bytes 60ce05f9
- 00bd4210 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7b4c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd4210 bytes 932a00f0
+ 00bd7b4c bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60557b3a66dac5046e2ed041bc14183e"></a>

### [`00bd4254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md) → [`00bd7b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b90.md) _ZN8firebase4auth26firebase_network_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7be8",
      "incomplete_value": true,
      "site": "00bd7be8",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42ac",
      "incomplete_value": true,
      "site": "00bd42ac",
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
            "const:d30:8"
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
      "definition_site": "00bd7bc4",
      "incomplete_value": true,
      "site": "00bd7bd0",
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4288",
      "incomplete_value": true,
      "site": "00bd4294",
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
                "const:d28:8"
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
      "00bd7ba4",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7bc4",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7be8",
      "WRITE",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7ba4",
      "READ",
      [
        "storage",
        "01156ba0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7bc4",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7be8",
      "WRITE",
      [
        "storage",
        "01156ba0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd4294) · [`00bd42ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd42ac) · [`00bd4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd4264)
- 新版 [`00bd7bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b90.md#insn-00bd7bd0) · [`00bd7be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b90.md#insn-00bd7be8) · [`00bd7ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7b90.md#insn-00bd7ba0)

~~~diff
- 00bd4294 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4294 ["INT_ADD", "register:40f0:8", ["const:bd4294:8", "const:4:8"]]
- 00bd4294 ["CALLIND", null, ["register:0:8"]]
+ 00bd7bd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7bd0 ["INT_ADD", "register:40f0:8", ["const:bd7bd0:8", "const:4:8"]]
+ 00bd7bd0 ["CALLIND", null, ["register:0:8"]]
- 00bd4294 bytes 00013fd6
+ 00bd7bd0 bytes 00013fd6
- 00bd42ac ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd42ac ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d30:8"]]
- 00bd42ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7be8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7be8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ba0:8"]]
+ 00bd7be8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd42ac bytes a0c23439
+ 00bd7be8 bytes a0822e39
- 00bd4264 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd7ba0 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd4264 bytes 952a00f0
+ 00bd7ba0 bytes f52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-884ab0c19127dbd1c6c82c031f45d70e"></a>

### [`00bd42c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md) → [`00bd7bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7bfc.md) _ZN8firebase4auth26firebase_network_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd7c38",
      "incomplete_value": true,
      "site": "00bd7c38",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42fc",
      "incomplete_value": true,
      "site": "00bd42fc",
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
            "const:d30:8"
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
      "definition_site": "00bd7c58",
      "incomplete_value": true,
      "site": "00bd7c58",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd431c",
      "incomplete_value": true,
      "site": "00bd431c",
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
            "const:d28:8"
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
      "definition_site": "00bd7c14",
      "incomplete_value": true,
      "site": "00bd7c14",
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
      "definition_site": "00bd42d8",
      "incomplete_value": true,
      "site": "00bd42d8",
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
      "00bd7c10",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c1c",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7c38",
      "WRITE",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7c10",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c1c",
      "READ",
      [
        "storage",
        "01156ba0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7c38",
      "WRITE",
      [
        "storage",
        "01156ba0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd42fc) · [`00bd4318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd4318) · [`00bd431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd431c)
- 新版 [`00bd7c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7bfc.md#insn-00bd7c38) · [`00bd7c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7bfc.md#insn-00bd7c54) · [`00bd7c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7bfc.md#insn-00bd7c58)

~~~diff
- 00bd42fc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd42fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd42fc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
- 00bd42fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd7c38 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd7c38 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd7c38 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ba0:8"]]
+ 00bd7c38 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd42fc bytes bfc23439
+ 00bd7c38 bytes bf822e39
- 00bd4318 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4318 ["INT_ADD", "register:40f0:8", ["const:bd4318:8", "const:4:8"]]
- 00bd4318 ["CALLIND", null, ["register:0:8"]]
+ 00bd7c54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7c54 ["INT_ADD", "register:40f0:8", ["const:bd7c54:8", "const:4:8"]]
+ 00bd7c54 ["CALLIND", null, ["register:0:8"]]
- 00bd4318 bytes 00013fd6
+ 00bd7c54 bytes 00013fd6
- 00bd431c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd431c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd431c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7c58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b98:8"]]
+ 00bd7c58 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7c58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd431c bytes 9f9606f9
+ 00bd7c58 bytes 9fce05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8da7c0d050e94a22cb6169f2b32c5cc5"></a>

### [`00bd4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md) → [`00bd7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7c6c.md) _ZN8firebase4auth26firebase_network_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd4370"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7cac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd434c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4344",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd434c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7cb0"
      ]
    ],
    [
      "unmatched:00bd4354",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd7c80",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7cb0"
      ]
    ],
    [
      "00bd7c90",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd434c) · [`00bd4368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd4368) · [`00bd4370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd4370)
- 新版 [`00bd7ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7c6c.md#insn-00bd7ca4)

~~~diff
- 00bd434c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd434c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd434c bytes 410100b5
- 00bd4368 ["INT_ADD", "register:40f0:8", ["const:bd4368:8", "const:4:8"]]
- 00bd4368 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7ca4 ["INT_ADD", "register:40f0:8", ["const:bd7ca4:8", "const:4:8"]]
+ 00bd7ca4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4368 bytes b61f0294
+ 00bd7ca4 bytes af1f0294
- 00bd4370 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd4370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4370 bytes 809606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64333bd8a4daf9405d4c67750e58cc4c"></a>

### [`00bd43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md) → [`00bd7cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7cdc.md) _ZN8firebase4auth26firebase_network_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7cf8",
      "incomplete_value": false,
      "site": "00bd7cfc",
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
      "definition_site": "00bd43bc",
      "incomplete_value": false,
      "site": "00bd43c0",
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
      "definition_site": "00bd7d08",
      "incomplete_value": true,
      "site": "00bd7d14",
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
      "definition_site": "00bd43cc",
      "incomplete_value": true,
      "site": "00bd43d8",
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
      "00bd7cf8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7d08",
      "DATA",
      [
        "storage",
        "01127d38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7cf8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd7d08",
      "DATA",
      [
        "storage",
        "01156ba8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd43c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43c0) · [`00bd43b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43b8) · [`00bd43bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43bc)
- 新版 [`00bd7cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7cdc.md#insn-00bd7cfc) · [`00bd7cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7cdc.md#insn-00bd7cf4) · [`00bd7cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7cdc.md#insn-00bd7cf8)

~~~diff
- 00bd43c0 ["INT_ADD", "register:40f0:8", ["const:bd43c0:8", "const:4:8"]]
- 00bd43c0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd7cfc ["INT_ADD", "register:40f0:8", ["const:bd7cfc:8", "const:4:8"]]
+ 00bd7cfc ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd43c0 bytes dc1f0294
+ 00bd7cfc bytes d51f0294
- 00bd43b8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd7cf4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd43b8 bytes a0b6ff90
+ 00bd7cf4 bytes 80b6ffd0
- 00bd43bc ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd43bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd43bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd43bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7cf8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd7cf8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7cf8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7cf8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd43bc bytes 00600f91
+ 00bd7cf8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-681fdd232872f003df35703099047e94"></a>

### [`00bd43dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md) → [`00bd7d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7d18.md) _ZN8firebase4auth26firebase_network_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7d58",
      "incomplete_value": true,
      "site": "00bd7d58",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd441c",
      "incomplete_value": true,
      "site": "00bd441c",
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
            "const:d28:8"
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
      "definition_site": "00bd7d34",
      "incomplete_value": true,
      "site": "00bd7d34",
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
      "definition_site": "00bd43f8",
      "incomplete_value": true,
      "site": "00bd43f8",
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
      "definition_site": "00bd7d3c",
      "incomplete_value": false,
      "site": "00bd7d50",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4400",
      "incomplete_value": false,
      "site": "00bd4414",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:ae1:8"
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
      "00bd7d2c",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d3c",
      "PARAM",
      [
        "storage",
        "002bfae1",
        null,
        "string"
      ]
    ],
    [
      "00bd7d58",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7d2c",
      "READ",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d3c",
      "PARAM",
      [
        "storage",
        "002c07ce",
        null,
        "string"
      ]
    ],
    [
      "00bd7d58",
      "WRITE",
      [
        "storage",
        "01156b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd4414) · [`00bd441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd441c) · [`00bd43e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd43e8)
- 新版 [`00bd7d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7d18.md#insn-00bd7d50) · [`00bd7d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7d18.md#insn-00bd7d58) · [`00bd7d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7d18.md#insn-00bd7d24)

~~~diff
- 00bd4414 ["INT_ADD", "register:40f0:8", ["const:bd4414:8", "const:4:8"]]
- 00bd4414 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7d50 ["INT_ADD", "register:40f0:8", ["const:bd7d50:8", "const:4:8"]]
+ 00bd7d50 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4414 bytes 8b1f0294
+ 00bd7d50 bytes 841f0294
- 00bd441c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd441c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7d58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b98:8"]]
+ 00bd7d58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd441c bytes 809606f9
+ 00bd7d58 bytes 80ce05f9
- 00bd43e8 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd7d24 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd43e8 bytes 942a00f0
+ 00bd7d24 bytes f42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4aa4741da390234ad9fb6c1831acfb7e"></a>

### [`00bd4488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md) → [`00bd7dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7dc4.md) _ZN8firebase4auth27too_many_requests_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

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
      "definition_site": "00bd7df0",
      "incomplete_value": true,
      "site": "00bd7df0",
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
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44b4",
      "incomplete_value": true,
      "site": "00bd44b4",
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
            "const:d48:8"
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
      "definition_site": "00bd7dd8",
      "incomplete_value": true,
      "site": "00bd7dd8",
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
      "definition_site": "00bd449c",
      "incomplete_value": true,
      "site": "00bd449c",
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
      "definition_site": "00bd7de4",
      "incomplete_value": false,
      "site": "00bd7de8",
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
            "const:9e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44a8",
      "incomplete_value": false,
      "site": "00bd44ac",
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
            "const:c09:8"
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
      "00bd7dd4",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7de4",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd7df0",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7dd4",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7de4",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ],
    [
      "00bd7df0",
      "WRITE",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd44ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd44ac) · [`00bd44b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd44b4) · [`00bd4494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd4494)
- 新版 [`00bd7de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7dc4.md#insn-00bd7de8) · [`00bd7df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7dc4.md#insn-00bd7df0) · [`00bd7dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7dc4.md#insn-00bd7dd0)

~~~diff
- 00bd44ac ["INT_ADD", "register:40f0:8", ["const:bd44ac:8", "const:4:8"]]
- 00bd44ac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7de8 ["INT_ADD", "register:40f0:8", ["const:bd7de8:8", "const:4:8"]]
+ 00bd7de8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd44ac bytes 651f0294
+ 00bd7de8 bytes 5e1f0294
- 00bd44b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd44b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7df0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd7df0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd44b4 bytes 60a606f9
+ 00bd7df0 bytes 60de05f9
- 00bd4494 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7dd0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd4494 bytes 932a00f0
+ 00bd7dd0 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd8227a02de993653625fe2b66a58680"></a>

### [`00bd44c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md) → [`00bd7e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e04.md) _ZN8firebase4auth27too_many_requests_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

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
      "definition_site": "00bd7e30",
      "incomplete_value": true,
      "site": "00bd7e30",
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
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44f4",
      "incomplete_value": true,
      "site": "00bd44f4",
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
            "const:d48:8"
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
      "definition_site": "00bd7e18",
      "incomplete_value": true,
      "site": "00bd7e18",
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
      "definition_site": "00bd44dc",
      "incomplete_value": true,
      "site": "00bd44dc",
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
      "definition_site": "00bd7e20",
      "incomplete_value": false,
      "site": "00bd7e28",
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
            "const:9e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44e4",
      "incomplete_value": false,
      "site": "00bd44ec",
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
            "const:c09:8"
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
      "00bd7e14",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e20",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd7e30",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7e14",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e20",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ],
    [
      "00bd7e30",
      "WRITE",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd44ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44ec) · [`00bd44f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44f4) · [`00bd44d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44d4)
- 新版 [`00bd7e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e04.md#insn-00bd7e28) · [`00bd7e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e04.md#insn-00bd7e30) · [`00bd7e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e04.md#insn-00bd7e10)

~~~diff
- 00bd44ec ["INT_ADD", "register:40f0:8", ["const:bd44ec:8", "const:4:8"]]
- 00bd44ec ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7e28 ["INT_ADD", "register:40f0:8", ["const:bd7e28:8", "const:4:8"]]
+ 00bd7e28 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd44ec bytes 551f0294
+ 00bd7e28 bytes 4e1f0294
- 00bd44f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd44f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7e30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd7e30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd44f4 bytes 60a606f9
+ 00bd7e30 bytes 60de05f9
- 00bd44d4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7e10 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd44d4 bytes 932a00f0
+ 00bd7e10 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-911101bba71f633ffba8577fdb637e40"></a>

### [`00bd4508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md) → [`00bd7e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e44.md) _ZN8firebase4auth27too_many_requests_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd7e74",
      "incomplete_value": true,
      "site": "00bd7e74",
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
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4538",
      "incomplete_value": true,
      "site": "00bd4538",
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
            "const:d48:8"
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
      "definition_site": "00bd7e58",
      "incomplete_value": true,
      "site": "00bd7e58",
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
      "definition_site": "00bd451c",
      "incomplete_value": true,
      "site": "00bd451c",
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
      "definition_site": "00bd7e64",
      "incomplete_value": false,
      "site": "00bd7e6c",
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
            "const:9e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4528",
      "incomplete_value": false,
      "site": "00bd4530",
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
            "const:c09:8"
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
      "00bd7e54",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e64",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd7e74",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7e54",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e64",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ],
    [
      "00bd7e74",
      "WRITE",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4530) · [`00bd4538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4538) · [`00bd4514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4514)
- 新版 [`00bd7e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e44.md#insn-00bd7e6c) · [`00bd7e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e44.md#insn-00bd7e74) · [`00bd7e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e44.md#insn-00bd7e50)

~~~diff
- 00bd4530 ["INT_ADD", "register:40f0:8", ["const:bd4530:8", "const:4:8"]]
- 00bd4530 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7e6c ["INT_ADD", "register:40f0:8", ["const:bd7e6c:8", "const:4:8"]]
+ 00bd7e6c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4530 bytes 441f0294
+ 00bd7e6c bytes 3d1f0294
- 00bd4538 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd4538 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7e74 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd7e74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4538 bytes 60a606f9
+ 00bd7e74 bytes 60de05f9
- 00bd4514 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7e50 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd4514 bytes 932a00f0
+ 00bd7e50 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-394c4c50c213286d1e37e41356a4d895"></a>

### [`00bd454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md) → [`00bd7e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e88.md) _ZN8firebase4auth27too_many_requests_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7eb8",
      "incomplete_value": true,
      "site": "00bd7eb8",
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
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd457c",
      "incomplete_value": true,
      "site": "00bd457c",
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
            "const:d48:8"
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
      "definition_site": "00bd7e9c",
      "incomplete_value": true,
      "site": "00bd7e9c",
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
      "definition_site": "00bd4560",
      "incomplete_value": true,
      "site": "00bd4560",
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
      "definition_site": "00bd7ea4",
      "incomplete_value": false,
      "site": "00bd7eb0",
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
            "const:9e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4568",
      "incomplete_value": false,
      "site": "00bd4574",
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
            "const:c09:8"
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
      "00bd7e98",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7ea4",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd7eb8",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7e98",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7ea4",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ],
    [
      "00bd7eb8",
      "WRITE",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd4574) · [`00bd457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd457c) · [`00bd4558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd4558)
- 新版 [`00bd7eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e88.md#insn-00bd7eb0) · [`00bd7eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e88.md#insn-00bd7eb8) · [`00bd7e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7e88.md#insn-00bd7e94)

~~~diff
- 00bd4574 ["INT_ADD", "register:40f0:8", ["const:bd4574:8", "const:4:8"]]
- 00bd4574 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7eb0 ["INT_ADD", "register:40f0:8", ["const:bd7eb0:8", "const:4:8"]]
+ 00bd7eb0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4574 bytes 331f0294
+ 00bd7eb0 bytes 2c1f0294
- 00bd457c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd457c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7eb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd7eb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd457c bytes 60a606f9
+ 00bd7eb8 bytes 60de05f9
- 00bd4558 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd7e94 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd4558 bytes 932a00f0
+ 00bd7e94 bytes f32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e003025a9cf1829722e1e05f72565f71"></a>

### [`00bd459c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md) → [`00bd7ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7ed8.md) _ZN8firebase4auth27too_many_requests_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7f30",
      "incomplete_value": true,
      "site": "00bd7f30",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45f4",
      "incomplete_value": true,
      "site": "00bd45f4",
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
            "const:d50:8"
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
      "definition_site": "00bd7f0c",
      "incomplete_value": true,
      "site": "00bd7f18",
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
                "const:bb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45d0",
      "incomplete_value": true,
      "site": "00bd45dc",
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
                "const:d48:8"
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
      "00bd7eec",
      "READ",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7f0c",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f30",
      "WRITE",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7eec",
      "READ",
      [
        "storage",
        "01156bc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7f0c",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f30",
      "WRITE",
      [
        "storage",
        "01156bc0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45dc) · [`00bd45f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45f4) · [`00bd45ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45ac)
- 新版 [`00bd7f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7ed8.md#insn-00bd7f18) · [`00bd7f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7ed8.md#insn-00bd7f30) · [`00bd7ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7ed8.md#insn-00bd7ee8)

~~~diff
- 00bd45dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd45dc ["INT_ADD", "register:40f0:8", ["const:bd45dc:8", "const:4:8"]]
- 00bd45dc ["CALLIND", null, ["register:0:8"]]
+ 00bd7f18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7f18 ["INT_ADD", "register:40f0:8", ["const:bd7f18:8", "const:4:8"]]
+ 00bd7f18 ["CALLIND", null, ["register:0:8"]]
- 00bd45dc bytes 00013fd6
+ 00bd7f18 bytes 00013fd6
- 00bd45f4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd45f4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d50:8"]]
- 00bd45f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7f30 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7f30 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bc0:8"]]
+ 00bd7f30 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd45f4 bytes a0423539
+ 00bd7f30 bytes a0022f39
- 00bd45ac ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd7ee8 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd45ac bytes 952a00f0
+ 00bd7ee8 bytes f52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0afceeaaebfcc3ca24980f84eedf51c"></a>

### [`00bd4608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md) → [`00bd7f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7f44.md) _ZN8firebase4auth27too_many_requests_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00bd4608"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd460c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd460c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4608",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd460c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd4610",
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
      "00bd7f44",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd7f48",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd7f4c",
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

- 旧版 [`00bd4608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd4608) · [`00bd460c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd460c) · [`00bd4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd4610)

~~~diff
- 00bd4608 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd4608 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd4608 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd4608 bytes f50f1df8
- 00bd460c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd460c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd460c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd460c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd460c bytes f44f01a9
- 00bd4610 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd4610 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd4610 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd4610 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd4610 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-791777f01415e3e8606d2cd038b9e007"></a>

### [`00bd4678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md) → [`00bd7fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7fb4.md) _ZN8firebase4auth27too_many_requests_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd46b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd7ff4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4694"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd468c",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd4694",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7ff8"
      ]
    ],
    [
      "unmatched:00bd469c",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd7fc8",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7fd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd7ff8"
      ]
    ],
    [
      "00bd7fd8",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd4694) · [`00bd46b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd46b0) · [`00bd46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd46b8)
- 新版 [`00bd7fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd7/00bd7fb4.md#insn-00bd7fec)

~~~diff
- 00bd4694 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd4694 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd4694 bytes 410100b5
- 00bd46b0 ["INT_ADD", "register:40f0:8", ["const:bd46b0:8", "const:4:8"]]
- 00bd46b0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd7fec ["INT_ADD", "register:40f0:8", ["const:bd7fec:8", "const:4:8"]]
+ 00bd7fec ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd46b0 bytes e41e0294
+ 00bd7fec bytes dd1e0294
- 00bd46b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd46b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd46b8 bytes 80a606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06c2823a601d1f5ab8f01a0a1a1d6875"></a>

### [`00bd4724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md) → [`00bd8060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8060.md) _ZN8firebase4auth27too_many_requests_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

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
      "site": "00bd4764"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd80a0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4740"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4738",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd4740",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd80a4"
      ]
    ],
    [
      "unmatched:00bd4748",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd8074",
      "READ",
      [
        "storage",
        "01156bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd807c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd80a4"
      ]
    ],
    [
      "00bd8084",
      "PARAM",
      [
        "storage",
        "002b69e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd4740) · [`00bd475c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd475c) · [`00bd4764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd4764)
- 新版 [`00bd8098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8060.md#insn-00bd8098)

~~~diff
- 00bd4740 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd4740 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd4740 bytes 410100b5
- 00bd475c ["INT_ADD", "register:40f0:8", ["const:bd475c:8", "const:4:8"]]
- 00bd475c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd8098 ["INT_ADD", "register:40f0:8", ["const:bd8098:8", "const:4:8"]]
+ 00bd8098 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd475c bytes b91e0294
+ 00bd8098 bytes b21e0294
- 00bd4764 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd4764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4764 bytes 80a606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56689f36b3412d3a9a9b4a3717236488"></a>

### [`00bd4794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md) → [`00bd80d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd80d0.md) _ZN8firebase4auth27too_many_requests_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd80ec",
      "incomplete_value": false,
      "site": "00bd80f0",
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
      "definition_site": "00bd47b0",
      "incomplete_value": false,
      "site": "00bd47b4",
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
      "definition_site": "00bd80fc",
      "incomplete_value": true,
      "site": "00bd8108",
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
      "definition_site": "00bd47c0",
      "incomplete_value": true,
      "site": "00bd47cc",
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
      "00bd80ec",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd80fc",
      "DATA",
      [
        "storage",
        "01127d60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd80ec",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd80fc",
      "DATA",
      [
        "storage",
        "01156bd0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd47b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47b4) · [`00bd47ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47ac) · [`00bd47b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47b0)
- 新版 [`00bd80f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd80d0.md#insn-00bd80f0) · [`00bd80e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd80d0.md#insn-00bd80e8) · [`00bd80ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd80d0.md#insn-00bd80ec)

~~~diff
- 00bd47b4 ["INT_ADD", "register:40f0:8", ["const:bd47b4:8", "const:4:8"]]
- 00bd47b4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd80f0 ["INT_ADD", "register:40f0:8", ["const:bd80f0:8", "const:4:8"]]
+ 00bd80f0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd47b4 bytes df1e0294
+ 00bd80f0 bytes d81e0294
- 00bd47ac ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd80e8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd47ac bytes a0b6ffb0
+ 00bd80e8 bytes 80b6ffd0
- 00bd47b0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd47b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd47b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd47b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd80ec ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd80ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd80ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd80ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd47b0 bytes 003c1691
+ 00bd80ec bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


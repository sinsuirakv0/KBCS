# v16.0.4 → v16.1.0 · 最優先の変更候補 (77)

[一覧の目次](README.md)

<a id="compare-242cb23d4e28937ed9e8a3d68c34802f"></a>

### [`00bd85ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md) → [`00bdbf28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf28.md) _ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bdbf54",
      "incomplete_value": true,
      "site": "00bdbf54",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8618",
      "incomplete_value": true,
      "site": "00bd8618",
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
            "const:f40:8"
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
      "definition_site": "00bdbf3c",
      "incomplete_value": true,
      "site": "00bdbf3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8600",
      "incomplete_value": true,
      "site": "00bd8600",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbf44",
      "incomplete_value": false,
      "site": "00bdbf4c",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8608",
      "incomplete_value": false,
      "site": "00bd8610",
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
            "const:da4:8"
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
      "00bdbf38",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbf44",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ],
    [
      "00bdbf54",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdbf38",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbf44",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ],
    [
      "00bdbf54",
      "WRITE",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd8610) · [`00bd8618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd8618) · [`00bd85f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd85f8)
- 新版 [`00bdbf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf28.md#insn-00bdbf4c) · [`00bdbf54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf28.md#insn-00bdbf54) · [`00bdbf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf28.md#insn-00bdbf34)

~~~diff
- 00bd8610 ["INT_ADD", "register:40f0:8", ["const:bd8610:8", "const:4:8"]]
- 00bd8610 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbf4c ["INT_ADD", "register:40f0:8", ["const:bdbf4c:8", "const:4:8"]]
+ 00bdbf4c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8610 bytes 0c0f0294
+ 00bdbf4c bytes 050f0294
- 00bd8618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
- 00bd8618 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbf54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
+ 00bdbf54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8618 bytes 60a207f9
+ 00bdbf54 bytes 60da06f9
- 00bd85f8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbf34 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd85f8 bytes 732a00f0
+ 00bdbf34 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25deae3f7ca8cda390f44eb387d08ae4"></a>

### [`00bd862c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md) → [`00bdbf68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf68.md) _ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00bd865c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdbf98"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdbf7c",
      "incomplete_value": true,
      "site": "00bdbf7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8640",
      "incomplete_value": true,
      "site": "00bd8640",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdbf78",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd864c",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd8654",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdbf78",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbf88",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ],
    [
      "00bdbf90",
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

- 旧版 [`00bd8640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd8640) · [`00bd8654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd8654) · [`00bd865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd865c)
- 新版 [`00bdbf7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbf68.md#insn-00bdbf7c)

~~~diff
- 00bd8640 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd8640 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdbf7c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdbf7c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd8640 bytes 080100b5
+ 00bdbf7c bytes 080100b5
- 00bd8654 ["INT_ADD", "register:40f0:8", ["const:bd8654:8", "const:4:8"]]
- 00bd8654 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8654 bytes fb0e0294
- 00bd865c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
- 00bd865c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd865c bytes 60a207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f255b1a706c449825def27a3fc30b18d"></a>

### [`00bd8670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md) → [`00bdbfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbfac.md) _ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdbfdc",
      "incomplete_value": true,
      "site": "00bdbfdc",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd86a0",
      "incomplete_value": true,
      "site": "00bd86a0",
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
            "const:f40:8"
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
      "definition_site": "00bdbfc0",
      "incomplete_value": true,
      "site": "00bdbfc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8684",
      "incomplete_value": true,
      "site": "00bd8684",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbfc8",
      "incomplete_value": false,
      "site": "00bdbfd4",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd868c",
      "incomplete_value": false,
      "site": "00bd8698",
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
            "const:da4:8"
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
      "00bdbfbc",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbfc8",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ],
    [
      "00bdbfdc",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdbfbc",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbfc8",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ],
    [
      "00bdbfdc",
      "WRITE",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd8698) · [`00bd86a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd86a0) · [`00bd867c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd867c)
- 新版 [`00bdbfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbfac.md#insn-00bdbfd4) · [`00bdbfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbfac.md#insn-00bdbfdc) · [`00bdbfb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbfac.md#insn-00bdbfb8)

~~~diff
- 00bd8698 ["INT_ADD", "register:40f0:8", ["const:bd8698:8", "const:4:8"]]
- 00bd8698 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbfd4 ["INT_ADD", "register:40f0:8", ["const:bdbfd4:8", "const:4:8"]]
+ 00bdbfd4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8698 bytes ea0e0294
+ 00bdbfd4 bytes e30e0294
- 00bd86a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
- 00bd86a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbfdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
+ 00bdbfdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd86a0 bytes 60a207f9
+ 00bdbfdc bytes 60da06f9
- 00bd867c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbfb8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd867c bytes 732a00f0
+ 00bdbfb8 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f5b8fc02cde3cec8983dc0dad71606f"></a>

### [`00bd86c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md) → [`00bdbffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbffc.md) _ZN8firebase4auth21oauthprovider_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdc054",
      "incomplete_value": true,
      "site": "00bdc054",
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
            "const:db8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8718",
      "incomplete_value": true,
      "site": "00bd8718",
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
            "const:f48:8"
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
      "definition_site": "00bdc030",
      "incomplete_value": true,
      "site": "00bdc03c",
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
                "const:db0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd86f4",
      "incomplete_value": true,
      "site": "00bd8700",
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
                "const:f40:8"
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
      "00bdc010",
      "READ",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc030",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc054",
      "WRITE",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdc010",
      "READ",
      [
        "storage",
        "01156db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc030",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc054",
      "WRITE",
      [
        "storage",
        "01156db8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd8700) · [`00bd8718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd8718) · [`00bd86d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd86d0)
- 新版 [`00bdc03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbffc.md#insn-00bdc03c) · [`00bdc054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbffc.md#insn-00bdc054) · [`00bdc00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbffc.md#insn-00bdc00c)

~~~diff
- 00bd8700 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8700 ["INT_ADD", "register:40f0:8", ["const:bd8700:8", "const:4:8"]]
- 00bd8700 ["CALLIND", null, ["register:0:8"]]
+ 00bdc03c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdc03c ["INT_ADD", "register:40f0:8", ["const:bdc03c:8", "const:4:8"]]
+ 00bdc03c ["CALLIND", null, ["register:0:8"]]
- 00bd8700 bytes 00013fd6
+ 00bdc03c bytes 00013fd6
- 00bd8718 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd8718 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f48:8"]]
- 00bd8718 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdc054 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdc054 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:db8:8"]]
+ 00bdc054 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd8718 bytes a0223d39
+ 00bdc054 bytes a0e23639
- 00bd86d0 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdc00c ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd86d0 bytes 752a00f0
+ 00bdc00c bytes d52b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-617657172daed01ed26b8b3dc9d8d1c5"></a>

### [`00bd872c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md) → [`00bdc068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc068.md) _ZN8firebase4auth21oauthprovider_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdc0a4",
      "incomplete_value": true,
      "site": "00bdc0a4",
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
            "const:db8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8768",
      "incomplete_value": true,
      "site": "00bd8768",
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
            "const:f48:8"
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
      "definition_site": "00bdc0c4",
      "incomplete_value": true,
      "site": "00bdc0c4",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8788",
      "incomplete_value": true,
      "site": "00bd8788",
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
            "const:f40:8"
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
      "definition_site": "00bdc080",
      "incomplete_value": true,
      "site": "00bdc080",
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
      "definition_site": "00bd8744",
      "incomplete_value": true,
      "site": "00bd8744",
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
      "00bdc07c",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc088",
      "READ",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc0a4",
      "WRITE",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdc07c",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc088",
      "READ",
      [
        "storage",
        "01156db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc0a4",
      "WRITE",
      [
        "storage",
        "01156db8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8768) · [`00bd8784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8784) · [`00bd8788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8788)
- 新版 [`00bdc0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc068.md#insn-00bdc0a4) · [`00bdc0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc068.md#insn-00bdc0c0) · [`00bdc0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc068.md#insn-00bdc0c4)

~~~diff
- 00bd8768 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd8768 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd8768 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f48:8"]]
- 00bd8768 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdc0a4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdc0a4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdc0a4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db8:8"]]
+ 00bdc0a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd8768 bytes bf223d39
+ 00bdc0a4 bytes bfe23639
- 00bd8784 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8784 ["INT_ADD", "register:40f0:8", ["const:bd8784:8", "const:4:8"]]
- 00bd8784 ["CALLIND", null, ["register:0:8"]]
+ 00bdc0c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdc0c0 ["INT_ADD", "register:40f0:8", ["const:bdc0c0:8", "const:4:8"]]
+ 00bdc0c0 ["CALLIND", null, ["register:0:8"]]
- 00bd8784 bytes 00013fd6
+ 00bdc0c0 bytes 00013fd6
- 00bd8788 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
- 00bd8788 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd8788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdc0c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:db0:8"]]
+ 00bdc0c4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdc0c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd8788 bytes 9fa207f9
+ 00bdc0c4 bytes 9fda06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-614642a5f6040577f35cee87a5a13217"></a>

### [`00bd879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md) → [`00bdc0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc0d8.md) _ZN8firebase4auth21oauthprovider_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdc118",
      "incomplete_value": true,
      "site": "00bdc118",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd87dc",
      "incomplete_value": true,
      "site": "00bd87dc",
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
            "const:f40:8"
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
      "definition_site": "00bdc0f4",
      "incomplete_value": true,
      "site": "00bdc0f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd87b8",
      "incomplete_value": true,
      "site": "00bd87b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc0fc",
      "incomplete_value": false,
      "site": "00bdc110",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd87c0",
      "incomplete_value": false,
      "site": "00bd87d4",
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
            "const:da4:8"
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
      "00bdc0ec",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc0fc",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ],
    [
      "00bdc118",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc0ec",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc0fc",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ],
    [
      "00bdc118",
      "WRITE",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd87d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87d4) · [`00bd87dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87dc) · [`00bd87a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87a8)
- 新版 [`00bdc110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc0d8.md#insn-00bdc110) · [`00bdc118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc0d8.md#insn-00bdc118) · [`00bdc0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc0d8.md#insn-00bdc0e4)

~~~diff
- 00bd87d4 ["INT_ADD", "register:40f0:8", ["const:bd87d4:8", "const:4:8"]]
- 00bd87d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc110 ["INT_ADD", "register:40f0:8", ["const:bdc110:8", "const:4:8"]]
+ 00bdc110 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd87d4 bytes 9b0e0294
+ 00bdc110 bytes 940e0294
- 00bd87dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
- 00bd87dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc118 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:db0:8"]]
+ 00bdc118 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd87dc bytes 80a207f9
+ 00bdc118 bytes 80da06f9
- 00bd87a8 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdc0e4 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd87a8 bytes 742a00f0
+ 00bdc0e4 bytes d42b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc49bd2cc189e542cf48db698fdf3bda"></a>

### [`00bd880c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md) → [`00bdc148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc148.md) _ZN8firebase4auth21oauthprovider_builder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdc164",
      "incomplete_value": false,
      "site": "00bdc168",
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
      "definition_site": "00bd8828",
      "incomplete_value": false,
      "site": "00bd882c",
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
      "definition_site": "00bdc174",
      "incomplete_value": true,
      "site": "00bdc180",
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
      "definition_site": "00bd8838",
      "incomplete_value": true,
      "site": "00bd8844",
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
      "00bdc164",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdc174",
      "DATA",
      [
        "storage",
        "01127f50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc164",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdc174",
      "DATA",
      [
        "storage",
        "01156dc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd882c) · [`00bd8824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd8824) · [`00bd8828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd8828)
- 新版 [`00bdc168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc148.md#insn-00bdc168) · [`00bdc160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc148.md#insn-00bdc160) · [`00bdc164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc148.md#insn-00bdc164)

~~~diff
- 00bd882c ["INT_ADD", "register:40f0:8", ["const:bd882c:8", "const:4:8"]]
- 00bd882c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc168 ["INT_ADD", "register:40f0:8", ["const:bdc168:8", "const:4:8"]]
+ 00bdc168 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd882c bytes c10e0294
+ 00bdc168 bytes ba0e0294
- 00bd8824 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdc160 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd8824 bytes 80b6ff90
+ 00bdc160 bytes 60b6ffb0
- 00bd8828 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd8828 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8828 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8828 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc164 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdc164 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc164 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc164 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8828 bytes 00600f91
+ 00bdc164 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32b4dd5b109898c16bf119b72a0f839d"></a>

### [`00bd8848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md) → [`00bdc184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc184.md) _ZN8firebase4auth21oauthprovider_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc1c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8864"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd885c",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8864",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc1c8"
      ]
    ],
    [
      "unmatched:00bd886c",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc198",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc1a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc1c8"
      ]
    ],
    [
      "00bdc1a8",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd8864) · [`00bd8880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd8880) · [`00bd8888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd8888)
- 新版 [`00bdc1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc184.md#insn-00bdc1bc)

~~~diff
- 00bd8864 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8864 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8864 bytes 410100b5
- 00bd8880 ["INT_ADD", "register:40f0:8", ["const:bd8880:8", "const:4:8"]]
- 00bd8880 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc1bc ["INT_ADD", "register:40f0:8", ["const:bdc1bc:8", "const:4:8"]]
+ 00bdc1bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8880 bytes 700e0294
+ 00bdc1bc bytes 690e0294
- 00bd8888 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
- 00bd8888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8888 bytes 80a207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ee7f5b8d86e828e9783ba132a708d68"></a>

### [`00bd88b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md) → [`00bdc1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc1f4.md) _ZN8firebase4auth21oauthprovider_builder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdc210",
      "incomplete_value": false,
      "site": "00bdc214",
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
      "definition_site": "00bd88d4",
      "incomplete_value": false,
      "site": "00bd88d8",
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
      "definition_site": "00bdc220",
      "incomplete_value": true,
      "site": "00bdc22c",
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
      "definition_site": "00bd88e4",
      "incomplete_value": true,
      "site": "00bd88f0",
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
      "00bdc210",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdc220",
      "DATA",
      [
        "storage",
        "01127f68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdc210",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdc220",
      "DATA",
      [
        "storage",
        "01156dd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd88d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88d8) · [`00bd88d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88d0) · [`00bd88d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88d4)
- 新版 [`00bdc214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc1f4.md#insn-00bdc214) · [`00bdc20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc1f4.md#insn-00bdc20c) · [`00bdc210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc1f4.md#insn-00bdc210)

~~~diff
- 00bd88d8 ["INT_ADD", "register:40f0:8", ["const:bd88d8:8", "const:4:8"]]
- 00bd88d8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc214 ["INT_ADD", "register:40f0:8", ["const:bdc214:8", "const:4:8"]]
+ 00bdc214 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd88d8 bytes 960e0294
+ 00bdc214 bytes 8f0e0294
- 00bd88d0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdc20c ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd88d0 bytes 80b6ffb0
+ 00bdc20c bytes 60b6ffd0
- 00bd88d4 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd88d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd88d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd88d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc210 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdc210 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc210 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc210 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd88d4 bytes 003c1691
+ 00bdc210 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56b89ffb2d9329b7e737c942a4346149"></a>

### [`00bd88f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md) → [`00bdc230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc230.md) _ZN8firebase4auth31oauthprovider_credentialbuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bdc25c",
      "incomplete_value": true,
      "site": "00bdc25c",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8920",
      "incomplete_value": true,
      "site": "00bd8920",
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
            "const:f70:8"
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
      "definition_site": "00bdc244",
      "incomplete_value": true,
      "site": "00bdc244",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8908",
      "incomplete_value": true,
      "site": "00bd8908",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc250",
      "incomplete_value": false,
      "site": "00bdc254",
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
            "const:f0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8914",
      "incomplete_value": false,
      "site": "00bd8918",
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
            "const:1fa:8"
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
      "00bdc240",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc250",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bdc25c",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc240",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc250",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ],
    [
      "00bdc25c",
      "WRITE",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8918) · [`00bd8920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8920) · [`00bd8900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8900)
- 新版 [`00bdc254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc230.md#insn-00bdc254) · [`00bdc25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc230.md#insn-00bdc25c) · [`00bdc23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc230.md#insn-00bdc23c)

~~~diff
- 00bd8918 ["INT_ADD", "register:40f0:8", ["const:bd8918:8", "const:4:8"]]
- 00bd8918 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc254 ["INT_ADD", "register:40f0:8", ["const:bdc254:8", "const:4:8"]]
+ 00bdc254 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8918 bytes 4a0e0294
+ 00bdc254 bytes 430e0294
- 00bd8920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
- 00bd8920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc25c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
+ 00bdc25c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8920 bytes 60ba07f9
+ 00bdc25c bytes 60f206f9
- 00bd8900 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc23c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8900 bytes 732a00f0
+ 00bdc23c bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c936435584d843428b79e578b7cdcd5"></a>

### [`00bd8934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md) → [`00bdc270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc270.md) _ZN8firebase4auth31oauthprovider_credentialbuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "site": "00bd8960"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc29c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdc284",
      "incomplete_value": true,
      "site": "00bdc284",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8948",
      "incomplete_value": true,
      "site": "00bd8948",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdc280",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8950",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd8958",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdc280",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc28c",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ],
    [
      "00bdc294",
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

- 旧版 [`00bd8948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8948) · [`00bd8958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8958) · [`00bd8960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8960)
- 新版 [`00bdc284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc270.md#insn-00bdc284)

~~~diff
- 00bd8948 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd8948 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdc284 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdc284 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd8948 bytes e80000b5
+ 00bdc284 bytes e80000b5
- 00bd8958 ["INT_ADD", "register:40f0:8", ["const:bd8958:8", "const:4:8"]]
- 00bd8958 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8958 bytes 3a0e0294
- 00bd8960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
- 00bd8960 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8960 bytes 60ba07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26c45002ac85800b957705340d77ef2e"></a>

### [`00bd8974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md) → [`00bdc2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2b0.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdc2e0",
      "incomplete_value": true,
      "site": "00bdc2e0",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd89a4",
      "incomplete_value": true,
      "site": "00bd89a4",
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
            "const:f70:8"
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
      "definition_site": "00bdc2c4",
      "incomplete_value": true,
      "site": "00bdc2c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8988",
      "incomplete_value": true,
      "site": "00bd8988",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc2d0",
      "incomplete_value": false,
      "site": "00bdc2d8",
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
            "const:f0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8994",
      "incomplete_value": false,
      "site": "00bd899c",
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
            "const:1fa:8"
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
      "00bdc2c0",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc2d0",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bdc2e0",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc2c0",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc2d0",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ],
    [
      "00bdc2e0",
      "WRITE",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd899c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd899c) · [`00bd89a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd89a4) · [`00bd8980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd8980)
- 新版 [`00bdc2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2b0.md#insn-00bdc2d8) · [`00bdc2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2b0.md#insn-00bdc2e0) · [`00bdc2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2b0.md#insn-00bdc2bc)

~~~diff
- 00bd899c ["INT_ADD", "register:40f0:8", ["const:bd899c:8", "const:4:8"]]
- 00bd899c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc2d8 ["INT_ADD", "register:40f0:8", ["const:bdc2d8:8", "const:4:8"]]
+ 00bdc2d8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd899c bytes 290e0294
+ 00bdc2d8 bytes 220e0294
- 00bd89a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
- 00bd89a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc2e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
+ 00bdc2e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd89a4 bytes 60ba07f9
+ 00bdc2e0 bytes 60f206f9
- 00bd8980 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc2bc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8980 bytes 732a00f0
+ 00bdc2bc bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80ed12c6d1c4c9e86fbd829095068b20"></a>

### [`00bd89b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md) → [`00bdc2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2f4.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdc324",
      "incomplete_value": true,
      "site": "00bdc324",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd89e8",
      "incomplete_value": true,
      "site": "00bd89e8",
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
            "const:f70:8"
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
      "definition_site": "00bdc308",
      "incomplete_value": true,
      "site": "00bdc308",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd89cc",
      "incomplete_value": true,
      "site": "00bd89cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc310",
      "incomplete_value": false,
      "site": "00bdc31c",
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
            "const:f0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd89d4",
      "incomplete_value": false,
      "site": "00bd89e0",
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
            "const:1fa:8"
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
      "00bdc304",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc310",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bdc324",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc304",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc310",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ],
    [
      "00bdc324",
      "WRITE",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89e0) · [`00bd89e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89e8) · [`00bd89c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89c4)
- 新版 [`00bdc31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2f4.md#insn-00bdc31c) · [`00bdc324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2f4.md#insn-00bdc324) · [`00bdc300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc2f4.md#insn-00bdc300)

~~~diff
- 00bd89e0 ["INT_ADD", "register:40f0:8", ["const:bd89e0:8", "const:4:8"]]
- 00bd89e0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc31c ["INT_ADD", "register:40f0:8", ["const:bdc31c:8", "const:4:8"]]
+ 00bdc31c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd89e0 bytes 180e0294
+ 00bdc31c bytes 110e0294
- 00bd89e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
- 00bd89e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc324 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
+ 00bdc324 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd89e8 bytes 60ba07f9
+ 00bdc324 bytes 60f206f9
- 00bd89c4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc300 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd89c4 bytes 732a00f0
+ 00bdc300 bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e39be56dfd320021022a926f6ae7ce1d"></a>

### [`00bd8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md) → [`00bdc3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc3b0.md) _ZN8firebase4auth31oauthprovider_credentialbuilder12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 46.43% / 新版 46.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8a74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8a78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8a78"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8a74",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd8a78",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd8a7c",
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
      "00bdc3b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bdc3b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdc3b8",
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

- 旧版 [`00bd8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8a74) · [`00bd8a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8a78) · [`00bd8a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8a7c)

~~~diff
- 00bd8a74 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd8a74 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd8a74 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd8a74 bytes f50f1df8
- 00bd8a78 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd8a78 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd8a78 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd8a78 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd8a78 bytes f44f01a9
- 00bd8a7c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd8a7c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd8a7c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd8a7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd8a7c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76fb1d1d1c0707c560a9b2427e4a7234"></a>

### [`00bd8ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md) → [`00bdc420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc420.md) _ZN8firebase4auth31oauthprovider_credentialbuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8b24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc460"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8b00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8af8",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8b00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc464"
      ]
    ],
    [
      "unmatched:00bd8b08",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc434",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc43c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc464"
      ]
    ],
    [
      "00bdc444",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8b00) · [`00bd8b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8b1c) · [`00bd8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8b24)
- 新版 [`00bdc458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc420.md#insn-00bdc458)

~~~diff
- 00bd8b00 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8b00 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd8b00 bytes 410100b5
- 00bd8b1c ["INT_ADD", "register:40f0:8", ["const:bd8b1c:8", "const:4:8"]]
- 00bd8b1c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc458 ["INT_ADD", "register:40f0:8", ["const:bdc458:8", "const:4:8"]]
+ 00bdc458 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8b1c bytes c90d0294
+ 00bdc458 bytes c20d0294
- 00bd8b24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
- 00bd8b24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8b24 bytes 80ba07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-698df78f7dafb7ba99a2f5007edff2c9"></a>

### [`00bd8b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md) → [`00bdc490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc490.md) _ZN8firebase4auth31oauthprovider_credentialbuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdc4ac",
      "incomplete_value": false,
      "site": "00bdc4b0",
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
      "definition_site": "00bd8b70",
      "incomplete_value": false,
      "site": "00bd8b74",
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
      "definition_site": "00bdc4bc",
      "incomplete_value": true,
      "site": "00bdc4c8",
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
      "definition_site": "00bd8b80",
      "incomplete_value": true,
      "site": "00bd8b8c",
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
      "00bdc4ac",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdc4bc",
      "DATA",
      [
        "storage",
        "01127f80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc4ac",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdc4bc",
      "DATA",
      [
        "storage",
        "01156df0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b74) · [`00bd8b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b6c) · [`00bd8b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b70)
- 新版 [`00bdc4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc490.md#insn-00bdc4b0) · [`00bdc4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc490.md#insn-00bdc4a8) · [`00bdc4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc490.md#insn-00bdc4ac)

~~~diff
- 00bd8b74 ["INT_ADD", "register:40f0:8", ["const:bd8b74:8", "const:4:8"]]
- 00bd8b74 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc4b0 ["INT_ADD", "register:40f0:8", ["const:bdc4b0:8", "const:4:8"]]
+ 00bdc4b0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd8b74 bytes ef0d0294
+ 00bdc4b0 bytes e80d0294
- 00bd8b6c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdc4a8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd8b6c bytes 80b6ff90
+ 00bdc4a8 bytes 60b6ffb0
- 00bd8b70 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd8b70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8b70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8b70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc4ac ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdc4ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc4ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc4ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8b70 bytes 00600f91
+ 00bdc4ac bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c7f16a1c8c516284d2458777cf76860"></a>

### [`00bd8b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md) → [`00bdc4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc4cc.md) _ZN8firebase4auth31oauthprovider_credentialbuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8bd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc50c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8bac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8ba4",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8bac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc510"
      ]
    ],
    [
      "unmatched:00bd8bb4",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc4e0",
      "READ",
      [
        "storage",
        "01156de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc4e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc510"
      ]
    ],
    [
      "00bdc4f0",
      "PARAM",
      [
        "storage",
        "002bcf0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8bac) · [`00bd8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8bc8) · [`00bd8bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8bd0)
- 新版 [`00bdc504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc4cc.md#insn-00bdc504)

~~~diff
- 00bd8bac ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8bac ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd8bac bytes 410100b5
- 00bd8bc8 ["INT_ADD", "register:40f0:8", ["const:bd8bc8:8", "const:4:8"]]
- 00bd8bc8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc504 ["INT_ADD", "register:40f0:8", ["const:bdc504:8", "const:4:8"]]
+ 00bdc504 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8bc8 bytes 9e0d0294
+ 00bdc504 bytes 970d0294
- 00bd8bd0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
- 00bd8bd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8bd0 bytes 80ba07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3d2b4d80d93855828fcf088b4026732"></a>

### [`00bd8c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md) → [`00bdc53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc53c.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdc558",
      "incomplete_value": false,
      "site": "00bdc55c",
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
      "definition_site": "00bd8c1c",
      "incomplete_value": false,
      "site": "00bd8c20",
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
      "definition_site": "00bdc568",
      "incomplete_value": true,
      "site": "00bdc574",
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
      "definition_site": "00bd8c2c",
      "incomplete_value": true,
      "site": "00bd8c38",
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
      "00bdc558",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdc568",
      "DATA",
      [
        "storage",
        "01127fa0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdc558",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdc568",
      "DATA",
      [
        "storage",
        "01156e10",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c20) · [`00bd8c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c18) · [`00bd8c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c1c)
- 新版 [`00bdc55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc53c.md#insn-00bdc55c) · [`00bdc554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc53c.md#insn-00bdc554) · [`00bdc558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc53c.md#insn-00bdc558)

~~~diff
- 00bd8c20 ["INT_ADD", "register:40f0:8", ["const:bd8c20:8", "const:4:8"]]
- 00bd8c20 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc55c ["INT_ADD", "register:40f0:8", ["const:bdc55c:8", "const:4:8"]]
+ 00bdc55c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd8c20 bytes c40d0294
+ 00bdc55c bytes bd0d0294
- 00bd8c18 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdc554 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd8c18 bytes 80b6ffb0
+ 00bdc554 bytes 60b6ffd0
- 00bd8c1c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd8c1c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8c1c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8c1c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc558 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdc558 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc558 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc558 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8c1c bytes 003c1691
+ 00bdc558 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4eeef7c3b8fc34a1982f6df73ec83aa9"></a>

### [`00bd8c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md) → [`00bdc578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc578.md) _ZN8firebase4auth8auth_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "site": "00bd8c68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc5a4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdc58c",
      "incomplete_value": true,
      "site": "00bdc58c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8c50",
      "incomplete_value": true,
      "site": "00bd8c50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdc588",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8c5c",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd8c60",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdc588",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc598",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ],
    [
      "00bdc59c",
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

- 旧版 [`00bd8c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c50) · [`00bd8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c60) · [`00bd8c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c68)
- 新版 [`00bdc58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc578.md#insn-00bdc58c)

~~~diff
- 00bd8c50 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd8c50 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdc58c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdc58c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8c50 bytes e80000b5
+ 00bdc58c bytes e80000b5
- 00bd8c60 ["INT_ADD", "register:40f0:8", ["const:bd8c60:8", "const:4:8"]]
- 00bd8c60 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8c60 bytes 780d0294
- 00bd8c68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00bd8c68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8c68 bytes 60d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cf2749abd276b9aa5d9b6bb316e7e64"></a>

### [`00bd8c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md) → [`00bdc5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5b8.md) _ZN8firebase4auth8auth_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bdc5e4",
      "incomplete_value": true,
      "site": "00bdc5e4",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8ca8",
      "incomplete_value": true,
      "site": "00bd8ca8",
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
            "const:fa8:8"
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
      "definition_site": "00bdc5cc",
      "incomplete_value": true,
      "site": "00bdc5cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8c90",
      "incomplete_value": true,
      "site": "00bd8c90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc5d4",
      "incomplete_value": false,
      "site": "00bdc5dc",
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
            "const:ea2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8c98",
      "incomplete_value": false,
      "site": "00bd8ca0",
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
            "const:222:8"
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
      "00bdc5c8",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc5d4",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bdc5e4",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc5c8",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc5d4",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ],
    [
      "00bdc5e4",
      "WRITE",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8ca0) · [`00bd8ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8ca8) · [`00bd8c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8c88)
- 新版 [`00bdc5dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5b8.md#insn-00bdc5dc) · [`00bdc5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5b8.md#insn-00bdc5e4) · [`00bdc5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5b8.md#insn-00bdc5c4)

~~~diff
- 00bd8ca0 ["INT_ADD", "register:40f0:8", ["const:bd8ca0:8", "const:4:8"]]
- 00bd8ca0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc5dc ["INT_ADD", "register:40f0:8", ["const:bdc5dc:8", "const:4:8"]]
+ 00bdc5dc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8ca0 bytes 680d0294
+ 00bdc5dc bytes 610d0294
- 00bd8ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00bd8ca8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc5e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e18:8"]]
+ 00bdc5e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8ca8 bytes 60d607f9
+ 00bdc5e4 bytes 600e07f9
- 00bd8c88 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc5c4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8c88 bytes 732a00f0
+ 00bdc5c4 bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2be46fdc9fa2091d9ff07fdafb486e06"></a>

### [`00bd8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md) → [`00bdc5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5f8.md) _ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdc628",
      "incomplete_value": true,
      "site": "00bdc628",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8cec",
      "incomplete_value": true,
      "site": "00bd8cec",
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
            "const:fa8:8"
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
      "definition_site": "00bdc60c",
      "incomplete_value": true,
      "site": "00bdc60c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8cd0",
      "incomplete_value": true,
      "site": "00bd8cd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc618",
      "incomplete_value": false,
      "site": "00bdc620",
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
            "const:ea2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8cdc",
      "incomplete_value": false,
      "site": "00bd8ce4",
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
            "const:222:8"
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
      "00bdc608",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc618",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bdc628",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc608",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc618",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ],
    [
      "00bdc628",
      "WRITE",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8ce4) · [`00bd8cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8cec) · [`00bd8cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8cc8)
- 新版 [`00bdc620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5f8.md#insn-00bdc620) · [`00bdc628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5f8.md#insn-00bdc628) · [`00bdc604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc5f8.md#insn-00bdc604)

~~~diff
- 00bd8ce4 ["INT_ADD", "register:40f0:8", ["const:bd8ce4:8", "const:4:8"]]
- 00bd8ce4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc620 ["INT_ADD", "register:40f0:8", ["const:bdc620:8", "const:4:8"]]
+ 00bdc620 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8ce4 bytes 570d0294
+ 00bdc620 bytes 500d0294
- 00bd8cec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00bd8cec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc628 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e18:8"]]
+ 00bdc628 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8cec bytes 60d607f9
+ 00bdc628 bytes 600e07f9
- 00bd8cc8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc604 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8cc8 bytes 732a00f0
+ 00bdc604 bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65cc4cfe2daaffdf460026743f94f868"></a>

### [`00bd8d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md) → [`00bdc63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc63c.md) _ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8d30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc66c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdc650",
      "incomplete_value": true,
      "site": "00bdc650",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8d14",
      "incomplete_value": true,
      "site": "00bd8d14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdc64c",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8d1c",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd8d30",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc64c",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc658",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ],
    [
      "00bdc66c",
      "WRITE",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d14) · [`00bd8d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d28) · [`00bd8d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d30)
- 新版 [`00bdc650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc63c.md#insn-00bdc650) · [`00bdc664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc63c.md#insn-00bdc664)

~~~diff
- 00bd8d14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd8d14 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdc650 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdc650 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd8d14 bytes 080100b5
+ 00bdc650 bytes 080100b5
- 00bd8d28 ["INT_ADD", "register:40f0:8", ["const:bd8d28:8", "const:4:8"]]
- 00bd8d28 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc664 ["INT_ADD", "register:40f0:8", ["const:bdc664:8", "const:4:8"]]
+ 00bdc664 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8d28 bytes 460d0294
+ 00bdc664 bytes 3f0d0294
- 00bd8d30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00bd8d30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8d30 bytes 60d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e37170090519279e5351c0a3a86c002"></a>

### [`00bd8dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md) → [`00bdc6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc6f8.md) _ZN8firebase4auth8auth_idp12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.71% / 新版 60.71%

CFGの説明率　旧版 33.33% / 新版 20.00%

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
      "site": "00bd8df8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8e18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc734"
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
      "00bdc70c",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc718",
      "READ",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc720",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd8dfc"
      ]
    ]
  ],
  "added": [
    [
      "00bdc70c",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc718",
      "READ",
      [
        "storage",
        "01156e20",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc720",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc738"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8dd4) · [`00bd8df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8df4) · [`00bd8df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8df8)
- 新版 [`00bdc710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc6f8.md#insn-00bdc710)

~~~diff
- 00bd8dd4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8dd4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bdc710 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bdc710 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bd8dd4 bytes 410200b4
+ 00bdc710 bytes 410200b4
- 00bd8df4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8df4 ["INT_ADD", "register:40f0:8", ["const:bd8df4:8", "const:4:8"]]
- 00bd8df4 ["CALLIND", null, ["register:0:8"]]
- 00bd8df4 bytes 00013fd6
- 00bd8df8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd8df8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd8df8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
- 00bd8df8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd8df8 bytes bfc23e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d05c2e508ac635ee1689685850d085b"></a>

### [`00bd8e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md) → [`00bdc768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc768.md) _ZN8firebase4auth8auth_idp14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8e6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc7a8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8e48"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8e40",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8e48",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc7ac"
      ]
    ],
    [
      "unmatched:00bd8e50",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc77c",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc7ac"
      ]
    ],
    [
      "00bdc78c",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e48) · [`00bd8e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e64) · [`00bd8e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e6c)
- 新版 [`00bdc7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc768.md#insn-00bdc7a0)

~~~diff
- 00bd8e48 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8e48 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8e48 bytes 410100b5
- 00bd8e64 ["INT_ADD", "register:40f0:8", ["const:bd8e64:8", "const:4:8"]]
- 00bd8e64 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc7a0 ["INT_ADD", "register:40f0:8", ["const:bdc7a0:8", "const:4:8"]]
+ 00bdc7a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8e64 bytes f70c0294
+ 00bdc7a0 bytes f00c0294
- 00bd8e6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00bd8e6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8e6c bytes 80d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fda919ff46edfda3503f7e855440065c"></a>

### [`00bd8e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md) → [`00bdc7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc7d8.md) _ZN8firebase4auth8auth_idp11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdc7f4",
      "incomplete_value": false,
      "site": "00bdc7f8",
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
      "definition_site": "00bd8eb8",
      "incomplete_value": false,
      "site": "00bd8ebc",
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
      "definition_site": "00bdc804",
      "incomplete_value": true,
      "site": "00bdc810",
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
      "definition_site": "00bd8ec8",
      "incomplete_value": true,
      "site": "00bd8ed4",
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
      "00bdc7f4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdc804",
      "DATA",
      [
        "storage",
        "01127fb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc7f4",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdc804",
      "DATA",
      [
        "storage",
        "01156e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8ebc) · [`00bd8eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8eb4) · [`00bd8eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8eb8)
- 新版 [`00bdc7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc7d8.md#insn-00bdc7f8) · [`00bdc7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc7d8.md#insn-00bdc7f0) · [`00bdc7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc7d8.md#insn-00bdc7f4)

~~~diff
- 00bd8ebc ["INT_ADD", "register:40f0:8", ["const:bd8ebc:8", "const:4:8"]]
- 00bd8ebc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc7f8 ["INT_ADD", "register:40f0:8", ["const:bdc7f8:8", "const:4:8"]]
+ 00bdc7f8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd8ebc bytes 1d0d0294
+ 00bdc7f8 bytes 160d0294
- 00bd8eb4 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdc7f0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd8eb4 bytes 80b6ff90
+ 00bdc7f0 bytes 60b6ffb0
- 00bd8eb8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd8eb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8eb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8eb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc7f4 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdc7f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc7f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc7f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8eb8 bytes 00600f91
+ 00bdc7f4 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b9f2fd7c69df6e4d3b1e31613e7d00e"></a>

### [`00bd8ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md) → [`00bdc814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc814.md) _ZN8firebase4auth8auth_idp13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8f18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc854"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8ef4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8eec",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8ef4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc858"
      ]
    ],
    [
      "unmatched:00bd8efc",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc828",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc830",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc858"
      ]
    ],
    [
      "00bdc838",
      "PARAM",
      [
        "storage",
        "002acea2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8ef4) · [`00bd8f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8f10) · [`00bd8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8f18)
- 新版 [`00bdc84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc814.md#insn-00bdc84c)

~~~diff
- 00bd8ef4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8ef4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8ef4 bytes 410100b5
- 00bd8f10 ["INT_ADD", "register:40f0:8", ["const:bd8f10:8", "const:4:8"]]
- 00bd8f10 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc84c ["INT_ADD", "register:40f0:8", ["const:bdc84c:8", "const:4:8"]]
+ 00bdc84c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8f10 bytes cc0c0294
+ 00bdc84c bytes c50c0294
- 00bd8f18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00bd8f18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8f18 bytes 80d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a332e64d0d00738d5f7e42a45a2dc7e"></a>

### [`00bd8f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md) → [`00bdc884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc884.md) _ZN8firebase4auth8auth_idp10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdc8a0",
      "incomplete_value": false,
      "site": "00bdc8a4",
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
      "definition_site": "00bd8f64",
      "incomplete_value": false,
      "site": "00bd8f68",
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
      "definition_site": "00bdc8b0",
      "incomplete_value": true,
      "site": "00bdc8bc",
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
      "definition_site": "00bd8f74",
      "incomplete_value": true,
      "site": "00bd8f80",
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
      "00bdc8a0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdc8b0",
      "DATA",
      [
        "storage",
        "01127fc0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdc8a0",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdc8b0",
      "DATA",
      [
        "storage",
        "01156e30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f68) · [`00bd8f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f60) · [`00bd8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f64)
- 新版 [`00bdc8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc884.md#insn-00bdc8a4) · [`00bdc89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc884.md#insn-00bdc89c) · [`00bdc8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc884.md#insn-00bdc8a0)

~~~diff
- 00bd8f68 ["INT_ADD", "register:40f0:8", ["const:bd8f68:8", "const:4:8"]]
- 00bd8f68 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdc8a4 ["INT_ADD", "register:40f0:8", ["const:bdc8a4:8", "const:4:8"]]
+ 00bdc8a4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd8f68 bytes f20c0294
+ 00bdc8a4 bytes eb0c0294
- 00bd8f60 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdc89c ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd8f60 bytes 80b6ffb0
+ 00bdc89c bytes 60b6ffd0
- 00bd8f64 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd8f64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8f64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8f64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc8a0 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdc8a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc8a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc8a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8f64 bytes 003c1691
+ 00bdc8a0 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c26b7b6b3de4b7ed1660ba3a111cc58a"></a>

### [`00bd8fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md) → [`00bdc900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc900.md) _ZN8firebase4auth8user_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bdc92c",
      "incomplete_value": true,
      "site": "00bdc92c",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8ff0",
      "incomplete_value": true,
      "site": "00bd8ff0",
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
            "const:fc8:8"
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
      "definition_site": "00bdc914",
      "incomplete_value": true,
      "site": "00bdc914",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8fd8",
      "incomplete_value": true,
      "site": "00bd8fd8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc91c",
      "incomplete_value": false,
      "site": "00bdc924",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8fe0",
      "incomplete_value": false,
      "site": "00bd8fe8",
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
            "const:8f8:8"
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
      "00bdc910",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc91c",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bdc92c",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc910",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc91c",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00bdc92c",
      "WRITE",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8fe8) · [`00bd8ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8ff0) · [`00bd8fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8fd0)
- 新版 [`00bdc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc900.md#insn-00bdc924) · [`00bdc92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc900.md#insn-00bdc92c) · [`00bdc90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc900.md#insn-00bdc90c)

~~~diff
- 00bd8fe8 ["INT_ADD", "register:40f0:8", ["const:bd8fe8:8", "const:4:8"]]
- 00bd8fe8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc924 ["INT_ADD", "register:40f0:8", ["const:bdc924:8", "const:4:8"]]
+ 00bdc924 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8fe8 bytes 960c0294
+ 00bdc924 bytes 8f0c0294
- 00bd8ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00bd8ff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc92c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00bdc92c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8ff0 bytes 60e607f9
+ 00bdc92c bytes 601e07f9
- 00bd8fd0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc90c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8fd0 bytes 732a00f0
+ 00bdc90c bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca65c712314f9bf3ba18372c79a999ac"></a>

### [`00bd9004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md) → [`00bdc940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc940.md) _ZN8firebase4auth8user_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdc970",
      "incomplete_value": true,
      "site": "00bdc970",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9034",
      "incomplete_value": true,
      "site": "00bd9034",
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
            "const:fc8:8"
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
      "definition_site": "00bdc954",
      "incomplete_value": true,
      "site": "00bdc954",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9018",
      "incomplete_value": true,
      "site": "00bd9018",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdc960",
      "incomplete_value": false,
      "site": "00bdc968",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9024",
      "incomplete_value": false,
      "site": "00bd902c",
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
            "const:8f8:8"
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
      "00bdc950",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc960",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bdc970",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc950",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc960",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00bdc970",
      "WRITE",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd902c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd902c) · [`00bd9034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd9034) · [`00bd9010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd9010)
- 新版 [`00bdc968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc940.md#insn-00bdc968) · [`00bdc970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc940.md#insn-00bdc970) · [`00bdc94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc940.md#insn-00bdc94c)

~~~diff
- 00bd902c ["INT_ADD", "register:40f0:8", ["const:bd902c:8", "const:4:8"]]
- 00bd902c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdc968 ["INT_ADD", "register:40f0:8", ["const:bdc968:8", "const:4:8"]]
+ 00bdc968 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd902c bytes 850c0294
+ 00bdc968 bytes 7e0c0294
- 00bd9034 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00bd9034 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdc970 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00bdc970 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9034 bytes 60e607f9
+ 00bdc970 bytes 601e07f9
- 00bd9010 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdc94c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd9010 bytes 732a00d0
+ 00bdc94c bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed32d71f859cb5a6349bf7fe9b88308c"></a>

### [`00bd9048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md) → [`00bdc984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc984.md) _ZN8firebase4auth8user_idp10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00bd9048"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd904c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd904c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd9048",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd904c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdc994",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc984",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdc988",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdc994",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd9048) · [`00bd904c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd904c) · [`00bd905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd905c)
- 新版 [`00bdc998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc984.md#insn-00bdc998)

~~~diff
- 00bd9048 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd9048 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd9048 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd9048 bytes f30f1ef8
- 00bd904c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd904c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd904c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd904c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd904c bytes fd7b01a9
- 00bd905c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd905c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdc998 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdc998 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd905c bytes 080100b5
+ 00bdc998 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d515dbf33582afd70a6ff866b8638bb"></a>

### [`00bd9098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md) → [`00bdc9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc9d4.md) _ZN8firebase4auth8user_idp15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdca2c",
      "incomplete_value": true,
      "site": "00bdca2c",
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
            "const:e40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90f0",
      "incomplete_value": true,
      "site": "00bd90f0",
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
            "const:fd0:8"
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
      "definition_site": "00bdca08",
      "incomplete_value": true,
      "site": "00bdca14",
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90cc",
      "incomplete_value": true,
      "site": "00bd90d8",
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
                "const:fc8:8"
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
      "site": "00bd9100"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdc9e8",
      "READ",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc9f4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd90f4"
      ]
    ],
    [
      "00bdca08",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc9e8",
      "READ",
      [
        "storage",
        "01156e40",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc9f4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdca30"
      ]
    ],
    [
      "00bdca08",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd90d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd90d8) · [`00bd90f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd90f0) · [`00bd9100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd9100)
- 新版 [`00bdca14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc9d4.md#insn-00bdca14) · [`00bdca2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc9d4.md#insn-00bdca2c)

~~~diff
- 00bd90d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd90d8 ["INT_ADD", "register:40f0:8", ["const:bd90d8:8", "const:4:8"]]
- 00bd90d8 ["CALLIND", null, ["register:0:8"]]
+ 00bdca14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdca14 ["INT_ADD", "register:40f0:8", ["const:bdca14:8", "const:4:8"]]
+ 00bdca14 ["CALLIND", null, ["register:0:8"]]
- 00bd90d8 bytes 00013fd6
+ 00bdca14 bytes 00013fd6
- 00bd90f0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd90f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fd0:8"]]
- 00bd90f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdca2c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdca2c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e40:8"]]
+ 00bdca2c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd90f0 bytes a0423f39
+ 00bdca2c bytes a0023939
- 00bd9100 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd9100 ["RETURN", null, ["register:0:8"]]
- 00bd9100 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dde4a4eec7c1fe63ce919d6b5506624b"></a>

### [`00bd9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md) → [`00bdca40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdca40.md) _ZN8firebase4auth8user_idp12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 0.00% / 新版 0.00%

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
      "site": "00bd9140"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9160"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdca7c"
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
      "00bdca54",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdca58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd9164"
      ]
    ],
    [
      "00bdca60",
      "READ",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdca54",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdca58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdcaa0"
      ]
    ],
    [
      "00bdca60",
      "READ",
      [
        "storage",
        "01156e40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd911c) · [`00bd9140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd9140) · [`00bd9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd9148)
- 新版 [`00bdca58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdca40.md#insn-00bdca58)

~~~diff
- 00bd911c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd911c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bdca58 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bdca58 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bd911c bytes 410200b4
+ 00bdca58 bytes 410200b4
- 00bd9140 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd9140 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd9140 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fd0:8"]]
- 00bd9140 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd9140 bytes bf423f39
- 00bd9148 ["INT_ADD", "register:40f0:8", ["const:bd9148:8", "const:4:8"]]
- 00bd9148 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd9148 bytes 520c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9a8459f58bb2fd38d57c22056e35916"></a>

### [`00bd9174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md) → [`00bdcab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcab0.md) _ZN8firebase4auth8user_idp14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdcaf0",
      "incomplete_value": true,
      "site": "00bdcaf0",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd91b4",
      "incomplete_value": true,
      "site": "00bd91b4",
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
            "const:fc8:8"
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
      "definition_site": "00bdcacc",
      "incomplete_value": true,
      "site": "00bdcacc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9190",
      "incomplete_value": true,
      "site": "00bd9190",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcad4",
      "incomplete_value": false,
      "site": "00bdcae8",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9198",
      "incomplete_value": false,
      "site": "00bd91ac",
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
            "const:8f8:8"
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
      "00bdcac4",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcad4",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bdcaf0",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcac4",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcad4",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00bdcaf0",
      "WRITE",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd91ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd91ac) · [`00bd91b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd91b4) · [`00bd9180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd9180)
- 新版 [`00bdcae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcab0.md#insn-00bdcae8) · [`00bdcaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcab0.md#insn-00bdcaf0) · [`00bdcabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcab0.md#insn-00bdcabc)

~~~diff
- 00bd91ac ["INT_ADD", "register:40f0:8", ["const:bd91ac:8", "const:4:8"]]
- 00bd91ac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcae8 ["INT_ADD", "register:40f0:8", ["const:bdcae8:8", "const:4:8"]]
+ 00bdcae8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd91ac bytes 250c0294
+ 00bdcae8 bytes 1e0c0294
- 00bd91b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
- 00bd91b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcaf0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
+ 00bdcaf0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd91b4 bytes 80e607f9
+ 00bdcaf0 bytes 801e07f9
- 00bd9180 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdcabc ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd9180 bytes 742a00d0
+ 00bdcabc bytes d42b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17b86fb79b2e909a09e882853cb1334b"></a>

### [`00bd91e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md) → [`00bdcb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb20.md) _ZN8firebase4auth8user_idp11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdcb3c",
      "incomplete_value": false,
      "site": "00bdcb40",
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
      "definition_site": "00bd9200",
      "incomplete_value": false,
      "site": "00bd9204",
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
      "definition_site": "00bdcb4c",
      "incomplete_value": true,
      "site": "00bdcb58",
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
      "definition_site": "00bd9210",
      "incomplete_value": true,
      "site": "00bd921c",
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
      "00bdcb3c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdcb4c",
      "DATA",
      [
        "storage",
        "01127fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcb3c",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdcb4c",
      "DATA",
      [
        "storage",
        "01156e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd9204) · [`00bd91fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd91fc) · [`00bd9200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd9200)
- 新版 [`00bdcb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb20.md#insn-00bdcb40) · [`00bdcb38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb20.md#insn-00bdcb38) · [`00bdcb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb20.md#insn-00bdcb3c)

~~~diff
- 00bd9204 ["INT_ADD", "register:40f0:8", ["const:bd9204:8", "const:4:8"]]
- 00bd9204 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdcb40 ["INT_ADD", "register:40f0:8", ["const:bdcb40:8", "const:4:8"]]
+ 00bdcb40 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd9204 bytes 4b0c0294
+ 00bdcb40 bytes 440c0294
- 00bd91fc ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdcb38 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd91fc bytes 60b6fff0
+ 00bdcb38 bytes 60b6ffb0
- 00bd9200 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd9200 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9200 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9200 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdcb3c ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdcb3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdcb3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdcb3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd9200 bytes 00600f91
+ 00bdcb3c bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3321f59e8b3bf07f694b45fda13c51ca"></a>

### [`00bd9220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md) → [`00bdcb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb5c.md) _ZN8firebase4auth8user_idp13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdcb9c",
      "incomplete_value": true,
      "site": "00bdcb9c",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9260",
      "incomplete_value": true,
      "site": "00bd9260",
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
            "const:fc8:8"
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
      "definition_site": "00bdcb78",
      "incomplete_value": true,
      "site": "00bdcb78",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd923c",
      "incomplete_value": true,
      "site": "00bd923c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcb80",
      "incomplete_value": false,
      "site": "00bdcb94",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9244",
      "incomplete_value": false,
      "site": "00bd9258",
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
            "const:8f8:8"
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
      "00bdcb70",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcb80",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bdcb9c",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcb70",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcb80",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00bdcb9c",
      "WRITE",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd9258) · [`00bd9260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd9260) · [`00bd922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd922c)
- 新版 [`00bdcb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb5c.md#insn-00bdcb94) · [`00bdcb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb5c.md#insn-00bdcb9c) · [`00bdcb68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcb5c.md#insn-00bdcb68)

~~~diff
- 00bd9258 ["INT_ADD", "register:40f0:8", ["const:bd9258:8", "const:4:8"]]
- 00bd9258 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcb94 ["INT_ADD", "register:40f0:8", ["const:bdcb94:8", "const:4:8"]]
+ 00bdcb94 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd9258 bytes fa0b0294
+ 00bdcb94 bytes f30b0294
- 00bd9260 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
- 00bd9260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcb9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
+ 00bdcb9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9260 bytes 80e607f9
+ 00bdcb9c bytes 801e07f9
- 00bd922c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdcb68 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd922c bytes 742a00d0
+ 00bdcb68 bytes d42b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80e909a0f43949f5d0acb24f0966c474"></a>

### [`00bd9290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md) → [`00bdcbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcbcc.md) _ZN8firebase4auth8user_idp10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdcbe8",
      "incomplete_value": false,
      "site": "00bdcbec",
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
      "definition_site": "00bd92ac",
      "incomplete_value": false,
      "site": "00bd92b0",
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
      "definition_site": "00bdcbf8",
      "incomplete_value": true,
      "site": "00bdcc04",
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
      "definition_site": "00bd92bc",
      "incomplete_value": true,
      "site": "00bd92c8",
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
      "00bdcbe8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdcbf8",
      "DATA",
      [
        "storage",
        "01127fe8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdcbe8",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdcbf8",
      "DATA",
      [
        "storage",
        "01156e58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd92b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92b0) · [`00bd92a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92a8) · [`00bd92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92ac)
- 新版 [`00bdcbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcbcc.md#insn-00bdcbec) · [`00bdcbe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcbcc.md#insn-00bdcbe4) · [`00bdcbe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcbcc.md#insn-00bdcbe8)

~~~diff
- 00bd92b0 ["INT_ADD", "register:40f0:8", ["const:bd92b0:8", "const:4:8"]]
- 00bd92b0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdcbec ["INT_ADD", "register:40f0:8", ["const:bdcbec:8", "const:4:8"]]
+ 00bdcbec ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd92b0 bytes 200c0294
+ 00bdcbec bytes 190c0294
- 00bd92a8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdcbe4 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd92a8 bytes 80b6ff90
+ 00bdcbe4 bytes 60b6ffd0
- 00bd92ac ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd92ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd92ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd92ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdcbe8 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdcbe8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdcbe8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdcbe8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd92ac bytes 003c1691
+ 00bdcbe8 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b254e964af293602875c720083177f57"></a>

### [`00bd92cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md) → [`00bdcc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc08.md) _ZN8firebase4auth8jniphone19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bdcc34",
      "incomplete_value": true,
      "site": "00bdcc34",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd92f8",
      "incomplete_value": true,
      "site": "00bd92f8",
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
            "const:ff0:8"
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
      "definition_site": "00bdcc1c",
      "incomplete_value": true,
      "site": "00bdcc1c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd92e0",
      "incomplete_value": true,
      "site": "00bd92e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcc28",
      "incomplete_value": false,
      "site": "00bdcc2c",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd92ec",
      "incomplete_value": false,
      "site": "00bd92f0",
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
            "const:7a7:8"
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
      "00bdcc18",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcc28",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bdcc34",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcc18",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcc28",
      "PARAM",
      [
        "storage",
        "002b34ab",
        null,
        "string"
      ]
    ],
    [
      "00bdcc34",
      "WRITE",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd92f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92f0) · [`00bd92f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92f8) · [`00bd92d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92d8)
- 新版 [`00bdcc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc08.md#insn-00bdcc2c) · [`00bdcc34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc08.md#insn-00bdcc34) · [`00bdcc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc08.md#insn-00bdcc14)

~~~diff
- 00bd92f0 ["INT_ADD", "register:40f0:8", ["const:bd92f0:8", "const:4:8"]]
- 00bd92f0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcc2c ["INT_ADD", "register:40f0:8", ["const:bdcc2c:8", "const:4:8"]]
+ 00bdcc2c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd92f0 bytes d40b0294
+ 00bdcc2c bytes cd0b0294
- 00bd92f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
- 00bd92f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcc34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e60:8"]]
+ 00bdcc34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd92f8 bytes 60fa07f9
+ 00bdcc34 bytes 603207f9
- 00bd92d8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdcc14 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd92d8 bytes 732a00d0
+ 00bdcc14 bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58c27e37f50db81ebede2a06f35b4e11"></a>

### [`00bd930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md) → [`00bdcc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc48.md) _ZN8firebase4auth8jniphone19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd9338"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdcc74"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdcc5c",
      "incomplete_value": true,
      "site": "00bdcc5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9320",
      "incomplete_value": true,
      "site": "00bd9320",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdcc58",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd9328",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd9330",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdcc58",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcc64",
      "PARAM",
      [
        "storage",
        "002b34ab",
        null,
        "string"
      ]
    ],
    [
      "00bdcc6c",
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

- 旧版 [`00bd9320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd9320) · [`00bd9330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd9330) · [`00bd9338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd9338)
- 新版 [`00bdcc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc48.md#insn-00bdcc5c)

~~~diff
- 00bd9320 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd9320 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdcc5c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdcc5c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd9320 bytes e80000b5
+ 00bdcc5c bytes e80000b5
- 00bd9330 ["INT_ADD", "register:40f0:8", ["const:bd9330:8", "const:4:8"]]
- 00bd9330 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd9330 bytes c40b0294
- 00bd9338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
- 00bd9338 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9338 bytes 60fa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-727871eeb7bc37af264f566b9e6d46dd"></a>

### [`00bd9390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md) → [`00bdcccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcccc.md) _ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9390"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9394"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9394"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd9390",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9394",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdccdc",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcccc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdccd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdccdc",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd9390) · [`00bd9394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd9394) · [`00bd93a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd93a4)
- 新版 [`00bdcce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcccc.md#insn-00bdcce0)

~~~diff
- 00bd9390 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd9390 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd9390 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd9390 bytes f30f1ef8
- 00bd9394 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd9394 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd9394 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd9394 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9394 bytes fd7b01a9
- 00bd93a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd93a4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bdcce0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdcce0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd93a4 bytes 080100b5
+ 00bdcce0 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7ed65e2bda56d59fb8b6379319881ad"></a>

### [`00bd944c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md) → [`00bdcd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd88.md) _ZN8firebase4auth8jniphone12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdcdc4",
      "incomplete_value": true,
      "site": "00bdcdc4",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9488",
      "incomplete_value": true,
      "site": "00bd9488",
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
            "const:ff8:8"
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
      "definition_site": "00bdcde4",
      "incomplete_value": true,
      "site": "00bdcde4",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd94a8",
      "incomplete_value": true,
      "site": "00bd94a8",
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
            "const:ff0:8"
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
      "definition_site": "00bdcda0",
      "incomplete_value": true,
      "site": "00bdcda0",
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
      "definition_site": "00bd9464",
      "incomplete_value": true,
      "site": "00bd9464",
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
      "00bdcd9c",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcda8",
      "READ",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdcdc4",
      "WRITE",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdcd9c",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcda8",
      "READ",
      [
        "storage",
        "01156e68",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdcdc4",
      "WRITE",
      [
        "storage",
        "01156e68",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd9488) · [`00bd94a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd94a4) · [`00bd94a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd94a8)
- 新版 [`00bdcdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd88.md#insn-00bdcdc4) · [`00bdcde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd88.md#insn-00bdcde0) · [`00bdcde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd88.md#insn-00bdcde4)

~~~diff
- 00bd9488 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd9488 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd9488 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ff8:8"]]
- 00bd9488 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdcdc4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdcdc4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdcdc4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e68:8"]]
+ 00bdcdc4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd9488 bytes bfe23f39
+ 00bdcdc4 bytes bfa23939
- 00bd94a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd94a4 ["INT_ADD", "register:40f0:8", ["const:bd94a4:8", "const:4:8"]]
- 00bd94a4 ["CALLIND", null, ["register:0:8"]]
+ 00bdcde0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdcde0 ["INT_ADD", "register:40f0:8", ["const:bdcde0:8", "const:4:8"]]
+ 00bdcde0 ["CALLIND", null, ["register:0:8"]]
- 00bd94a4 bytes 00013fd6
+ 00bdcde0 bytes 00013fd6
- 00bd94a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
- 00bd94a8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd94a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdcde4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e60:8"]]
+ 00bdcde4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdcde4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd94a8 bytes 9ffa07f9
+ 00bdcde4 bytes 9f3207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f00eab332ff328934bccb39a454d1923"></a>

### [`00bd94bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md) → [`00bdcdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcdf8.md) _ZN8firebase4auth8jniphone14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd94fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdce38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd94d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd94d0",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd94d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdce3c"
      ]
    ],
    [
      "unmatched:00bd94e0",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdce0c",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdce14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdce3c"
      ]
    ],
    [
      "00bdce1c",
      "PARAM",
      [
        "storage",
        "002b34ab",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd94d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94d8) · [`00bd94f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94f4) · [`00bd94fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94fc)
- 新版 [`00bdce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcdf8.md#insn-00bdce30)

~~~diff
- 00bd94d8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd94d8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd94d8 bytes 410100b5
- 00bd94f4 ["INT_ADD", "register:40f0:8", ["const:bd94f4:8", "const:4:8"]]
- 00bd94f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdce30 ["INT_ADD", "register:40f0:8", ["const:bdce30:8", "const:4:8"]]
+ 00bdce30 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd94f4 bytes 530b0294
+ 00bdce30 bytes 4c0b0294
- 00bd94fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
- 00bd94fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd94fc bytes 80fa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cbfd88b033f4357a6e3460ab95e22e7"></a>

### [`00bd9568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md) → [`00bdcea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcea4.md) _ZN8firebase4auth8jniphone13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_condition, store_destination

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
      "definition_site": "00bdcee4",
      "incomplete_value": true,
      "site": "00bdcee4",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd95a8",
      "incomplete_value": true,
      "site": "00bd95a8",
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
            "const:ff0:8"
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
      "definition_site": "00bdcec0",
      "incomplete_value": true,
      "site": "00bdcec0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9584",
      "incomplete_value": true,
      "site": "00bd9584",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcec8",
      "incomplete_value": false,
      "site": "00bdcedc",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd958c",
      "incomplete_value": false,
      "site": "00bd95a0",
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
            "const:7a7:8"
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
      "00bdceb8",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcec8",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bdcee4",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdceb8",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcec8",
      "PARAM",
      [
        "storage",
        "002b34ab",
        null,
        "string"
      ]
    ],
    [
      "00bdcee4",
      "WRITE",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd95a0) · [`00bd95a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd95a8) · [`00bd9574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd9574)
- 新版 [`00bdcedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcea4.md#insn-00bdcedc) · [`00bdcee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcea4.md#insn-00bdcee4) · [`00bdceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcea4.md#insn-00bdceb0)

~~~diff
- 00bd95a0 ["INT_ADD", "register:40f0:8", ["const:bd95a0:8", "const:4:8"]]
- 00bd95a0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcedc ["INT_ADD", "register:40f0:8", ["const:bdcedc:8", "const:4:8"]]
+ 00bdcedc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd95a0 bytes 280b0294
+ 00bdcedc bytes 210b0294
- 00bd95a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
- 00bd95a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcee4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e60:8"]]
+ 00bdcee4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd95a8 bytes 80fa07f9
+ 00bdcee4 bytes 803207f9
- 00bd9574 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdceb0 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd9574 bytes 742a00d0
+ 00bdceb0 bytes d42b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c07f31b7966a0a0d638f889ee9e790d5"></a>

### [`00bd9614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md) → [`00bdcf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf50.md) _ZN8firebase4auth15phonecredential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bdcf7c",
      "incomplete_value": true,
      "site": "00bdcf7c",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9640",
      "incomplete_value": true,
      "site": "00bd9640",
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
            "const:18:8"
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
      "definition_site": "00bdcf64",
      "incomplete_value": true,
      "site": "00bdcf64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9628",
      "incomplete_value": true,
      "site": "00bd9628",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcf70",
      "incomplete_value": false,
      "site": "00bdcf74",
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
            "const:abc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9634",
      "incomplete_value": false,
      "site": "00bd9638",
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
            "const:cdc:8"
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
      "00bdcf60",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcf70",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bdcf7c",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcf60",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcf70",
      "PARAM",
      [
        "storage",
        "002b6abc",
        null,
        "string"
      ]
    ],
    [
      "00bdcf7c",
      "WRITE",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9638) · [`00bd9640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9640) · [`00bd9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9620)
- 新版 [`00bdcf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf50.md#insn-00bdcf74) · [`00bdcf7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf50.md#insn-00bdcf7c) · [`00bdcf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf50.md#insn-00bdcf5c)

~~~diff
- 00bd9638 ["INT_ADD", "register:40f0:8", ["const:bd9638:8", "const:4:8"]]
- 00bd9638 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcf74 ["INT_ADD", "register:40f0:8", ["const:bdcf74:8", "const:4:8"]]
+ 00bdcf74 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd9638 bytes 020b0294
+ 00bdcf74 bytes fb0a0294
- 00bd9640 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
- 00bd9640 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcf7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e88:8"]]
+ 00bdcf7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9640 bytes 600e00f9
+ 00bdcf7c bytes 604607f9
- 00bd9620 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00bdcf5c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd9620 bytes 732a00f0
+ 00bdcf5c bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4632dd44adc5456c4ece0b35c477d4c6"></a>

### [`00bd9654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md) → [`00bdcf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf90.md) _ZN8firebase4auth15phonecredential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bdcfbc",
      "incomplete_value": true,
      "site": "00bdcfbc",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9680",
      "incomplete_value": true,
      "site": "00bd9680",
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
            "const:18:8"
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
      "definition_site": "00bdcfa4",
      "incomplete_value": true,
      "site": "00bdcfa4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9668",
      "incomplete_value": true,
      "site": "00bd9668",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdcfac",
      "incomplete_value": false,
      "site": "00bdcfb4",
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
            "const:abc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9670",
      "incomplete_value": false,
      "site": "00bd9678",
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
            "const:cdc:8"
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
      "00bdcfa0",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcfac",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bdcfbc",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcfa0",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcfac",
      "PARAM",
      [
        "storage",
        "002b6abc",
        null,
        "string"
      ]
    ],
    [
      "00bdcfbc",
      "WRITE",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9678) · [`00bd9680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9680) · [`00bd9660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9660)
- 新版 [`00bdcfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf90.md#insn-00bdcfb4) · [`00bdcfbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf90.md#insn-00bdcfbc) · [`00bdcf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf90.md#insn-00bdcf9c)

~~~diff
- 00bd9678 ["INT_ADD", "register:40f0:8", ["const:bd9678:8", "const:4:8"]]
- 00bd9678 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdcfb4 ["INT_ADD", "register:40f0:8", ["const:bdcfb4:8", "const:4:8"]]
+ 00bdcfb4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd9678 bytes f20a0294
+ 00bdcfb4 bytes eb0a0294
- 00bd9680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
- 00bd9680 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdcfbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e88:8"]]
+ 00bdcfbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9680 bytes 600e00f9
+ 00bdcfbc bytes 604607f9
- 00bd9660 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00bdcf9c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd9660 bytes 732a00f0
+ 00bdcf9c bytes d32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbcb5a2ff9ccd8acefd9947893898042"></a>

### [`00bd9694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md) → [`00bdcfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcfd0.md) _ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00bd96c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdd000"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdcfe4",
      "incomplete_value": true,
      "site": "00bdcfe4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd96a8",
      "incomplete_value": true,
      "site": "00bd96a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdcfe0",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd96b4",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd96bc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdcfe0",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcff0",
      "PARAM",
      [
        "storage",
        "002b6abc",
        null,
        "string"
      ]
    ],
    [
      "00bdcff8",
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

- 旧版 [`00bd96a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96a8) · [`00bd96bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96bc) · [`00bd96c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96c4)
- 新版 [`00bdcfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcfd0.md#insn-00bdcfe4)

~~~diff
- 00bd96a8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd96a8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdcfe4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdcfe4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd96a8 bytes 080100b5
+ 00bdcfe4 bytes 080100b5
- 00bd96bc ["INT_ADD", "register:40f0:8", ["const:bd96bc:8", "const:4:8"]]
- 00bd96bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd96bc bytes e10a0294
- 00bd96c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
- 00bd96c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd96c4 bytes 600e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d2cc6882dfc5e77983a36feb4d451a8"></a>

### [`00bd96d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md) → [`00bdd014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd014.md) _ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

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
      "site": "00bd96d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd96dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd96dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd96d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd96dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdd024",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdd014",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdd018",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdd024",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd96d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd96d8) · [`00bd96dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd96dc) · [`00bd9700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd9700)
- 新版 [`00bdd03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd014.md#insn-00bdd03c)

~~~diff
- 00bd96d8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd96d8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd96d8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd96d8 bytes f30f1ef8
- 00bd96dc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd96dc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd96dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd96dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd96dc bytes fd7b01a9
- 00bd9700 ["INT_ADD", "register:40f0:8", ["const:bd9700:8", "const:4:8"]]
- 00bd9700 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdd03c ["INT_ADD", "register:40f0:8", ["const:bdd03c:8", "const:4:8"]]
+ 00bdd03c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd9700 bytes d00a0294
+ 00bdd03c bytes c90a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2355dffd5810c97bb6040338c94cb45"></a>

### [`00bd9728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md) → [`00bdd064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd064.md) _ZN8firebase4auth15phonecredential15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.37% / 新版 70.37%

CFGの説明率　旧版 20.00% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9728"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd972c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd972c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd9728",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd972c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9730",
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
      "00bdd064",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bdd068",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdd06c",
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

- 旧版 [`00bd9728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd9728) · [`00bd972c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd972c) · [`00bd9730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd9730)

~~~diff
- 00bd9728 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd9728 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd9728 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd9728 bytes f50f1df8
- 00bd972c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd972c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd972c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd972c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd972c bytes f44f01a9
- 00bd9730 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd9730 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd9730 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd9730 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9730 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-149b6d53347d8d6d32e475e38f78621c"></a>

### [`00bd9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md) → [`00bdd0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd0d0.md) _ZN8firebase4auth15phonecredential12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdd10c",
      "incomplete_value": true,
      "site": "00bdd10c",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd97d0",
      "incomplete_value": true,
      "site": "00bd97d0",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdd12c",
      "incomplete_value": true,
      "site": "00bdd12c",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd97f0",
      "incomplete_value": true,
      "site": "00bd97f0",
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
            "const:18:8"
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
      "definition_site": "00bdd0e8",
      "incomplete_value": true,
      "site": "00bdd0e8",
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
      "definition_site": "00bd97ac",
      "incomplete_value": true,
      "site": "00bd97ac",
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
      "00bdd0e4",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd0f0",
      "READ",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdd10c",
      "WRITE",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdd0e4",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd0f0",
      "READ",
      [
        "storage",
        "01156e90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdd10c",
      "WRITE",
      [
        "storage",
        "01156e90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd97d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97d0) · [`00bd97ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97ec) · [`00bd97f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97f0)
- 新版 [`00bdd10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd0d0.md#insn-00bdd10c) · [`00bdd128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd0d0.md#insn-00bdd128) · [`00bdd12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd0d0.md#insn-00bdd12c)

~~~diff
- 00bd97d0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd97d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd97d0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:20:8"]]
- 00bd97d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdd10c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdd10c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdd10c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e90:8"]]
+ 00bdd10c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd97d0 bytes bf820039
+ 00bdd10c bytes bf423a39
- 00bd97ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd97ec ["INT_ADD", "register:40f0:8", ["const:bd97ec:8", "const:4:8"]]
- 00bd97ec ["CALLIND", null, ["register:0:8"]]
+ 00bdd128 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdd128 ["INT_ADD", "register:40f0:8", ["const:bdd128:8", "const:4:8"]]
+ 00bdd128 ["CALLIND", null, ["register:0:8"]]
- 00bd97ec bytes 00013fd6
+ 00bdd128 bytes 00013fd6
- 00bd97f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
- 00bd97f0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd97f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdd12c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e88:8"]]
+ 00bdd12c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdd12c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd97f0 bytes 9f0e00f9
+ 00bdd12c bytes 9f4607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba5f9cd2083acf850f1e9437f19f7bdb"></a>

### [`00bd9804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md) → [`00bdd140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd140.md) _ZN8firebase4auth15phonecredential14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd9844"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdd180"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9820"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd9818",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd9820",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd184"
      ]
    ],
    [
      "unmatched:00bd9828",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdd154",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd15c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd184"
      ]
    ],
    [
      "00bdd164",
      "PARAM",
      [
        "storage",
        "002b6abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd9820) · [`00bd983c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd983c) · [`00bd9844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd9844)
- 新版 [`00bdd178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd140.md#insn-00bdd178)

~~~diff
- 00bd9820 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd9820 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd9820 bytes 410100b5
- 00bd983c ["INT_ADD", "register:40f0:8", ["const:bd983c:8", "const:4:8"]]
- 00bd983c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdd178 ["INT_ADD", "register:40f0:8", ["const:bdd178:8", "const:4:8"]]
+ 00bdd178 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd983c bytes 810a0294
+ 00bdd178 bytes 7a0a0294
- 00bd9844 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
- 00bd9844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9844 bytes 800e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4906b5c579355a1e844a9610f7df2c2"></a>

### [`00bd98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md) → [`00bdd1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd1ec.md) _ZN8firebase4auth15phonecredential13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd98f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdd22c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd98cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd98c4",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd98cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd230"
      ]
    ],
    [
      "unmatched:00bd98d4",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdd200",
      "READ",
      [
        "storage",
        "01156e88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd208",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd230"
      ]
    ],
    [
      "00bdd210",
      "PARAM",
      [
        "storage",
        "002b6abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd98cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98cc) · [`00bd98e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98e8) · [`00bd98f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98f0)
- 新版 [`00bdd224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd1ec.md#insn-00bdd224)

~~~diff
- 00bd98cc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd98cc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd98cc bytes 410100b5
- 00bd98e8 ["INT_ADD", "register:40f0:8", ["const:bd98e8:8", "const:4:8"]]
- 00bd98e8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdd224 ["INT_ADD", "register:40f0:8", ["const:bdd224:8", "const:4:8"]]
+ 00bdd224 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd98e8 bytes 560a0294
+ 00bdd224 bytes 4f0a0294
- 00bd98f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
- 00bd98f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd98f0 bytes 800e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8800f767d687278a5c44ea784a82853"></a>

### [`00bd9920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md) → [`00bdd25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd25c.md) _ZN8firebase4auth15phonecredential10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdd278",
      "incomplete_value": false,
      "site": "00bdd27c",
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
      "definition_site": "00bd993c",
      "incomplete_value": false,
      "site": "00bd9940",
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
      "definition_site": "00bdd288",
      "incomplete_value": true,
      "site": "00bdd294",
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
      "definition_site": "00bd994c",
      "incomplete_value": true,
      "site": "00bd9958",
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
      "00bdd278",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdd288",
      "DATA",
      [
        "storage",
        "01128030",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdd278",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdd288",
      "DATA",
      [
        "storage",
        "01156ea0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd9940) · [`00bd9938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd9938) · [`00bd993c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd993c)
- 新版 [`00bdd27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd25c.md#insn-00bdd27c) · [`00bdd274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd25c.md#insn-00bdd274) · [`00bdd278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd25c.md#insn-00bdd278)

~~~diff
- 00bd9940 ["INT_ADD", "register:40f0:8", ["const:bd9940:8", "const:4:8"]]
- 00bd9940 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdd27c ["INT_ADD", "register:40f0:8", ["const:bdd27c:8", "const:4:8"]]
+ 00bdd27c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd9940 bytes 7c0a0294
+ 00bdd27c bytes 750a0294
- 00bd9938 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdd274 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd9938 bytes 80b6ff90
+ 00bdd274 bytes 60b6ffb0
- 00bd993c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd993c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd993c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd993c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdd278 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdd278 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdd278 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdd278 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd993c bytes 003c1691
+ 00bdd278 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24ccde9ff75896647bdf8b2e0a5b5fb5"></a>

### [`00bd995c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md) → [`00bdd298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd298.md) _ZN8firebase4auth24CacheCredentialMethodIdsEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5efe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efe0.md) · 呼出先 4件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c62900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62900.md) · 呼出先 4件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 18.98% / 新版 18.98%

CFGの説明率　旧版 8.41% / 新版 8.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 22件, `store_destination` 1件, `unresolved_branch_alignment` 24件, `unresolved_call_alignment` 26件, `unresolved_store_alignment` 23件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd995c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd995c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9960"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd995c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9960",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9964",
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
      "00bdd298",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bdd29c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdd2a0",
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

- 旧版 [`00bd995c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd995c) · [`00bd9960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd9960) · [`00bd9964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd9964)

~~~diff
- 00bd995c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bd995c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bd995c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd995c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd995c bytes f657bda9
- 00bd9960 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd9960 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd9960 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd9960 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9960 bytes f44f01a9
- 00bd9964 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd9964 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd9964 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd9964 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9964 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6628ab399de007ecfabdf54fd882abae"></a>

### [`00bd9fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md) → [`00bdd904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd904.md) _ZN8firebase4auth24ReleaseCredentialClassesEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eff0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c62910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62910.md) · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 4.79% / 新版 4.79%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 33件, `unresolved_call_alignment` 51件, `unresolved_store_alignment` 34件

アドレスに依存する影響 `branch_value` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bda004"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bda024"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bda050"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdd918",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd920",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bda028"
      ]
    ],
    [
      "00bdd928",
      "READ",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdd918",
      "READ",
      [
        "storage",
        "01156e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd920",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd964"
      ]
    ],
    [
      "00bdd928",
      "READ",
      [
        "storage",
        "01156e20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bda004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda004) · [`00bda024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda024) · [`00bda050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda050)

~~~diff
- 00bda004 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bda004 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bda004 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
- 00bda004 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bda004 bytes bfc23e39
- 00bda024 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00bda024 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bda024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bda024 bytes 9fd607f9
- 00bda050 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bda050 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bda050 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d90:8"]]
- 00bda050 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bda050 bytes bf423639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38a39b43d0bc59042e31fd7cd1b3d204"></a>

### [`00bda500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md) → [`00bdde3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdde3c.md) _ZN8firebase4auth10CredentialD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f130.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 2件 [`00c5f640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f640.md) [`00c62a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a50.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 30.00% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdde64",
      "incomplete_value": false,
      "site": "00bdde68",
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
      "definition_site": "00bda528",
      "incomplete_value": false,
      "site": "00bda52c",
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
      "unmatched:00bda528",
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
      "00bdde64",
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

- 旧版 [`00bda52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda52c) · [`00bda514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda514) · [`00bda518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda518)
- 新版 [`00bdde68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdde3c.md#insn-00bdde68) · [`00bdde50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdde3c.md#insn-00bdde50) · [`00bdde54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdde3c.md#insn-00bdde54)

~~~diff
- 00bda52c ["INT_ADD", "register:40f0:8", ["const:bda52c:8", "const:4:8"]]
- 00bda52c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdde68 ["INT_ADD", "register:40f0:8", ["const:bdde68:8", "const:4:8"]]
+ 00bdde68 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bda52c bytes 81070294
+ 00bdde68 bytes 7a070294
- 00bda514 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bda514 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00bdde50 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdde50 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bda514 bytes c80100b4
+ 00bdde50 bytes c80100b4
- 00bda518 ["INT_ADD", "register:40f0:8", ["const:bda518:8", "const:4:8"]]
- 00bda518 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdde54 ["INT_ADD", "register:40f0:8", ["const:bdde54:8", "const:4:8"]]
+ 00bdde54 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bda518 bytes 1e080294
+ 00bdde54 bytes 17080294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90ed0ee4f162e69525069b7b33223b74"></a>

### [`00bda5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md) → [`00bddf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddf10.md) _ZN8firebase4auth10CredentialaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) · 呼出先 4件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 1件 [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md) · 呼出先 4件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.08% / 新版 98.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bddf48",
      "incomplete_value": false,
      "site": "00bddf4c",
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
      "definition_site": "00bda60c",
      "incomplete_value": false,
      "site": "00bda610",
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
      "00bddf48",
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
      "00bddf48",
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

- 旧版 [`00bda610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda610) · [`00bda5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda5fc) · [`00bda608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda608)
- 新版 [`00bddf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddf10.md#insn-00bddf4c) · [`00bddf38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddf10.md#insn-00bddf38) · [`00bddf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddf10.md#insn-00bddf44)

~~~diff
- 00bda610 ["INT_ADD", "register:40f0:8", ["const:bda610:8", "const:4:8"]]
- 00bda610 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bddf4c ["INT_ADD", "register:40f0:8", ["const:bddf4c:8", "const:4:8"]]
+ 00bddf4c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bda610 bytes 48070294
+ 00bddf4c bytes 41070294
- 00bda5fc ["INT_ADD", "register:40f0:8", ["const:bda5fc:8", "const:4:8"]]
- 00bda5fc ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bddf38 ["INT_ADD", "register:40f0:8", ["const:bddf38:8", "const:4:8"]]
+ 00bddf38 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bda5fc bytes e5070294
+ 00bddf38 bytes de070294
- 00bda608 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bddf44 ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bda608 bytes c0b6ff90
+ 00bddf44 bytes a0b6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-176c8f7fae782270ef17b39c74b2a3d8"></a>

### [`00bda6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md) → [`00bddfe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddfe0.md) _ZNK8firebase4auth10Credential8providerEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde008",
      "incomplete_value": false,
      "site": "00bde00c",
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
      "definition_site": "00bda6cc",
      "incomplete_value": false,
      "site": "00bda6d0",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde024",
      "incomplete_value": true,
      "site": "00bde02c",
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
                "const:c08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda6e8",
      "incomplete_value": true,
      "site": "00bda6f0",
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
                "const:d98:8"
              ]
            ]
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
      "00bde008",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bde024",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde008",
      "PARAM",
      [
        "storage",
        "002b32cc",
        null,
        "string"
      ]
    ],
    [
      "00bde024",
      "READ",
      [
        "storage",
        "01156c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bda6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6d0) · [`00bda6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6f0) · [`00bda6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6bc)
- 新版 [`00bde00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddfe0.md#insn-00bde00c) · [`00bde02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddfe0.md#insn-00bde02c) · [`00bddff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bddfe0.md#insn-00bddff8)

~~~diff
- 00bda6d0 ["INT_ADD", "register:40f0:8", ["const:bda6d0:8", "const:4:8"]]
- 00bda6d0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde00c ["INT_ADD", "register:40f0:8", ["const:bde00c:8", "const:4:8"]]
+ 00bde00c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bda6d0 bytes 18070294
+ 00bde00c bytes 11070294
- 00bda6f0 ["INT_ADD", "register:40f0:8", ["const:bda6f0:8", "const:4:8"]]
- 00bda6f0 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bde02c ["INT_ADD", "register:40f0:8", ["const:bde02c:8", "const:4:8"]]
+ 00bde02c ["CALL", null, ["callee:00499dd4:8"]]
- 00bda6f0 bytes 2df5e297
+ 00bde02c bytes 6aefe297
- 00bda6bc ["INT_ADD", "register:40f0:8", ["const:bda6bc:8", "const:4:8"]]
- 00bda6bc ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bddff8 ["INT_ADD", "register:40f0:8", ["const:bddff8:8", "const:4:8"]]
+ 00bddff8 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bda6bc bytes b5070294
+ 00bddff8 bytes ae070294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e029ebaa3c55fb1f3059f478817d56c"></a>

### [`00bda738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md) → [`00bde074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde074.md) _ZN8firebase4auth17EmailAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 72.73% / 新版 64.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bda8c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bde204"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bda8b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bde0b0",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde0b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bda904"
      ]
    ],
    [
      "00bde0cc",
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
      "00bde0b0",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde0b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bde240"
      ]
    ],
    [
      "00bde0cc",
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

- 旧版 [`00bda794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda794) · [`00bda7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda7ec) · [`00bda83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda83c)
- 新版 [`00bde0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde074.md#insn-00bde0d0) · [`00bde128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde074.md#insn-00bde128) · [`00bde178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde074.md#insn-00bde178)

~~~diff
- 00bda794 ["INT_ADD", "register:40f0:8", ["const:bda794:8", "const:4:8"]]
- 00bda794 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde0d0 ["INT_ADD", "register:40f0:8", ["const:bde0d0:8", "const:4:8"]]
+ 00bde0d0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bda794 bytes e7060294
+ 00bde0d0 bytes e0060294
- 00bda7ec ["INT_ADD", "register:40f0:8", ["const:bda7ec:8", "const:4:8"]]
- 00bda7ec ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bde128 ["INT_ADD", "register:40f0:8", ["const:bde128:8", "const:4:8"]]
+ 00bde128 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bda7ec bytes b9050294
+ 00bde128 bytes b2050294
- 00bda83c ["INT_ADD", "register:40f0:8", ["const:bda83c:8", "const:4:8"]]
- 00bda83c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde178 ["INT_ADD", "register:40f0:8", ["const:bde178:8", "const:4:8"]]
+ 00bde178 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bda83c bytes bd060294
+ 00bde178 bytes b6060294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54103bc1c00cc1a5b9c6e5cedd189d5a"></a>

### [`00bdaa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md) → [`00bde3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde3b8.md) _ZNK8firebase4auth19PhoneAuthCredential8sms_codeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde3e8",
      "incomplete_value": false,
      "site": "00bde3ec",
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
      "definition_site": "00bdaaac",
      "incomplete_value": false,
      "site": "00bdaab0",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde400",
      "incomplete_value": true,
      "site": "00bde408",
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
                "const:e98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdaac4",
      "incomplete_value": true,
      "site": "00bdaacc",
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
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:28:8"
              ]
            ]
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
      "00bde3e8",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bde400",
      "READ",
      [
        "storage",
        "01128028",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde3e8",
      "PARAM",
      [
        "storage",
        "002b32cc",
        null,
        "string"
      ]
    ],
    [
      "00bde400",
      "READ",
      [
        "storage",
        "01156e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdaab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaab0) · [`00bdaacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaacc) · [`00bdaa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaa9c)
- 新版 [`00bde3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde3b8.md#insn-00bde3ec) · [`00bde408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde3b8.md#insn-00bde408) · [`00bde3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde3b8.md#insn-00bde3d8)

~~~diff
- 00bdaab0 ["INT_ADD", "register:40f0:8", ["const:bdaab0:8", "const:4:8"]]
- 00bdaab0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde3ec ["INT_ADD", "register:40f0:8", ["const:bde3ec:8", "const:4:8"]]
+ 00bde3ec ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdaab0 bytes 20060294
+ 00bde3ec bytes 19060294
- 00bdaacc ["INT_ADD", "register:40f0:8", ["const:bdaacc:8", "const:4:8"]]
- 00bdaacc ["CALL", null, ["callee:00499dd4:8"]]
+ 00bde408 ["INT_ADD", "register:40f0:8", ["const:bde408:8", "const:4:8"]]
+ 00bde408 ["CALL", null, ["callee:00499dd4:8"]]
- 00bdaacc bytes 36f4e297
+ 00bde408 bytes 73eee297
- 00bdaa9c ["INT_ADD", "register:40f0:8", ["const:bdaa9c:8", "const:4:8"]]
- 00bdaa9c ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bde3d8 ["INT_ADD", "register:40f0:8", ["const:bde3d8:8", "const:4:8"]]
+ 00bde3d8 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdaa9c bytes bd060294
+ 00bde3d8 bytes b6060294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ead682a7829f7d3e255b0da50799fda"></a>

### [`00bdab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md) → [`00bde440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde440.md) _ZN8firebase4auth26InternalAuthResultProvider13GetCredentialEP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0d0.md) · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 1件 [`00c629f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629f0.md) · 呼出先 3件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde46c",
      "incomplete_value": false,
      "site": "00bde470",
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
      "definition_site": "00bdab30",
      "incomplete_value": false,
      "site": "00bdab34",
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
      "00bde46c",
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
      "00bde46c",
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

- 旧版 [`00bdab34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab34) · [`00bdab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab20) · [`00bdab2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab2c)
- 新版 [`00bde470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde440.md#insn-00bde470) · [`00bde45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde440.md#insn-00bde45c) · [`00bde468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde440.md#insn-00bde468)

~~~diff
- 00bdab34 ["INT_ADD", "register:40f0:8", ["const:bdab34:8", "const:4:8"]]
- 00bdab34 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde470 ["INT_ADD", "register:40f0:8", ["const:bde470:8", "const:4:8"]]
+ 00bde470 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdab34 bytes ff050294
+ 00bde470 bytes f8050294
- 00bdab20 ["INT_ADD", "register:40f0:8", ["const:bdab20:8", "const:4:8"]]
- 00bdab20 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bde45c ["INT_ADD", "register:40f0:8", ["const:bde45c:8", "const:4:8"]]
+ 00bde45c ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdab20 bytes 9c060294
+ 00bde45c bytes 95060294
- 00bdab2c ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bde468 ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bdab2c bytes c0b6ff90
+ 00bde468 bytes a0b6ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-106f717ac6d08422fae1ba33c01d0a06"></a>

### [`00bdab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md) → [`00bde4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde4d0.md) _ZN8firebase4auth20FacebookAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.16% / 新版 89.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde50c",
      "incomplete_value": false,
      "site": "00bde510",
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
      "definition_site": "00bdabd0",
      "incomplete_value": false,
      "site": "00bdabd4",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde538",
      "incomplete_value": true,
      "site": "00bde54c",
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
                "const:c38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdabfc",
      "incomplete_value": true,
      "site": "00bdac10",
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
                "const:dc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde53c",
      "incomplete_value": true,
      "site": "00bde54c",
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
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdac00",
      "incomplete_value": true,
      "site": "00bdac10",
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bde4f0",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde4f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdaca0"
      ]
    ],
    [
      "00bde50c",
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
      "00bde4f0",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde4f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bde5dc"
      ]
    ],
    [
      "00bde50c",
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

- 旧版 [`00bdabd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdabd4) · [`00bdac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdac10) · [`00bdac58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdac58)
- 新版 [`00bde510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde4d0.md#insn-00bde510) · [`00bde54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde4d0.md#insn-00bde54c) · [`00bde594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde4d0.md#insn-00bde594)

~~~diff
- 00bdabd4 ["INT_ADD", "register:40f0:8", ["const:bdabd4:8", "const:4:8"]]
- 00bdabd4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde510 ["INT_ADD", "register:40f0:8", ["const:bde510:8", "const:4:8"]]
+ 00bde510 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdabd4 bytes d7050294
+ 00bde510 bytes d0050294
- 00bdac10 ["INT_ADD", "register:40f0:8", ["const:bdac10:8", "const:4:8"]]
- 00bdac10 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bde54c ["INT_ADD", "register:40f0:8", ["const:bde54c:8", "const:4:8"]]
+ 00bde54c ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdac10 bytes b0040294
+ 00bde54c bytes a9040294
- 00bdac58 ["INT_ADD", "register:40f0:8", ["const:bdac58:8", "const:4:8"]]
- 00bdac58 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde594 ["INT_ADD", "register:40f0:8", ["const:bde594:8", "const:4:8"]]
+ 00bde594 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdac58 bytes b6050294
+ 00bde594 bytes af050294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b15152014222368fd3514172157690c"></a>

### [`00bdace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md) → [`00bde61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde61c.md) _ZN8firebase4auth18GitHubAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.16% / 新版 89.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde658",
      "incomplete_value": false,
      "site": "00bde65c",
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
      "definition_site": "00bdad1c",
      "incomplete_value": false,
      "site": "00bdad20",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde684",
      "incomplete_value": true,
      "site": "00bde698",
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
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdad48",
      "incomplete_value": true,
      "site": "00bdad5c",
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde688",
      "incomplete_value": true,
      "site": "00bde698",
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
                "const:c68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdad4c",
      "incomplete_value": true,
      "site": "00bdad5c",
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
                "const:df8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bde63c",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde640",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdadec"
      ]
    ],
    [
      "00bde658",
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
      "00bde63c",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde640",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bde728"
      ]
    ],
    [
      "00bde658",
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

- 旧版 [`00bdad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdad20) · [`00bdad5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdad5c) · [`00bdada4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdada4)
- 新版 [`00bde65c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde61c.md#insn-00bde65c) · [`00bde698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde61c.md#insn-00bde698) · [`00bde6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde61c.md#insn-00bde6e0)

~~~diff
- 00bdad20 ["INT_ADD", "register:40f0:8", ["const:bdad20:8", "const:4:8"]]
- 00bdad20 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde65c ["INT_ADD", "register:40f0:8", ["const:bde65c:8", "const:4:8"]]
+ 00bde65c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdad20 bytes 84050294
+ 00bde65c bytes 7d050294
- 00bdad5c ["INT_ADD", "register:40f0:8", ["const:bdad5c:8", "const:4:8"]]
- 00bdad5c ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bde698 ["INT_ADD", "register:40f0:8", ["const:bde698:8", "const:4:8"]]
+ 00bde698 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdad5c bytes 5d040294
+ 00bde698 bytes 56040294
- 00bdada4 ["INT_ADD", "register:40f0:8", ["const:bdada4:8", "const:4:8"]]
- 00bdada4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde6e0 ["INT_ADD", "register:40f0:8", ["const:bde6e0:8", "const:4:8"]]
+ 00bde6e0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdada4 bytes 63050294
+ 00bde6e0 bytes 5c050294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e8c12313724f4659957317ef012a12a"></a>

### [`00bdae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md) → [`00bde768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde768.md) _ZN8firebase4auth18GoogleAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd00.md) · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 1件 [`00c5f620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f620.md) · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 63.89% / 新版 71.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde7a4",
      "incomplete_value": false,
      "site": "00bde7a8",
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
      "definition_site": "00bdae68",
      "incomplete_value": false,
      "site": "00bdae6c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdaebc"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdaed0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bde780",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde788",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdaec8"
      ]
    ],
    [
      "unmatched:00bdae68",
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
      "00bde780",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde788",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bde804"
      ]
    ],
    [
      "00bde7a4",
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

- 旧版 [`00bdae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdae6c) · [`00bdaebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdaebc) · [`00bdaed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdaed0)
- 新版 [`00bde7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde768.md#insn-00bde7a8)

~~~diff
- 00bdae6c ["INT_ADD", "register:40f0:8", ["const:bdae6c:8", "const:4:8"]]
- 00bdae6c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde7a8 ["INT_ADD", "register:40f0:8", ["const:bde7a8:8", "const:4:8"]]
+ 00bde7a8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdae6c bytes 31050294
+ 00bde7a8 bytes 2a050294
- 00bdaebc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdaebc ["INT_ADD", "register:40f0:8", ["const:bdaebc:8", "const:4:8"]]
- 00bdaebc ["CALLIND", null, ["register:0:8"]]
- 00bdaebc bytes 00013fd6
- 00bdaed0 ["INT_ADD", "register:40f0:8", ["const:bdaed0:8", "const:4:8"]]
- 00bdaed0 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bdaed0 bytes 40040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3645e307b68df1ca72ad204e57e7e88b"></a>

### [`00bdafd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md) → [`00bde90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde90c.md) _ZN8firebase4auth21PlayGamesAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.16% / 新版 89.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde948",
      "incomplete_value": false,
      "site": "00bde94c",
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
      "definition_site": "00bdb00c",
      "incomplete_value": false,
      "site": "00bdb010",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde974",
      "incomplete_value": true,
      "site": "00bde988",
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
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb038",
      "incomplete_value": true,
      "site": "00bdb04c",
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
                "const:e28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bde978",
      "incomplete_value": true,
      "site": "00bde988",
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
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb03c",
      "incomplete_value": true,
      "site": "00bdb04c",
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bde92c",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdb0dc"
      ]
    ],
    [
      "00bde948",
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
      "00bde92c",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdea18"
      ]
    ],
    [
      "00bde948",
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

- 旧版 [`00bdb010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb010) · [`00bdb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb04c) · [`00bdb094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb094)
- 新版 [`00bde94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde90c.md#insn-00bde94c) · [`00bde988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde90c.md#insn-00bde988) · [`00bde9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bde90c.md#insn-00bde9d0)

~~~diff
- 00bdb010 ["INT_ADD", "register:40f0:8", ["const:bdb010:8", "const:4:8"]]
- 00bdb010 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde94c ["INT_ADD", "register:40f0:8", ["const:bde94c:8", "const:4:8"]]
+ 00bde94c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb010 bytes c8040294
+ 00bde94c bytes c1040294
- 00bdb04c ["INT_ADD", "register:40f0:8", ["const:bdb04c:8", "const:4:8"]]
- 00bdb04c ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bde988 ["INT_ADD", "register:40f0:8", ["const:bde988:8", "const:4:8"]]
+ 00bde988 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdb04c bytes a1030294
+ 00bde988 bytes 9a030294
- 00bdb094 ["INT_ADD", "register:40f0:8", ["const:bdb094:8", "const:4:8"]]
- 00bdb094 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bde9d0 ["INT_ADD", "register:40f0:8", ["const:bde9d0:8", "const:4:8"]]
+ 00bde9d0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb094 bytes a7040294
+ 00bde9d0 bytes a0040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5024514db72ddcd807eeb41fd238fca"></a>

### [`00bdb11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md) → [`00bdea58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdea58.md) _ZN8firebase4auth19TwitterAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 83.51% / 新版 83.51%

CFGの説明率　旧版 70.00% / 新版 60.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdea9c",
      "incomplete_value": false,
      "site": "00bdeaa0",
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
      "definition_site": "00bdb160",
      "incomplete_value": false,
      "site": "00bdb164",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdb180"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdb198"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdea80",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdea84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdb260"
      ]
    ],
    [
      "unmatched:00bdb160",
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
      "00bdea80",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdea84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdeb9c"
      ]
    ],
    [
      "00bdea9c",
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

- 旧版 [`00bdb164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb164) · [`00bdb180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb180) · [`00bdb198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb198)
- 新版 [`00bdeaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdea58.md#insn-00bdeaa0)

~~~diff
- 00bdb164 ["INT_ADD", "register:40f0:8", ["const:bdb164:8", "const:4:8"]]
- 00bdb164 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdeaa0 ["INT_ADD", "register:40f0:8", ["const:bdeaa0:8", "const:4:8"]]
+ 00bdeaa0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb164 bytes 73040294
+ 00bdeaa0 bytes 6c040294
- 00bdb180 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdb180 ["INT_ADD", "register:40f0:8", ["const:bdb180:8", "const:4:8"]]
- 00bdb180 ["CALLIND", null, ["register:0:8"]]
- 00bdb180 bytes 00013fd6
- 00bdb198 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdb198 ["INT_ADD", "register:40f0:8", ["const:bdb198:8", "const:4:8"]]
- 00bdb198 ["CALLIND", null, ["register:0:8"]]
- 00bdb198 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f742dc87b822012e47d87c152cd087a4"></a>

### [`00bdb2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md) → [`00bdebdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdebdc.md) _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.04% / 新版 92.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdec2c",
      "incomplete_value": false,
      "site": "00bdec30",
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
      "definition_site": "00bdb2f0",
      "incomplete_value": false,
      "site": "00bdb2f4",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdec88",
      "incomplete_value": true,
      "site": "00bdeca4",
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
                "const:cd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb34c",
      "incomplete_value": true,
      "site": "00bdb368",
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
                "const:e68:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdec8c",
      "incomplete_value": true,
      "site": "00bdeca4",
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
                "const:ce8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb350",
      "incomplete_value": true,
      "site": "00bdb368",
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdec10",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdec14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdb420"
      ]
    ],
    [
      "00bdec2c",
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
      "00bdec10",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdec14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bded5c"
      ]
    ],
    [
      "00bdec2c",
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

- 旧版 [`00bdb2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb2f4) · [`00bdb368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb368) · [`00bdb3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb3d8)
- 新版 [`00bdec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdebdc.md#insn-00bdec30) · [`00bdeca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdebdc.md#insn-00bdeca4) · [`00bded14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdebdc.md#insn-00bded14)

~~~diff
- 00bdb2f4 ["INT_ADD", "register:40f0:8", ["const:bdb2f4:8", "const:4:8"]]
- 00bdb2f4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdec30 ["INT_ADD", "register:40f0:8", ["const:bdec30:8", "const:4:8"]]
+ 00bdec30 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb2f4 bytes 0f040294
+ 00bdec30 bytes 08040294
- 00bdb368 ["INT_ADD", "register:40f0:8", ["const:bdb368:8", "const:4:8"]]
- 00bdb368 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bdeca4 ["INT_ADD", "register:40f0:8", ["const:bdeca4:8", "const:4:8"]]
+ 00bdeca4 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdb368 bytes da020294
+ 00bdeca4 bytes d3020294
- 00bdb3d8 ["INT_ADD", "register:40f0:8", ["const:bdb3d8:8", "const:4:8"]]
- 00bdb3d8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bded14 ["INT_ADD", "register:40f0:8", ["const:bded14:8", "const:4:8"]]
+ 00bded14 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb3d8 bytes d6030294
+ 00bded14 bytes cf030294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2cfb46166f39fe531ddf4769e30d4f5e"></a>

### [`00bdb464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md) → [`00bdeda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdeda0.md) _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.89% / 新版 94.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdedf4",
      "incomplete_value": false,
      "site": "00bdedf8",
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
      "definition_site": "00bdb4b8",
      "incomplete_value": false,
      "site": "00bdb4bc",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdee50",
      "incomplete_value": true,
      "site": "00bdee64",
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
                "const:cd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb514",
      "incomplete_value": true,
      "site": "00bdb528",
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
                "const:e68:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdee54",
      "incomplete_value": true,
      "site": "00bdee64",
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
                "const:cf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb518",
      "incomplete_value": true,
      "site": "00bdb528",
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
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdedd4",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdedd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdb5f8"
      ]
    ],
    [
      "00bdedf4",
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
      "00bdedd4",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdedd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdef34"
      ]
    ],
    [
      "00bdedf4",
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

- 旧版 [`00bdb4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb4bc) · [`00bdb528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb528) · [`00bdb554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb554)
- 新版 [`00bdedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdeda0.md#insn-00bdedf8) · [`00bdee64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdeda0.md#insn-00bdee64) · [`00bdee90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bde/00bdeda0.md#insn-00bdee90)

~~~diff
- 00bdb4bc ["INT_ADD", "register:40f0:8", ["const:bdb4bc:8", "const:4:8"]]
- 00bdb4bc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdedf8 ["INT_ADD", "register:40f0:8", ["const:bdedf8:8", "const:4:8"]]
+ 00bdedf8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb4bc bytes 9d030294
+ 00bdedf8 bytes 96030294
- 00bdb528 ["INT_ADD", "register:40f0:8", ["const:bdb528:8", "const:4:8"]]
- 00bdb528 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bdee64 ["INT_ADD", "register:40f0:8", ["const:bdee64:8", "const:4:8"]]
+ 00bdee64 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdb528 bytes 6a020294
+ 00bdee64 bytes 63020294
- 00bdb554 ["INT_ADD", "register:40f0:8", ["const:bdb554:8", "const:4:8"]]
- 00bdb554 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bdee90 ["INT_ADD", "register:40f0:8", ["const:bdee90:8", "const:4:8"]]
+ 00bdee90 ["CALL", null, ["callee:00499dd4:8"]]
- 00bdb554 bytes 94f1e297
+ 00bdee90 bytes d1ebe297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea4a3ef3b11afaf687a3df4559dc354e"></a>

### [`00bdb724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md) → [`00bdf060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf060.md) _ZN8firebase4auth22GameCenterAuthProvider13GetCredentialEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`00bdd73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00be1078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1078.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf0a8",
      "incomplete_value": true,
      "site": "00bdf0bc",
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
                "const:a80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb76c",
      "incomplete_value": true,
      "site": "00bdb780",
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
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf0c0",
      "incomplete_value": true,
      "site": "00bdf0c8",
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
            "const:18:8"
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
      "definition_site": "00bdf0e4",
      "incomplete_value": false,
      "site": "00bdf0f8",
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
            "const:a0b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb7a8",
      "incomplete_value": true,
      "site": "00bdb7bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4018:8"
          ],
          [
            "leaf",
            "const:cd7:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdf0a8",
      "READ",
      [
        "storage",
        "00c9cd60",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf0a8",
      "PARAM",
      [
        "storage",
        "00bdd73c",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv",
        null
      ]
    ],
    [
      "unmatched:00bdb7a8",
      "PARAM",
      [
        "storage",
        "002b9cd7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdf0a8",
      "READ",
      [
        "storage",
        "00ca0a80",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf0a8",
      "PARAM",
      [
        "storage",
        "00be1078",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv",
        null
      ]
    ],
    [
      "00bdf0e4",
      "PARAM",
      [
        "storage",
        "002baa0b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdb780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb780) · [`00bdb78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb78c) · [`00bdb7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb7bc)
- 新版 [`00bdf0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf060.md#insn-00bdf0bc) · [`00bdf0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf060.md#insn-00bdf0c8) · [`00bdf0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf060.md#insn-00bdf0f8)

~~~diff
- 00bdb780 ["INT_ADD", "register:40f0:8", ["const:bdb780:8", "const:4:8"]]
- 00bdb780 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00bdf0bc ["INT_ADD", "register:40f0:8", ["const:bdf0bc:8", "const:4:8"]]
+ 00bdf0bc ["CALL", null, ["callee:00c5fa90:8"]]
- 00bdb780 bytes 7c020294
+ 00bdf0bc bytes 75020294
- 00bdb78c ["INT_ADD", "register:40f0:8", ["const:bdb78c:8", "const:4:8"]]
- 00bdb78c ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bdf0c8 ["INT_ADD", "register:40f0:8", ["const:bdf0c8:8", "const:4:8"]]
+ 00bdf0c8 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bdb78c bytes 69020294
+ 00bdf0c8 bytes 62020294
- 00bdb7bc ["INT_ADD", "register:40f0:8", ["const:bdb7bc:8", "const:4:8"]]
- 00bdb7bc ["CALL", null, ["callee:00c62a20:8"]]
+ 00bdf0f8 ["INT_ADD", "register:40f0:8", ["const:bdf0f8:8", "const:4:8"]]
+ 00bdf0f8 ["CALL", null, ["callee:00c62a20:8"]]
- 00bdb7bc bytes 510e0294
+ 00bdf0f8 bytes 4a0e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-121a5f318f9f2d53c75065419ac72dea"></a>

### [`00bdb96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md) → [`00bdf2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2a8.md) _ZN8firebase4auth22GameCenterAuthProvider21IsPlayerAuthenticatedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf2b4",
      "incomplete_value": false,
      "site": "00bdf2b8",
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
            "const:6d6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb978",
      "incomplete_value": false,
      "site": "00bdb97c",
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
            "const:917:8"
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
      "00bdf2b4",
      "PARAM",
      [
        "storage",
        "002b4917",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdf2b4",
      "PARAM",
      [
        "storage",
        "002b56d6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdb97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md#insn-00bdb97c) · [`00bdb974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md#insn-00bdb974) · [`00bdb978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md#insn-00bdb978)
- 新版 [`00bdf2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2a8.md#insn-00bdf2b8) · [`00bdf2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2a8.md#insn-00bdf2b0) · [`00bdf2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2a8.md#insn-00bdf2b4)

~~~diff
- 00bdb97c ["INT_ADD", "register:40f0:8", ["const:bdb97c:8", "const:4:8"]]
- 00bdb97c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf2b8 ["INT_ADD", "register:40f0:8", ["const:bdf2b8:8", "const:4:8"]]
+ 00bdf2b8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb97c bytes 6d020294
+ 00bdf2b8 bytes 66020294
- 00bdb974 ["COPY", "register:4000:8", ["const:2b4000:8"]]
+ 00bdf2b0 ["COPY", "register:4000:8", ["const:2b5000:8"]]
- 00bdb974 bytes c0b6ffb0
+ 00bdf2b0 bytes a0b6ffd0
- 00bdb978 ["COPY", "tmp:0:8", ["const:917:8"]]
- 00bdb978 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb978 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb978 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdf2b4 ["COPY", "tmp:0:8", ["const:6d6:8"]]
+ 00bdf2b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf2b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf2b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb978 bytes 005c2491
+ 00bdf2b4 bytes 00581b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c61c2a59d652012b1223e1b4b53137d1"></a>

### [`00bdb9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md) → [`00bdf2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2f4.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf320",
      "incomplete_value": false,
      "site": "00bdf324",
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
      "definition_site": "00bdb9e4",
      "incomplete_value": false,
      "site": "00bdb9e8",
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
      "00bdf320",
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
      "00bdf320",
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

- 旧版 [`00bdb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9e8) · [`00bdb9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9d4) · [`00bdb9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9e0)
- 新版 [`00bdf324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2f4.md#insn-00bdf324) · [`00bdf310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2f4.md#insn-00bdf310) · [`00bdf31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf2f4.md#insn-00bdf31c)

~~~diff
- 00bdb9e8 ["INT_ADD", "register:40f0:8", ["const:bdb9e8:8", "const:4:8"]]
- 00bdb9e8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf324 ["INT_ADD", "register:40f0:8", ["const:bdf324:8", "const:4:8"]]
+ 00bdf324 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdb9e8 bytes 52020294
+ 00bdf324 bytes 4b020294
- 00bdb9d4 ["INT_ADD", "register:40f0:8", ["const:bdb9d4:8", "const:4:8"]]
- 00bdb9d4 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdf310 ["INT_ADD", "register:40f0:8", ["const:bdf310:8", "const:4:8"]]
+ 00bdf310 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdb9d4 bytes ef020294
+ 00bdf310 bytes e8020294
- 00bdb9e0 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bdf31c ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bdb9e0 bytes a0b6fff0
+ 00bdf31c bytes a0b6ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fff43462dd35969ea13774f70caf3ff"></a>

### [`00bdba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md) → [`00bdf398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf398.md) _ZN8firebase4auth23ForceResendingTokenData6SetRefEP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md) · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 1件 [`00c62a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a90.md) · 呼出先 3件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf3c8",
      "incomplete_value": false,
      "site": "00bdf3cc",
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
      "definition_site": "00bdba8c",
      "incomplete_value": false,
      "site": "00bdba90",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf3fc",
      "incomplete_value": false,
      "site": "00bdf400",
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
      "definition_site": "00bdbac0",
      "incomplete_value": false,
      "site": "00bdbac4",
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
      "00bdf3c8",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdf3fc",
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
      "00bdf3c8",
      "PARAM",
      [
        "storage",
        "002b32cc",
        null,
        "string"
      ]
    ],
    [
      "00bdf3fc",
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

- 旧版 [`00bdba90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdba90) · [`00bdbac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdbac4) · [`00bdba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdba7c)
- 新版 [`00bdf3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf398.md#insn-00bdf3cc) · [`00bdf400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf398.md#insn-00bdf400) · [`00bdf3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf398.md#insn-00bdf3b8)

~~~diff
- 00bdba90 ["INT_ADD", "register:40f0:8", ["const:bdba90:8", "const:4:8"]]
- 00bdba90 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf3cc ["INT_ADD", "register:40f0:8", ["const:bdf3cc:8", "const:4:8"]]
+ 00bdf3cc ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdba90 bytes 28020294
+ 00bdf3cc bytes 21020294
- 00bdbac4 ["INT_ADD", "register:40f0:8", ["const:bdbac4:8", "const:4:8"]]
- 00bdbac4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf400 ["INT_ADD", "register:40f0:8", ["const:bdf400:8", "const:4:8"]]
+ 00bdf400 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbac4 bytes 1b020294
+ 00bdf400 bytes 14020294
- 00bdba7c ["INT_ADD", "register:40f0:8", ["const:bdba7c:8", "const:4:8"]]
- 00bdba7c ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdf3b8 ["INT_ADD", "register:40f0:8", ["const:bdf3b8:8", "const:4:8"]]
+ 00bdf3b8 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdba7c bytes c5020294
+ 00bdf3b8 bytes be020294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cd5d0c042f3cec03420a2e74f2d3a96"></a>

### [`00bdbb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md) → [`00bdf46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf46c.md) _ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokeneqERKS2_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf494",
      "incomplete_value": false,
      "site": "00bdf498",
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
      "definition_site": "00bdbb58",
      "incomplete_value": false,
      "site": "00bdbb5c",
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
      "00bdf494",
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
      "00bdf494",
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

- 旧版 [`00bdbb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb5c) · [`00bdbb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb48) · [`00bdbb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb54)
- 新版 [`00bdf498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf46c.md#insn-00bdf498) · [`00bdf484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf46c.md#insn-00bdf484) · [`00bdf490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf46c.md#insn-00bdf490)

~~~diff
- 00bdbb5c ["INT_ADD", "register:40f0:8", ["const:bdbb5c:8", "const:4:8"]]
- 00bdbb5c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf498 ["INT_ADD", "register:40f0:8", ["const:bdf498:8", "const:4:8"]]
+ 00bdf498 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbb5c bytes f5010294
+ 00bdf498 bytes ee010294
- 00bdbb48 ["INT_ADD", "register:40f0:8", ["const:bdbb48:8", "const:4:8"]]
- 00bdbb48 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdf484 ["INT_ADD", "register:40f0:8", ["const:bdf484:8", "const:4:8"]]
+ 00bdf484 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdbb48 bytes 92020294
+ 00bdf484 bytes 8b020294
- 00bdbb54 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bdf490 ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bdbb54 bytes a0b6fff0
+ 00bdf490 bytes a0b6ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d7bb07e43919bdb38c06d96eac3c5e7"></a>

### [`00bdbb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md) → [`00bdf4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf4d8.md) _ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokenneERKS2_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf500",
      "incomplete_value": false,
      "site": "00bdf504",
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
      "definition_site": "00bdbbc4",
      "incomplete_value": false,
      "site": "00bdbbc8",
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
      "00bdf500",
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
      "00bdf500",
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

- 旧版 [`00bdbbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbc8) · [`00bdbbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbb4) · [`00bdbbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbc0)
- 新版 [`00bdf504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf4d8.md#insn-00bdf504) · [`00bdf4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf4d8.md#insn-00bdf4f0) · [`00bdf4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf4d8.md#insn-00bdf4fc)

~~~diff
- 00bdbbc8 ["INT_ADD", "register:40f0:8", ["const:bdbbc8:8", "const:4:8"]]
- 00bdbbc8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf504 ["INT_ADD", "register:40f0:8", ["const:bdf504:8", "const:4:8"]]
+ 00bdf504 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbbc8 bytes da010294
+ 00bdf504 bytes d3010294
- 00bdbbb4 ["INT_ADD", "register:40f0:8", ["const:bdbbb4:8", "const:4:8"]]
- 00bdbbb4 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdf4f0 ["INT_ADD", "register:40f0:8", ["const:bdf4f0:8", "const:4:8"]]
+ 00bdf4f0 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdbbb4 bytes 77020294
+ 00bdf4f0 bytes 70020294
- 00bdbbc0 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bdf4fc ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bdbbc0 bytes a0b6fff0
+ 00bdf4fc bytes a0b6ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0661daa22387a2443939949864b0ab44"></a>

### [`00bdbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md) → [`00bdf54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf54c.md) _ZN8firebase4auth17PhoneAuthProviderD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ecf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecf0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 1件 [`00c62610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62610.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf574",
      "incomplete_value": false,
      "site": "00bdf578",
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
      "definition_site": "00bdbc38",
      "incomplete_value": false,
      "site": "00bdbc3c",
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
      "00bdf574",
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
      "00bdf574",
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

- 旧版 [`00bdbc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc3c) · [`00bdbc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc28) · [`00bdbc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc34)
- 新版 [`00bdf578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf54c.md#insn-00bdf578) · [`00bdf564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf54c.md#insn-00bdf564) · [`00bdf570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf54c.md#insn-00bdf570)

~~~diff
- 00bdbc3c ["INT_ADD", "register:40f0:8", ["const:bdbc3c:8", "const:4:8"]]
- 00bdbc3c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf578 ["INT_ADD", "register:40f0:8", ["const:bdf578:8", "const:4:8"]]
+ 00bdf578 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbc3c bytes bd010294
+ 00bdf578 bytes b6010294
- 00bdbc28 ["INT_ADD", "register:40f0:8", ["const:bdbc28:8", "const:4:8"]]
- 00bdbc28 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00bdf564 ["INT_ADD", "register:40f0:8", ["const:bdf564:8", "const:4:8"]]
+ 00bdf564 ["CALL", null, ["callee:00c5feb0:8"]]
- 00bdbc28 bytes 5a020294
+ 00bdf564 bytes 53020294
- 00bdbc34 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00bdf570 ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00bdbc34 bytes a0b6fff0
+ 00bdf570 bytes a0b6ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4aef619acb739b03d09c01ee8552717e"></a>

### [`00bdbc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md) → [`00bdf5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf5bc.md) _ZN8firebase4auth17PhoneAuthProvider8ListenerC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bdf5d4",
      "incomplete_value": true,
      "site": "00bdf5d8",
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
      "definition_site": "00bdbc98",
      "incomplete_value": true,
      "site": "00bdbc9c",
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf5fc",
      "incomplete_value": false,
      "site": "00bdf600",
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
      "definition_site": "00bdbcc0",
      "incomplete_value": false,
      "site": "00bdbcc4",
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
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf614",
      "incomplete_value": true,
      "site": "00bdf624",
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
                "const:e60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbcd8",
      "incomplete_value": true,
      "site": "00bdbce8",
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
                "const:ff0:8"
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
      "00bdf5cc",
      "READ",
      [
        "storage",
        "00c9cd70",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf5d8",
      "DATA",
      [
        "storage",
        "00c93870",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdf5fc",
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
      "00bdf5cc",
      "READ",
      [
        "storage",
        "00ca0a90",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf5d8",
      "DATA",
      [
        "storage",
        "00c97590",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdf5fc",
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

- 旧版 [`00bdbcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbcc4) · [`00bdbce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbce8) · [`00bdbc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbc8c)
- 新版 [`00bdf600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf5bc.md#insn-00bdf600) · [`00bdf624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf5bc.md#insn-00bdf624) · [`00bdf5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf5bc.md#insn-00bdf5c8)

~~~diff
- 00bdbcc4 ["INT_ADD", "register:40f0:8", ["const:bdbcc4:8", "const:4:8"]]
- 00bdbcc4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf600 ["INT_ADD", "register:40f0:8", ["const:bdf600:8", "const:4:8"]]
+ 00bdf600 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbcc4 bytes 9b010294
+ 00bdf600 bytes 94010294
- 00bdbce8 ["INT_ADD", "register:40f0:8", ["const:bdbce8:8", "const:4:8"]]
- 00bdbce8 ["CALL", null, ["callee:0058bc94:8"]]
+ 00bdf624 ["INT_ADD", "register:40f0:8", ["const:bdf624:8", "const:4:8"]]
+ 00bdf624 ["CALL", null, ["callee:0058bc94:8"]]
- 00bdbce8 bytes 5fb7e697
+ 00bdf624 bytes 9cb1e697
- 00bdbc8c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bdf5c8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bdbc8c bytes 080600b0
+ 00bdf5c8 bytes 080600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa1650c6c69aa2bcd6e54539cc7c801e"></a>

### [`00bdbd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md) → [`00bdf650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf650.md) _ZN8firebase4auth17PhoneAuthProvider8ListenerD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bdf668",
      "incomplete_value": true,
      "site": "00bdf66c",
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
      "definition_site": "00bdbd2c",
      "incomplete_value": true,
      "site": "00bdbd30",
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf680",
      "incomplete_value": false,
      "site": "00bdf684",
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
      "definition_site": "00bdbd44",
      "incomplete_value": false,
      "site": "00bdbd48",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf698",
      "incomplete_value": true,
      "site": "00bdf6a4",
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbd5c",
      "incomplete_value": true,
      "site": "00bdbd68",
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
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:8:8"
              ]
            ]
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
      "00bdf660",
      "READ",
      [
        "storage",
        "00c9cd70",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf66c",
      "DATA",
      [
        "storage",
        "00c93870",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdf680",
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
      "00bdf660",
      "READ",
      [
        "storage",
        "00ca0a90",
        null,
        "pointer"
      ]
    ],
    [
      "00bdf66c",
      "DATA",
      [
        "storage",
        "00c97590",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdf680",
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

- 旧版 [`00bdbd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd48) · [`00bdbd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd68) · [`00bdbd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd20)
- 新版 [`00bdf684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf650.md#insn-00bdf684) · [`00bdf6a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf650.md#insn-00bdf6a4) · [`00bdf65c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf650.md#insn-00bdf65c)

~~~diff
- 00bdbd48 ["INT_ADD", "register:40f0:8", ["const:bdbd48:8", "const:4:8"]]
- 00bdbd48 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf684 ["INT_ADD", "register:40f0:8", ["const:bdf684:8", "const:4:8"]]
+ 00bdf684 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbd48 bytes 7a010294
+ 00bdf684 bytes 73010294
- 00bdbd68 ["INT_ADD", "register:40f0:8", ["const:bdbd68:8", "const:4:8"]]
- 00bdbd68 ["CALL", null, ["callee:0057728c:8"]]
+ 00bdf6a4 ["INT_ADD", "register:40f0:8", ["const:bdf6a4:8", "const:4:8"]]
+ 00bdf6a4 ["CALL", null, ["callee:0057728c:8"]]
- 00bdbd68 bytes bd64e697
+ 00bdf6a4 bytes fa5ee697
- 00bdbd20 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bdf65c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bdbd20 bytes 080600b0
+ 00bdf65c bytes 080600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6fe313db5f4c28a59ba41f6ed5887f2"></a>

### [`00bdbdac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md) → [`00bdf6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf6e8.md) _ZN8firebase4auth17PhoneAuthProvider17VerifyPhoneNumberERKNS0_16PhoneAuthOptionsEPNS1_8ListenerE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.85% / 新版 95.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件

アドレスに依存する影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdf754",
      "incomplete_value": true,
      "site": "00bdf76c",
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
                "const:d28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbe18",
      "incomplete_value": true,
      "site": "00bdbe30",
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
                "const:eb8:8"
              ]
            ]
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
      "definition_site": "00bdf760",
      "incomplete_value": true,
      "site": "00bdf76c",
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
                "const:d38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbe24",
      "incomplete_value": true,
      "site": "00bdbe30",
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
                "const:ec8:8"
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
      "definition_site": "00bdf784",
      "incomplete_value": false,
      "site": "00bdf78c",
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
            "const:6b5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbe48",
      "incomplete_value": false,
      "site": "00bdbe50",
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
            "const:9a7:8"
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
      "00bdf754",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf760",
      "READ",
      [
        "storage",
        "01127ec8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf784",
      "PARAM",
      [
        "storage",
        "002be9a7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdf754",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf760",
      "READ",
      [
        "storage",
        "01156d38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf784",
      "PARAM",
      [
        "storage",
        "002bf6b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdbe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe30) · [`00bdbe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe50) · [`00bdbe74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe74)
- 新版 [`00bdf76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf6e8.md#insn-00bdf76c) · [`00bdf78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf6e8.md#insn-00bdf78c) · [`00bdf7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdf6e8.md#insn-00bdf7b0)

~~~diff
- 00bdbe30 ["INT_ADD", "register:40f0:8", ["const:bdbe30:8", "const:4:8"]]
- 00bdbe30 ["CALL", null, ["callee:0058bc94:8"]]
+ 00bdf76c ["INT_ADD", "register:40f0:8", ["const:bdf76c:8", "const:4:8"]]
+ 00bdf76c ["CALL", null, ["callee:0058bc94:8"]]
- 00bdbe30 bytes 0db7e697
+ 00bdf76c bytes 4ab1e697
- 00bdbe50 ["INT_ADD", "register:40f0:8", ["const:bdbe50:8", "const:4:8"]]
- 00bdbe50 ["CALL", null, ["callee:00c60210:8"]]
+ 00bdf78c ["INT_ADD", "register:40f0:8", ["const:bdf78c:8", "const:4:8"]]
+ 00bdf78c ["CALL", null, ["callee:00c60210:8"]]
- 00bdbe50 bytes a8020294
+ 00bdf78c bytes a1020294
- 00bdbe74 ["INT_ADD", "register:40f0:8", ["const:bdbe74:8", "const:4:8"]]
- 00bdbe74 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdf7b0 ["INT_ADD", "register:40f0:8", ["const:bdf7b0:8", "const:4:8"]]
+ 00bdf7b0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdbe74 bytes 2f010294
+ 00bdf7b0 bytes 28010294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad5332892ad3e4150c215c3c2195a520"></a>

### [`00bdc2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md) → [`00bdfc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfc08.md) _ZN8firebase4auth17PhoneAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 88.42% / 新版 88.42%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdfc80",
      "incomplete_value": true,
      "site": "00bdfc98",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdc344",
      "incomplete_value": true,
      "site": "00bdc35c",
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
                "const:f10:8"
              ]
            ]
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
    "new": {
      "definition_site": "00bdfc84",
      "incomplete_value": true,
      "site": "00bdfc98",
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
                "const:d98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdc348",
      "incomplete_value": true,
      "site": "00bdc35c",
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
                "const:f28:8"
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
      "definition_site": "00bdfcf0",
      "incomplete_value": false,
      "site": "00bdfcf4",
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
      "definition_site": "00bdc3b4",
      "incomplete_value": false,
      "site": "00bdc3b8",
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
      "00bdfc30",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdfc34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdc418"
      ]
    ],
    [
      "00bdfc80",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdfc30",
      "READ",
      [
        "storage",
        "01156ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdfc34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdfd54"
      ]
    ],
    [
      "00bdfc80",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdc35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc35c) · [`00bdc3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc3b8) · [`00bdc3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc3d4)
- 新版 [`00bdfc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfc08.md#insn-00bdfc98) · [`00bdfcf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfc08.md#insn-00bdfcf4)

~~~diff
- 00bdc35c ["INT_ADD", "register:40f0:8", ["const:bdc35c:8", "const:4:8"]]
- 00bdc35c ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00bdfc98 ["INT_ADD", "register:40f0:8", ["const:bdfc98:8", "const:4:8"]]
+ 00bdfc98 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdc35c bytes ddfe0194
+ 00bdfc98 bytes d6fe0194
- 00bdc3b8 ["INT_ADD", "register:40f0:8", ["const:bdc3b8:8", "const:4:8"]]
- 00bdc3b8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdfcf4 ["INT_ADD", "register:40f0:8", ["const:bdfcf4:8", "const:4:8"]]
+ 00bdfcf4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdc3b8 bytes deff0194
+ 00bdfcf4 bytes d7ff0194
- 00bdc3d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc3d4 ["INT_ADD", "register:40f0:8", ["const:bdc3d4:8", "const:4:8"]]
- 00bdc3d4 ["CALLIND", null, ["register:0:8"]]
- 00bdc3d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-778efc7ce25f9a935cfe78603189aad6"></a>

### [`00bdc4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md) → [`00bdfe24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfe24.md) _ZN8firebase4auth20JniAuthPhoneListener29nativeOnVerificationCompletedEP7_JNIEnvP8_jobjectlS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 94.83% / 新版 94.83%

CFGの説明率　旧版 33.33% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdfe64",
      "incomplete_value": false,
      "site": "00bdfe68",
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
      "definition_site": "00bdc528",
      "incomplete_value": false,
      "site": "00bdc52c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdc548"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bdc59c",
      "incomplete_value": true,
      "site": "00bdc5a0",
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
            "const:8:8"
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
      "unmatched:00bdc528",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bdc548",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdfe64",
      "PARAM",
      [
        "storage",
        "002b32cc",
        null,
        "string"
      ]
    ],
    [
      "00bdfe84",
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

- 旧版 [`00bdc52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc52c) · [`00bdc548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc548) · [`00bdc5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc5a0)
- 新版 [`00bdfe68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfe24.md#insn-00bdfe68) · [`00bdfedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdfe24.md#insn-00bdfedc)

~~~diff
- 00bdc52c ["INT_ADD", "register:40f0:8", ["const:bdc52c:8", "const:4:8"]]
- 00bdc52c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdfe68 ["INT_ADD", "register:40f0:8", ["const:bdfe68:8", "const:4:8"]]
+ 00bdfe68 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdc52c bytes 81ff0194
+ 00bdfe68 bytes 7aff0194
- 00bdc548 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc548 ["INT_ADD", "register:40f0:8", ["const:bdc548:8", "const:4:8"]]
- 00bdc548 ["CALLIND", null, ["register:0:8"]]
- 00bdc548 bytes 00013fd6
- 00bdc5a0 ["INT_ADD", "register:40f0:8", ["const:bdc5a0:8", "const:4:8"]]
- 00bdc5a0 ["CALL", null, ["callee:00c62a50:8"]]
+ 00bdfedc ["INT_ADD", "register:40f0:8", ["const:bdfedc:8", "const:4:8"]]
+ 00bdfedc ["CALL", null, ["callee:00c62a50:8"]]
- 00bdc5a0 bytes e40a0294
+ 00bdfedc bytes dd0a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc63340d81b4235937552b2c0f3f3ea1"></a>

### [`00bdc684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md) → [`00bdffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdffc0.md) _ZN8firebase4auth20JniAuthPhoneListener16nativeOnCodeSentEP7_JNIEnvP8_jobjectlP8_jstringS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.41% / 新版 98.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be0068",
      "incomplete_value": false,
      "site": "00be006c",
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
      "definition_site": "00bdc72c",
      "incomplete_value": false,
      "site": "00bdc730",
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
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be0068",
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
      "00be0068",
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

- 旧版 [`00bdc730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc730) · [`00bdc6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc6bc) · [`00bdc6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc6d0)
- 新版 [`00be006c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdffc0.md#insn-00be006c) · [`00bdfff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdffc0.md#insn-00bdfff8) · [`00be000c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdf/00bdffc0.md#insn-00be000c)

~~~diff
- 00bdc730 ["INT_ADD", "register:40f0:8", ["const:bdc730:8", "const:4:8"]]
- 00bdc730 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be006c ["INT_ADD", "register:40f0:8", ["const:be006c:8", "const:4:8"]]
+ 00be006c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdc730 bytes 00ff0194
+ 00be006c bytes f9fe0194
- 00bdc6bc ["INT_ADD", "register:40f0:8", ["const:bdc6bc:8", "const:4:8"]]
- 00bdc6bc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bdfff8 ["INT_ADD", "register:40f0:8", ["const:bdfff8:8", "const:4:8"]]
+ 00bdfff8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bdc6bc bytes c1f20194
+ 00bdfff8 bytes baf20194
- 00bdc6d0 ["INT_ADD", "register:40f0:8", ["const:bdc6d0:8", "const:4:8"]]
- 00bdc6d0 ["CALL", null, ["callee:00c62a90:8"]]
+ 00be000c ["INT_ADD", "register:40f0:8", ["const:be000c:8", "const:4:8"]]
+ 00be000c ["CALL", null, ["callee:00c62a90:8"]]
- 00bdc6d0 bytes a80a0294
+ 00be000c bytes a10a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e411d274ffdda4638e2d8da2d11484eb"></a>

### [`00bdc894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc894.md) → [`00be01d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be01d0.md) _ZN8firebase4auth22FederatedOAuthProviderC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `store_value` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be01e4",
      "incomplete_value": true,
      "site": "00be01e8",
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
      "definition_site": "00bdc8a8",
      "incomplete_value": true,
      "site": "00bdc8ac",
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
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdc8c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be01fc"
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
      "00be01d4",
      "READ",
      [
        "storage",
        "00c9cd78",
        null,
        "pointer"
      ]
    ],
    [
      "00be01e8",
      "DATA",
      [
        "storage",
        "00c938b0",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "00be01d4",
      "READ",
      [
        "storage",
        "00ca0a98",
        null,
        "pointer"
      ]
    ],
    [
      "00be01e8",
      "DATA",
      [
        "storage",
        "00c975d0",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc894.md#insn-00bdc8c0) · [`00bdc8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc894.md#insn-00bdc8c4)
- 新版 [`00be01fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be01d0.md#insn-00be01fc)

~~~diff
- 00bdc8c0 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:38:8"]]
- 00bdc8c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bdc8c0 bytes 091c00f9
- 00bdc8c4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bdc8c4 ["RETURN", null, ["register:0:8"]]
- 00bdc8c4 bytes c0035fd6
+ 00be01fc ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:38:8"]]
+ 00be01fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00be01fc bytes 091c00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4882e3f6c74e4ba8d0e6e1d9af586c39"></a>

### [`00bdc8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc8c8.md) → [`00be0204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0204.md) _ZN8firebase4auth22FederatedOAuthProviderC1ERKNS0_26FederatedOAuthProviderDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5beb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5beb0.md) · 呼出先 3件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)
- 新版 呼出元 1件 [`00c5f7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7d0.md) · 呼出先 3件 [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c80.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 7件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdc8c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdc8cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdc8cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdc8c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdc8cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdc8d0",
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
      "00be0204",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00be0208",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00be020c",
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

- 旧版 [`00bdc8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc8c8.md#insn-00bdc8c8) · [`00bdc8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc8c8.md#insn-00bdc8cc) · [`00bdc8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc8c8.md#insn-00bdc8d0)

~~~diff
- 00bdc8c8 ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00bdc8c8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00bdc8c8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bdc8c8 bytes f70f1cf8
- 00bdc8cc ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bdc8cc ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bdc8cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bdc8cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdc8cc bytes f65701a9
- 00bdc8d0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bdc8d0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bdc8d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bdc8d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdc8d0 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76f11d2f8e628702d57c3a8ebdbbb504"></a>

### [`00bdca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdca98.md) → [`00be03d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be03d4.md) _ZN8firebase4auth22FederatedOAuthProviderD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies, store_value

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 83.33% / 新版 88.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be03f8",
      "incomplete_value": true,
      "site": "00be03f8",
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
      "definition_site": "00bdcabc",
      "incomplete_value": true,
      "site": "00bdcabc",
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
    "ordinal": 5,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be03e8",
      "READ",
      [
        "storage",
        "00c9cd78",
        null,
        "pointer"
      ]
    ],
    [
      "00be03f8",
      "DATA",
      [
        "storage",
        "00c938b0",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "00be03e8",
      "READ",
      [
        "storage",
        "00ca0a98",
        null,
        "pointer"
      ]
    ],
    [
      "00be03f8",
      "DATA",
      [
        "storage",
        "00c975d0",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdcaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdca98.md#insn-00bdcaa8) · [`00bdcaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdca98.md#insn-00bdcaac) · [`00bdcac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdca98.md#insn-00bdcac0)
- 新版 [`00be03e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be03d4.md#insn-00be03e4) · [`00be03e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be03d4.md#insn-00be03e8) · [`00be03fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be03d4.md#insn-00be03fc)

~~~diff
- 00bdcaa8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00be03e4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bdcaa8 bytes 08060090
+ 00be03e4 bytes 08060090
- 00bdcaac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d78:8"]]
- 00bdcaac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be03e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a98:8"]]
+ 00be03e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdcaac bytes 08bd46f9
+ 00be03e8 bytes 084d45f9
- 00bdcac0 ["INT_ADD", "register:40f0:8", ["const:bdcac0:8", "const:4:8"]]
- 00bdcac0 ["CALL", null, ["callee:0046fa30:8"]]
+ 00be03fc ["INT_ADD", "register:40f0:8", ["const:be03fc:8", "const:4:8"]]
+ 00be03fc ["CALL", null, ["callee:0046fa30:8"]]
- 00bdcac0 bytes 5043e297
+ 00be03fc bytes 8d3de297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b6f8d5496be307cad1c2490aa8dcdbc"></a>

### [`00bdcba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md) → [`00be04e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be04e4.md) _ZN8firebase4auth22FederatedOAuthProvider6SignInEPNS0_8AuthDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00bdcf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md) [`00bdde90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00be0888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md) [`00be17cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 93.15% / 新版 93.15%

CFGの説明率　旧版 71.43% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdcbac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdcbac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdcbb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdcbac",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdcbb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdcbb4",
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
      "00be04e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00be04ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be04f0",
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

- 旧版 [`00bdcbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md#insn-00bdcbac) · [`00bdcbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md#insn-00bdcbb0) · [`00bdcbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md#insn-00bdcbb4)

~~~diff
- 00bdcbac ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bdcbac ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bdcbac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:170:8"]]
- 00bdcbac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdcbac bytes fc6f17a9
- 00bdcbb0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bdcbb0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bdcbb0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:180:8"]]
- 00bdcbb0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdcbb0 bytes fa6718a9
- 00bdcbb4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bdcbb4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bdcbb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:190:8"]]
- 00bdcbb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdcbb4 bytes f85f19a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-879e02e375c3d2b87b21463e438d7d5d"></a>

### [`00bdce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md) → [`00be07bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be07bc.md) _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEiRKS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f110.md) · 呼出先 7件 [`00bd0fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00c62a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a30.md) · 呼出先 7件 [`00bd4928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4928.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be0810",
      "incomplete_value": true,
      "site": "00be081c",
      "value": [
        "live",
        "register:40a8:8"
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
      "definition_site": "00be0814",
      "incomplete_value": true,
      "site": "00be081c",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "live",
            "register:40a0:4"
          ]
        ]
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
      "definition_site": "00be0818",
      "incomplete_value": true,
      "site": "00be081c",
      "value": [
        "live",
        "register:40b0:8"
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be0808",
      "READ",
      [
        "storage",
        "00c9cd18",
        null,
        "pointer"
      ]
    ],
    [
      "00be0808",
      "PARAM",
      [
        "storage",
        "00bd0fec",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be0808",
      "READ",
      [
        "storage",
        "00ca0a38",
        null,
        "pointer"
      ]
    ],
    [
      "00be0808",
      "PARAM",
      [
        "storage",
        "00bd4928",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdcee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md#insn-00bdcee0) · [`00bdceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md#insn-00bdceb8) · [`00bdcec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md#insn-00bdcec4)
- 新版 [`00be081c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be07bc.md#insn-00be081c) · [`00be07f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be07bc.md#insn-00be07f4) · [`00be0800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be07bc.md#insn-00be0800)

~~~diff
- 00bdcee0 ["INT_ADD", "register:40f0:8", ["const:bdcee0:8", "const:4:8"]]
- 00bdcee0 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00be081c ["INT_ADD", "register:40f0:8", ["const:be081c:8", "const:4:8"]]
+ 00be081c ["CALL", null, ["callee:00c5fa90:8"]]
- 00bdcee0 bytes a4fc0194
+ 00be081c bytes 9dfc0194
- 00bdceb8 ["INT_ADD", "register:40f0:8", ["const:bdceb8:8", "const:4:8"]]
- 00bdceb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00be07f4 ["INT_ADD", "register:40f0:8", ["const:be07f4:8", "const:4:8"]]
+ 00be07f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bdceb8 bytes c2f00194
+ 00be07f4 bytes bbf00194
- 00bdcec4 ["INT_ADD", "register:40f0:8", ["const:bdcec4:8", "const:4:8"]]
- 00bdcec4 ["CALL", null, ["callee:00c62a40:8"]]
+ 00be0800 ["INT_ADD", "register:40f0:8", ["const:be0800:8", "const:4:8"]]
+ 00be0800 ["CALL", null, ["callee:00c62a40:8"]]
- 00bdcec4 bytes 97080294
+ 00be0800 bytes 90080294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6520430efa5f6aeb6d66ee85defe7644"></a>

### [`00bdcf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md) → [`00be0888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md) FUN_00be0888

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00bdcba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md) [`00bdd18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md) [`00bdd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2e0.md)
- 新版 呼出元 3件 [`00be04e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be04e4.md) [`00be0ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0ac8.md) [`00be0da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0da0.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5fc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 88.19% / 新版 88.19%

CFGの説明率　旧版 53.85% / 新版 43.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be08e4",
      "incomplete_value": true,
      "site": "00be08fc",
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
                "const:cd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdcfa8",
      "incomplete_value": true,
      "site": "00bdcfc0",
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
                "const:e68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be08e8",
      "incomplete_value": true,
      "site": "00be08fc",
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
                "const:cf0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdcfac",
      "incomplete_value": true,
      "site": "00bdcfc0",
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
                "const:e80:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdcfd8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdcfa8",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdcfac",
      "READ",
      [
        "storage",
        "01127e80",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdd020",
      "READ",
      [
        "storage",
        "01127f58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be08e4",
      "READ",
      [
        "storage",
        "01156cd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be08e8",
      "READ",
      [
        "storage",
        "01156cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be095c",
      "READ",
      [
        "storage",
        "01156dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdcfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdcfc0) · [`00bdcfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdcfd8) · [`00bdcffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdcffc)
- 新版 [`00be08fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md#insn-00be08fc) · [`00be0938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md#insn-00be0938)

~~~diff
- 00bdcfc0 ["INT_ADD", "register:40f0:8", ["const:bdcfc0:8", "const:4:8"]]
- 00bdcfc0 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00be08fc ["INT_ADD", "register:40f0:8", ["const:be08fc:8", "const:4:8"]]
+ 00be08fc ["CALL", null, ["callee:00c5f7f0:8"]]
- 00bdcfc0 bytes c4fb0194
+ 00be08fc bytes bdfb0194
- 00bdcfd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdcfd8 ["INT_ADD", "register:40f0:8", ["const:bdcfd8:8", "const:4:8"]]
- 00bdcfd8 ["CALLIND", null, ["register:0:8"]]
- 00bdcfd8 bytes 00013fd6
- 00bdcffc ["INT_ADD", "register:40f0:8", ["const:bdcffc:8", "const:4:8"]]
- 00bdcffc ["CALL", null, ["callee:00c60070:8"]]
+ 00be0938 ["INT_ADD", "register:40f0:8", ["const:be0938:8", "const:4:8"]]
+ 00be0938 ["CALL", null, ["callee:00c60070:8"]]
- 00bdcffc bytes d5fd0194
+ 00be0938 bytes cefd0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1d0b065ab07fb8ae716ba46814f983d"></a>

### [`00bdd18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md) → [`00be0ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0ac8.md) _ZN8firebase4auth22FederatedOAuthProvider4LinkEPNS0_8AuthDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00bdcf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md) [`00bdde90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00be0888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md) [`00be17cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 61.11% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd324"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd324"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be0c60"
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
      "00be0c00",
      "READ",
      [
        "storage",
        "01127fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0c5c",
      "READ",
      [
        "storage",
        "00c9cd50",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bdd324",
      "DATA",
      [
        "storage",
        "00bd5b40",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be0c00",
      "READ",
      [
        "storage",
        "01156e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0c5c",
      "READ",
      [
        "storage",
        "00ca0a70",
        null,
        "pointer"
      ]
    ],
    [
      "00be0c60",
      "DATA",
      [
        "storage",
        "00bd947c",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdd2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md#insn-00bdd2d4) · [`00bdd324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md#insn-00bdd324) · [`00bdd354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md#insn-00bdd354)
- 新版 [`00be0c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0ac8.md#insn-00be0c10) · [`00be0c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0ac8.md#insn-00be0c90)

~~~diff
- 00bdd2d4 ["INT_ADD", "register:40f0:8", ["const:bdd2d4:8", "const:4:8"]]
- 00bdd2d4 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be0c10 ["INT_ADD", "register:40f0:8", ["const:be0c10:8", "const:4:8"]]
+ 00be0c10 ["CALL", null, ["callee:00499dd4:8"]]
- 00bdd2d4 bytes 34eae297
+ 00be0c10 bytes 71e4e297
- 00bdd324 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bdd324 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00bdd324 ["INT_ADD", "tmp:2:8", ["register:40d0:8", "const:10:8"]]
- 00bdd324 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdd324 bytes 562301a9
- 00bdd354 ["INT_ADD", "register:40f0:8", ["const:bdd354:8", "const:4:8"]]
- 00bdd354 ["CALL", null, ["callee:00c5fb90:8"]]
+ 00be0c90 ["INT_ADD", "register:40f0:8", ["const:be0c90:8", "const:4:8"]]
+ 00be0c90 ["CALL", null, ["callee:00c5fb90:8"]]
- 00bdd354 bytes c7fb0194
+ 00be0c90 bytes c0fb0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2775b13c164ed9bc4df9a6b0cc4f33cd"></a>

### [`00bdd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md) → [`00be0da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0da0.md) _ZN8firebase4auth22FederatedOAuthProvider14ReauthenticateEPNS0_8AuthDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00bdcf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md) [`00bdde90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00be0888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0888.md) [`00be17cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be17cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.36% / 新版 88.36%

CFGの説明率　旧版 9.52% / 新版 8.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 15件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd468"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd468"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd46c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdd468",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdd46c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdd470",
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
      "00be0da4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00be0da8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be0dac",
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

- 旧版 [`00bdd468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md#insn-00bdd468) · [`00bdd46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md#insn-00bdd46c) · [`00bdd470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md#insn-00bdd470)

~~~diff
- 00bdd468 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bdd468 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bdd468 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:170:8"]]
- 00bdd468 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdd468 bytes fc6f17a9
- 00bdd46c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bdd46c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bdd46c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:180:8"]]
- 00bdd46c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdd46c bytes fa6718a9
- 00bdd470 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bdd470 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bdd470 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:190:8"]]
- 00bdd470 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdd470 bytes f85f19a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b17d4e65abb30c891a9d541d691748"></a>

### [`00bdd768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md) → [`00be10a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be10a4.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10CredentialEEEvRKNS_12FutureHandleEiPKcEUlPvE_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f100.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a20.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 42.86% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd7c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be1100"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd7bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdd7c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1110"
      ]
    ],
    [
      "unmatched:00bdd7cc",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bdd7bc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be1100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1110"
      ]
    ],
    [
      "00be1108",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ],
    [
      "00be10f8",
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

- 旧版 [`00bdd7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd7bc) · [`00bdd7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd7c4) · [`00bdd7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd7d0)
- 新版 [`00be110c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be10a4.md#insn-00be110c)

~~~diff
- 00bdd7bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdd7bc ["INT_ADD", "register:40f0:8", ["const:bdd7bc:8", "const:4:8"]]
- 00bdd7bc ["CALLIND", null, ["register:0:8"]]
- 00bdd7bc bytes 00013fd6
- 00bdd7c4 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00bdd7c4 bytes 80000054
- 00bdd7d0 ["INT_ADD", "register:40f0:8", ["const:bdd7d0:8", "const:4:8"]]
- 00bdd7d0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be110c ["INT_ADD", "register:40f0:8", ["const:be110c:8", "const:4:8"]]
+ 00be110c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdd7d0 bytes d8fa0194
+ 00be110c bytes d1fa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1191aac2b3ef06364f8f6f693a61aeb4"></a>

### [`00bdd910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md) → [`00be124c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be124c.md) _ZN8firebase4auth10AuthResultC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f120.md) · 呼出先 3件 [`00c5bd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd70.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) [`00c5f150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f150.md)
- 新版 呼出元 1件 [`00c62a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a40.md) · 呼出先 3件 [`00c5f690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f690.md) [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md) [`00c62a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a70.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd93c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd940"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdd944"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bdd93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd93c) · [`00bdd940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd940) · [`00bdd944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd944)

~~~diff
- 00bdd93c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8:8"]]
- 00bdd93c ["COPY", "tmp:1:4", ["const:0:4"]]
- 00bdd93c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:4"]]
- 00bdd93c bytes 9f0a00b9
- 00bdd940 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bdd940 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00bdd940 ["INT_ADD", "register:40b0:8", ["register:40b0:8", "const:10:8"]]
- 00bdd940 ["STORE", null, ["const:1b1:8", "register:40b0:8", "tmp:1:8"]]
- 00bdd940 bytes df0e01f8
- 00bdd944 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bdd944 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdd944 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00bdd944 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00bdd944 bytes 9ffe01a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d020e9bba58e9ef890cfa25336e9fbf"></a>

### [`00bddb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md) → [`00be148c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be148c.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE30__emp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1a0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f190.md)
- 新版 呼出元 1件 [`00c62ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ac0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c62ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ab0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.83% / 新版 94.83%

CFGの説明率　旧版 16.67% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bddc14"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be1550"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be14b4",
      "incomplete_value": true,
      "site": "00be14c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:8:8"
              ],
              [
                "leaf",
                "const:60:8"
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
    "old": null,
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
      "unmatched:00bddc14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1570"
      ]
    ]
  ],
  "added": [
    [
      "00be1550",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1570"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddb88) · [`00bddbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddbb4) · [`00bddc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddc14)
- 新版 [`00be14c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be148c.md#insn-00be14c4) · [`00be14f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be148c.md#insn-00be14f0)

~~~diff
- 00bddb88 ["INT_ADD", "register:40f0:8", ["const:bddb88:8", "const:4:8"]]
- 00bddb88 ["CALL", null, ["callee:00c62ab0:8"]]
+ 00be14c4 ["INT_ADD", "register:40f0:8", ["const:be14c4:8", "const:4:8"]]
+ 00be14c4 ["CALL", null, ["callee:00c62ab0:8"]]
- 00bddb88 bytes 82050294
+ 00be14c4 bytes 7b050294
- 00bddbb4 ["INT_ADD", "register:40f0:8", ["const:bddbb4:8", "const:4:8"]]
- 00bddbb4 ["CALL", null, ["callee:00c5f540:8"]]
+ 00be14f0 ["INT_ADD", "register:40f0:8", ["const:be14f0:8", "const:4:8"]]
+ 00be14f0 ["CALL", null, ["callee:00c5f540:8"]]
- 00bddbb4 bytes 1bf80194
+ 00be14f0 bytes 14f80194
- 00bddc14 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bddc14 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00bddc14 bytes 01010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21df637fd32db4b3a9f55a395dd349e6"></a>

### [`00bddf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md) → [`00be18a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be18a8.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth10AuthResultEZNS2_35FederatedAuthProviderFutureCallbackIS3_EEvP7_JNIEnvP8

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0f0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a10.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.90% / 新版 85.90%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bddf7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bddf7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be18b8"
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
      "unmatched:00bddf7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bddfd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be191c"
      ]
    ],
    [
      "unmatched:00bddfd8",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be18b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00be190c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be191c"
      ]
    ],
    [
      "00be1914",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddf7c) · [`00bddfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddfa0) · [`00bddfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddfc8)
- 新版 [`00be18dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be18a8.md#insn-00be18dc)

~~~diff
- 00bddf7c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bddf7c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bddf7c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bddf7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bddf7c bytes fd7b04a9
- 00bddfa0 ["INT_ADD", "register:40f0:8", ["const:bddfa0:8", "const:4:8"]]
- 00bddfa0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00be18dc ["INT_ADD", "register:40f0:8", ["const:be18dc:8", "const:4:8"]]
+ 00be18dc ["CALL", null, ["callee:00c5f650:8"]]
- 00bddfa0 bytes 64f70194
+ 00be18dc bytes 5df70194
- 00bddfc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bddfc8 ["INT_ADD", "register:40f0:8", ["const:bddfc8:8", "const:4:8"]]
- 00bddfc8 ["CALLIND", null, ["register:0:8"]]
- 00bddfc8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-175abf340e789aca246f8f790929cfc3"></a>

### [`00bde12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md) → [`00be1a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a68.md) _ZN8firebase4auth11tokenresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00be1a94",
      "incomplete_value": true,
      "site": "00be1a94",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde158",
      "incomplete_value": true,
      "site": "00bde158",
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
            "const:40:8"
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
      "definition_site": "00be1a7c",
      "incomplete_value": true,
      "site": "00be1a7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bde140",
      "incomplete_value": true,
      "site": "00bde140",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00be1a88",
      "incomplete_value": false,
      "site": "00be1a8c",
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
            "const:f4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde14c",
      "incomplete_value": false,
      "site": "00bde150",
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
            "const:237:8"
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
      "00be1a78",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1a88",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be1a94",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1a78",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1a88",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be1a94",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde150) · [`00bde158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde158) · [`00bde138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde138)
- 新版 [`00be1a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a68.md#insn-00be1a8c) · [`00be1a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a68.md#insn-00be1a94) · [`00be1a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1a68.md#insn-00be1a74)

~~~diff
- 00bde150 ["INT_ADD", "register:40f0:8", ["const:bde150:8", "const:4:8"]]
- 00bde150 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1a8c ["INT_ADD", "register:40f0:8", ["const:be1a8c:8", "const:4:8"]]
+ 00be1a8c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde150 bytes 3cf80194
+ 00be1a8c bytes 35f80194
- 00bde158 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
- 00bde158 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1a94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb0:8"]]
+ 00be1a94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde158 bytes 602200f9
+ 00be1a94 bytes 605a07f9
- 00bde138 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1a74 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde138 bytes 532a00d0
+ 00be1a74 bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8796ed6842d93aa0ef6381873311dabb"></a>

### [`00bde16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md) → [`00be1aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1aa8.md) _ZN8firebase4auth11tokenresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00be1ad4",
      "incomplete_value": true,
      "site": "00be1ad4",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde198",
      "incomplete_value": true,
      "site": "00bde198",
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
            "const:40:8"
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
      "definition_site": "00be1abc",
      "incomplete_value": true,
      "site": "00be1abc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bde180",
      "incomplete_value": true,
      "site": "00bde180",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00be1ac4",
      "incomplete_value": false,
      "site": "00be1acc",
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
            "const:f4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde188",
      "incomplete_value": false,
      "site": "00bde190",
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
            "const:237:8"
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
      "00be1ab8",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1ac4",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be1ad4",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1ab8",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1ac4",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be1ad4",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde190) · [`00bde198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde198) · [`00bde178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde178)
- 新版 [`00be1acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1aa8.md#insn-00be1acc) · [`00be1ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1aa8.md#insn-00be1ad4) · [`00be1ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1aa8.md#insn-00be1ab4)

~~~diff
- 00bde190 ["INT_ADD", "register:40f0:8", ["const:bde190:8", "const:4:8"]]
- 00bde190 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1acc ["INT_ADD", "register:40f0:8", ["const:be1acc:8", "const:4:8"]]
+ 00be1acc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde190 bytes 2cf80194
+ 00be1acc bytes 25f80194
- 00bde198 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
- 00bde198 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1ad4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb0:8"]]
+ 00be1ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde198 bytes 602200f9
+ 00be1ad4 bytes 605a07f9
- 00bde178 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1ab4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde178 bytes 532a00d0
+ 00be1ab4 bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bae69e5cebf8feaf117a9ad45d03311"></a>

### [`00bde1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md) → [`00be1ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ae8.md) _ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00be1b18",
      "incomplete_value": true,
      "site": "00be1b18",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde1dc",
      "incomplete_value": true,
      "site": "00bde1dc",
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
            "const:40:8"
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
      "definition_site": "00be1afc",
      "incomplete_value": true,
      "site": "00be1afc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bde1c0",
      "incomplete_value": true,
      "site": "00bde1c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00be1b08",
      "incomplete_value": false,
      "site": "00be1b10",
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
            "const:f4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde1cc",
      "incomplete_value": false,
      "site": "00bde1d4",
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
            "const:237:8"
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
      "00be1af8",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1b08",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be1b18",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1af8",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1b08",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be1b18",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1d4) · [`00bde1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1dc) · [`00bde1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1b8)
- 新版 [`00be1b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ae8.md#insn-00be1b10) · [`00be1b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ae8.md#insn-00be1b18) · [`00be1af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ae8.md#insn-00be1af4)

~~~diff
- 00bde1d4 ["INT_ADD", "register:40f0:8", ["const:bde1d4:8", "const:4:8"]]
- 00bde1d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1b10 ["INT_ADD", "register:40f0:8", ["const:be1b10:8", "const:4:8"]]
+ 00be1b10 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde1d4 bytes 1bf80194
+ 00be1b10 bytes 14f80194
- 00bde1dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
- 00bde1dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1b18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb0:8"]]
+ 00be1b18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde1dc bytes 602200f9
+ 00be1b18 bytes 605a07f9
- 00bde1b8 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1af4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde1b8 bytes 532a00d0
+ 00be1af4 bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec58d8420220ef074609e070d4152f04"></a>

### [`00bde1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md) → [`00be1b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b2c.md) _ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00be1b5c",
      "incomplete_value": true,
      "site": "00be1b5c",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde220",
      "incomplete_value": true,
      "site": "00bde220",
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
            "const:40:8"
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
      "definition_site": "00be1b40",
      "incomplete_value": true,
      "site": "00be1b40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bde204",
      "incomplete_value": true,
      "site": "00bde204",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00be1b48",
      "incomplete_value": false,
      "site": "00be1b54",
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
            "const:f4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde20c",
      "incomplete_value": false,
      "site": "00bde218",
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
            "const:237:8"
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
      "00be1b3c",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1b48",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be1b5c",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1b3c",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1b48",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be1b5c",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde218) · [`00bde220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde220) · [`00bde1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde1fc)
- 新版 [`00be1b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b2c.md#insn-00be1b54) · [`00be1b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b2c.md#insn-00be1b5c) · [`00be1b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b2c.md#insn-00be1b38)

~~~diff
- 00bde218 ["INT_ADD", "register:40f0:8", ["const:bde218:8", "const:4:8"]]
- 00bde218 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1b54 ["INT_ADD", "register:40f0:8", ["const:be1b54:8", "const:4:8"]]
+ 00be1b54 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde218 bytes 0af80194
+ 00be1b54 bytes 03f80194
- 00bde220 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
- 00bde220 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1b5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb0:8"]]
+ 00be1b5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde220 bytes 602200f9
+ 00be1b5c bytes 605a07f9
- 00bde1fc ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1b38 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde1fc bytes 532a00d0
+ 00be1b38 bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45c5df22e7456e3ff03fd9fc19b0ced0"></a>

### [`00bde240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md) → [`00be1b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b7c.md) _ZN8firebase4auth11tokenresult15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00be1bd4",
      "incomplete_value": true,
      "site": "00be1bd4",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde298",
      "incomplete_value": true,
      "site": "00bde298",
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
            "const:48:8"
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
      "definition_site": "00be1bb0",
      "incomplete_value": true,
      "site": "00be1bbc",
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
                "const:eb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde274",
      "incomplete_value": true,
      "site": "00bde280",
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
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:40:8"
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
      "00be1b90",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1bb0",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1bd4",
      "WRITE",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be1b90",
      "READ",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1bb0",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1bd4",
      "WRITE",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde280) · [`00bde298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde298) · [`00bde250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde250)
- 新版 [`00be1bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b7c.md#insn-00be1bbc) · [`00be1bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b7c.md#insn-00be1bd4) · [`00be1b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1b7c.md#insn-00be1b8c)

~~~diff
- 00bde280 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde280 ["INT_ADD", "register:40f0:8", ["const:bde280:8", "const:4:8"]]
- 00bde280 ["CALLIND", null, ["register:0:8"]]
+ 00be1bbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be1bbc ["INT_ADD", "register:40f0:8", ["const:be1bbc:8", "const:4:8"]]
+ 00be1bbc ["CALLIND", null, ["register:0:8"]]
- 00bde280 bytes 00013fd6
+ 00be1bbc bytes 00013fd6
- 00bde298 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde298 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:48:8"]]
- 00bde298 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00be1bd4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00be1bd4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:eb8:8"]]
+ 00be1bd4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde298 bytes a0220139
+ 00be1bd4 bytes a0e23a39
- 00bde250 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00be1b8c ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bde250 bytes 552a00d0
+ 00be1b8c bytes b52b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb0757064fe1d792711aa149faa1a74f"></a>

### [`00bde2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md) → [`00be1be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1be8.md) _ZN8firebase4auth11tokenresult12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00be1c24",
      "incomplete_value": true,
      "site": "00be1c24",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde2e8",
      "incomplete_value": true,
      "site": "00bde2e8",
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
            "const:48:8"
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
      "definition_site": "00be1c44",
      "incomplete_value": true,
      "site": "00be1c44",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde308",
      "incomplete_value": true,
      "site": "00bde308",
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
            "const:40:8"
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
      "definition_site": "00be1c00",
      "incomplete_value": true,
      "site": "00be1c00",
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
      "definition_site": "00bde2c4",
      "incomplete_value": true,
      "site": "00bde2c4",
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
      "00be1bfc",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1c08",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1c24",
      "WRITE",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be1bfc",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1c08",
      "READ",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1c24",
      "WRITE",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde2e8) · [`00bde304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde304) · [`00bde308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde308)
- 新版 [`00be1c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1be8.md#insn-00be1c24) · [`00be1c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1be8.md#insn-00be1c40) · [`00be1c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1be8.md#insn-00be1c44)

~~~diff
- 00bde2e8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde2e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde2e8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:48:8"]]
- 00bde2e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be1c24 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be1c24 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be1c24 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:eb8:8"]]
+ 00be1c24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde2e8 bytes bf220139
+ 00be1c24 bytes bfe23a39
- 00bde304 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde304 ["INT_ADD", "register:40f0:8", ["const:bde304:8", "const:4:8"]]
- 00bde304 ["CALLIND", null, ["register:0:8"]]
+ 00be1c40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be1c40 ["INT_ADD", "register:40f0:8", ["const:be1c40:8", "const:4:8"]]
+ 00be1c40 ["CALLIND", null, ["register:0:8"]]
- 00bde304 bytes 00013fd6
+ 00be1c40 bytes 00013fd6
- 00bde308 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00bde308 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bde308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00be1c44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb0:8"]]
+ 00be1c44 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00be1c44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bde308 bytes 9f2200f9
+ 00be1c44 bytes 9f5a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c8f001dd1aecc5eef39d0e6d18efa76"></a>

### [`00bde31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md) → [`00be1c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1c58.md) _ZN8firebase4auth11tokenresult14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be1c98",
      "incomplete_value": true,
      "site": "00be1c98",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde35c",
      "incomplete_value": true,
      "site": "00bde35c",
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
            "const:40:8"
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
      "definition_site": "00be1c74",
      "incomplete_value": true,
      "site": "00be1c74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bde338",
      "incomplete_value": true,
      "site": "00bde338",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00be1c7c",
      "incomplete_value": false,
      "site": "00be1c90",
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
            "const:f4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde340",
      "incomplete_value": false,
      "site": "00bde354",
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
            "const:237:8"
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
      "00be1c6c",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1c7c",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be1c98",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1c6c",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1c7c",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be1c98",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde354) · [`00bde35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde35c) · [`00bde328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde328)
- 新版 [`00be1c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1c58.md#insn-00be1c90) · [`00be1c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1c58.md#insn-00be1c98) · [`00be1c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1c58.md#insn-00be1c64)

~~~diff
- 00bde354 ["INT_ADD", "register:40f0:8", ["const:bde354:8", "const:4:8"]]
- 00bde354 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1c90 ["INT_ADD", "register:40f0:8", ["const:be1c90:8", "const:4:8"]]
+ 00be1c90 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde354 bytes bbf70194
+ 00be1c90 bytes b4f70194
- 00bde35c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00bde35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1c98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb0:8"]]
+ 00be1c98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde35c bytes 802200f9
+ 00be1c98 bytes 805a07f9
- 00bde328 ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be1c64 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bde328 bytes 542a00d0
+ 00be1c64 bytes b42b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f091ea710ef8d931f20b3415b5c23c01"></a>

### [`00bde3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md) → [`00be1d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d04.md) _ZN8firebase4auth11tokenresult13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bde408"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be1d44"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bde3e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bde3dc",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bde3e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1d48"
      ]
    ],
    [
      "unmatched:00bde3ec",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be1d18",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1d20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1d48"
      ]
    ],
    [
      "00be1d28",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde3e4) · [`00bde400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde400) · [`00bde408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde408)
- 新版 [`00be1d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d04.md#insn-00be1d3c)

~~~diff
- 00bde3e4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bde3e4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bde3e4 bytes 410100b5
- 00bde400 ["INT_ADD", "register:40f0:8", ["const:bde400:8", "const:4:8"]]
- 00bde400 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1d3c ["INT_ADD", "register:40f0:8", ["const:be1d3c:8", "const:4:8"]]
+ 00be1d3c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde400 bytes 90f70194
+ 00be1d3c bytes 89f70194
- 00bde408 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00bde408 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde408 bytes 802200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b74a302391a66c10486a90d6f879bb0"></a>

### [`00bde438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md) → [`00be1d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d74.md) _ZN8firebase4auth11tokenresult10GetFieldIdENS1_5FieldE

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
      "definition_site": "00be1d90",
      "incomplete_value": false,
      "site": "00be1d94",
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
      "definition_site": "00bde454",
      "incomplete_value": false,
      "site": "00bde458",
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
      "definition_site": "00be1da0",
      "incomplete_value": true,
      "site": "00be1dac",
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
      "definition_site": "00bde464",
      "incomplete_value": true,
      "site": "00bde470",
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
      "00be1d90",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00be1da0",
      "DATA",
      [
        "storage",
        "01128058",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be1d90",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00be1da0",
      "DATA",
      [
        "storage",
        "01156ec8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde458) · [`00bde450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde450) · [`00bde454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde454)
- 新版 [`00be1d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d74.md#insn-00be1d94) · [`00be1d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d74.md#insn-00be1d8c) · [`00be1d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1d74.md#insn-00be1d90)

~~~diff
- 00bde458 ["INT_ADD", "register:40f0:8", ["const:bde458:8", "const:4:8"]]
- 00bde458 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be1d94 ["INT_ADD", "register:40f0:8", ["const:be1d94:8", "const:4:8"]]
+ 00be1d94 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bde458 bytes b6f70194
+ 00be1d94 bytes aff70194
- 00bde450 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00be1d8c ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bde450 bytes 40b6fff0
+ 00be1d8c bytes 40b6ffb0
- 00bde454 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bde454 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde454 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde454 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be1d90 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00be1d90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be1d90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be1d90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde454 bytes 003c1691
+ 00be1d90 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (76)

[一覧の目次](README.md)

<a id="compare-45acb24c060e0754cbb33a5b940515aa"></a>

### [`00bd47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md) → [`00bd810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd810c.md) _ZN8firebase4auth18firebase_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bd8138",
      "incomplete_value": true,
      "site": "00bd8138",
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
            "const:bd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd47fc",
      "incomplete_value": true,
      "site": "00bd47fc",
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
            "const:d68:8"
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
      "definition_site": "00bd8120",
      "incomplete_value": true,
      "site": "00bd8120",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd47e4",
      "incomplete_value": true,
      "site": "00bd47e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd812c",
      "incomplete_value": false,
      "site": "00bd8130",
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
            "const:989:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd47f0",
      "incomplete_value": false,
      "site": "00bd47f4",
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
            "const:d2a:8"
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
      "00bd811c",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd812c",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd8138",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd811c",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd812c",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ],
    [
      "00bd8138",
      "WRITE",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd47f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47f4) · [`00bd47fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47fc) · [`00bd47dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47dc)
- 新版 [`00bd8130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd810c.md#insn-00bd8130) · [`00bd8138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd810c.md#insn-00bd8138) · [`00bd8118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd810c.md#insn-00bd8118)

~~~diff
- 00bd47f4 ["INT_ADD", "register:40f0:8", ["const:bd47f4:8", "const:4:8"]]
- 00bd47f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd8130 ["INT_ADD", "register:40f0:8", ["const:bd8130:8", "const:4:8"]]
+ 00bd8130 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd47f4 bytes 931e0294
+ 00bd8130 bytes 8c1e0294
- 00bd47fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00bd47fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8138 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd8:8"]]
+ 00bd8138 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd47fc bytes 60b606f9
+ 00bd8138 bytes 60ee05f9
- 00bd47dc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd8118 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd47dc bytes 932a00f0
+ 00bd8118 bytes f32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e29724b9b2d3dd8bf8ed6a99e23e8fb8"></a>

### [`00bd4810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md) → [`00bd814c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd814c.md) _ZN8firebase4auth18firebase_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bd8178",
      "incomplete_value": true,
      "site": "00bd8178",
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
            "const:bd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd483c",
      "incomplete_value": true,
      "site": "00bd483c",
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
            "const:d68:8"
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
      "definition_site": "00bd8160",
      "incomplete_value": true,
      "site": "00bd8160",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd4824",
      "incomplete_value": true,
      "site": "00bd4824",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8168",
      "incomplete_value": false,
      "site": "00bd8170",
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
            "const:989:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd482c",
      "incomplete_value": false,
      "site": "00bd4834",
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
            "const:d2a:8"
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
      "00bd815c",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8168",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd8178",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd815c",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8168",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ],
    [
      "00bd8178",
      "WRITE",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd4834) · [`00bd483c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd483c) · [`00bd481c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd481c)
- 新版 [`00bd8170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd814c.md#insn-00bd8170) · [`00bd8178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd814c.md#insn-00bd8178) · [`00bd8158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd814c.md#insn-00bd8158)

~~~diff
- 00bd4834 ["INT_ADD", "register:40f0:8", ["const:bd4834:8", "const:4:8"]]
- 00bd4834 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd8170 ["INT_ADD", "register:40f0:8", ["const:bd8170:8", "const:4:8"]]
+ 00bd8170 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4834 bytes 831e0294
+ 00bd8170 bytes 7c1e0294
- 00bd483c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00bd483c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8178 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd8:8"]]
+ 00bd8178 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd483c bytes 60b606f9
+ 00bd8178 bytes 60ee05f9
- 00bd481c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd8158 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd481c bytes 932a00f0
+ 00bd8158 bytes f32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d042b8de13064a86961cdd98a1d7a339"></a>

### [`00bd4850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md) → [`00bd818c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd818c.md) _ZN8firebase4auth18firebase_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd4880"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd81bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd81a0",
      "incomplete_value": true,
      "site": "00bd81a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd4864",
      "incomplete_value": true,
      "site": "00bd4864",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd819c",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd4884"
      ]
    ],
    [
      "unmatched:00bd4870",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd819c",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd81c0"
      ]
    ],
    [
      "00bd81ac",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4878) · [`00bd4880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4880) · [`00bd4890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4890)

~~~diff
- 00bd4878 ["INT_ADD", "register:40f0:8", ["const:bd4878:8", "const:4:8"]]
- 00bd4878 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4878 bytes 721e0294
- 00bd4880 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00bd4880 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4880 bytes 60b606f9
- 00bd4890 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd4890 ["RETURN", null, ["register:0:8"]]
- 00bd4890 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebfac3987573fffa9a757ebae0b9904f"></a>

### [`00bd4894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md) → [`00bd81d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd81d0.md) _ZN8firebase4auth18firebase_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8200",
      "incomplete_value": true,
      "site": "00bd8200",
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
            "const:bd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd48c4",
      "incomplete_value": true,
      "site": "00bd48c4",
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
            "const:d68:8"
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
      "definition_site": "00bd81e4",
      "incomplete_value": true,
      "site": "00bd81e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd48a8",
      "incomplete_value": true,
      "site": "00bd48a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd81ec",
      "incomplete_value": false,
      "site": "00bd81f8",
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
            "const:989:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd48b0",
      "incomplete_value": false,
      "site": "00bd48bc",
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
            "const:d2a:8"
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
      "00bd81e0",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81ec",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd8200",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd81e0",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81ec",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ],
    [
      "00bd8200",
      "WRITE",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd48bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48bc) · [`00bd48c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48c4) · [`00bd48a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48a0)
- 新版 [`00bd81f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd81d0.md#insn-00bd81f8) · [`00bd8200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd81d0.md#insn-00bd8200) · [`00bd81dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd81d0.md#insn-00bd81dc)

~~~diff
- 00bd48bc ["INT_ADD", "register:40f0:8", ["const:bd48bc:8", "const:4:8"]]
- 00bd48bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd81f8 ["INT_ADD", "register:40f0:8", ["const:bd81f8:8", "const:4:8"]]
+ 00bd81f8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd48bc bytes 611e0294
+ 00bd81f8 bytes 5a1e0294
- 00bd48c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00bd48c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8200 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd8:8"]]
+ 00bd8200 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd48c4 bytes 60b606f9
+ 00bd8200 bytes 60ee05f9
- 00bd48a0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd81dc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd48a0 bytes 932a00f0
+ 00bd81dc bytes f32b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d2a60611d6b6caef1573f7321b5fb55"></a>

### [`00bd48e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md) → [`00bd8220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8220.md) _ZN8firebase4auth18firebase_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_return_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd8278",
      "incomplete_value": true,
      "site": "00bd8278",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd493c",
      "incomplete_value": true,
      "site": "00bd493c",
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
            "const:d70:8"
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
      "definition_site": "00bd8254",
      "incomplete_value": true,
      "site": "00bd8260",
      "value": [
        "LOAD",
        "8",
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
                "const:bd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4918",
      "incomplete_value": true,
      "site": "00bd4924",
      "value": [
        "LOAD",
        "8",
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
                "const:d68:8"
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
      "site": "00bd494c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd8234",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8240",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd4940"
      ]
    ],
    [
      "00bd8254",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8234",
      "READ",
      [
        "storage",
        "01156be0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8240",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd827c"
      ]
    ],
    [
      "00bd8254",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd4924) · [`00bd493c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd493c) · [`00bd494c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd494c)
- 新版 [`00bd8260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8220.md#insn-00bd8260) · [`00bd8278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8220.md#insn-00bd8278)

~~~diff
- 00bd4924 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4924 ["INT_ADD", "register:40f0:8", ["const:bd4924:8", "const:4:8"]]
- 00bd4924 ["CALLIND", null, ["register:0:8"]]
+ 00bd8260 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8260 ["INT_ADD", "register:40f0:8", ["const:bd8260:8", "const:4:8"]]
+ 00bd8260 ["CALLIND", null, ["register:0:8"]]
- 00bd4924 bytes 00013fd6
+ 00bd8260 bytes 00013fd6
- 00bd493c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd493c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d70:8"]]
- 00bd493c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd8278 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd8278 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:be0:8"]]
+ 00bd8278 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd493c bytes a0c23539
+ 00bd8278 bytes a0822f39
- 00bd494c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd494c ["RETURN", null, ["register:0:8"]]
- 00bd494c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6335cc750a52c6eaa964955b4d053052"></a>

### [`00bd4950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md) → [`00bd828c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd828c.md) _ZN8firebase4auth18firebase_exception12ReleaseClassEP7_JNIEnv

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
      "site": "00bd4950"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4954"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4954"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4950",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd4954",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd4958",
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
      "00bd828c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd8290",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd8294",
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

- 旧版 [`00bd4950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd4950) · [`00bd4954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd4954) · [`00bd4958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd4958)

~~~diff
- 00bd4950 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd4950 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd4950 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd4950 bytes f50f1df8
- 00bd4954 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd4954 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd4954 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd4954 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd4954 bytes f44f01a9
- 00bd4958 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd4958 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd4958 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd4958 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd4958 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36fd5c75c859f6289cea15f28206ef64"></a>

### [`00bd49c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md) → [`00bd82fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd82fc.md) _ZN8firebase4auth18firebase_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd4a00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd833c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd49dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd49d4",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd49dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd8340"
      ]
    ],
    [
      "unmatched:00bd49e4",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd8310",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8318",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd8340"
      ]
    ],
    [
      "00bd8320",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd49dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd49dc) · [`00bd49f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd49f8) · [`00bd4a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd4a00)
- 新版 [`00bd8334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd82fc.md#insn-00bd8334)

~~~diff
- 00bd49dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd49dc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd49dc bytes 410100b5
- 00bd49f8 ["INT_ADD", "register:40f0:8", ["const:bd49f8:8", "const:4:8"]]
- 00bd49f8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd8334 ["INT_ADD", "register:40f0:8", ["const:bd8334:8", "const:4:8"]]
+ 00bd8334 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd49f8 bytes 121e0294
+ 00bd8334 bytes 0b1e0294
- 00bd4a00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00bd4a00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4a00 bytes 80b606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-910e29b44f20b26c0c2bb70bf4f2c772"></a>

### [`00bd4a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md) → [`00bd836c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd836c.md) _ZN8firebase4auth18firebase_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd8388",
      "incomplete_value": false,
      "site": "00bd838c",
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
      "definition_site": "00bd4a4c",
      "incomplete_value": false,
      "site": "00bd4a50",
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
      "definition_site": "00bd8398",
      "incomplete_value": true,
      "site": "00bd83a4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd4a5c",
      "incomplete_value": true,
      "site": "00bd4a68",
      "value": [
        "LOAD",
        "8",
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
      "00bd8388",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd8398",
      "DATA",
      [
        "storage",
        "01127d78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8388",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bd8398",
      "DATA",
      [
        "storage",
        "01156be8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a50) · [`00bd4a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a48) · [`00bd4a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a4c)
- 新版 [`00bd838c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd836c.md#insn-00bd838c) · [`00bd8384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd836c.md#insn-00bd8384) · [`00bd8388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd836c.md#insn-00bd8388)

~~~diff
- 00bd4a50 ["INT_ADD", "register:40f0:8", ["const:bd4a50:8", "const:4:8"]]
- 00bd4a50 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd838c ["INT_ADD", "register:40f0:8", ["const:bd838c:8", "const:4:8"]]
+ 00bd838c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd4a50 bytes 381e0294
+ 00bd838c bytes 311e0294
- 00bd4a48 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bd8384 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd4a48 bytes a0b6ff90
+ 00bd8384 bytes 80b6ffb0
- 00bd4a4c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd4a4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4a4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4a4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8388 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bd8388 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8388 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8388 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4a4c bytes 00600f91
+ 00bd8388 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1cc86b763388f200c00a22c30ff1b0c"></a>

### [`00bd4a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md) → [`00bd83a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd83a8.md) _ZN8firebase4auth18firebase_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd4aac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd83e8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4a88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4a80",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd4a88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd83ec"
      ]
    ],
    [
      "unmatched:00bd4a90",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd83bc",
      "READ",
      [
        "storage",
        "01156bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd83c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd83ec"
      ]
    ],
    [
      "00bd83cc",
      "PARAM",
      [
        "storage",
        "002a3989",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4a88) · [`00bd4aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4aa4) · [`00bd4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4aac)
- 新版 [`00bd83e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd83a8.md#insn-00bd83e0)

~~~diff
- 00bd4a88 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd4a88 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd4a88 bytes 410100b5
- 00bd4aa4 ["INT_ADD", "register:40f0:8", ["const:bd4aa4:8", "const:4:8"]]
- 00bd4aa4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd83e0 ["INT_ADD", "register:40f0:8", ["const:bd83e0:8", "const:4:8"]]
+ 00bd83e0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd4aa4 bytes e71d0294
+ 00bd83e0 bytes e01d0294
- 00bd4aac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00bd4aac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4aac bytes 80b606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8985acf1ccd54c711028025f687505d5"></a>

### [`00bd4adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md) → [`00bd8418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8418.md) _ZN8firebase4auth18firebase_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd8434",
      "incomplete_value": false,
      "site": "00bd8438",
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
      "definition_site": "00bd4af8",
      "incomplete_value": false,
      "site": "00bd4afc",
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
      "definition_site": "00bd8444",
      "incomplete_value": true,
      "site": "00bd8450",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd4b08",
      "incomplete_value": true,
      "site": "00bd4b14",
      "value": [
        "LOAD",
        "8",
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
      "00bd8434",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd8444",
      "DATA",
      [
        "storage",
        "01127d80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8434",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bd8444",
      "DATA",
      [
        "storage",
        "01156bf0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4afc) · [`00bd4af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4af4) · [`00bd4af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4af8)
- 新版 [`00bd8438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8418.md#insn-00bd8438) · [`00bd8430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8418.md#insn-00bd8430) · [`00bd8434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8418.md#insn-00bd8434)

~~~diff
- 00bd4afc ["INT_ADD", "register:40f0:8", ["const:bd4afc:8", "const:4:8"]]
- 00bd4afc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bd8438 ["INT_ADD", "register:40f0:8", ["const:bd8438:8", "const:4:8"]]
+ 00bd8438 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd4afc bytes 0d1e0294
+ 00bd8438 bytes 061e0294
- 00bd4af4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bd8430 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd4af4 bytes a0b6ffb0
+ 00bd8430 bytes 80b6ffd0
- 00bd4af8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd4af8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4af8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4af8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8434 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bd8434 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8434 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8434 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4af8 bytes 003c1691
+ 00bd8434 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a98309784498804b9bcbfe82e33bbae7"></a>

### [`00bd4b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md) → [`00bd8454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8454.md) _ZN8firebase4auth20CacheCommonMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5efc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efc0.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 1件 [`00c628e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c628e0.md) · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 12.54% / 新版 12.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 27件, `unresolved_call_alignment` 26件, `unresolved_store_alignment` 14件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4b5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4bb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd4c64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd4b30",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd4b38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd84a0"
      ]
    ],
    [
      "unmatched:00bd4b40",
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
      "00bd846c",
      "READ",
      [
        "storage",
        "01156b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8474",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd84a0"
      ]
    ],
    [
      "00bd847c",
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

- 旧版 [`00bd4b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4b38) · [`00bd4b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4b5c) · [`00bd4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4bb4)

~~~diff
- 00bd4b38 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd4b38 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd4b38 bytes 610100b5
- 00bd4b5c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ce8:8"]]
- 00bd4b5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4b5c bytes a07606f9
- 00bd4bb4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b88:8"]]
- 00bd4bb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4bb4 bytes a0c605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4869574892203b0a74c86ebe7a37f19d"></a>

### [`00bd5074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md) → [`00bd89b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd89b0.md) _ZN8firebase4auth20ReleaseCommonClassesEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efd0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c628f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c628f0.md) · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 13.61% / 新版 13.61%

CFGの説明率　旧版 8.08% / 新版 7.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_branch_alignment` 26件, `unresolved_call_alignment` 41件, `unresolved_store_alignment` 27件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd8a84",
      "incomplete_value": true,
      "site": "00bd8a84",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd50b0",
      "incomplete_value": true,
      "site": "00bd50b0",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd50d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5148"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd89c4",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd5090",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd8d54"
      ]
    ],
    [
      "00bd8a6c",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd89c4",
      "READ",
      [
        "storage",
        "011569f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd89cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd8a10"
      ]
    ],
    [
      "00bd89d4",
      "READ",
      [
        "storage",
        "01156a00",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd50b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd50b0) · [`00bd50d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd50d0) · [`00bd5148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd5148)
- 新版 [`00bd8a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd89b0.md#insn-00bd8a84)

~~~diff
- 00bd50b0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd50b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd50b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b90:8"]]
- 00bd50b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd8a84 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd8a84 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd8a84 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a60:8"]]
+ 00bd8a84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd50b0 bytes bf422e39
+ 00bd8a84 bytes bf822939
- 00bd50d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd50d0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd50d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd50d0 bytes 9fc605f9
- 00bd5148 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd5148 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd5148 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bf0:8"]]
- 00bd5148 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd5148 bytes bfc22f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f43ccb473ad715d8aecd799c03aafec5"></a>

### [`00bd550c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md) → [`00bd8e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd8/00bd8e48.md) _ZN8firebase4auth22ErrorCodeFromExceptionEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0b0.md) · 呼出先 10件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c629d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629d0.md) · 呼出先 10件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.72% / 新版 74.72%

CFGの説明率　旧版 62.50% / 新版 70.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 30件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5520"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5520"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5524"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd5520",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5524",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5538",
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
      "00bd8e5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd8e60",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd8e74",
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

- 旧版 [`00bd5520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd5520) · [`00bd5524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd5524) · [`00bd5538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd5538)

~~~diff
- 00bd5520 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd5520 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd5520 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1c0:8"]]
- 00bd5520 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5520 bytes f44f1ca9
- 00bd5524 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd5524 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd5524 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1d0:8"]]
- 00bd5524 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5524 bytes fd7b1da9
- 00bd5538 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bd5538 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffa0:8"]]
- 00bd5538 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bd5538 bytes a8031af8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b8d49bb094912db38f58571d4abe944"></a>

### [`00bd598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md) → [`00bd92c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd92c8.md) _ZN8firebase4auth30CheckAndClearJniAuthExceptionsEP7_JNIEnvPNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f040.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c280.md) [`00c5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0b0.md)
- 新版 呼出元 1件 [`00c62960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62960.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fba0.md) [`00c629d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629d0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 75.00% / 新版 69.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd59c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59c0) · [`00bd59d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59d8) · [`00bd59e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59e4)
- 新版 [`00bd92fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd92c8.md#insn-00bd92fc) · [`00bd9314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd92c8.md#insn-00bd9314) · [`00bd9320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd92c8.md#insn-00bd9320)

~~~diff
- 00bd59c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd59c0 ["INT_ADD", "register:40f0:8", ["const:bd59c0:8", "const:4:8"]]
- 00bd59c0 ["CALLIND", null, ["register:0:8"]]
+ 00bd92fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd92fc ["INT_ADD", "register:40f0:8", ["const:bd92fc:8", "const:4:8"]]
+ 00bd92fc ["CALLIND", null, ["register:0:8"]]
- 00bd59c0 bytes 00013fd6
+ 00bd92fc bytes 00013fd6
- 00bd59d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd59d8 ["INT_ADD", "register:40f0:8", ["const:bd59d8:8", "const:4:8"]]
- 00bd59d8 ["CALLIND", null, ["register:0:8"]]
+ 00bd9314 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd9314 ["INT_ADD", "register:40f0:8", ["const:bd9314:8", "const:4:8"]]
+ 00bd9314 ["CALLIND", null, ["register:0:8"]]
- 00bd59d8 bytes 00013fd6
+ 00bd9314 bytes 00013fd6
- 00bd59e4 ["INT_ADD", "register:40f0:8", ["const:bd59e4:8", "const:4:8"]]
- 00bd59e4 ["CALL", null, ["callee:00c629d0:8"]]
+ 00bd9320 ["INT_ADD", "register:40f0:8", ["const:bd9320:8", "const:4:8"]]
+ 00bd9320 ["CALL", null, ["callee:00c629d0:8"]]
- 00bd59e4 bytes b3250294
+ 00bd9320 bytes ac250294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-211f14184b705eae87c4ac140ebd8a69"></a>

### [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) → [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) _ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 11件 [`00bcf3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf3dc.md) [`00bcfba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfba4.md) [`00bcfe14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfe14.md) [`00bcffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md) [`00bd022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md) · 呼出先 11件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5bd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd60.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md)
- 新版 呼出元 11件 [`00bd2d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd2/00bd2d18.md) [`00bd34e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd3/00bd34e0.md) [`00bd3750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd3/00bd3750.md) [`00bd38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd3/00bd38dc.md) [`00bd3b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd3/00bd3b68.md) · 呼出先 11件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f640.md) [`00c5f680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f680.md) [`00c5f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.58% / 新版 85.58%

CFGの説明率　旧版 31.58% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 11件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5b44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5b44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5b48"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd5b44",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5b48",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5b4c",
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
      "00bd9480",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bd9484",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bd9488",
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

- 旧版 [`00bd5b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5b44) · [`00bd5b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5b48) · [`00bd5b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5b4c)

~~~diff
- 00bd5b44 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bd5b44 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bd5b44 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 00bd5b44 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5b44 bytes fa670ba9
- 00bd5b48 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bd5b48 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bd5b48 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 00bd5b48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5b48 bytes f85f0ca9
- 00bd5b4c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bd5b4c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bd5b4c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 00bd5b4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5b4c bytes f6570da9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b19ce52bee9fbbac3721ce805c89aaf"></a>

### [`00bd5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md) → [`00bd9644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9644.md) _ZN8firebase4auth22ReadAdditionalUserInfoEP7_JNIEnvP8_jobjectPNS0_18AdditionalUserInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0c0.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c629e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629e0.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f640.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 84.62% / 新版 73.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bd5d40",
      "incomplete_value": true,
      "site": "00bd5d4c",
      "value": [
        "LOAD",
        "8",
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
                "const:bc8:8"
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
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5ef8"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bd9834"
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
      "unmatched:00bd5d40",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9698",
      "READ",
      [
        "storage",
        "01127bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96b4",
      "READ",
      [
        "storage",
        "01127bd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd967c",
      "READ",
      [
        "storage",
        "01156a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9698",
      "READ",
      [
        "storage",
        "01156a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96b4",
      "READ",
      [
        "storage",
        "01156a48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md#insn-00bd5d4c) · [`00bd5ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md#insn-00bd5ef8)
- 新版 [`00bd9688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9644.md#insn-00bd9688) · [`00bd9834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9644.md#insn-00bd9834)

~~~diff
- 00bd5d4c ["INT_ADD", "register:40f0:8", ["const:bd5d4c:8", "const:4:8"]]
- 00bd5d4c ["CALL", null, ["callee:00499dd4:8"]]
+ 00bd9688 ["INT_ADD", "register:40f0:8", ["const:bd9688:8", "const:4:8"]]
+ 00bd9688 ["CALL", null, ["callee:00499dd4:8"]]
- 00bd5d4c bytes 9607e397
+ 00bd9688 bytes d301e397
- 00bd5ef8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd5ef8 ["RETURN", null, ["register:0:8"]]
- 00bd5ef8 bytes c0035fd6
+ 00bd9834 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bd9834 ["RETURN", null, ["register:0:8"]]
+ 00bd9834 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e66c5fa6704b079c02a6a0f412e9996"></a>

### [`00bd5f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md) → [`00bd988c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd988c.md) _ZN8firebase4auth22ReadUserFromAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_4UserEEEbPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bcf7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf7f0.md) [`00be1518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd60.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 2件 [`00bd312c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd3/00bd312c.md) [`00be4e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4e54.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f680.md) [`00c5f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6a0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 87.14% / 新版 87.14%

CFGの説明率　旧版 7.69% / 新版 5.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5f60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5f60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd5f64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd5f60",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5f64",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd5f80",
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
      "00bd989c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd98a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd98bc",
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

- 旧版 [`00bd5f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md#insn-00bd5f60) · [`00bd5f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md#insn-00bd5f64) · [`00bd5f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md#insn-00bd5f80)

~~~diff
- 00bd5f60 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd5f60 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd5f60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 00bd5f60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5f60 bytes f44f0ea9
- 00bd5f64 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd5f64 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd5f64 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00bd5f64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd5f64 bytes fd7b0fa9
- 00bd5f80 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bd5f80 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffb8:8"]]
- 00bd5f80 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bd5f80 bytes a8831bf8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65a49ca3ab264a2ec7b87e94ddb7945d"></a>

### [`00bd607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md) → [`00bd99b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd99b8.md) _ZN8firebase4auth18AdditionalUserInfoaSEOS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0a0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00c629c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629c0.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md) [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 31.25% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 5件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd60a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6150"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6158"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd615c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9aac"
      ]
    ]
  ],
  "added": [
    [
      "00bd9a98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9aac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd60a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd60a8) · [`00bd6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd6150) · [`00bd6158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd6158)

~~~diff
- 00bd60a8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd60a8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd60a8 ["COPY", "tmp:2:8", ["register:4040:8"]]
- 00bd60a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd60a8 bytes 1f010039
- 00bd6150 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bd6150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bd6150 bytes c90200f9
- 00bd6158 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:8:8"]]
- 00bd6158 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00bd6158 bytes ca0600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c48e46057649583250b0420bd43ff5eb"></a>

### [`00bd6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md) → [`00bd9ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9ad0.md) _ZN8firebase4auth10credential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "site": "00bd61c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9afc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd9ae4",
      "incomplete_value": true,
      "site": "00bd9ae4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd61a8",
      "incomplete_value": true,
      "site": "00bd61a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd9ae0",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd61b4",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd61b8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd9ae0",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9af0",
      "PARAM",
      [
        "storage",
        "002baa37",
        null,
        "string"
      ]
    ],
    [
      "00bd9af4",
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

- 旧版 [`00bd61a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61a8) · [`00bd61b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61b8) · [`00bd61c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61c0)
- 新版 [`00bd9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9ad0.md#insn-00bd9ae4)

~~~diff
- 00bd61a8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd61a8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd9ae4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9ae4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd61a8 bytes e80000b5
+ 00bd9ae4 bytes e80000b5
- 00bd61b8 ["INT_ADD", "register:40f0:8", ["const:bd61b8:8", "const:4:8"]]
- 00bd61b8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd61b8 bytes 22180294
- 00bd61c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
- 00bd61c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd61c0 bytes 60c606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b1136af384148473ea5cb80f06f9daf"></a>

### [`00bd61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md) → [`00bd9b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b10.md) _ZN8firebase4auth10credential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd61d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd61d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd61d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd61d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd61d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd9b20",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9b10",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd9b14",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd9b20",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd61d4) · [`00bd61d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd61d8) · [`00bd61e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd61e8)
- 新版 [`00bd9b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b10.md#insn-00bd9b24)

~~~diff
- 00bd61d4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd61d4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd61d4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd61d4 bytes f30f1ef8
- 00bd61d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd61d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd61d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd61d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd61d8 bytes fd7b01a9
- 00bd61e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd61e8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd9b24 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9b24 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd61e8 bytes e80000b5
+ 00bd9b24 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71835b3e65387c68bf9921b4a7b39573"></a>

### [`00bd6214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md) → [`00bd9b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b50.md) _ZN8firebase4auth10credential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd6244"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9b80"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd9b64",
      "incomplete_value": true,
      "site": "00bd9b64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6228",
      "incomplete_value": true,
      "site": "00bd6228",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd9b60",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6234",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd623c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd9b60",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9b70",
      "PARAM",
      [
        "storage",
        "002baa37",
        null,
        "string"
      ]
    ],
    [
      "00bd9b78",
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

- 旧版 [`00bd6228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd6228) · [`00bd623c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd623c) · [`00bd6244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd6244)
- 新版 [`00bd9b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b50.md#insn-00bd9b64)

~~~diff
- 00bd6228 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6228 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd9b64 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9b64 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd6228 bytes 080100b5
+ 00bd9b64 bytes 080100b5
- 00bd623c ["INT_ADD", "register:40f0:8", ["const:bd623c:8", "const:4:8"]]
- 00bd623c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd623c bytes 01180294
- 00bd6244 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
- 00bd6244 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6244 bytes 60c606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51f98eb36d6c01e3eea51e78b631d39d"></a>

### [`00bd6258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md) → [`00bd9b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b94.md) _ZN8firebase4auth10credential10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00bd6288"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9bc4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd9ba8",
      "incomplete_value": true,
      "site": "00bd9ba8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd626c",
      "incomplete_value": true,
      "site": "00bd626c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd9ba4",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9ba8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd628c"
      ]
    ],
    [
      "unmatched:00bd6274",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd9ba4",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9ba8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9bc8"
      ]
    ],
    [
      "00bd9bb0",
      "PARAM",
      [
        "storage",
        "002baa37",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd626c) · [`00bd6280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd6280) · [`00bd6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd6288)
- 新版 [`00bd9ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b94.md#insn-00bd9ba8) · [`00bd9bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9b94.md#insn-00bd9bbc)

~~~diff
- 00bd626c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd626c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd9ba8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9ba8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd626c bytes 080100b5
+ 00bd9ba8 bytes 080100b5
- 00bd6280 ["INT_ADD", "register:40f0:8", ["const:bd6280:8", "const:4:8"]]
- 00bd6280 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd9bbc ["INT_ADD", "register:40f0:8", ["const:bd9bbc:8", "const:4:8"]]
+ 00bd9bbc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6280 bytes f0170294
+ 00bd9bbc bytes e9170294
- 00bd6288 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
- 00bd6288 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6288 bytes 60c606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af714b9f3d292e7acb407f640559709a"></a>

### [`00bd62a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md) → [`00bd9be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9be4.md) _ZN8firebase4auth10credential15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 62.96% / 新版 62.96%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd62a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd62ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd62ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd62a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd62ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd62b0",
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
      "00bd9be4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd9be8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd9bec",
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

- 旧版 [`00bd62a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd62a8) · [`00bd62ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd62ac) · [`00bd62b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd62b0)

~~~diff
- 00bd62a8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd62a8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd62a8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd62a8 bytes f50f1df8
- 00bd62ac ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd62ac ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd62ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd62ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd62ac bytes f44f01a9
- 00bd62b0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd62b0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd62b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd62b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd62b0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12b220395745eaf85a84e8ac02cdcd9a"></a>

### [`00bd6384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md) → [`00bd9cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9cc0.md) _ZN8firebase4auth10credential14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd63c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9d00"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd63a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6398",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd63a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9d04"
      ]
    ],
    [
      "unmatched:00bd63a8",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd9cd4",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9cdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9d04"
      ]
    ],
    [
      "00bd9ce4",
      "PARAM",
      [
        "storage",
        "002baa37",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd63a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd63a0) · [`00bd63bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd63bc) · [`00bd63c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd63c4)
- 新版 [`00bd9cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9cc0.md#insn-00bd9cf8)

~~~diff
- 00bd63a0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd63a0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd63a0 bytes 410100b5
- 00bd63bc ["INT_ADD", "register:40f0:8", ["const:bd63bc:8", "const:4:8"]]
- 00bd63bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd9cf8 ["INT_ADD", "register:40f0:8", ["const:bd9cf8:8", "const:4:8"]]
+ 00bd9cf8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd63bc bytes a1170294
+ 00bd9cf8 bytes 9a170294
- 00bd63c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
- 00bd63c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd63c4 bytes 80c606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9abc41ae93cbdc4298500ef52994d9ca"></a>

### [`00bd6430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md) → [`00bd9d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9d6c.md) _ZN8firebase4auth10credential13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd6430"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6430"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6434"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6430",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd6434",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd6444",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9d6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd9d70",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bd9d80",
      "READ",
      [
        "storage",
        "01156bf8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd6430) · [`00bd6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd6434) · [`00bd644c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd644c)

~~~diff
- 00bd6430 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd6430 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd6430 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd6430 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd6430 bytes f44fbea9
- 00bd6434 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd6434 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd6434 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd6434 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd6434 bytes fd7b01a9
- 00bd644c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd644c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd644c bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-486bbeae7c080cd76dc40064ed107347"></a>

### [`00bd64dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md) → [`00bd9e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9e18.md) _ZN8firebase4auth9emailcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_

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
      "site": "00bd6508"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9e44"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd9e2c",
      "incomplete_value": true,
      "site": "00bd9e2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd64f0",
      "incomplete_value": true,
      "site": "00bd64f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd9e28",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd64fc",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6500",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd9e28",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9e38",
      "PARAM",
      [
        "storage",
        "002ad059",
        null,
        "string"
      ]
    ],
    [
      "00bd9e3c",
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

- 旧版 [`00bd64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd64f0) · [`00bd6500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd6500) · [`00bd6508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd6508)
- 新版 [`00bd9e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9e18.md#insn-00bd9e2c)

~~~diff
- 00bd64f0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd64f0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd9e2c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9e2c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd64f0 bytes e80000b5
+ 00bd9e2c bytes e80000b5
- 00bd6500 ["INT_ADD", "register:40f0:8", ["const:bd6500:8", "const:4:8"]]
- 00bd6500 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6500 bytes 50170294
- 00bd6508 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00bd6508 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6508 bytes 60d606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9a46b9afe16bc83308a9a66efabf80a"></a>

### [`00bd651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md) → [`00bd9e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9e58.md) _ZN8firebase4auth9emailcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd6548"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9e84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd9e6c",
      "incomplete_value": true,
      "site": "00bd9e6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6530",
      "incomplete_value": true,
      "site": "00bd6530",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd9e68",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6538",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6540",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bd9e68",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9e74",
      "PARAM",
      [
        "storage",
        "002ad059",
        null,
        "string"
      ]
    ],
    [
      "00bd9e7c",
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

- 旧版 [`00bd6530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd6530) · [`00bd6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd6540) · [`00bd6548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd6548)
- 新版 [`00bd9e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9e58.md#insn-00bd9e6c)

~~~diff
- 00bd6530 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6530 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bd9e6c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bd9e6c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6530 bytes e80000b5
+ 00bd9e6c bytes e80000b5
- 00bd6540 ["INT_ADD", "register:40f0:8", ["const:bd6540:8", "const:4:8"]]
- 00bd6540 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6540 bytes 40170294
- 00bd6548 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00bd6548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6548 bytes 60d606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4df2c73b7e2b3bfdd5ab982058639146"></a>

### [`00bd65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md) → [`00bd9edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9edc.md) _ZN8firebase4auth9emailcred10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.47% / 新版 76.47%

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
      "site": "00bd65d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9f0c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd65b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd9eec",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd65b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9f10"
      ]
    ],
    [
      "unmatched:00bd65bc",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd9eec",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9ef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9f10"
      ]
    ],
    [
      "00bd9ef8",
      "PARAM",
      [
        "storage",
        "002ad059",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd65b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65b4) · [`00bd65c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65c8) · [`00bd65d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65d0)
- 新版 [`00bd9f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9edc.md#insn-00bd9f04)

~~~diff
- 00bd65b4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd65b4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd65b4 bytes 080100b5
- 00bd65c8 ["INT_ADD", "register:40f0:8", ["const:bd65c8:8", "const:4:8"]]
- 00bd65c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bd9f04 ["INT_ADD", "register:40f0:8", ["const:bd9f04:8", "const:4:8"]]
+ 00bd9f04 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd65c8 bytes 1e170294
+ 00bd9f04 bytes 17170294
- 00bd65d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00bd65d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd65d0 bytes 60d606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb3dfba90575e27dc20fb1ad5cdca837"></a>

### [`00bd665c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md) → [`00bd9f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9f98.md) _ZN8firebase4auth9emailcred12ReleaseClassEP7_JNIEnv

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
      "site": "00bd6698"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd66b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bd9fd4"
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
      "00bd9fac",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9fb8",
      "READ",
      [
        "storage",
        "01127db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9fc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd669c"
      ]
    ]
  ],
  "added": [
    [
      "00bd9fac",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9fb8",
      "READ",
      [
        "storage",
        "01156c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9fc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bd9fd8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd6674) · [`00bd6698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd6698) · [`00bd66a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd66a0)
- 新版 [`00bd9fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd9f98.md#insn-00bd9fb0)

~~~diff
- 00bd6674 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd6674 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bd9fb0 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bd9fb0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd6674 bytes 410200b4
+ 00bd9fb0 bytes 410200b4
- 00bd6698 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd6698 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd6698 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db0:8"]]
- 00bd6698 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd6698 bytes bfc23639
- 00bd66a0 ["INT_ADD", "register:40f0:8", ["const:bd66a0:8", "const:4:8"]]
- 00bd66a0 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd66a0 bytes fc160294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-148d5096417a5af38b8ac0a279598b72"></a>

### [`00bd66cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md) → [`00bda008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda008.md) _ZN8firebase4auth9emailcred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd670c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda048"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd66e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd66e0",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd66e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda04c"
      ]
    ],
    [
      "unmatched:00bd66f0",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda01c",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda024",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda04c"
      ]
    ],
    [
      "00bda02c",
      "PARAM",
      [
        "storage",
        "002ad059",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd66e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd66e8) · [`00bd6704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd6704) · [`00bd670c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd670c)
- 新版 [`00bda040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda008.md#insn-00bda040)

~~~diff
- 00bd66e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd66e8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd66e8 bytes 410100b5
- 00bd6704 ["INT_ADD", "register:40f0:8", ["const:bd6704:8", "const:4:8"]]
- 00bd6704 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda040 ["INT_ADD", "register:40f0:8", ["const:bda040:8", "const:4:8"]]
+ 00bda040 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6704 bytes cf160294
+ 00bda040 bytes c8160294
- 00bd670c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
- 00bd670c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd670c bytes 80d606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3f1113287708ca2b504de3bd21a6b68"></a>

### [`00bd6778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md) → [`00bda0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda0b4.md) _ZN8firebase4auth9emailcred13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_store_alignment

命令の説明率　旧版 60.71% / 新版 60.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd677c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd677c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bda0f4",
      "incomplete_value": true,
      "site": "00bda0f4",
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
      "definition_site": "00bd67b8",
      "incomplete_value": true,
      "site": "00bd67b8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd677c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd678c",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda0d8",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda0b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bda0c8",
      "READ",
      [
        "storage",
        "01156c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda0d8",
      "PARAM",
      [
        "storage",
        "002ad059",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd677c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd677c) · [`00bd67b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd67b0) · [`00bd67b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd67b8)
- 新版 [`00bda0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda0b4.md#insn-00bda0ec) · [`00bda0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda0b4.md#insn-00bda0f4)

~~~diff
- 00bd677c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd677c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd677c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd677c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd677c bytes fd7b01a9
- 00bd67b0 ["INT_ADD", "register:40f0:8", ["const:bd67b0:8", "const:4:8"]]
- 00bd67b0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda0ec ["INT_ADD", "register:40f0:8", ["const:bda0ec:8", "const:4:8"]]
+ 00bda0ec ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd67b0 bytes a4160294
+ 00bda0ec bytes 9d160294
- 00bd67b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
- 00bd67b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bda0f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
+ 00bda0f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd67b8 bytes 80d606f9
+ 00bda0f4 bytes 800e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-173244ea6a5fd67d96a45a7ede15b763"></a>

### [`00bd6824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md) → [`00bda160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda160.md) _ZN8firebase4auth12facebookcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 20.00% / 新版 33.33%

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
      "site": "00bd6850"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda18c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda174",
      "incomplete_value": true,
      "site": "00bda174",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6838",
      "incomplete_value": true,
      "site": "00bd6838",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda170",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6844",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6848",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bda170",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda180",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ],
    [
      "00bda184",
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

- 旧版 [`00bd6838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6838) · [`00bd6848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6848) · [`00bd6850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6850)
- 新版 [`00bda174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda160.md#insn-00bda174)

~~~diff
- 00bd6838 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6838 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bda174 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda174 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6838 bytes e80000b5
+ 00bda174 bytes e80000b5
- 00bd6848 ["INT_ADD", "register:40f0:8", ["const:bd6848:8", "const:4:8"]]
- 00bd6848 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6848 bytes 7e160294
- 00bd6850 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
- 00bd6850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6850 bytes 60e606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa6cf81bf786336f356ff63da7c46901"></a>

### [`00bd6864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md) → [`00bda1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1a0.md) _ZN8firebase4auth12facebookcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00bda1cc",
      "incomplete_value": true,
      "site": "00bda1cc",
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
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6890",
      "incomplete_value": true,
      "site": "00bd6890",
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
            "const:dc8:8"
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
      "definition_site": "00bda1b4",
      "incomplete_value": true,
      "site": "00bda1b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6878",
      "incomplete_value": true,
      "site": "00bd6878",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bda1bc",
      "incomplete_value": false,
      "site": "00bda1c4",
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
            "const:231:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6880",
      "incomplete_value": false,
      "site": "00bd6888",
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
      "00bda1b0",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda1bc",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bda1cc",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda1b0",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda1bc",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ],
    [
      "00bda1cc",
      "WRITE",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6888) · [`00bd6890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6890) · [`00bd6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6870)
- 新版 [`00bda1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1a0.md#insn-00bda1c4) · [`00bda1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1a0.md#insn-00bda1cc) · [`00bda1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1a0.md#insn-00bda1ac)

~~~diff
- 00bd6888 ["INT_ADD", "register:40f0:8", ["const:bd6888:8", "const:4:8"]]
- 00bd6888 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda1c4 ["INT_ADD", "register:40f0:8", ["const:bda1c4:8", "const:4:8"]]
+ 00bda1c4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6888 bytes 6e160294
+ 00bda1c4 bytes 67160294
- 00bd6890 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
- 00bd6890 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bda1cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
+ 00bda1cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6890 bytes 60e606f9
+ 00bda1cc bytes 601e06f9
- 00bd6870 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bda1ac ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd6870 bytes 932a00b0
+ 00bda1ac bytes f32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a307bf660dfb73f8002dda25a1a3ae18"></a>

### [`00bd68a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md) → [`00bda1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1e0.md) _ZN8firebase4auth12facebookcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd68d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda210"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda1f4",
      "incomplete_value": true,
      "site": "00bda1f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd68b8",
      "incomplete_value": true,
      "site": "00bd68b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda1f0",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd68c4",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd68cc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bda1f0",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda200",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ],
    [
      "00bda208",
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

- 旧版 [`00bd68cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md#insn-00bd68cc) · [`00bd68d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md#insn-00bd68d4)
- 新版 [`00bda208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda1e0.md#insn-00bda208)

~~~diff
- 00bd68cc ["INT_ADD", "register:40f0:8", ["const:bd68cc:8", "const:4:8"]]
- 00bd68cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd68cc bytes 5d160294
- 00bd68d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
- 00bd68d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd68d4 bytes 60e606f9
+ 00bda208 ["INT_ADD", "register:40f0:8", ["const:bda208:8", "const:4:8"]]
+ 00bda208 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda208 bytes 56160294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6770ad9ccd393faa5263075e929d0b4c"></a>

### [`00bd68e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md) → [`00bda224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda224.md) _ZN8firebase4auth12facebookcred10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00bd6918"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda254"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda238",
      "incomplete_value": true,
      "site": "00bda238",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd68fc",
      "incomplete_value": true,
      "site": "00bd68fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda234",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda238",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd691c"
      ]
    ],
    [
      "unmatched:00bd6904",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda234",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda238",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda258"
      ]
    ],
    [
      "00bda240",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd68fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd68fc) · [`00bd6910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd6910) · [`00bd6918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd6918)
- 新版 [`00bda238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda224.md#insn-00bda238) · [`00bda24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda224.md#insn-00bda24c)

~~~diff
- 00bd68fc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd68fc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bda238 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda238 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd68fc bytes 080100b5
+ 00bda238 bytes 080100b5
- 00bd6910 ["INT_ADD", "register:40f0:8", ["const:bd6910:8", "const:4:8"]]
- 00bd6910 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda24c ["INT_ADD", "register:40f0:8", ["const:bda24c:8", "const:4:8"]]
+ 00bda24c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6910 bytes 4c160294
+ 00bda24c bytes 45160294
- 00bd6918 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
- 00bd6918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6918 bytes 60e606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e14a4e70644d6e2c49af2871eee611e6"></a>

### [`00bd6938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md) → [`00bda274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda274.md) _ZN8firebase4auth12facebookcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 62.96% / 新版 62.96%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6938"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd693c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd693c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6938",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd693c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd6940",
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
      "00bda274",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bda278",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bda27c",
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

- 旧版 [`00bd6938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd6938) · [`00bd693c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd693c) · [`00bd6940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd6940)

~~~diff
- 00bd6938 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd6938 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd6938 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd6938 bytes f50f1df8
- 00bd693c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd693c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd693c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd693c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd693c bytes f44f01a9
- 00bd6940 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd6940 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd6940 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd6940 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd6940 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d0f0427876e60a9f810344a47395f8a"></a>

### [`00bd69a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md) → [`00bda2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda2e0.md) _ZN8firebase4auth12facebookcred12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 12.50% / 新版 16.67%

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
      "site": "00bd69e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6a00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda31c"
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
      "00bda2f4",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda2f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd6a04"
      ]
    ],
    [
      "00bda300",
      "READ",
      [
        "storage",
        "01127dd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bda2f4",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda2f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda340"
      ]
    ],
    [
      "00bda300",
      "READ",
      [
        "storage",
        "01156c40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd69bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd69bc) · [`00bd69e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd69e0) · [`00bd69e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd69e8)
- 新版 [`00bda2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda2e0.md#insn-00bda2f8)

~~~diff
- 00bd69bc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd69bc ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bda2f8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bda2f8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd69bc bytes 410200b4
+ 00bda2f8 bytes 410200b4
- 00bd69e0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd69e0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd69e0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dd0:8"]]
- 00bd69e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd69e0 bytes bf423739
- 00bd69e8 ["INT_ADD", "register:40f0:8", ["const:bd69e8:8", "const:4:8"]]
- 00bd69e8 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd69e8 bytes 2a160294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a39b7f0d56f781bd84bb920154f8e07"></a>

### [`00bd6a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md) → [`00bda350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda350.md) _ZN8firebase4auth12facebookcred14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd6a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda390"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6a30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6a28",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6a30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda394"
      ]
    ],
    [
      "unmatched:00bd6a38",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda364",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda36c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda394"
      ]
    ],
    [
      "00bda374",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a30) · [`00bd6a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a4c) · [`00bd6a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a54)
- 新版 [`00bda388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda350.md#insn-00bda388)

~~~diff
- 00bd6a30 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd6a30 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd6a30 bytes 410100b5
- 00bd6a4c ["INT_ADD", "register:40f0:8", ["const:bd6a4c:8", "const:4:8"]]
- 00bd6a4c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda388 ["INT_ADD", "register:40f0:8", ["const:bda388:8", "const:4:8"]]
+ 00bda388 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6a4c bytes fd150294
+ 00bda388 bytes f6150294
- 00bd6a54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
- 00bd6a54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6a54 bytes 80e606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dc20a15e86fdd3d99f953cd1c3b49b0"></a>

### [`00bd6a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md) → [`00bda3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3c0.md) _ZN8firebase4auth12facebookcred11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate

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
      "definition_site": "00bda3dc",
      "incomplete_value": false,
      "site": "00bda3e0",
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
      "definition_site": "00bd6aa0",
      "incomplete_value": false,
      "site": "00bd6aa4",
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
      "definition_site": "00bda3ec",
      "incomplete_value": true,
      "site": "00bda3f8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6ab0",
      "incomplete_value": true,
      "site": "00bd6abc",
      "value": [
        "LOAD",
        "8",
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
      "00bda3dc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6ab0",
      "DATA",
      [
        "storage",
        "01127dd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda3dc",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bda3ec",
      "DATA",
      [
        "storage",
        "01156c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6aa4) · [`00bd6a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6a9c) · [`00bd6aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6aa0)
- 新版 [`00bda3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3c0.md#insn-00bda3e0) · [`00bda3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3c0.md#insn-00bda3d8) · [`00bda3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3c0.md#insn-00bda3dc)

~~~diff
- 00bd6aa4 ["INT_ADD", "register:40f0:8", ["const:bd6aa4:8", "const:4:8"]]
- 00bd6aa4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bda3e0 ["INT_ADD", "register:40f0:8", ["const:bda3e0:8", "const:4:8"]]
+ 00bda3e0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd6aa4 bytes 23160294
+ 00bda3e0 bytes 1c160294
- 00bd6a9c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bda3d8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd6a9c bytes 80b6ffd0
+ 00bda3d8 bytes 60b6fff0
- 00bd6aa0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd6aa0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6aa0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6aa0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda3dc ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bda3dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda3dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda3dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6aa0 bytes 00600f91
+ 00bda3dc bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e568a87464ae59804a5e4a2b2519b523"></a>

### [`00bd6ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md) → [`00bda3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3fc.md) _ZN8firebase4auth12facebookcred13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd6b00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda43c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6adc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6ad4",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6adc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda440"
      ]
    ],
    [
      "unmatched:00bd6ae4",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda410",
      "READ",
      [
        "storage",
        "01156c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda418",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda440"
      ]
    ],
    [
      "00bda420",
      "PARAM",
      [
        "storage",
        "002be231",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6adc) · [`00bd6af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6af8) · [`00bd6b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6b00)
- 新版 [`00bda434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda3fc.md#insn-00bda434)

~~~diff
- 00bd6adc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd6adc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd6adc bytes 410100b5
- 00bd6af8 ["INT_ADD", "register:40f0:8", ["const:bd6af8:8", "const:4:8"]]
- 00bd6af8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda434 ["INT_ADD", "register:40f0:8", ["const:bda434:8", "const:4:8"]]
+ 00bda434 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6af8 bytes d2150294
+ 00bda434 bytes cb150294
- 00bd6b00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
- 00bd6b00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6b00 bytes 80e606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afd26aa7e7441cd91f223fe7fbb15019"></a>

### [`00bd6b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md) → [`00bda46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda46c.md) _ZN8firebase4auth12facebookcred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bda488",
      "incomplete_value": false,
      "site": "00bda48c",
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
      "definition_site": "00bd6b4c",
      "incomplete_value": false,
      "site": "00bd6b50",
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
      "definition_site": "00bda498",
      "incomplete_value": true,
      "site": "00bda4a4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6b5c",
      "incomplete_value": true,
      "site": "00bd6b68",
      "value": [
        "LOAD",
        "8",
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
      "00bda488",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bda498",
      "DATA",
      [
        "storage",
        "01127de0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bda488",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bda498",
      "DATA",
      [
        "storage",
        "01156c50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b50) · [`00bd6b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b48) · [`00bd6b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b4c)
- 新版 [`00bda48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda46c.md#insn-00bda48c) · [`00bda484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda46c.md#insn-00bda484) · [`00bda488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda46c.md#insn-00bda488)

~~~diff
- 00bd6b50 ["INT_ADD", "register:40f0:8", ["const:bd6b50:8", "const:4:8"]]
- 00bd6b50 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bda48c ["INT_ADD", "register:40f0:8", ["const:bda48c:8", "const:4:8"]]
+ 00bda48c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd6b50 bytes f8150294
+ 00bda48c bytes f1150294
- 00bd6b48 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bda484 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd6b48 bytes 80b6fff0
+ 00bda484 bytes 80b6ff90
- 00bd6b4c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd6b4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6b4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6b4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda488 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bda488 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda488 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda488 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6b4c bytes 003c1691
+ 00bda488 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6065156f61ac4404959f03283e341cdc"></a>

### [`00bd6b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md) → [`00bda4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4a8.md) _ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00bda4d4",
      "incomplete_value": true,
      "site": "00bda4d4",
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
            "const:c58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6b98",
      "incomplete_value": true,
      "site": "00bd6b98",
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
            "const:de8:8"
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
      "definition_site": "00bda4bc",
      "incomplete_value": true,
      "site": "00bda4bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6b80",
      "incomplete_value": true,
      "site": "00bd6b80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bda4c8",
      "incomplete_value": false,
      "site": "00bda4cc",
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
            "const:b17:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6b8c",
      "incomplete_value": false,
      "site": "00bd6b90",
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
            "const:e6c:8"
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
      "00bda4b8",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda4c8",
      "PARAM",
      [
        "storage",
        "002c1e6c",
        null,
        "string"
      ]
    ],
    [
      "00bda4d4",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda4b8",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda4c8",
      "PARAM",
      [
        "storage",
        "002c2b17",
        null,
        "string"
      ]
    ],
    [
      "00bda4d4",
      "WRITE",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b90) · [`00bd6b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b98) · [`00bd6b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b78)
- 新版 [`00bda4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4a8.md#insn-00bda4cc) · [`00bda4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4a8.md#insn-00bda4d4) · [`00bda4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4a8.md#insn-00bda4b4)

~~~diff
- 00bd6b90 ["INT_ADD", "register:40f0:8", ["const:bd6b90:8", "const:4:8"]]
- 00bd6b90 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda4cc ["INT_ADD", "register:40f0:8", ["const:bda4cc:8", "const:4:8"]]
+ 00bda4cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6b90 bytes ac150294
+ 00bda4cc bytes a5150294
- 00bd6b98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
- 00bd6b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bda4d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
+ 00bda4d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6b98 bytes 60f606f9
+ 00bda4d4 bytes 602e06f9
- 00bd6b78 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bda4b4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd6b78 bytes 932a00b0
+ 00bda4b4 bytes f32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-038ca41ecb4dfeb5289542523b5e3c9d"></a>

### [`00bd6bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md) → [`00bda4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4e8.md) _ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd6bd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda514"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda4fc",
      "incomplete_value": true,
      "site": "00bda4fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6bc0",
      "incomplete_value": true,
      "site": "00bd6bc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda4f8",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6bc8",
      "PARAM",
      [
        "storage",
        "002c1e6c",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6bd0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bda4f8",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda504",
      "PARAM",
      [
        "storage",
        "002c2b17",
        null,
        "string"
      ]
    ],
    [
      "00bda50c",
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

- 旧版 [`00bd6bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bc0) · [`00bd6bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bd0) · [`00bd6bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bd8)
- 新版 [`00bda4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda4e8.md#insn-00bda4fc)

~~~diff
- 00bd6bc0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6bc0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bda4fc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda4fc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6bc0 bytes e80000b5
+ 00bda4fc bytes e80000b5
- 00bd6bd0 ["INT_ADD", "register:40f0:8", ["const:bd6bd0:8", "const:4:8"]]
- 00bd6bd0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6bd0 bytes 9c150294
- 00bd6bd8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
- 00bd6bd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6bd8 bytes 60f606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-490881fef95b6444e986a4121b7a367e"></a>

### [`00bd6bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md) → [`00bda528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda528.md) _ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd6bec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6bf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6bf0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6bec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd6bf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bda538",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda528",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bda52c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bda538",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6bec) · [`00bd6bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6bf0) · [`00bd6c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6c00)
- 新版 [`00bda53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda528.md#insn-00bda53c)

~~~diff
- 00bd6bec ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd6bec ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd6bec ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd6bec bytes f30f1ef8
- 00bd6bf0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd6bf0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd6bf0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd6bf0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd6bf0 bytes fd7b01a9
- 00bd6c00 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6c00 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bda53c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda53c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd6c00 bytes 080100b5
+ 00bda53c bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b860b7a0266dd3d6484bda86020dae5a"></a>

### [`00bd6c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md) → [`00bda56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda56c.md) _ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00bd6c60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda59c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda580",
      "incomplete_value": true,
      "site": "00bda580",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6c44",
      "incomplete_value": true,
      "site": "00bd6c44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda57c",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6c4c",
      "PARAM",
      [
        "storage",
        "002c1e6c",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6c60",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda57c",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda588",
      "PARAM",
      [
        "storage",
        "002c2b17",
        null,
        "string"
      ]
    ],
    [
      "00bda59c",
      "WRITE",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c44) · [`00bd6c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c58) · [`00bd6c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c60)
- 新版 [`00bda580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda56c.md#insn-00bda580) · [`00bda594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda56c.md#insn-00bda594)

~~~diff
- 00bd6c44 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6c44 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bda580 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda580 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6c44 bytes 080100b5
+ 00bda580 bytes 080100b5
- 00bd6c58 ["INT_ADD", "register:40f0:8", ["const:bd6c58:8", "const:4:8"]]
- 00bd6c58 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda594 ["INT_ADD", "register:40f0:8", ["const:bda594:8", "const:4:8"]]
+ 00bda594 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6c58 bytes 7a150294
+ 00bda594 bytes 73150294
- 00bd6c60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
- 00bd6c60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6c60 bytes 60f606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6916275064ac7b1d6d8182e2bfe9ecf"></a>

### [`00bd6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md) → [`00bda5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda5bc.md) _ZN8firebase4auth10githubcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bda614",
      "incomplete_value": true,
      "site": "00bda614",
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
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6cd8",
      "incomplete_value": true,
      "site": "00bd6cd8",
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
            "const:df0:8"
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
      "definition_site": "00bda5f0",
      "incomplete_value": true,
      "site": "00bda5fc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6cb4",
      "incomplete_value": true,
      "site": "00bd6cc0",
      "value": [
        "LOAD",
        "8",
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
      "00bda5d0",
      "READ",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda5f0",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda614",
      "WRITE",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bda5d0",
      "READ",
      [
        "storage",
        "01156c60",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda5f0",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda614",
      "WRITE",
      [
        "storage",
        "01156c60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6cc0) · [`00bd6cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6cd8) · [`00bd6c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6c90)
- 新版 [`00bda5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda5bc.md#insn-00bda5fc) · [`00bda614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda5bc.md#insn-00bda614) · [`00bda5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda5bc.md#insn-00bda5cc)

~~~diff
- 00bd6cc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6cc0 ["INT_ADD", "register:40f0:8", ["const:bd6cc0:8", "const:4:8"]]
- 00bd6cc0 ["CALLIND", null, ["register:0:8"]]
+ 00bda5fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bda5fc ["INT_ADD", "register:40f0:8", ["const:bda5fc:8", "const:4:8"]]
+ 00bda5fc ["CALLIND", null, ["register:0:8"]]
- 00bd6cc0 bytes 00013fd6
+ 00bda5fc bytes 00013fd6
- 00bd6cd8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd6cd8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:df0:8"]]
- 00bd6cd8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bda614 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bda614 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c60:8"]]
+ 00bda614 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd6cd8 bytes a0c23739
+ 00bda614 bytes a0823139
- 00bd6c90 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bda5cc ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd6c90 bytes 952a00b0
+ 00bda5cc bytes f52b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ee9912f549a5c28cd3191f1af435aff"></a>

### [`00bd6cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md) → [`00bda628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda628.md) _ZN8firebase4auth10githubcred12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 11.11% / 新版 16.67%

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
      "site": "00bd6d28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6d48"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda664"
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
      "00bda63c",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda640",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd6d4c"
      ]
    ],
    [
      "00bda648",
      "READ",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bda63c",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda640",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda688"
      ]
    ],
    [
      "00bda648",
      "READ",
      [
        "storage",
        "01156c60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d04) · [`00bd6d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d28) · [`00bd6d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d30)
- 新版 [`00bda640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda628.md#insn-00bda640)

~~~diff
- 00bd6d04 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd6d04 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00bda640 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bda640 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd6d04 bytes 410200b4
+ 00bda640 bytes 410200b4
- 00bd6d28 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd6d28 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd6d28 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:df0:8"]]
- 00bd6d28 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd6d28 bytes bfc23739
- 00bd6d30 ["INT_ADD", "register:40f0:8", ["const:bd6d30:8", "const:4:8"]]
- 00bd6d30 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd6d30 bytes 58150294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e635a0feac61013d602faeb6f9ee52a"></a>

### [`00bd6d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md) → [`00bda698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda698.md) _ZN8firebase4auth10githubcred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd6d9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda6d8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd6d78"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd6d70",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6d78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda6dc"
      ]
    ],
    [
      "unmatched:00bd6d80",
      "PARAM",
      [
        "storage",
        "002c1e6c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda6ac",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda6b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda6dc"
      ]
    ],
    [
      "00bda6bc",
      "PARAM",
      [
        "storage",
        "002c2b17",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d78) · [`00bd6d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d94) · [`00bd6d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d9c)
- 新版 [`00bda6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda698.md#insn-00bda6d0)

~~~diff
- 00bd6d78 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd6d78 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd6d78 bytes 410100b5
- 00bd6d94 ["INT_ADD", "register:40f0:8", ["const:bd6d94:8", "const:4:8"]]
- 00bd6d94 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda6d0 ["INT_ADD", "register:40f0:8", ["const:bda6d0:8", "const:4:8"]]
+ 00bda6d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6d94 bytes 2b150294
+ 00bda6d0 bytes 24150294
- 00bd6d9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
- 00bd6d9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6d9c bytes 80f606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b83f873216ac3da747b6bdc527be9d8b"></a>

### [`00bd6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md) → [`00bda708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda708.md) _ZN8firebase4auth10githubcred11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bda724",
      "incomplete_value": false,
      "site": "00bda728",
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
      "definition_site": "00bd6de8",
      "incomplete_value": false,
      "site": "00bd6dec",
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
      "definition_site": "00bda734",
      "incomplete_value": true,
      "site": "00bda740",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6df8",
      "incomplete_value": true,
      "site": "00bd6e04",
      "value": [
        "LOAD",
        "8",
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
      "00bda724",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bda734",
      "DATA",
      [
        "storage",
        "01127df8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda724",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bda734",
      "DATA",
      [
        "storage",
        "01156c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6dec) · [`00bd6de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6de4) · [`00bd6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6de8)
- 新版 [`00bda728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda708.md#insn-00bda728) · [`00bda720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda708.md#insn-00bda720) · [`00bda724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda708.md#insn-00bda724)

~~~diff
- 00bd6dec ["INT_ADD", "register:40f0:8", ["const:bd6dec:8", "const:4:8"]]
- 00bd6dec ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bda728 ["INT_ADD", "register:40f0:8", ["const:bda728:8", "const:4:8"]]
+ 00bda728 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd6dec bytes 51150294
+ 00bda728 bytes 4a150294
- 00bd6de4 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bda720 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd6de4 bytes 80b6ffd0
+ 00bda720 bytes 60b6fff0
- 00bd6de8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd6de8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6de8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6de8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda724 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bda724 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda724 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda724 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6de8 bytes 00600f91
+ 00bda724 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3b7dcf547b0aaa202e388c5ff3e152b"></a>

### [`00bd6e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md) → [`00bda744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda744.md) _ZN8firebase4auth10githubcred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bda784",
      "incomplete_value": true,
      "site": "00bda784",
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
            "const:c58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6e48",
      "incomplete_value": true,
      "site": "00bd6e48",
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
            "const:de8:8"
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
      "definition_site": "00bda760",
      "incomplete_value": true,
      "site": "00bda760",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6e24",
      "incomplete_value": true,
      "site": "00bd6e24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bda768",
      "incomplete_value": false,
      "site": "00bda77c",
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
            "const:b17:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6e2c",
      "incomplete_value": false,
      "site": "00bd6e40",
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
            "const:e6c:8"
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
      "00bda758",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda768",
      "PARAM",
      [
        "storage",
        "002c1e6c",
        null,
        "string"
      ]
    ],
    [
      "00bda784",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda758",
      "READ",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda768",
      "PARAM",
      [
        "storage",
        "002c2b17",
        null,
        "string"
      ]
    ],
    [
      "00bda784",
      "WRITE",
      [
        "storage",
        "01156c58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e40) · [`00bd6e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e48) · [`00bd6e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e14)
- 新版 [`00bda77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda744.md#insn-00bda77c) · [`00bda784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda744.md#insn-00bda784) · [`00bda750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda744.md#insn-00bda750)

~~~diff
- 00bd6e40 ["INT_ADD", "register:40f0:8", ["const:bd6e40:8", "const:4:8"]]
- 00bd6e40 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda77c ["INT_ADD", "register:40f0:8", ["const:bda77c:8", "const:4:8"]]
+ 00bda77c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6e40 bytes 00150294
+ 00bda77c bytes f9140294
- 00bd6e48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
- 00bd6e48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bda784 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
+ 00bda784 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6e48 bytes 80f606f9
+ 00bda784 bytes 802e06f9
- 00bd6e14 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bda750 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd6e14 bytes 942a00b0
+ 00bda750 bytes f42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5138134ec0e99ea9030f8fd8bb6e7e3f"></a>

### [`00bd6e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md) → [`00bda7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda7b4.md) _ZN8firebase4auth10githubcred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bda7d0",
      "incomplete_value": false,
      "site": "00bda7d4",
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
      "definition_site": "00bd6e94",
      "incomplete_value": false,
      "site": "00bd6e98",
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
      "definition_site": "00bda7e0",
      "incomplete_value": true,
      "site": "00bda7ec",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6ea4",
      "incomplete_value": true,
      "site": "00bd6eb0",
      "value": [
        "LOAD",
        "8",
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
      "00bda7d0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bda7e0",
      "DATA",
      [
        "storage",
        "01127e00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bda7d0",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bda7e0",
      "DATA",
      [
        "storage",
        "01156c70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6e98) · [`00bd6e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6e90) · [`00bd6e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6e94)
- 新版 [`00bda7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda7b4.md#insn-00bda7d4) · [`00bda7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda7b4.md#insn-00bda7cc) · [`00bda7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda7b4.md#insn-00bda7d0)

~~~diff
- 00bd6e98 ["INT_ADD", "register:40f0:8", ["const:bd6e98:8", "const:4:8"]]
- 00bd6e98 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bda7d4 ["INT_ADD", "register:40f0:8", ["const:bda7d4:8", "const:4:8"]]
+ 00bda7d4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd6e98 bytes 26150294
+ 00bda7d4 bytes 1f150294
- 00bd6e90 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bda7cc ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd6e90 bytes 80b6fff0
+ 00bda7cc bytes 80b6ff90
- 00bd6e94 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd6e94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6e94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6e94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda7d0 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bda7d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda7d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda7d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6e94 bytes 003c1691
+ 00bda7d0 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3494de10bb6ed4ff3f48168475b0e173"></a>

### [`00bd6ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md) → [`00bda830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda830.md) _ZN8firebase4auth10googlecred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd6f20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda85c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda844",
      "incomplete_value": true,
      "site": "00bda844",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6f08",
      "incomplete_value": true,
      "site": "00bd6f08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda840",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda844",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd6f24"
      ]
    ],
    [
      "unmatched:00bd6f10",
      "PARAM",
      [
        "storage",
        "002c1e9c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda840",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda844",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda860"
      ]
    ],
    [
      "00bda84c",
      "PARAM",
      [
        "storage",
        "002c2b47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f08) · [`00bd6f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f18) · [`00bd6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f20)
- 新版 [`00bda844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda830.md#insn-00bda844)

~~~diff
- 00bd6f08 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6f08 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bda844 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda844 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6f08 bytes e80000b5
+ 00bda844 bytes e80000b5
- 00bd6f18 ["INT_ADD", "register:40f0:8", ["const:bd6f18:8", "const:4:8"]]
- 00bd6f18 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6f18 bytes ca140294
- 00bd6f20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00bd6f20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6f20 bytes 600607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f42421233705603d89a2cb5d264b3622"></a>

### [`00bd6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md) → [`00bda870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda870.md) _ZN8firebase4auth10googlecred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bda8a0",
      "incomplete_value": true,
      "site": "00bda8a0",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6f64",
      "incomplete_value": true,
      "site": "00bd6f64",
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
            "const:e08:8"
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
      "definition_site": "00bda884",
      "incomplete_value": true,
      "site": "00bda884",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6f48",
      "incomplete_value": true,
      "site": "00bd6f48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bda890",
      "incomplete_value": false,
      "site": "00bda898",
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
            "const:b47:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6f54",
      "incomplete_value": false,
      "site": "00bd6f5c",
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
            "const:e9c:8"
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
      "00bda880",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda890",
      "PARAM",
      [
        "storage",
        "002c1e9c",
        null,
        "string"
      ]
    ],
    [
      "00bda8a0",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda880",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda890",
      "PARAM",
      [
        "storage",
        "002c2b47",
        null,
        "string"
      ]
    ],
    [
      "00bda8a0",
      "WRITE",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f5c) · [`00bd6f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f64) · [`00bd6f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f40)
- 新版 [`00bda898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda870.md#insn-00bda898) · [`00bda8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda870.md#insn-00bda8a0) · [`00bda87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda870.md#insn-00bda87c)

~~~diff
- 00bd6f5c ["INT_ADD", "register:40f0:8", ["const:bd6f5c:8", "const:4:8"]]
- 00bd6f5c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda898 ["INT_ADD", "register:40f0:8", ["const:bda898:8", "const:4:8"]]
+ 00bda898 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6f5c bytes b9140294
+ 00bda898 bytes b2140294
- 00bd6f64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00bd6f64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bda8a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
+ 00bda8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6f64 bytes 600607f9
+ 00bda8a0 bytes 603e06f9
- 00bd6f40 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bda87c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd6f40 bytes 932a00b0
+ 00bda87c bytes f32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38876ad6c49eb9b74c0fef6ad7bee6e0"></a>

### [`00bd6f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md) → [`00bda8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda8b4.md) _ZN8firebase4auth10googlecred10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00bd6fa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bda8e4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bda8c8",
      "incomplete_value": true,
      "site": "00bda8c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6f8c",
      "incomplete_value": true,
      "site": "00bd6f8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bda8c4",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd6f94",
      "PARAM",
      [
        "storage",
        "002c1e9c",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd6fa8",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda8c4",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda8d0",
      "PARAM",
      [
        "storage",
        "002c2b47",
        null,
        "string"
      ]
    ],
    [
      "00bda8e4",
      "WRITE",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6f8c) · [`00bd6fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6fa0) · [`00bd6fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6fa8)
- 新版 [`00bda8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda8b4.md#insn-00bda8c8) · [`00bda8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda8b4.md#insn-00bda8dc)

~~~diff
- 00bd6f8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd6f8c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bda8c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bda8c8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd6f8c bytes 080100b5
+ 00bda8c8 bytes 080100b5
- 00bd6fa0 ["INT_ADD", "register:40f0:8", ["const:bd6fa0:8", "const:4:8"]]
- 00bd6fa0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bda8dc ["INT_ADD", "register:40f0:8", ["const:bda8dc:8", "const:4:8"]]
+ 00bda8dc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd6fa0 bytes a8140294
+ 00bda8dc bytes a1140294
- 00bd6fa8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00bd6fa8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6fa8 bytes 600607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac69f6f4c297766a3ebbac9cbefae146"></a>

### [`00bd6fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md) → [`00bda904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda904.md) _ZN8firebase4auth10googlecred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bda95c",
      "incomplete_value": true,
      "site": "00bda95c",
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
            "const:c80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7020",
      "incomplete_value": true,
      "site": "00bd7020",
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
            "const:e10:8"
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
      "definition_site": "00bda938",
      "incomplete_value": true,
      "site": "00bda944",
      "value": [
        "LOAD",
        "8",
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
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6ffc",
      "incomplete_value": true,
      "site": "00bd7008",
      "value": [
        "LOAD",
        "8",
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
                "const:e08:8"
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
      "00bda918",
      "READ",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda938",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda95c",
      "WRITE",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bda918",
      "READ",
      [
        "storage",
        "01156c80",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda938",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda95c",
      "WRITE",
      [
        "storage",
        "01156c80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd7008) · [`00bd7020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd7020) · [`00bd6fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd6fd8)
- 新版 [`00bda944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda904.md#insn-00bda944) · [`00bda95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda904.md#insn-00bda95c) · [`00bda914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda904.md#insn-00bda914)

~~~diff
- 00bd7008 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7008 ["INT_ADD", "register:40f0:8", ["const:bd7008:8", "const:4:8"]]
- 00bd7008 ["CALLIND", null, ["register:0:8"]]
+ 00bda944 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bda944 ["INT_ADD", "register:40f0:8", ["const:bda944:8", "const:4:8"]]
+ 00bda944 ["CALLIND", null, ["register:0:8"]]
- 00bd7008 bytes 00013fd6
+ 00bda944 bytes 00013fd6
- 00bd7020 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd7020 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e10:8"]]
- 00bd7020 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bda95c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bda95c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c80:8"]]
+ 00bda95c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd7020 bytes a0423839
+ 00bda95c bytes a0023239
- 00bd6fd8 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bda914 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd6fd8 bytes 952a00b0
+ 00bda914 bytes f52b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88d488b1a96134600c83f2f8549bec1c"></a>

### [`00bd7034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md) → [`00bda970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda970.md) _ZN8firebase4auth10googlecred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bda9ac",
      "incomplete_value": true,
      "site": "00bda9ac",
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
            "const:c80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7070",
      "incomplete_value": true,
      "site": "00bd7070",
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
            "const:e10:8"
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
      "definition_site": "00bda9cc",
      "incomplete_value": true,
      "site": "00bda9cc",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7090",
      "incomplete_value": true,
      "site": "00bd7090",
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
            "const:e08:8"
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
      "definition_site": "00bda988",
      "incomplete_value": true,
      "site": "00bda988",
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
      "definition_site": "00bd704c",
      "incomplete_value": true,
      "site": "00bd704c",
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
      "00bda984",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda990",
      "READ",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda9ac",
      "WRITE",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bda984",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda990",
      "READ",
      [
        "storage",
        "01156c80",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda9ac",
      "WRITE",
      [
        "storage",
        "01156c80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd7070) · [`00bd708c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd708c) · [`00bd7090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd7090)
- 新版 [`00bda9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda970.md#insn-00bda9ac) · [`00bda9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda970.md#insn-00bda9c8) · [`00bda9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda970.md#insn-00bda9cc)

~~~diff
- 00bd7070 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7070 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7070 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e10:8"]]
- 00bd7070 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bda9ac ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bda9ac ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bda9ac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c80:8"]]
+ 00bda9ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7070 bytes bf423839
+ 00bda9ac bytes bf023239
- 00bd708c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd708c ["INT_ADD", "register:40f0:8", ["const:bd708c:8", "const:4:8"]]
- 00bd708c ["CALLIND", null, ["register:0:8"]]
+ 00bda9c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bda9c8 ["INT_ADD", "register:40f0:8", ["const:bda9c8:8", "const:4:8"]]
+ 00bda9c8 ["CALLIND", null, ["register:0:8"]]
- 00bd708c bytes 00013fd6
+ 00bda9c8 bytes 00013fd6
- 00bd7090 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
- 00bd7090 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7090 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bda9cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
+ 00bda9cc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bda9cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7090 bytes 9f0607f9
+ 00bda9cc bytes 9f3e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a98245d0d66a03aabea61ad7e7cbdf08"></a>

### [`00bd70a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md) → [`00bda9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda9e0.md) _ZN8firebase4auth10googlecred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd70e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdaa20"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd70c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd70b8",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd70c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdaa24"
      ]
    ],
    [
      "unmatched:00bd70c8",
      "PARAM",
      [
        "storage",
        "002c1e9c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bda9f4",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bda9fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdaa24"
      ]
    ],
    [
      "00bdaa04",
      "PARAM",
      [
        "storage",
        "002c2b47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd70c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70c0) · [`00bd70dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70dc) · [`00bd70e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70e4)
- 新版 [`00bdaa18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bda9e0.md#insn-00bdaa18)

~~~diff
- 00bd70c0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd70c0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd70c0 bytes 410100b5
- 00bd70dc ["INT_ADD", "register:40f0:8", ["const:bd70dc:8", "const:4:8"]]
- 00bd70dc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdaa18 ["INT_ADD", "register:40f0:8", ["const:bdaa18:8", "const:4:8"]]
+ 00bdaa18 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd70dc bytes 59140294
+ 00bdaa18 bytes 52140294
- 00bd70e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
- 00bd70e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd70e4 bytes 800607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8acf159b43f5654ccba1d81235f981b1"></a>

### [`00bd7150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md) → [`00bdaa8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaa8c.md) _ZN8firebase4auth10googlecred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd7190"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdaacc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd716c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7164",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd716c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdaad0"
      ]
    ],
    [
      "unmatched:00bd7174",
      "PARAM",
      [
        "storage",
        "002c1e9c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdaaa0",
      "READ",
      [
        "storage",
        "01156c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdaaa8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdaad0"
      ]
    ],
    [
      "00bdaab0",
      "PARAM",
      [
        "storage",
        "002c2b47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd716c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd716c) · [`00bd7188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd7188) · [`00bd7190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd7190)
- 新版 [`00bdaac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaa8c.md#insn-00bdaac4)

~~~diff
- 00bd716c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd716c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd716c bytes 410100b5
- 00bd7188 ["INT_ADD", "register:40f0:8", ["const:bd7188:8", "const:4:8"]]
- 00bd7188 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdaac4 ["INT_ADD", "register:40f0:8", ["const:bdaac4:8", "const:4:8"]]
+ 00bdaac4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7188 bytes 2e140294
+ 00bdaac4 bytes 27140294
- 00bd7190 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
- 00bd7190 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7190 bytes 800607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-501ea50c5f4be576e71cc94b70777d32"></a>

### [`00bd72c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md) → [`00bdabfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdabfc.md) _ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00bd72f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdac2c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd72d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd72d0",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd72d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdac30"
      ]
    ],
    [
      "unmatched:00bd72dc",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdac0c",
      "READ",
      [
        "storage",
        "01156c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdac10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdac30"
      ]
    ],
    [
      "00bdac18",
      "PARAM",
      [
        "storage",
        "002b4525",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd72d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72d4) · [`00bd72e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72e8) · [`00bd72f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72f0)
- 新版 [`00bdac24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdabfc.md#insn-00bdac24)

~~~diff
- 00bd72d4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd72d4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd72d4 bytes 080100b5
- 00bd72e8 ["INT_ADD", "register:40f0:8", ["const:bd72e8:8", "const:4:8"]]
- 00bd72e8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdac24 ["INT_ADD", "register:40f0:8", ["const:bdac24:8", "const:4:8"]]
+ 00bdac24 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd72e8 bytes d6130294
+ 00bdac24 bytes cf130294
- 00bd72f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
- 00bd72f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd72f0 bytes 601607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01d1f3c43f95e9591722578b8d591b2e"></a>

### [`00bd73ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md) → [`00bdad28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdad28.md) _ZN8firebase4auth13playgamescred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd742c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdad68"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7408"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7400",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd7408",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdad6c"
      ]
    ],
    [
      "unmatched:00bd7410",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdad3c",
      "READ",
      [
        "storage",
        "01156c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdad44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdad6c"
      ]
    ],
    [
      "00bdad4c",
      "PARAM",
      [
        "storage",
        "002b4525",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd7408) · [`00bd7424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd7424) · [`00bd742c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd742c)
- 新版 [`00bdad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdad28.md#insn-00bdad60)

~~~diff
- 00bd7408 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd7408 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd7408 bytes 410100b5
- 00bd7424 ["INT_ADD", "register:40f0:8", ["const:bd7424:8", "const:4:8"]]
- 00bd7424 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdad60 ["INT_ADD", "register:40f0:8", ["const:bdad60:8", "const:4:8"]]
+ 00bdad60 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7424 bytes 87130294
+ 00bdad60 bytes 80130294
- 00bd742c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00bd742c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd742c bytes 801607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9012ae0ceb968dcb56049a7b758c549"></a>

### [`00bd7498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md) → [`00bdadd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdadd4.md) _ZN8firebase4auth13playgamescred13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd74d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdae14"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd74b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd74ac",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd74b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdae18"
      ]
    ],
    [
      "unmatched:00bd74bc",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdade8",
      "READ",
      [
        "storage",
        "01156c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdadf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdae18"
      ]
    ],
    [
      "00bdadf8",
      "PARAM",
      [
        "storage",
        "002b4525",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd74b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74b4) · [`00bd74d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74d0) · [`00bd74d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74d8)
- 新版 [`00bdae0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdadd4.md#insn-00bdae0c)

~~~diff
- 00bd74b4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd74b4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd74b4 bytes 410100b5
- 00bd74d0 ["INT_ADD", "register:40f0:8", ["const:bd74d0:8", "const:4:8"]]
- 00bd74d0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdae0c ["INT_ADD", "register:40f0:8", ["const:bdae0c:8", "const:4:8"]]
+ 00bdae0c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd74d0 bytes 5c130294
+ 00bdae0c bytes 55130294
- 00bd74d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00bd74d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd74d8 bytes 801607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e60dc87fec4808bcde0db67d41b8162e"></a>

### [`00bd7544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md) → [`00bdae80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdae80.md) _ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd7570"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdaeac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdae94",
      "incomplete_value": true,
      "site": "00bdae94",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7558",
      "incomplete_value": true,
      "site": "00bd7558",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdae90",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd7564",
      "PARAM",
      [
        "storage",
        "002a1d0b",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd7568",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bdae90",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdaea0",
      "PARAM",
      [
        "storage",
        "002a298b",
        null,
        "string"
      ]
    ],
    [
      "00bdaea4",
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

- 旧版 [`00bd7558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7558) · [`00bd7568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7568) · [`00bd7570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7570)
- 新版 [`00bdae94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdae80.md#insn-00bdae94)

~~~diff
- 00bd7558 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7558 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdae94 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdae94 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd7558 bytes e80000b5
+ 00bdae94 bytes e80000b5
- 00bd7568 ["INT_ADD", "register:40f0:8", ["const:bd7568:8", "const:4:8"]]
- 00bd7568 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7568 bytes 36130294
- 00bd7570 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
- 00bd7570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7570 bytes 602607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94477b50f3bbc2bb2213dce7c4e8d054"></a>

### [`00bd7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md) → [`00bdaec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaec0.md) _ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00bd7584"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7588"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7584",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd7588",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaed0",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdaec0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdaec4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaed0",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd7584) · [`00bd7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd7588) · [`00bd7598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd7598)
- 新版 [`00bdaed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaec0.md#insn-00bdaed4)

~~~diff
- 00bd7584 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd7584 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd7584 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd7584 bytes f30f1ef8
- 00bd7588 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd7588 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd7588 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd7588 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd7588 bytes fd7b01a9
- 00bd7598 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7598 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdaed4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdaed4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd7598 bytes e80000b5
+ 00bdaed4 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af87c489f1626fe5cdf3cbedc4fd73cc"></a>

### [`00bd75c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md) → [`00bdaf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf00.md) _ZN8firebase4auth11twittercred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd75c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd75c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd75c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd75c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd75c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaf10",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdaf00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdaf04",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaf10",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd75c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75c4) · [`00bd75c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75c8) · [`00bd75d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75d8)
- 新版 [`00bdaf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf00.md#insn-00bdaf14)

~~~diff
- 00bd75c4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd75c4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd75c4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd75c4 bytes f30f1ef8
- 00bd75c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd75c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd75c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd75c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd75c8 bytes fd7b01a9
- 00bd75d8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd75d8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdaf14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdaf14 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd75d8 bytes 080100b5
+ 00bdaf14 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fe1f2140bbcc8e80c9e9574c8652993"></a>

### [`00bd7608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md) → [`00bdaf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf44.md) _ZN8firebase4auth11twittercred10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00bd7608"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd760c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd760c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7608",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd760c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaf54",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdaf44",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdaf48",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdaf54",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd7608) · [`00bd760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd760c) · [`00bd761c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd761c)
- 新版 [`00bdaf58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf44.md#insn-00bdaf58)

~~~diff
- 00bd7608 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd7608 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd7608 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd7608 bytes f30f1ef8
- 00bd760c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd760c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd760c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd760c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd760c bytes fd7b01a9
- 00bd761c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd761c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bdaf58 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdaf58 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bd761c bytes 080100b5
+ 00bdaf58 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbd25b1fd21be15b4fa97a770874138f"></a>

### [`00bd7658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md) → [`00bdaf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf94.md) _ZN8firebase4auth11twittercred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 62.96% / 新版 62.96%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd76b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdafec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7698"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdafa8",
      "READ",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdafb4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd76b4"
      ]
    ],
    [
      "unmatched:00bd768c",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdafa8",
      "READ",
      [
        "storage",
        "01156cc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdafb4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdaff0"
      ]
    ],
    [
      "00bdafc8",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd7698) · [`00bd76a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd76a4) · [`00bd76b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd76b0)
- 新版 [`00bdafe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bda/00bdaf94.md#insn-00bdafe0)

~~~diff
- 00bd7698 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7698 ["INT_ADD", "register:40f0:8", ["const:bd7698:8", "const:4:8"]]
- 00bd7698 ["CALLIND", null, ["register:0:8"]]
- 00bd7698 bytes 00013fd6
- 00bd76a4 ["INT_ADD", "register:40f0:8", ["const:bd76a4:8", "const:4:8"]]
- 00bd76a4 ["CALL", null, ["callee:00c5fbb0:8"]]
+ 00bdafe0 ["INT_ADD", "register:40f0:8", ["const:bdafe0:8", "const:4:8"]]
+ 00bdafe0 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bd76a4 bytes fb120294
+ 00bdafe0 bytes f4120294
- 00bd76b0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd76b0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e50:8"]]
- 00bd76b0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd76b0 bytes a0423939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-915102eae36dcaf646d187669a0f0f90"></a>

### [`00bd76c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md) → [`00bdb000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb000.md) _ZN8firebase4auth11twittercred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdb03c",
      "incomplete_value": true,
      "site": "00bdb03c",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7700",
      "incomplete_value": true,
      "site": "00bd7700",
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
            "const:e50:8"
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
      "definition_site": "00bdb05c",
      "incomplete_value": true,
      "site": "00bdb05c",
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
            "const:cb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7720",
      "incomplete_value": true,
      "site": "00bd7720",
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
            "const:e48:8"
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
      "definition_site": "00bdb018",
      "incomplete_value": true,
      "site": "00bdb018",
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
      "definition_site": "00bd76dc",
      "incomplete_value": true,
      "site": "00bd76dc",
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
      "00bdb014",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb020",
      "READ",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb03c",
      "WRITE",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdb014",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb020",
      "READ",
      [
        "storage",
        "01156cc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb03c",
      "WRITE",
      [
        "storage",
        "01156cc0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd7700) · [`00bd771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd771c) · [`00bd7720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd7720)
- 新版 [`00bdb03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb000.md#insn-00bdb03c) · [`00bdb058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb000.md#insn-00bdb058) · [`00bdb05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb000.md#insn-00bdb05c)

~~~diff
- 00bd7700 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7700 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7700 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e50:8"]]
- 00bd7700 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdb03c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdb03c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdb03c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cc0:8"]]
+ 00bdb03c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7700 bytes bf423939
+ 00bdb03c bytes bf023339
- 00bd771c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd771c ["INT_ADD", "register:40f0:8", ["const:bd771c:8", "const:4:8"]]
- 00bd771c ["CALLIND", null, ["register:0:8"]]
+ 00bdb058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdb058 ["INT_ADD", "register:40f0:8", ["const:bdb058:8", "const:4:8"]]
+ 00bdb058 ["CALLIND", null, ["register:0:8"]]
- 00bd771c bytes 00013fd6
+ 00bdb058 bytes 00013fd6
- 00bd7720 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
- 00bd7720 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7720 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdb05c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cb8:8"]]
+ 00bdb05c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdb05c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7720 bytes 9f2607f9
+ 00bdb05c bytes 9f5e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf5507a8a972ad4225d01663730089c3"></a>

### [`00bd7734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md) → [`00bdb070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb070.md) _ZN8firebase4auth11twittercred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdb0b0",
      "incomplete_value": true,
      "site": "00bdb0b0",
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
            "const:cb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7774",
      "incomplete_value": true,
      "site": "00bd7774",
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
            "const:e48:8"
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
      "definition_site": "00bdb08c",
      "incomplete_value": true,
      "site": "00bdb08c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7750",
      "incomplete_value": true,
      "site": "00bd7750",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb094",
      "incomplete_value": false,
      "site": "00bdb0a8",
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
            "const:98b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7758",
      "incomplete_value": false,
      "site": "00bd776c",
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
            "const:d0b:8"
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
      "00bdb084",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb094",
      "PARAM",
      [
        "storage",
        "002a1d0b",
        null,
        "string"
      ]
    ],
    [
      "00bdb0b0",
      "WRITE",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb084",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb094",
      "PARAM",
      [
        "storage",
        "002a298b",
        null,
        "string"
      ]
    ],
    [
      "00bdb0b0",
      "WRITE",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd776c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd776c) · [`00bd7774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd7774) · [`00bd7740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd7740)
- 新版 [`00bdb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb070.md#insn-00bdb0a8) · [`00bdb0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb070.md#insn-00bdb0b0) · [`00bdb07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb070.md#insn-00bdb07c)

~~~diff
- 00bd776c ["INT_ADD", "register:40f0:8", ["const:bd776c:8", "const:4:8"]]
- 00bd776c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb0a8 ["INT_ADD", "register:40f0:8", ["const:bdb0a8:8", "const:4:8"]]
+ 00bdb0a8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd776c bytes b5120294
+ 00bdb0a8 bytes ae120294
- 00bd7774 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
- 00bd7774 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb0b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cb8:8"]]
+ 00bdb0b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7774 bytes 802607f9
+ 00bdb0b0 bytes 805e06f9
- 00bd7740 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdb07c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd7740 bytes 942a0090
+ 00bdb07c bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f600d2cee12d31ea148ab89cb137b4e6"></a>

### [`00bd77e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md) → [`00bdb11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb11c.md) _ZN8firebase4auth11twittercred13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd77e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd77e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd77e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd77e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd77e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd77f4",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb11c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdb120",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdb130",
      "READ",
      [
        "storage",
        "01156cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd77e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd77e0) · [`00bd77e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd77e4) · [`00bd77fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd77fc)

~~~diff
- 00bd77e0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd77e0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd77e0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd77e0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd77e0 bytes f44fbea9
- 00bd77e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd77e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd77e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd77e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd77e4 bytes fd7b01a9
- 00bd77fc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd77fc ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00bd77fc bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c819dd92d6538f4c28c09874cf241bbd"></a>

### [`00bd7950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md) → [`00bdb28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb28c.md) _ZN8firebase4auth13oauthprovider10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00bd7980"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdb2bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdb2a0",
      "incomplete_value": true,
      "site": "00bdb2a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7964",
      "incomplete_value": true,
      "site": "00bd7964",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdb29c",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb2a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd7984"
      ]
    ],
    [
      "unmatched:00bd796c",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb29c",
      "READ",
      [
        "storage",
        "01156cd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb2a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb2c0"
      ]
    ],
    [
      "00bdb2a8",
      "PARAM",
      [
        "storage",
        "002baa63",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7964) · [`00bd7978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7978) · [`00bd7980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7980)
- 新版 [`00bdb2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb28c.md#insn-00bdb2a0) · [`00bdb2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb28c.md#insn-00bdb2b4)

~~~diff
- 00bd7964 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7964 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdb2a0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdb2a0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd7964 bytes 080100b5
+ 00bdb2a0 bytes 080100b5
- 00bd7978 ["INT_ADD", "register:40f0:8", ["const:bd7978:8", "const:4:8"]]
- 00bd7978 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb2b4 ["INT_ADD", "register:40f0:8", ["const:bdb2b4:8", "const:4:8"]]
+ 00bdb2b4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7978 bytes 32120294
+ 00bdb2b4 bytes 2b120294
- 00bd7980 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
- 00bd7980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7980 bytes 603607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63ce25cfc9f8cec536962827628a5d75"></a>

### [`00bd79a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md) → [`00bdb2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb2dc.md) _ZN8firebase4auth13oauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 44.44% / 新版 44.44%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd79a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd79a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd79a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd79a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd79a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd79a8",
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
      "00bdb2dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bdb2e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdb2e4",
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

- 旧版 [`00bd79a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79a0) · [`00bd79a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79a4) · [`00bd79a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79a8)

~~~diff
- 00bd79a0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bd79a0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bd79a0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd79a0 bytes f50f1df8
- 00bd79a4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bd79a4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bd79a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd79a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd79a4 bytes f44f01a9
- 00bd79a8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd79a8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd79a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bd79a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd79a8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23262f940a5a276e0fe6a6dbcc226baa"></a>

### [`00bd7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md) → [`00bdb3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb3b8.md) _ZN8firebase4auth13oauthprovider14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bd7abc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdb3f8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7a98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7a90",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd7a98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb3fc"
      ]
    ],
    [
      "unmatched:00bd7aa0",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb3cc",
      "READ",
      [
        "storage",
        "01156cd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb3d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb3fc"
      ]
    ],
    [
      "00bdb3dc",
      "PARAM",
      [
        "storage",
        "002baa63",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7a98) · [`00bd7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7ab4) · [`00bd7abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7abc)
- 新版 [`00bdb3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb3b8.md#insn-00bdb3f0)

~~~diff
- 00bd7a98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd7a98 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bd7a98 bytes 410100b5
- 00bd7ab4 ["INT_ADD", "register:40f0:8", ["const:bd7ab4:8", "const:4:8"]]
- 00bd7ab4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb3f0 ["INT_ADD", "register:40f0:8", ["const:bdb3f0:8", "const:4:8"]]
+ 00bdb3f0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7ab4 bytes e3110294
+ 00bdb3f0 bytes dc110294
- 00bd7abc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
- 00bd7abc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7abc bytes 803607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a96c83bc7fc276db9010e32fac67546f"></a>

### [`00bd7b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md) → [`00bdb464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb464.md) _ZN8firebase4auth13oauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd7b68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdb4a4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7b44"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7b3c",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd7b44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb4a8"
      ]
    ],
    [
      "unmatched:00bd7b4c",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb478",
      "READ",
      [
        "storage",
        "01156cd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb480",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb4a8"
      ]
    ],
    [
      "00bdb488",
      "PARAM",
      [
        "storage",
        "002baa63",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b44) · [`00bd7b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b60) · [`00bd7b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b68)
- 新版 [`00bdb49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb464.md#insn-00bdb49c)

~~~diff
- 00bd7b44 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd7b44 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd7b44 bytes 410100b5
- 00bd7b60 ["INT_ADD", "register:40f0:8", ["const:bd7b60:8", "const:4:8"]]
- 00bd7b60 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb49c ["INT_ADD", "register:40f0:8", ["const:bdb49c:8", "const:4:8"]]
+ 00bdb49c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7b60 bytes b8110294
+ 00bdb49c bytes b1110294
- 00bd7b68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
- 00bd7b68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7b68 bytes 803607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-643f95a22d65f0d4b164533a0c7692a4"></a>

### [`00bd7bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md) → [`00bdb510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb510.md) _ZN8firebase4auth8timeunit19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 31.25% / 新版 31.25%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7bd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7bd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7bd8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7bd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd7bd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdb520",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb510",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdb514",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdb520",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7bd4) · [`00bd7bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7bd8) · [`00bd7be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7be8)
- 新版 [`00bdb524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb510.md#insn-00bdb524)

~~~diff
- 00bd7bd4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd7bd4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd7bd4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd7bd4 bytes f30f1ef8
- 00bd7bd8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd7bd8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd7bd8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd7bd8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd7bd8 bytes fd7b01a9
- 00bd7be8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7be8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdb524 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdb524 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd7be8 bytes e80000b5
+ 00bdb524 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-801aed58b26da594c266d8289532d2ef"></a>

### [`00bd7c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md) → [`00bdb590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb590.md) _ZN8firebase4auth8timeunit10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00bd7c84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdb5c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bdb5a4",
      "incomplete_value": true,
      "site": "00bdb5a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7c68",
      "incomplete_value": true,
      "site": "00bd7c68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bdb5a0",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb5a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd7c88"
      ]
    ],
    [
      "unmatched:00bd7c74",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb5a0",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb5a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb5c4"
      ]
    ],
    [
      "00bdb5b0",
      "PARAM",
      [
        "storage",
        "002b4558",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c68) · [`00bd7c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c7c) · [`00bd7c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c84)
- 新版 [`00bdb5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb590.md#insn-00bdb5a4)

~~~diff
- 00bd7c68 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7c68 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bdb5a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bdb5a4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd7c68 bytes 080100b5
+ 00bdb5a4 bytes 080100b5
- 00bd7c7c ["INT_ADD", "register:40f0:8", ["const:bd7c7c:8", "const:4:8"]]
- 00bd7c7c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7c7c bytes 71110294
- 00bd7c84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
- 00bd7c84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7c84 bytes 604e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-119917b6f98dec6f3dee03814263230b"></a>

### [`00bd7c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md) → [`00bdb5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb5d4.md) _ZN8firebase4auth8timeunit10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 23.53% / 新版 23.53%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7c98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7c9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd7c9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd7c98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd7c9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd7ca8",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb5d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdb5d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdb5e4",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7c98) · [`00bd7c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7c9c) · [`00bd7cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7cac)

~~~diff
- 00bd7c98 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd7c98 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd7c98 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd7c98 bytes f30f1ef8
- 00bd7c9c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd7c9c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd7c9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd7c9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd7c9c bytes fd7b01a9
- 00bd7cac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd7cac ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00bd7cac bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-439a6edc5c325c79c150630db768376f"></a>

### [`00bd7ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md) → [`00bdb624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb624.md) _ZN8firebase4auth8timeunit15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdb67c",
      "incomplete_value": true,
      "site": "00bdb67c",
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
    "old": {
      "definition_site": "00bd7d40",
      "incomplete_value": true,
      "site": "00bd7d40",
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
            "const:ea0:8"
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
      "definition_site": "00bdb658",
      "incomplete_value": true,
      "site": "00bdb664",
      "value": [
        "LOAD",
        "8",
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
                "const:d08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7d1c",
      "incomplete_value": true,
      "site": "00bd7d28",
      "value": [
        "LOAD",
        "8",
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
                "const:e98:8"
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
      "00bdb638",
      "READ",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb658",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb67c",
      "WRITE",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdb638",
      "READ",
      [
        "storage",
        "01156d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb658",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb67c",
      "WRITE",
      [
        "storage",
        "01156d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7d28) · [`00bd7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7d40) · [`00bd7cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7cf8)
- 新版 [`00bdb664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb624.md#insn-00bdb664) · [`00bdb67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb624.md#insn-00bdb67c) · [`00bdb634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb624.md#insn-00bdb634)

~~~diff
- 00bd7d28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7d28 ["INT_ADD", "register:40f0:8", ["const:bd7d28:8", "const:4:8"]]
- 00bd7d28 ["CALLIND", null, ["register:0:8"]]
+ 00bdb664 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdb664 ["INT_ADD", "register:40f0:8", ["const:bdb664:8", "const:4:8"]]
+ 00bdb664 ["CALLIND", null, ["register:0:8"]]
- 00bd7d28 bytes 00013fd6
+ 00bdb664 bytes 00013fd6
- 00bd7d40 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd7d40 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ea0:8"]]
- 00bd7d40 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdb67c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdb67c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d10:8"]]
+ 00bdb67c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd7d40 bytes a0823a39
+ 00bdb67c bytes a0423439
- 00bd7cf8 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdb634 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd7cf8 bytes 952a0090
+ 00bdb634 bytes d52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-192a2d60a8295fc94bed1df971a4282c"></a>

### [`00bd7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md) → [`00bdb690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb690.md) _ZN8firebase4auth8timeunit12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdb6cc",
      "incomplete_value": true,
      "site": "00bdb6cc",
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
    "old": {
      "definition_site": "00bd7d90",
      "incomplete_value": true,
      "site": "00bd7d90",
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
            "const:ea0:8"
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
      "definition_site": "00bdb6ec",
      "incomplete_value": true,
      "site": "00bdb6ec",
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
    "old": {
      "definition_site": "00bd7db0",
      "incomplete_value": true,
      "site": "00bd7db0",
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
            "const:e98:8"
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
      "definition_site": "00bdb6a8",
      "incomplete_value": true,
      "site": "00bdb6a8",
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
      "definition_site": "00bd7d6c",
      "incomplete_value": true,
      "site": "00bd7d6c",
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
      "00bdb6a4",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb6b0",
      "READ",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb6cc",
      "WRITE",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdb6a4",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb6b0",
      "READ",
      [
        "storage",
        "01156d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb6cc",
      "WRITE",
      [
        "storage",
        "01156d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7d90) · [`00bd7dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7dac) · [`00bd7db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7db0)
- 新版 [`00bdb6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb690.md#insn-00bdb6cc) · [`00bdb6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb690.md#insn-00bdb6e8) · [`00bdb6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb690.md#insn-00bdb6ec)

~~~diff
- 00bd7d90 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7d90 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7d90 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ea0:8"]]
- 00bd7d90 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdb6cc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdb6cc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdb6cc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d10:8"]]
+ 00bdb6cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7d90 bytes bf823a39
+ 00bdb6cc bytes bf423439
- 00bd7dac ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7dac ["INT_ADD", "register:40f0:8", ["const:bd7dac:8", "const:4:8"]]
- 00bd7dac ["CALLIND", null, ["register:0:8"]]
+ 00bdb6e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdb6e8 ["INT_ADD", "register:40f0:8", ["const:bdb6e8:8", "const:4:8"]]
+ 00bdb6e8 ["CALLIND", null, ["register:0:8"]]
- 00bd7dac bytes 00013fd6
+ 00bdb6e8 bytes 00013fd6
- 00bd7db0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00bd7db0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7db0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdb6ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bdb6ec ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdb6ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7db0 bytes 9f4e07f9
+ 00bdb6ec bytes 9f8606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3cbe1835e2551e636256ef49740bc249"></a>

### [`00bd7dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md) → [`00bdb700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb700.md) _ZN8firebase4auth8timeunit14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdb740",
      "incomplete_value": true,
      "site": "00bdb740",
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
    "old": {
      "definition_site": "00bd7e04",
      "incomplete_value": true,
      "site": "00bd7e04",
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
            "const:e98:8"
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
      "definition_site": "00bdb71c",
      "incomplete_value": true,
      "site": "00bdb71c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7de0",
      "incomplete_value": true,
      "site": "00bd7de0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb724",
      "incomplete_value": false,
      "site": "00bdb738",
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
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7de8",
      "incomplete_value": false,
      "site": "00bd7dfc",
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
            "const:7ba:8"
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
      "00bdb714",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb724",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bdb740",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb714",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb724",
      "PARAM",
      [
        "storage",
        "002b4558",
        null,
        "string"
      ]
    ],
    [
      "00bdb740",
      "WRITE",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7dfc) · [`00bd7e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7e04) · [`00bd7dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7dd0)
- 新版 [`00bdb738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb700.md#insn-00bdb738) · [`00bdb740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb700.md#insn-00bdb740) · [`00bdb70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb700.md#insn-00bdb70c)

~~~diff
- 00bd7dfc ["INT_ADD", "register:40f0:8", ["const:bd7dfc:8", "const:4:8"]]
- 00bd7dfc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb738 ["INT_ADD", "register:40f0:8", ["const:bdb738:8", "const:4:8"]]
+ 00bdb738 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7dfc bytes 11110294
+ 00bdb738 bytes 0a110294
- 00bd7e04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00bd7e04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb740 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bdb740 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7e04 bytes 804e07f9
+ 00bdb740 bytes 808606f9
- 00bd7dd0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdb70c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd7dd0 bytes 942a0090
+ 00bdb70c bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-551ed0f0739225c4018adde2ceb99897"></a>

### [`00bd7e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md) → [`00bdb770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb770.md) _ZN8firebase4auth8timeunit11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdb78c",
      "incomplete_value": false,
      "site": "00bdb790",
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
      "definition_site": "00bd7e50",
      "incomplete_value": false,
      "site": "00bd7e54",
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
      "definition_site": "00bdb79c",
      "incomplete_value": true,
      "site": "00bdb7a8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7e60",
      "incomplete_value": true,
      "site": "00bd7e6c",
      "value": [
        "LOAD",
        "8",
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
      "00bdb78c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdb79c",
      "DATA",
      [
        "storage",
        "01127ea8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdb78c",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdb79c",
      "DATA",
      [
        "storage",
        "01156d18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e54) · [`00bd7e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e4c) · [`00bd7e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e50)
- 新版 [`00bdb790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb770.md#insn-00bdb790) · [`00bdb788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb770.md#insn-00bdb788) · [`00bdb78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb770.md#insn-00bdb78c)

~~~diff
- 00bd7e54 ["INT_ADD", "register:40f0:8", ["const:bd7e54:8", "const:4:8"]]
- 00bd7e54 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdb790 ["INT_ADD", "register:40f0:8", ["const:bdb790:8", "const:4:8"]]
+ 00bdb790 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd7e54 bytes 37110294
+ 00bdb790 bytes 30110294
- 00bd7e4c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdb788 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd7e4c bytes 80b6ffb0
+ 00bdb788 bytes 60b6ffd0
- 00bd7e50 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd7e50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7e50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7e50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdb78c ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdb78c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb78c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb78c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7e50 bytes 00600f91
+ 00bdb78c bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03da9b7afba9b4d2e3521d31d41af430"></a>

### [`00bd7e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md) → [`00bdb7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb7ac.md) _ZN8firebase4auth8timeunit13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdb7ec",
      "incomplete_value": true,
      "site": "00bdb7ec",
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
    "old": {
      "definition_site": "00bd7eb0",
      "incomplete_value": true,
      "site": "00bd7eb0",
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
            "const:e98:8"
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
      "definition_site": "00bdb7c8",
      "incomplete_value": true,
      "site": "00bdb7c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7e8c",
      "incomplete_value": true,
      "site": "00bd7e8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb7d0",
      "incomplete_value": false,
      "site": "00bdb7e4",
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
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7e94",
      "incomplete_value": false,
      "site": "00bd7ea8",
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
            "const:7ba:8"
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
      "00bdb7c0",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb7d0",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bdb7ec",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb7c0",
      "READ",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb7d0",
      "PARAM",
      [
        "storage",
        "002b4558",
        null,
        "string"
      ]
    ],
    [
      "00bdb7ec",
      "WRITE",
      [
        "storage",
        "01156d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7ea8) · [`00bd7eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7eb0) · [`00bd7e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7e7c)
- 新版 [`00bdb7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb7ac.md#insn-00bdb7e4) · [`00bdb7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb7ac.md#insn-00bdb7ec) · [`00bdb7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb7ac.md#insn-00bdb7b8)

~~~diff
- 00bd7ea8 ["INT_ADD", "register:40f0:8", ["const:bd7ea8:8", "const:4:8"]]
- 00bd7ea8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb7e4 ["INT_ADD", "register:40f0:8", ["const:bdb7e4:8", "const:4:8"]]
+ 00bdb7e4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7ea8 bytes e6100294
+ 00bdb7e4 bytes df100294
- 00bd7eb0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00bd7eb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb7ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bdb7ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7eb0 bytes 804e07f9
+ 00bdb7ec bytes 808606f9
- 00bd7e7c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdb7b8 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd7e7c bytes 942a0090
+ 00bdb7b8 bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-347ef7553adaa983ab9d2a933001320c"></a>

### [`00bd7ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md) → [`00bdb81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb81c.md) _ZN8firebase4auth8timeunit10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdb838",
      "incomplete_value": false,
      "site": "00bdb83c",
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
      "definition_site": "00bd7efc",
      "incomplete_value": false,
      "site": "00bd7f00",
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
      "definition_site": "00bdb848",
      "incomplete_value": true,
      "site": "00bdb854",
      "value": [
        "LOAD",
        "8",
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
      "00bdb838",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdb848",
      "DATA",
      [
        "storage",
        "01127eb0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb838",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdb848",
      "DATA",
      [
        "storage",
        "01156d20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7f00) · [`00bd7ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7ef8) · [`00bd7efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7efc)
- 新版 [`00bdb83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb81c.md#insn-00bdb83c) · [`00bdb834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb81c.md#insn-00bdb834) · [`00bdb838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb81c.md#insn-00bdb838)

~~~diff
- 00bd7f00 ["INT_ADD", "register:40f0:8", ["const:bd7f00:8", "const:4:8"]]
- 00bd7f00 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdb83c ["INT_ADD", "register:40f0:8", ["const:bdb83c:8", "const:4:8"]]
+ 00bdb83c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd7f00 bytes 0c110294
+ 00bdb83c bytes 05110294
- 00bd7ef8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bdb834 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bd7ef8 bytes 80b6ffd0
+ 00bdb834 bytes 60b6fff0
- 00bd7efc ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bd7efc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7efc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7efc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdb838 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bdb838 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb838 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb838 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7efc bytes 003c1691
+ 00bdb838 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8179eee0284791e9aca5e99097f593ee"></a>

### [`00bd7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md) → [`00bdb858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb858.md) _ZN8firebase4auth26phone_auth_options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bdb884",
      "incomplete_value": true,
      "site": "00bdb884",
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
    "old": {
      "definition_site": "00bd7f48",
      "incomplete_value": true,
      "site": "00bd7f48",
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
            "const:eb8:8"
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
      "definition_site": "00bdb86c",
      "incomplete_value": true,
      "site": "00bdb86c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7f30",
      "incomplete_value": true,
      "site": "00bd7f30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb878",
      "incomplete_value": false,
      "site": "00bdb87c",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7f3c",
      "incomplete_value": false,
      "site": "00bd7f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdb868",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb878",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdb884",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb868",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb878",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdb884",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f40) · [`00bd7f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f48) · [`00bd7f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f28)
- 新版 [`00bdb87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb858.md#insn-00bdb87c) · [`00bdb884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb858.md#insn-00bdb884) · [`00bdb864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb858.md#insn-00bdb864)

~~~diff
- 00bd7f40 ["INT_ADD", "register:40f0:8", ["const:bd7f40:8", "const:4:8"]]
- 00bd7f40 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb87c ["INT_ADD", "register:40f0:8", ["const:bdb87c:8", "const:4:8"]]
+ 00bdb87c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7f40 bytes c0100294
+ 00bdb87c bytes b9100294
- 00bd7f48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
- 00bd7f48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb884 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bdb884 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7f48 bytes 605e07f9
+ 00bdb884 bytes 609606f9
- 00bd7f28 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdb864 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd7f28 bytes 932a0090
+ 00bdb864 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-437a05dc9279557ee4a9f601104bab49"></a>

### [`00bd7f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md) → [`00bdb898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb898.md) _ZN8firebase4auth26phone_auth_options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bdb8c4",
      "incomplete_value": true,
      "site": "00bdb8c4",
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
    "old": {
      "definition_site": "00bd7f88",
      "incomplete_value": true,
      "site": "00bd7f88",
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
            "const:eb8:8"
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
      "definition_site": "00bdb8ac",
      "incomplete_value": true,
      "site": "00bdb8ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7f70",
      "incomplete_value": true,
      "site": "00bd7f70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb8b4",
      "incomplete_value": false,
      "site": "00bdb8bc",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7f78",
      "incomplete_value": false,
      "site": "00bd7f80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdb8a8",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb8b4",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdb8c4",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb8a8",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb8b4",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdb8c4",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f80) · [`00bd7f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f88) · [`00bd7f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f68)
- 新版 [`00bdb8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb898.md#insn-00bdb8bc) · [`00bdb8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb898.md#insn-00bdb8c4) · [`00bdb8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb898.md#insn-00bdb8a4)

~~~diff
- 00bd7f80 ["INT_ADD", "register:40f0:8", ["const:bd7f80:8", "const:4:8"]]
- 00bd7f80 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb8bc ["INT_ADD", "register:40f0:8", ["const:bdb8bc:8", "const:4:8"]]
+ 00bdb8bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7f80 bytes b0100294
+ 00bdb8bc bytes a9100294
- 00bd7f88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
- 00bd7f88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb8c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bdb8c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7f88 bytes 605e07f9
+ 00bdb8c4 bytes 609606f9
- 00bd7f68 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdb8a4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd7f68 bytes 932a0090
+ 00bdb8a4 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0fdd3ec84cd10771dc8c143155141cf"></a>

### [`00bd7f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md) → [`00bdb8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb8d8.md) _ZN8firebase4auth26phone_auth_options_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdb908",
      "incomplete_value": true,
      "site": "00bdb908",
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
    "old": {
      "definition_site": "00bd7fcc",
      "incomplete_value": true,
      "site": "00bd7fcc",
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
            "const:eb8:8"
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
      "definition_site": "00bdb8ec",
      "incomplete_value": true,
      "site": "00bdb8ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7fb0",
      "incomplete_value": true,
      "site": "00bd7fb0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb8f8",
      "incomplete_value": false,
      "site": "00bdb900",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7fbc",
      "incomplete_value": false,
      "site": "00bd7fc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdb8e8",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb8f8",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdb908",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb8e8",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb8f8",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdb908",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fc4) · [`00bd7fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fcc) · [`00bd7fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fa8)
- 新版 [`00bdb900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb8d8.md#insn-00bdb900) · [`00bdb908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb8d8.md#insn-00bdb908) · [`00bdb8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb8d8.md#insn-00bdb8e4)

~~~diff
- 00bd7fc4 ["INT_ADD", "register:40f0:8", ["const:bd7fc4:8", "const:4:8"]]
- 00bd7fc4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb900 ["INT_ADD", "register:40f0:8", ["const:bdb900:8", "const:4:8"]]
+ 00bdb900 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd7fc4 bytes 9f100294
+ 00bdb900 bytes 98100294
- 00bd7fcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
- 00bd7fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb908 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bdb908 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7fcc bytes 605e07f9
+ 00bdb908 bytes 609606f9
- 00bd7fa8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdb8e4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd7fa8 bytes 932a0090
+ 00bdb8e4 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e575a7c45184b46ea6832b469e0f7edf"></a>

### [`00bd7fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md) → [`00bdb91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb91c.md) _ZN8firebase4auth26phone_auth_options_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdb94c",
      "incomplete_value": true,
      "site": "00bdb94c",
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
    "old": {
      "definition_site": "00bd8010",
      "incomplete_value": true,
      "site": "00bd8010",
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
            "const:eb8:8"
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
      "definition_site": "00bdb930",
      "incomplete_value": true,
      "site": "00bdb930",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7ff4",
      "incomplete_value": true,
      "site": "00bd7ff4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdb938",
      "incomplete_value": false,
      "site": "00bdb944",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7ffc",
      "incomplete_value": false,
      "site": "00bd8008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdb92c",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb938",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdb94c",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb92c",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb938",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdb94c",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd8008) · [`00bd8010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd8010) · [`00bd7fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd7fec)
- 新版 [`00bdb944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb91c.md#insn-00bdb944) · [`00bdb94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb91c.md#insn-00bdb94c) · [`00bdb928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb91c.md#insn-00bdb928)

~~~diff
- 00bd8008 ["INT_ADD", "register:40f0:8", ["const:bd8008:8", "const:4:8"]]
- 00bd8008 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdb944 ["INT_ADD", "register:40f0:8", ["const:bdb944:8", "const:4:8"]]
+ 00bdb944 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8008 bytes 8e100294
+ 00bdb944 bytes 87100294
- 00bd8010 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
- 00bd8010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdb94c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bdb94c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8010 bytes 605e07f9
+ 00bdb94c bytes 609606f9
- 00bd7fec ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdb928 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd7fec bytes 932a0090
+ 00bdb928 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3019013c387cedd643b92044ae08517"></a>

### [`00bd8030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md) → [`00bdb96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb96c.md) _ZN8firebase4auth26phone_auth_options_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdb9c4",
      "incomplete_value": true,
      "site": "00bdb9c4",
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
    "old": {
      "definition_site": "00bd8088",
      "incomplete_value": true,
      "site": "00bd8088",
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
            "const:ec0:8"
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
      "definition_site": "00bdb9a0",
      "incomplete_value": true,
      "site": "00bdb9ac",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8064",
      "incomplete_value": true,
      "site": "00bd8070",
      "value": [
        "LOAD",
        "8",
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
      "00bdb980",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb9a0",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb9c4",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdb980",
      "READ",
      [
        "storage",
        "01156d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb9a0",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb9c4",
      "WRITE",
      [
        "storage",
        "01156d30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8070) · [`00bd8088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8088) · [`00bd8040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8040)
- 新版 [`00bdb9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb96c.md#insn-00bdb9ac) · [`00bdb9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb96c.md#insn-00bdb9c4) · [`00bdb97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb96c.md#insn-00bdb97c)

~~~diff
- 00bd8070 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8070 ["INT_ADD", "register:40f0:8", ["const:bd8070:8", "const:4:8"]]
- 00bd8070 ["CALLIND", null, ["register:0:8"]]
+ 00bdb9ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdb9ac ["INT_ADD", "register:40f0:8", ["const:bdb9ac:8", "const:4:8"]]
+ 00bdb9ac ["CALLIND", null, ["register:0:8"]]
- 00bd8070 bytes 00013fd6
+ 00bdb9ac bytes 00013fd6
- 00bd8088 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd8088 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ec0:8"]]
- 00bd8088 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdb9c4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdb9c4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d30:8"]]
+ 00bdb9c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd8088 bytes a0023b39
+ 00bdb9c4 bytes a0c23439
- 00bd8040 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdb97c ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd8040 bytes 752a00f0
+ 00bdb97c bytes d52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aea800b7e1129705f96269a611c66713"></a>

### [`00bd809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md) → [`00bdb9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb9d8.md) _ZN8firebase4auth26phone_auth_options_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdba14",
      "incomplete_value": true,
      "site": "00bdba14",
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
    "old": {
      "definition_site": "00bd80d8",
      "incomplete_value": true,
      "site": "00bd80d8",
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
            "const:ec0:8"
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
      "definition_site": "00bdba34",
      "incomplete_value": true,
      "site": "00bdba34",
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
    "old": {
      "definition_site": "00bd80f8",
      "incomplete_value": true,
      "site": "00bd80f8",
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
            "const:eb8:8"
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
      "definition_site": "00bdb9f0",
      "incomplete_value": true,
      "site": "00bdb9f0",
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
      "definition_site": "00bd80b4",
      "incomplete_value": true,
      "site": "00bd80b4",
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
      "00bdb9ec",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb9f8",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdba14",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdb9ec",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdb9f8",
      "READ",
      [
        "storage",
        "01156d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdba14",
      "WRITE",
      [
        "storage",
        "01156d30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd80d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80d8) · [`00bd80f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80f4) · [`00bd80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80f8)
- 新版 [`00bdba14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb9d8.md#insn-00bdba14) · [`00bdba30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb9d8.md#insn-00bdba30) · [`00bdba34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdb9d8.md#insn-00bdba34)

~~~diff
- 00bd80d8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd80d8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd80d8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ec0:8"]]
- 00bd80d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdba14 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdba14 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdba14 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
+ 00bdba14 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd80d8 bytes bf023b39
+ 00bdba14 bytes bfc23439
- 00bd80f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd80f4 ["INT_ADD", "register:40f0:8", ["const:bd80f4:8", "const:4:8"]]
- 00bd80f4 ["CALLIND", null, ["register:0:8"]]
+ 00bdba30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdba30 ["INT_ADD", "register:40f0:8", ["const:bdba30:8", "const:4:8"]]
+ 00bdba30 ["CALLIND", null, ["register:0:8"]]
- 00bd80f4 bytes 00013fd6
+ 00bdba30 bytes 00013fd6
- 00bd80f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
- 00bd80f8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd80f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdba34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bdba34 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdba34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd80f8 bytes 9f5e07f9
+ 00bdba34 bytes 9f9606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b2db01a469a98a3a0e0e513f9b8819b"></a>

### [`00bd810c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md) → [`00bdba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdba48.md) _ZN8firebase4auth26phone_auth_options_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdba88",
      "incomplete_value": true,
      "site": "00bdba88",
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
    "old": {
      "definition_site": "00bd814c",
      "incomplete_value": true,
      "site": "00bd814c",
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
            "const:eb8:8"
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
      "definition_site": "00bdba64",
      "incomplete_value": true,
      "site": "00bdba64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8128",
      "incomplete_value": true,
      "site": "00bd8128",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdba6c",
      "incomplete_value": false,
      "site": "00bdba80",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8130",
      "incomplete_value": false,
      "site": "00bd8144",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdba5c",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdba6c",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdba88",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdba5c",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdba6c",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdba88",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd8144) · [`00bd814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd814c) · [`00bd8118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd8118)
- 新版 [`00bdba80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdba48.md#insn-00bdba80) · [`00bdba88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdba48.md#insn-00bdba88) · [`00bdba54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdba48.md#insn-00bdba54)

~~~diff
- 00bd8144 ["INT_ADD", "register:40f0:8", ["const:bd8144:8", "const:4:8"]]
- 00bd8144 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdba80 ["INT_ADD", "register:40f0:8", ["const:bdba80:8", "const:4:8"]]
+ 00bdba80 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8144 bytes 3f100294
+ 00bdba80 bytes 38100294
- 00bd814c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
- 00bd814c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdba88 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bdba88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd814c bytes 805e07f9
+ 00bdba88 bytes 809606f9
- 00bd8118 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdba54 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd8118 bytes 742a00f0
+ 00bdba54 bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1c6c18e37afcdc9c9607a476efb4d76"></a>

### [`00bd817c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md) → [`00bdbab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbab8.md) _ZN8firebase4auth26phone_auth_options_builder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdbad4",
      "incomplete_value": false,
      "site": "00bdbad8",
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
      "definition_site": "00bd8198",
      "incomplete_value": false,
      "site": "00bd819c",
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
      "definition_site": "00bdbae4",
      "incomplete_value": true,
      "site": "00bdbaf0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd81a8",
      "incomplete_value": true,
      "site": "00bd81b4",
      "value": [
        "LOAD",
        "8",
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
      "00bdbad4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdbae4",
      "DATA",
      [
        "storage",
        "01127ec8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdbad4",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdbae4",
      "DATA",
      [
        "storage",
        "01156d38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd819c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd819c) · [`00bd8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd8194) · [`00bd8198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd8198)
- 新版 [`00bdbad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbab8.md#insn-00bdbad8) · [`00bdbad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbab8.md#insn-00bdbad0) · [`00bdbad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbab8.md#insn-00bdbad4)

~~~diff
- 00bd819c ["INT_ADD", "register:40f0:8", ["const:bd819c:8", "const:4:8"]]
- 00bd819c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdbad8 ["INT_ADD", "register:40f0:8", ["const:bdbad8:8", "const:4:8"]]
+ 00bdbad8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd819c bytes 65100294
+ 00bdbad8 bytes 5e100294
- 00bd8194 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bdbad0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bd8194 bytes 80b6ff90
+ 00bdbad0 bytes 60b6ffd0
- 00bd8198 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bd8198 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8198 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8198 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdbad4 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bdbad4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbad4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbad4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8198 bytes 00600f91
+ 00bdbad4 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56838edf3888279d7702e2c58f1dfd16"></a>

### [`00bd81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md) → [`00bdbaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbaf4.md) _ZN8firebase4auth26phone_auth_options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdbb34",
      "incomplete_value": true,
      "site": "00bdbb34",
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
    "old": {
      "definition_site": "00bd81f8",
      "incomplete_value": true,
      "site": "00bd81f8",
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
            "const:eb8:8"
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
      "definition_site": "00bdbb10",
      "incomplete_value": true,
      "site": "00bdbb10",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd81d4",
      "incomplete_value": true,
      "site": "00bd81d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbb18",
      "incomplete_value": false,
      "site": "00bdbb2c",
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
            "const:9a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd81dc",
      "incomplete_value": false,
      "site": "00bd81f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d24:8"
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
      "00bdbb08",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbb18",
      "PARAM",
      [
        "storage",
        "0029fd24",
        null,
        "string"
      ]
    ],
    [
      "00bdbb34",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdbb08",
      "READ",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbb18",
      "PARAM",
      [
        "storage",
        "002a09a4",
        null,
        "string"
      ]
    ],
    [
      "00bdbb34",
      "WRITE",
      [
        "storage",
        "01156d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd81f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81f0) · [`00bd81f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81f8) · [`00bd81c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81c4)
- 新版 [`00bdbb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbaf4.md#insn-00bdbb2c) · [`00bdbb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbaf4.md#insn-00bdbb34) · [`00bdbb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbaf4.md#insn-00bdbb00)

~~~diff
- 00bd81f0 ["INT_ADD", "register:40f0:8", ["const:bd81f0:8", "const:4:8"]]
- 00bd81f0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbb2c ["INT_ADD", "register:40f0:8", ["const:bdbb2c:8", "const:4:8"]]
+ 00bdbb2c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd81f0 bytes 14100294
+ 00bdbb2c bytes 0d100294
- 00bd81f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
- 00bd81f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbb34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bdbb34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd81f8 bytes 805e07f9
+ 00bdbb34 bytes 809606f9
- 00bd81c4 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdbb00 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd81c4 bytes 742a00f0
+ 00bdbb00 bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-183cc4c47c0ef5571b9cc95b8efe0ad4"></a>

### [`00bd8264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md) → [`00bdbba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbba0.md) _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bdbbcc",
      "incomplete_value": true,
      "site": "00bdbbcc",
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
    "old": {
      "definition_site": "00bd8290",
      "incomplete_value": true,
      "site": "00bd8290",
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
            "const:f10:8"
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
      "definition_site": "00bdbbb4",
      "incomplete_value": true,
      "site": "00bdbbb4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8278",
      "incomplete_value": true,
      "site": "00bd8278",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbbc0",
      "incomplete_value": false,
      "site": "00bdbbc4",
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
            "const:9bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8284",
      "incomplete_value": false,
      "site": "00bd8288",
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
            "const:d3c:8"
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
      "00bdbbb0",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbbc0",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ],
    [
      "00bdbbcc",
      "WRITE",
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
      "00bdbbb0",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbbc0",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ],
    [
      "00bdbbcc",
      "WRITE",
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

- 旧版 [`00bd8288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8288) · [`00bd8290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8290) · [`00bd8270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8270)
- 新版 [`00bdbbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbba0.md#insn-00bdbbc4) · [`00bdbbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbba0.md#insn-00bdbbcc) · [`00bdbbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbba0.md#insn-00bdbbac)

~~~diff
- 00bd8288 ["INT_ADD", "register:40f0:8", ["const:bd8288:8", "const:4:8"]]
- 00bd8288 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbbc4 ["INT_ADD", "register:40f0:8", ["const:bdbbc4:8", "const:4:8"]]
+ 00bdbbc4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8288 bytes ee0f0294
+ 00bdbbc4 bytes e70f0294
- 00bd8290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
- 00bd8290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbbcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00bdbbcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8290 bytes 608a07f9
+ 00bdbbcc bytes 60c206f9
- 00bd8270 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbbac ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8270 bytes 732a00f0
+ 00bdbbac bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c408c9610cecfd20902c8cf24c710c13"></a>

### [`00bd82a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md) → [`00bdbbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbbe0.md) _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bdbc0c",
      "incomplete_value": true,
      "site": "00bdbc0c",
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
    "old": {
      "definition_site": "00bd82d0",
      "incomplete_value": true,
      "site": "00bd82d0",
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
            "const:f10:8"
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
      "definition_site": "00bdbbf4",
      "incomplete_value": true,
      "site": "00bdbbf4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd82b8",
      "incomplete_value": true,
      "site": "00bd82b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbbfc",
      "incomplete_value": false,
      "site": "00bdbc04",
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
            "const:9bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd82c0",
      "incomplete_value": false,
      "site": "00bd82c8",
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
            "const:d3c:8"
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
      "00bdbbf0",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbbfc",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ],
    [
      "00bdbc0c",
      "WRITE",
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
      "00bdbbf0",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbbfc",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ],
    [
      "00bdbc0c",
      "WRITE",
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

- 旧版 [`00bd82c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82c8) · [`00bd82d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82d0) · [`00bd82b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82b0)
- 新版 [`00bdbc04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbbe0.md#insn-00bdbc04) · [`00bdbc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbbe0.md#insn-00bdbc0c) · [`00bdbbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbbe0.md#insn-00bdbbec)

~~~diff
- 00bd82c8 ["INT_ADD", "register:40f0:8", ["const:bd82c8:8", "const:4:8"]]
- 00bd82c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbc04 ["INT_ADD", "register:40f0:8", ["const:bdbc04:8", "const:4:8"]]
+ 00bdbc04 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd82c8 bytes de0f0294
+ 00bdbc04 bytes d70f0294
- 00bd82d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
- 00bd82d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbc0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00bdbc0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd82d0 bytes 608a07f9
+ 00bdbc0c bytes 60c206f9
- 00bd82b0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbbec ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd82b0 bytes 732a00f0
+ 00bdbbec bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02206aab006901c54cb3a899444d745c"></a>

### [`00bd82e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md) → [`00bdbc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc20.md) _ZN8firebase4auth17phoneauthprovider10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdbc50",
      "incomplete_value": true,
      "site": "00bdbc50",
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
    "old": {
      "definition_site": "00bd8314",
      "incomplete_value": true,
      "site": "00bd8314",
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
            "const:f10:8"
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
      "definition_site": "00bdbc34",
      "incomplete_value": true,
      "site": "00bdbc34",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd82f8",
      "incomplete_value": true,
      "site": "00bd82f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbc40",
      "incomplete_value": false,
      "site": "00bdbc48",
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
            "const:9bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8304",
      "incomplete_value": false,
      "site": "00bd830c",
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
            "const:d3c:8"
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
      "00bdbc30",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbc40",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ],
    [
      "00bdbc50",
      "WRITE",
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
      "00bdbc30",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbc40",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ],
    [
      "00bdbc50",
      "WRITE",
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

- 旧版 [`00bd830c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd830c) · [`00bd8314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd8314) · [`00bd82f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd82f0)
- 新版 [`00bdbc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc20.md#insn-00bdbc48) · [`00bdbc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc20.md#insn-00bdbc50) · [`00bdbc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc20.md#insn-00bdbc2c)

~~~diff
- 00bd830c ["INT_ADD", "register:40f0:8", ["const:bd830c:8", "const:4:8"]]
- 00bd830c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbc48 ["INT_ADD", "register:40f0:8", ["const:bdbc48:8", "const:4:8"]]
+ 00bdbc48 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd830c bytes cd0f0294
+ 00bdbc48 bytes c60f0294
- 00bd8314 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
- 00bd8314 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbc50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00bdbc50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8314 bytes 608a07f9
+ 00bdbc50 bytes 60c206f9
- 00bd82f0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbc2c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd82f0 bytes 732a00f0
+ 00bdbc2c bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4d5eb9213d2b15effaa3c8420e4dc18"></a>

### [`00bd8328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md) → [`00bdbc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc64.md) _ZN8firebase4auth17phoneauthprovider10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdbc94",
      "incomplete_value": true,
      "site": "00bdbc94",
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
    "old": {
      "definition_site": "00bd8358",
      "incomplete_value": true,
      "site": "00bd8358",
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
            "const:f10:8"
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
      "definition_site": "00bdbc78",
      "incomplete_value": true,
      "site": "00bdbc78",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd833c",
      "incomplete_value": true,
      "site": "00bd833c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbc80",
      "incomplete_value": false,
      "site": "00bdbc8c",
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
            "const:9bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8344",
      "incomplete_value": false,
      "site": "00bd8350",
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
            "const:d3c:8"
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
      "00bdbc74",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbc80",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ],
    [
      "00bdbc94",
      "WRITE",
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
      "00bdbc74",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbc80",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ],
    [
      "00bdbc94",
      "WRITE",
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

- 旧版 [`00bd8350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8350) · [`00bd8358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8358) · [`00bd8334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8334)
- 新版 [`00bdbc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc64.md#insn-00bdbc8c) · [`00bdbc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc64.md#insn-00bdbc94) · [`00bdbc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbc64.md#insn-00bdbc70)

~~~diff
- 00bd8350 ["INT_ADD", "register:40f0:8", ["const:bd8350:8", "const:4:8"]]
- 00bd8350 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbc8c ["INT_ADD", "register:40f0:8", ["const:bdbc8c:8", "const:4:8"]]
+ 00bdbc8c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8350 bytes bc0f0294
+ 00bdbc8c bytes b50f0294
- 00bd8358 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
- 00bd8358 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbc94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00bdbc94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8358 bytes 608a07f9
+ 00bdbc94 bytes 60c206f9
- 00bd8334 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbc70 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd8334 bytes 732a00f0
+ 00bdbc70 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cad9a385a8715c7e88d7296334a639ba"></a>

### [`00bd8378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md) → [`00bdbcb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbcb4.md) _ZN8firebase4auth17phoneauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdbd0c",
      "incomplete_value": true,
      "site": "00bdbd0c",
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
    "old": {
      "definition_site": "00bd83d0",
      "incomplete_value": true,
      "site": "00bd83d0",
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
            "const:f18:8"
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
      "definition_site": "00bdbce8",
      "incomplete_value": true,
      "site": "00bdbcf4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd83ac",
      "incomplete_value": true,
      "site": "00bd83b8",
      "value": [
        "LOAD",
        "8",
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
      "00bdbcc8",
      "READ",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdbce8",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbd0c",
      "WRITE",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdbcc8",
      "READ",
      [
        "storage",
        "01156d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdbce8",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbd0c",
      "WRITE",
      [
        "storage",
        "01156d88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd83b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd83b8) · [`00bd83d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd83d0) · [`00bd8388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd8388)
- 新版 [`00bdbcf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbcb4.md#insn-00bdbcf4) · [`00bdbd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbcb4.md#insn-00bdbd0c) · [`00bdbcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbcb4.md#insn-00bdbcc4)

~~~diff
- 00bd83b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd83b8 ["INT_ADD", "register:40f0:8", ["const:bd83b8:8", "const:4:8"]]
- 00bd83b8 ["CALLIND", null, ["register:0:8"]]
+ 00bdbcf4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdbcf4 ["INT_ADD", "register:40f0:8", ["const:bdbcf4:8", "const:4:8"]]
+ 00bdbcf4 ["CALLIND", null, ["register:0:8"]]
- 00bd83b8 bytes 00013fd6
+ 00bdbcf4 bytes 00013fd6
- 00bd83d0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd83d0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f18:8"]]
- 00bd83d0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdbd0c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdbd0c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d88:8"]]
+ 00bdbd0c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd83d0 bytes a0623c39
+ 00bdbd0c bytes a0223639
- 00bd8388 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdbcc4 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bd8388 bytes 752a00f0
+ 00bdbcc4 bytes d52b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ab23c78e2619583235850f58f272784"></a>

### [`00bd83e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md) → [`00bdbd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd20.md) _ZN8firebase4auth17phoneauthprovider12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdbd5c",
      "incomplete_value": true,
      "site": "00bdbd5c",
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
    "old": {
      "definition_site": "00bd8420",
      "incomplete_value": true,
      "site": "00bd8420",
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
            "const:f18:8"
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
      "definition_site": "00bdbd7c",
      "incomplete_value": true,
      "site": "00bdbd7c",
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
    "old": {
      "definition_site": "00bd8440",
      "incomplete_value": true,
      "site": "00bd8440",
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
            "const:f10:8"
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
      "definition_site": "00bdbd38",
      "incomplete_value": true,
      "site": "00bdbd38",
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
      "definition_site": "00bd83fc",
      "incomplete_value": true,
      "site": "00bd83fc",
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
      "00bdbd34",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbd40",
      "READ",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdbd5c",
      "WRITE",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdbd34",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbd40",
      "READ",
      [
        "storage",
        "01156d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdbd5c",
      "WRITE",
      [
        "storage",
        "01156d88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd8420) · [`00bd843c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd843c) · [`00bd8440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd8440)
- 新版 [`00bdbd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd20.md#insn-00bdbd5c) · [`00bdbd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd20.md#insn-00bdbd78) · [`00bdbd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd20.md#insn-00bdbd7c)

~~~diff
- 00bd8420 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd8420 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd8420 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f18:8"]]
- 00bd8420 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdbd5c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdbd5c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdbd5c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d88:8"]]
+ 00bdbd5c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd8420 bytes bf623c39
+ 00bdbd5c bytes bf223639
- 00bd843c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd843c ["INT_ADD", "register:40f0:8", ["const:bd843c:8", "const:4:8"]]
- 00bd843c ["CALLIND", null, ["register:0:8"]]
+ 00bdbd78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdbd78 ["INT_ADD", "register:40f0:8", ["const:bdbd78:8", "const:4:8"]]
+ 00bdbd78 ["CALLIND", null, ["register:0:8"]]
- 00bd843c bytes 00013fd6
+ 00bdbd78 bytes 00013fd6
- 00bd8440 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
- 00bd8440 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd8440 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdbd7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00bdbd7c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdbd7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd8440 bytes 9f8a07f9
+ 00bdbd7c bytes 9fc206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29add133d33a9b68a3238cb164019517"></a>

### [`00bd8454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md) → [`00bdbd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd90.md) _ZN8firebase4auth17phoneauthprovider14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00bd8494"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdbdd0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8470"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd8468",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8470",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdbdd4"
      ]
    ],
    [
      "unmatched:00bd8478",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdbda4",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbdac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdbdd4"
      ]
    ],
    [
      "00bdbdb4",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd8470) · [`00bd848c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd848c) · [`00bd8494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd8494)
- 新版 [`00bdbdc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbd90.md#insn-00bdbdc8)

~~~diff
- 00bd8470 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bd8470 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8470 bytes 410100b5
- 00bd848c ["INT_ADD", "register:40f0:8", ["const:bd848c:8", "const:4:8"]]
- 00bd848c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbdc8 ["INT_ADD", "register:40f0:8", ["const:bdbdc8:8", "const:4:8"]]
+ 00bdbdc8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd848c bytes 6d0f0294
+ 00bdbdc8 bytes 660f0294
- 00bd8494 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
- 00bd8494 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8494 bytes 808a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b7dc81027b286b0d2fe67365fd45c9b"></a>

### [`00bd8500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md) → [`00bdbe3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbe3c.md) _ZN8firebase4auth17phoneauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdbe7c",
      "incomplete_value": true,
      "site": "00bdbe7c",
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
    "old": {
      "definition_site": "00bd8540",
      "incomplete_value": true,
      "site": "00bd8540",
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
            "const:f10:8"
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
      "definition_site": "00bdbe58",
      "incomplete_value": true,
      "site": "00bdbe58",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd851c",
      "incomplete_value": true,
      "site": "00bd851c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbe60",
      "incomplete_value": false,
      "site": "00bdbe74",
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
            "const:9bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8524",
      "incomplete_value": false,
      "site": "00bd8538",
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
            "const:d3c:8"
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
      "00bdbe50",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe60",
      "PARAM",
      [
        "storage",
        "002a1d3c",
        null,
        "string"
      ]
    ],
    [
      "00bdbe7c",
      "WRITE",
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
      "00bdbe50",
      "READ",
      [
        "storage",
        "01156d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe60",
      "PARAM",
      [
        "storage",
        "002a29bc",
        null,
        "string"
      ]
    ],
    [
      "00bdbe7c",
      "WRITE",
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

- 旧版 [`00bd8538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd8538) · [`00bd8540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd8540) · [`00bd850c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd850c)
- 新版 [`00bdbe74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbe3c.md#insn-00bdbe74) · [`00bdbe7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbe3c.md#insn-00bdbe7c) · [`00bdbe48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbe3c.md#insn-00bdbe48)

~~~diff
- 00bd8538 ["INT_ADD", "register:40f0:8", ["const:bd8538:8", "const:4:8"]]
- 00bd8538 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbe74 ["INT_ADD", "register:40f0:8", ["const:bdbe74:8", "const:4:8"]]
+ 00bdbe74 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8538 bytes 420f0294
+ 00bdbe74 bytes 3b0f0294
- 00bd8540 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
- 00bd8540 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbe7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00bdbe7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8540 bytes 808a07f9
+ 00bdbe7c bytes 80c206f9
- 00bd850c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdbe48 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bd850c bytes 742a00f0
+ 00bdbe48 bytes d42b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a8594caa8e90292e74fe92eb5384297"></a>

### [`00bd85ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md) → [`00bdbee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbee8.md) _ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bdbf14",
      "incomplete_value": true,
      "site": "00bdbf14",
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
      "definition_site": "00bd85d8",
      "incomplete_value": true,
      "site": "00bd85d8",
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
      "definition_site": "00bdbefc",
      "incomplete_value": true,
      "site": "00bdbefc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd85c0",
      "incomplete_value": true,
      "site": "00bd85c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bdbf08",
      "incomplete_value": false,
      "site": "00bdbf0c",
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
      "definition_site": "00bd85cc",
      "incomplete_value": false,
      "site": "00bd85d0",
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
      "00bdbef8",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbf08",
      "PARAM",
      [
        "storage",
        "002c0da4",
        null,
        "string"
      ]
    ],
    [
      "00bdbf14",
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
      "00bdbef8",
      "READ",
      [
        "storage",
        "01156db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbf08",
      "PARAM",
      [
        "storage",
        "002c1a70",
        null,
        "string"
      ]
    ],
    [
      "00bdbf14",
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

- 旧版 [`00bd85d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85d0) · [`00bd85d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85d8) · [`00bd85b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85b8)
- 新版 [`00bdbf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbee8.md#insn-00bdbf0c) · [`00bdbf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbee8.md#insn-00bdbf14) · [`00bdbef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdb/00bdbee8.md#insn-00bdbef4)

~~~diff
- 00bd85d0 ["INT_ADD", "register:40f0:8", ["const:bd85d0:8", "const:4:8"]]
- 00bd85d0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bdbf0c ["INT_ADD", "register:40f0:8", ["const:bdbf0c:8", "const:4:8"]]
+ 00bdbf0c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd85d0 bytes 1c0f0294
+ 00bdbf0c bytes 150f0294
- 00bd85d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
- 00bd85d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdbf14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
+ 00bdbf14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd85d8 bytes 60a207f9
+ 00bdbf14 bytes 60da06f9
- 00bd85b8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdbef4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bd85b8 bytes 732a00f0
+ 00bdbef4 bytes d32b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


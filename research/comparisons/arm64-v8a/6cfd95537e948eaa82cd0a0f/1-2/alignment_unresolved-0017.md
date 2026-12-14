# v16.0.4 → v16.1.0 · 命令位置の検査未完了 (17)

[一覧の目次](README.md)

<a id="compare-4998d0d06a5c33c3160948ce9f65f12b"></a>

### [`00bd8f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md) → [`00bdc8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdc8c0.md) _ZN8firebase4auth8user_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "site": "00bd8fb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdc8ec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd8f98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdc8d0",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd8f98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc8f0"
      ]
    ],
    [
      "unmatched:00bd8fa4",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdc8d0",
      "READ",
      [
        "storage",
        "01156e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc8d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdc8f0"
      ]
    ],
    [
      "00bdc8e0",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8f98) · [`00bd8fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8fa8) · [`00bd8fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8fb0)

~~~diff
- 00bd8f98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd8f98 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bd8f98 bytes e80000b5
- 00bd8fa8 ["INT_ADD", "register:40f0:8", ["const:bd8fa8:8", "const:4:8"]]
- 00bd8fa8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bd8fa8 bytes a60c0294
- 00bd8fb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00bd8fb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8fb0 bytes 60e607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5436b393f6740ffd77d55c1f852f7abd"></a>

### [`00bd934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md) → [`00bdcc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcc88.md) _ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "site": "00bd934c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9350"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9350"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd934c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9350",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd935c",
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
      "00bdcc88",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdcc8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdcc98",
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

- 旧版 [`00bd934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd934c) · [`00bd9350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd9350) · [`00bd9360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd9360)

~~~diff
- 00bd934c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd934c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd934c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd934c bytes f30f1ef8
- 00bd9350 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd9350 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd9350 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd9350 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9350 bytes fd7b01a9
- 00bd9360 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bd9360 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bd9360 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5a2c48743666d9e0347426ae8a0e916"></a>

### [`00bd93e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md) → [`00bdcd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd1c.md) _ZN8firebase4auth8jniphone15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 28.57% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9438"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bdcd74"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9420"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdcd30",
      "READ",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bd9414",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bd9438",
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
      "00bdcd30",
      "READ",
      [
        "storage",
        "01156e68",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdcd50",
      "READ",
      [
        "storage",
        "01156e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcd74",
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

- 旧版 [`00bd9420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md#insn-00bd9420) · [`00bd9438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md#insn-00bd9438)
- 新版 [`00bdcd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcd1c.md#insn-00bdcd5c)

~~~diff
- 00bd9420 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd9420 ["INT_ADD", "register:40f0:8", ["const:bd9420:8", "const:4:8"]]
- 00bd9420 ["CALLIND", null, ["register:0:8"]]
- 00bd9420 bytes 00013fd6
- 00bd9438 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd9438 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ff8:8"]]
- 00bd9438 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd9438 bytes a0e23f39
+ 00bdcd5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdcd5c ["INT_ADD", "register:40f0:8", ["const:bdcd5c:8", "const:4:8"]]
+ 00bdcd5c ["CALLIND", null, ["register:0:8"]]
+ 00bdcd5c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78a78e6a3ded1371bf3a6bb015e69021"></a>

### [`00bd952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md) → [`00bdce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdce68.md) _ZN8firebase4auth8jniphone11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 20.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd954c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00bdce88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9564"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdce7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd9550"
      ]
    ],
    [
      "unmatched:00bd9548",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd954c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00bdce7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdce8c"
      ]
    ],
    [
      "00bdce84",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bdce88",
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

- 旧版 [`00bd954c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md#insn-00bd954c) · [`00bd9564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md#insn-00bd9564)
- 新版 [`00bdce88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdce68.md#insn-00bdce88)

~~~diff
- 00bd954c ["INT_ADD", "register:40f0:8", ["const:bd954c:8", "const:4:8"]]
- 00bd954c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd954c bytes 790b0294
- 00bd9564 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd9564 ["RETURN", null, ["register:0:8"]]
- 00bd9564 bytes c0035fd6
+ 00bdce88 ["INT_ADD", "register:40f0:8", ["const:bdce88:8", "const:4:8"]]
+ 00bdce88 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdce88 bytes 720b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e78056fb36797ae2e1978c82f242aac"></a>

### [`00bd95d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md) → [`00bdcf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf14.md) _ZN8firebase4auth8jniphone10GetFieldIdENS1_5FieldE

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
      "site": "00bd95f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00bdcf34"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9610"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdcf28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd95fc"
      ]
    ],
    [
      "unmatched:00bd95f4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bd95f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00bdcf28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdcf38"
      ]
    ],
    [
      "00bdcf30",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bdcf34",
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

- 旧版 [`00bd95f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md#insn-00bd95f8) · [`00bd9610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md#insn-00bd9610)
- 新版 [`00bdcf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdc/00bdcf14.md#insn-00bdcf34)

~~~diff
- 00bd95f8 ["INT_ADD", "register:40f0:8", ["const:bd95f8:8", "const:4:8"]]
- 00bd95f8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd95f8 bytes 4e0b0294
- 00bd9610 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd9610 ["RETURN", null, ["register:0:8"]]
- 00bd9610 bytes c0035fd6
+ 00bdcf34 ["INT_ADD", "register:40f0:8", ["const:bdcf34:8", "const:4:8"]]
+ 00bdcf34 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bdcf34 bytes 470b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a429db88951a9ee5e945d5be7586f830"></a>

### [`00bd971c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd971c.md) → [`00bdd058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd058.md) _ZN8firebase4auth15phonecredential8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f140.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c62a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a60.md) · 呼出先 0件 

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
      "site": "00bd9724"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bdd060"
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
      "unmatched:00bd9720",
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
      "00bdd05c",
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

- 旧版 [`00bd9724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd971c.md#insn-00bd9724) · [`00bd971c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd971c.md#insn-00bd971c)
- 新版 [`00bdd060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd058.md#insn-00bdd060)

~~~diff
- 00bd9724 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bd9724 ["RETURN", null, ["register:0:8"]]
- 00bd9724 bytes c0035fd6
+ 00bdd060 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bdd060 ["RETURN", null, ["register:0:8"]]
+ 00bdd060 bytes c0035fd6
- 00bd971c ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bd971c bytes 682a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c6bdf20d793a6e4678c1820e4b0164e"></a>

### [`00bd9874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md) → [`00bdd1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bdd/00bdd1b0.md) _ZN8firebase4auth15phonecredential11GetMethodIdENS1_6MethodE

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
      "site": "00bd9874"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9878"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bd9878"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bd9874",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bd9878",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdd1c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bd9898"
      ]
    ]
  ],
  "added": [
    [
      "00bdd1b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bdd1b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bdd1c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdd1d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9874) · [`00bd9878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9878) · [`00bd9894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9894)

~~~diff
- 00bd9874 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bd9874 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bd9874 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bd9874 bytes f30f1ef8
- 00bd9878 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bd9878 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bd9878 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bd9878 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bd9878 bytes fd7b01a9
- 00bd9894 ["INT_ADD", "register:40f0:8", ["const:bd9894:8", "const:4:8"]]
- 00bd9894 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bd9894 bytes a70a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9eb945479724de15859cb24d47f2928"></a>

### [`00bdcb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md) → [`00be0478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0478.md) _ZN8firebase4auth22FederatedOAuthProvider15SetProviderDataERKNS0_26FederatedOAuthProviderDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c80.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdcb54"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be0490"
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
      "unmatched:00bdcb54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be04d8"
      ]
    ]
  ],
  "added": [
    [
      "00be0490",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be04d8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdcb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md#insn-00bdcb54) · [`00bdcb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md#insn-00bdcb74)
- 新版 [`00be0490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0478.md#insn-00be0490) · [`00be04b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be0/00be0478.md#insn-00be04b0)

~~~diff
- 00bdcb54 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00bdcb54 bytes 40020054
+ 00be0490 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
+ 00be0490 bytes 40020054
- 00bdcb74 ["INT_ADD", "register:40f0:8", ["const:bdcb74:8", "const:4:8"]]
- 00bdcb74 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00be04b0 ["INT_ADD", "register:40f0:8", ["const:be04b0:8", "const:4:8"]]
+ 00be04b0 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bdcb74 bytes 1bfe0194
+ 00be04b0 bytes 14fe0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ff3a4c64eb93b1a90bfb19cddbecb30"></a>

### [`00bdd9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md) → [`00be131c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be131c.md) _ZN8firebase4auth18AdditionalUserInfoC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f150.md) · 呼出先 3件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) [`00c5f1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 1件 [`00c62a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62a70.md) · 呼出先 3件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) [`00c629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c629b0.md) [`00c62ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ac0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.41% / 新版 98.41%

CFGの説明率　旧版 76.47% / 新版 81.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdda84"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be13c0"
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
      "unmatched:00bdda84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1378"
      ]
    ]
  ],
  "added": [
    [
      "00be13c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1378"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdda84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md#insn-00bdda84) · [`00bdda00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md#insn-00bdda00)
- 新版 [`00be13c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be131c.md#insn-00be13c0) · [`00be133c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be131c.md#insn-00be133c)

~~~diff
- 00bdda84 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
- 00bdda84 bytes c0fdff54
+ 00be13c0 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
+ 00be13c0 bytes c0fdff54
- 00bdda00 ["INT_ADD", "register:40f0:8", ["const:bdda00:8", "const:4:8"]]
- 00bdda00 ["CALL", null, ["callee:00c60200:8"]]
+ 00be133c ["INT_ADD", "register:40f0:8", ["const:be133c:8", "const:4:8"]]
+ 00be133c ["CALL", null, ["callee:00c60200:8"]]
- 00bdda00 bytes b8fb0194
+ 00be133c bytes b1fb0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61cfec2385bed73747880e8ee8dd9019"></a>

### [`00bddc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md) → [`00be15a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be15a0.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE12__fin

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f190.md) · 呼出先 1件 [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md)
- 新版 呼出元 1件 [`00c62ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ab0.md) · 呼出先 1件 [`00c601f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601f0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 82.73% / 新版 82.73%

CFGの説明率　旧版 61.97% / 新版 63.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bddd6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bddd84"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdddc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be16a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bddd78"
      ]
    ],
    [
      "unmatched:00bddd6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1738"
      ]
    ],
    [
      "unmatched:00bddd74",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bddd50"
      ]
    ]
  ],
  "added": [
    [
      "00be16a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be16b4"
      ]
    ],
    [
      "00be16a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1738"
      ]
    ],
    [
      "00be16b0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00be168c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddd6c) · [`00bddd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddd80) · [`00bddd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddd84)

~~~diff
- 00bddd6c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bddd6c ["CBRANCH", null, ["local:b33:8", "tmp:0:1"]]
- 00bddd6c bytes 880400b4
- 00bddd80 ["INT_ADD", "register:40f0:8", ["const:bddd80:8", "const:4:8"]]
- 00bddd80 ["CALL", null, ["callee:00c601f0:8"]]
- 00bddd80 bytes d4fa0194
- 00bddd84 ["INT_RIGHT", "tmp:0:4", ["register:4000:4", "const:0:4"]]
- 00bddd84 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00bddd84 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00bddd84 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 00bddd84 bytes c0060036
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3e1744466b0b57db90cc1183b739ce3"></a>

### [`00bde38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md) → [`00be1cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1cc8.md) _ZN8firebase4auth11tokenresult11GetMethodIdENS1_6MethodE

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
      "site": "00bde3ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00be1ce8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bde3c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be1cdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bde3b0"
      ]
    ],
    [
      "unmatched:00bde3a8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bde3ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00be1cdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1cec"
      ]
    ],
    [
      "00be1ce4",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00be1ce8",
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

- 旧版 [`00bde3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md#insn-00bde3ac) · [`00bde3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md#insn-00bde3c4)
- 新版 [`00be1ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1cc8.md#insn-00be1ce8)

~~~diff
- 00bde3ac ["INT_ADD", "register:40f0:8", ["const:bde3ac:8", "const:4:8"]]
- 00bde3ac ["CALL", null, ["callee:00c5fc50:8"]]
- 00bde3ac bytes e1f70194
- 00bde3c4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bde3c4 ["RETURN", null, ["register:0:8"]]
- 00bde3c4 bytes c0035fd6
+ 00be1ce8 ["INT_ADD", "register:40f0:8", ["const:be1ce8:8", "const:4:8"]]
+ 00be1ce8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be1ce8 bytes daf70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d060249e71dd3fb5c6a68e21f2c4fe8f"></a>

### [`00bdea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md) → [`00be2358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2358.md) _ZN8firebase4auth8userinfo11GetMethodIdENS1_6MethodE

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
      "site": "00bdea1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdea20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdea20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdea1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdea20",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00be236c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdea40"
      ]
    ]
  ],
  "added": [
    [
      "00be2358",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be235c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00be236c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be237c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea1c) · [`00bdea20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea20) · [`00bdea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea3c)

~~~diff
- 00bdea1c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bdea1c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bdea1c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bdea1c bytes f30f1ef8
- 00bdea20 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bdea20 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bdea20 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bdea20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdea20 bytes fd7b01a9
- 00bdea3c ["INT_ADD", "register:40f0:8", ["const:bdea3c:8", "const:4:8"]]
- 00bdea3c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdea3c bytes 3df60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77bdb84c1d346f656f8cfb73397567e4"></a>

### [`00bdeac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md) → [`00be2404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2404.md) _ZN8firebase4auth8userinfo10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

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
      "site": "00bdeae8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00be2424"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdeb00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be2418",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdeaec"
      ]
    ],
    [
      "unmatched:00bdeae4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bdeae8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00be2418",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be2428"
      ]
    ],
    [
      "00be2420",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00be2424",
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

- 旧版 [`00bdeae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md#insn-00bdeae8) · [`00bdeb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md#insn-00bdeb00)
- 新版 [`00be2424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2404.md#insn-00be2424)

~~~diff
- 00bdeae8 ["INT_ADD", "register:40f0:8", ["const:bdeae8:8", "const:4:8"]]
- 00bdeae8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdeae8 bytes 12f60194
- 00bdeb00 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bdeb00 ["RETURN", null, ["register:0:8"]]
- 00bdeb00 bytes c0035fd6
+ 00be2424 ["INT_ADD", "register:40f0:8", ["const:be2424:8", "const:4:8"]]
+ 00be2424 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be2424 bytes 0bf60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96beffd3698d58785069a94c29c01421"></a>

### [`00bdec18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md) → [`00be2554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2554.md) _ZN8firebase4auth8metadata15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 16.67% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdec70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be25ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdec58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be2568",
      "READ",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bdec4c",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdec70",
      "WRITE",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be2568",
      "READ",
      [
        "storage",
        "01156fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2588",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be25ac",
      "WRITE",
      [
        "storage",
        "01156fb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdec58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md#insn-00bdec58) · [`00bdec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md#insn-00bdec70)
- 新版 [`00be2594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2554.md#insn-00be2594)

~~~diff
- 00bdec58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdec58 ["INT_ADD", "register:40f0:8", ["const:bdec58:8", "const:4:8"]]
- 00bdec58 ["CALLIND", null, ["register:0:8"]]
- 00bdec58 bytes 00013fd6
- 00bdec70 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bdec70 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:148:8"]]
- 00bdec70 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bdec70 bytes a0220539
+ 00be2594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be2594 ["INT_ADD", "register:40f0:8", ["const:be2594:8", "const:4:8"]]
+ 00be2594 ["CALLIND", null, ["register:0:8"]]
+ 00be2594 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e78206ee7d8295eae2aa8ed4eb19c83"></a>

### [`00be059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md) → [`00be3ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3ed8.md) _ZNSt6__ndk16vectorIN8firebase4auth17UserInfoInterfaceENS_9allocatorIS3_EEE7reserveEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f200.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1d0.md)
- 新版 呼出元 1件 [`00c62b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b20.md) · 呼出先 4件 [`00b44f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f10.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62af0.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 52.94% / 新版 52.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be059c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be05a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be05a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be059c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be05a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be05a4",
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
      "00be3ed8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be3edc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00be3ee0",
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

- 旧版 [`00be059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be059c) · [`00be05a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be05a0) · [`00be05a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be05a4)

~~~diff
- 00be059c ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 00be059c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00be059c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00be059c bytes f90f1bf8
- 00be05a0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00be05a0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00be05a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00be05a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be05a0 bytes f85f01a9
- 00be05a4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00be05a4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00be05a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00be05a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be05a4 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2455a1e119e40a912f522fd42ce8a42"></a>

### [`00be2c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md) → [`00be65b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be65b8.md) _ZNK8firebase4auth4User24UpdatePasswordLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.15% / 新版 96.15%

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
      "site": "00be2ce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00be661c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00be2ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md#insn-00be2ce0) · [`00be2c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md#insn-00be2c9c)
- 新版 [`00be661c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be65b8.md#insn-00be661c) · [`00be65d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be65b8.md#insn-00be65d8)

~~~diff
- 00be2ce0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00be2ce0 ["RETURN", null, ["register:0:8"]]
- 00be2ce0 bytes c0035fd6
+ 00be661c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00be661c ["RETURN", null, ["register:0:8"]]
+ 00be661c bytes c0035fd6
- 00be2c9c ["INT_ADD", "register:40f0:8", ["const:be2c9c:8", "const:4:8"]]
- 00be2c9c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be65d8 ["INT_ADD", "register:40f0:8", ["const:be65d8:8", "const:4:8"]]
+ 00be65d8 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2c9c bytes 25e40194
+ 00be65d8 bytes 1ee40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8ca5161f8e483e798b2b7fcd1437c63"></a>

### [`00be2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md) → [`00be6648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6648.md) _ZNK8firebase4auth4User28LinkWithCredentialLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be2d0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be2d10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be2d10"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be2d0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be2d10",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be2d14",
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
      "00be6648",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00be664c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be6650",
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

- 旧版 [`00be2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d0c) · [`00be2d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d10) · [`00be2d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d14)

~~~diff
- 00be2d0c ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00be2d0c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00be2d0c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00be2d0c bytes f50f1df8
- 00be2d10 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00be2d10 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00be2d10 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00be2d10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be2d10 bytes f44f01a9
- 00be2d14 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00be2d14 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00be2d14 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00be2d14 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be2d14 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc29a7e46afe3d5aac80fd0e9c276511"></a>

### [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) → [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) FUN_00bed2a8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be994c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be994c.md) [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 5件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) [`00bf08a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md) [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)
- 新版 呼出元 2件 [`00bed288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed288.md) [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) · 呼出先 5件 [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) [`00bf3b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3b70.md) [`00bf3f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3f8c.md) [`00bf41e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf41e4.md) [`00c58018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58018.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 98.73% / 新版 98.73%

CFGの説明率　旧版 90.46% / 新版 91.98%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be9a78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be9a7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be9acc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be9a74",
      "READ",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be9acc",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be9ad0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58018"
      ]
    ]
  ],
  "added": [
    [
      "00bed3b0",
      "READ",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "00bed408",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "00bed40c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58018"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be9a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9a78) · [`00be9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9a7c) · [`00be9acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9acc)

~~~diff
- 00be9a78 ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00be9a78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00be9a78 bytes e102803d
- 00be9a7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fffffffffffffff0:8"]]
- 00be9a7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00be9a7c bytes 80029f3c
- 00be9acc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00be9acc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00be9acc ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00be9acc ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00be9acc bytes e18300ad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9ceb109518c82d8798242fda1ad6af6"></a>

### [`00beb4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md) → [`00beee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bee/00beee00.md) FUN_00beee00

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00be7d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.66% / 新版 84.66%

CFGの説明率　旧版 50.50% / 新版 65.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 12件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00beb57c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00beeeb8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00beb564"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00beee88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00beb578"
      ]
    ],
    [
      "unmatched:00beb574",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00beee24"
      ]
    ],
    [
      "unmatched:00beb584",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00beee24"
      ]
    ]
  ],
  "added": [
    [
      "00beee88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00beeeb4"
      ]
    ],
    [
      "00beeeb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00beee24"
      ]
    ],
    [
      "00beeec0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00beee24"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00beb564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md#insn-00beb564) · [`00beb568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md#insn-00beb568) · [`00beb56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md#insn-00beb56c)

~~~diff
- 00beb564 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00beb564 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00beb564 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00beb564 ["COPY", "tmp:3:4", ["register:4080:4"]]
- 00beb564 bytes 10c2841a
- 00beb568 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00beb568 ["COPY", "tmp:1:8", ["register:4018:8"]]
- 00beb568 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00beb568 ["COPY", "tmp:1:8", ["register:4060:8"]]
- 00beb568 bytes 6cb08c9a
- 00beb56c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00beb56c ["COPY", "tmp:1:8", ["register:4068:8"]]
- 00beb56c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00beb56c ["COPY", "tmp:1:8", ["register:4088:8"]]
- 00beb56c bytes adb1919a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc9c97de39d6b23b5ea4fbc60d9789a2"></a>

### [`00bec154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec154.md) → [`00befa90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befa90.md) FUN_00befa90

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) [`00bebe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00bebe94.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00be8b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md) [`00bef7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00bef7d0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 93.24% / 新版 93.24%

CFGの説明率　旧版 84.38% / 新版 87.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bec258"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bec25c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00befb94"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bec258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec154.md#insn-00bec258) · [`00bec25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec154.md#insn-00bec25c)
- 新版 [`00befb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befa90.md#insn-00befb94)

~~~diff
- 00bec258 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00bec258 ["COPY", "tmp:1:4", ["register:4040:4"]]
- 00bec258 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:2"]]
- 00bec258 bytes 28000079
- 00bec25c ["COPY", "tmp:0:8", ["register:4010:8"]]
- 00bec25c ["COPY", "tmp:1:4", ["register:4048:4"]]
- 00bec25c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:2"]]
- 00bec25c bytes 49000079
+ 00befb94 ["COPY", "tmp:0:8", ["register:4008:8"]]
+ 00befb94 ["COPY", "tmp:1:4", ["register:4040:4"]]
+ 00befb94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:2"]]
+ 00befb94 bytes 28000079
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77ac3919cb6fb4353eade12a4ac79ea3"></a>

### [`00bec838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec838.md) → [`00bf0174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0174.md) FUN_00bf0174

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) [`00bec578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec578.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00be92ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be92ac.md) [`00befeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befeb4.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.65% / 新版 98.65%

CFGの説明率　旧版 74.19% / 新版 67.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bec84c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf0188"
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
      "unmatched:00bec84c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf019c"
      ]
    ]
  ],
  "added": [
    [
      "00bf0188",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf019c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bec84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec838.md#insn-00bec84c) · [`00bec854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec838.md#insn-00bec854)
- 新版 [`00bf0188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0174.md#insn-00bf0188) · [`00bf0190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0174.md#insn-00bf0190)

~~~diff
- 00bec84c ["CBRANCH", null, ["local:b3:8", "register:102:1"]]
- 00bec84c bytes a2000054
+ 00bf0188 ["CBRANCH", null, ["local:b4:8", "register:102:1"]]
+ 00bf0188 bytes a2000054
- 00bec854 ["CBRANCH", null, ["local:b6:8", "register:102:1"]]
+ 00bf0190 ["CBRANCH", null, ["local:b8:8", "register:102:1"]]
- 00bec854 bytes e2010054
+ 00bf0190 bytes e2010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7038f444ca16822a29db98427256b30"></a>

### [`00bec960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md) → [`00bf029c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf029c.md) FUN_00bf029c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00be92ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be92ac.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.29% / 新版 95.29%

CFGの説明率　旧版 80.77% / 新版 75.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00becc04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00becc08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bf0540"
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
      "unmatched:00beca40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf0330"
      ]
    ],
    [
      "unmatched:00beca88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf0490"
      ]
    ],
    [
      "unmatched:00becc10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf04ac"
      ]
    ]
  ],
  "added": [
    [
      "00bf037c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf0330"
      ]
    ],
    [
      "00bf03c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf0490"
      ]
    ],
    [
      "00bf054c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf04ac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00beca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md#insn-00beca40) · [`00beca88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md#insn-00beca88) · [`00becc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md#insn-00becc04)

~~~diff
- 00beca40 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00beca40 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00beca40 bytes abfdff54
- 00beca88 ["CBRANCH", null, ["local:b32:8", "register:101:1"]]
- 00beca88 bytes 60060054
- 00becc04 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00becc04 ["COPY", "tmp:1:4", ["register:4060:4"]]
- 00becc04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:2"]]
- 00becc04 bytes 2c010079
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6202f581dfb273a8182fdc7a082e6cd7"></a>

### [`00beff5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md) → [`00bf3898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3898.md) FUN_00bf3898

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.16% / 新版 85.16%

CFGの説明率　旧版 66.67% / 新版 61.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 8件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0190"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0210"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bf3acc"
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
      "unmatched:00beff74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3984"
      ]
    ],
    [
      "unmatched:00beffb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3910"
      ]
    ],
    [
      "unmatched:00beffc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3910"
      ]
    ]
  ],
  "added": [
    [
      "00bf38b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3984"
      ]
    ],
    [
      "00bf38f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3910"
      ]
    ],
    [
      "00bf3904",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3910"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00beff74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md#insn-00beff74) · [`00beffb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md#insn-00beffb4) · [`00beffc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md#insn-00beffc4)

~~~diff
- 00beff74 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00beff74 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00beff74 bytes ab060054
- 00beffb4 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00beffb4 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00beffb4 bytes 0a010054
- 00beffc4 ["COPY", "register:100:1", ["const:0:1"]]
- 00beffc4 ["COPY", "register:101:1", ["const:0:1"]]
- 00beffc4 ["COPY", "register:102:1", ["const:1:1"]]
- 00beffc4 ["COPY", "register:103:1", ["const:1:1"]]
- 00beffc4 bytes 2020601e
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e969fab058948dae2711c22d8b6cd799"></a>

### [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) → [`00bf3f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3f8c.md) FUN_00bf3f8c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) · 呼出先 1件 [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)
- 新版 呼出元 2件 [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) [`00bf3b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3b70.md) · 呼出先 1件 [`00c58018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58018.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.33% / 新版 89.33%

CFGの説明率　旧版 65.71% / 新版 71.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf07a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf07ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf0790",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bf0794",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58018"
      ]
    ],
    [
      "unmatched:00bf079c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf4118"
      ]
    ]
  ],
  "added": [
    [
      "00bf40cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bf40d0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58018"
      ]
    ],
    [
      "00bf40d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf4118"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf0790) · [`00bf0794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf0794) · [`00bf079c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf079c)

~~~diff
- 00bf0790 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00bf0790 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00bf0790 bytes e107803d
- 00bf0794 ["INT_ADD", "register:40f0:8", ["const:bf0794:8", "const:4:8"]]
- 00bf0794 ["CALL", null, ["callee:00c58018:8"]]
- 00bf0794 bytes d28f0194
- 00bf079c ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bf079c ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00bf079c bytes 0a020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9313d72b885c4d9b4279c645322c796"></a>

### [`00bf0dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md) → [`00bf4700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4700.md) _ZNSt13exception_ptraSERKS_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f260.md) · 呼出先 2件 [`00c5f240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f240.md) [`00c5f250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f250.md)
- 新版 呼出元 1件 [`00c62b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b80.md) · 呼出先 2件 [`00c62b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b60.md) [`00c62b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b70.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0e10"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bf474c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md#insn-00bf0e10) · [`00bf0dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md#insn-00bf0dec)
- 新版 [`00bf474c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4700.md#insn-00bf474c) · [`00bf4728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4700.md#insn-00bf4728)

~~~diff
- 00bf0e10 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bf0e10 ["RETURN", null, ["register:0:8"]]
- 00bf0e10 bytes c0035fd6
+ 00bf474c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bf474c ["RETURN", null, ["register:0:8"]]
+ 00bf474c bytes c0035fd6
- 00bf0dec ["INT_ADD", "register:40f0:8", ["const:bf0dec:8", "const:4:8"]]
- 00bf0dec ["CALL", null, ["callee:00c62b70:8"]]
+ 00bf4728 ["INT_ADD", "register:40f0:8", ["const:bf4728:8", "const:4:8"]]
+ 00bf4728 ["CALL", null, ["callee:00c62b70:8"]]
- 00bf0dec bytes 19b90194
+ 00bf4728 bytes 12b90194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9071192b7ea9e667de8927b946160633"></a>

### [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md) → [`00bf4f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4f98.md) FUN_00bf4f98

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bf0f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md) · 呼出先 4件 [`00bf16b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md) [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00bf4878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4878.md) · 呼出先 4件 [`00bf4fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4fec.md) [`00c3c9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.25% / 新版 56.25%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1664"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf1660",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bf1664",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bf1690",
      "READ",
      [
        "storage",
        "00c9cda8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bf4f9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bf4fa0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bf4fcc",
      "READ",
      [
        "storage",
        "00ca0ac8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1660) · [`00bf1664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1664) · [`00bf1698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1698)

~~~diff
- 00bf1660 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bf1660 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bf1660 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bf1660 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bf1660 bytes fd7bbea9
- 00bf1664 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bf1664 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bf1664 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bf1664 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bf1664 bytes f44f01a9
- 00bf1698 ["INT_ADD", "register:40f0:8", ["const:bf1698:8", "const:4:8"]]
- 00bf1698 ["CALL", null, ["callee:00c5cb60:8"]]
- 00bf1698 bytes ea9e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-562e19cb4680907a0867b47d6e4b2de2"></a>

### [`00bf16b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md) → [`00bf4fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4fec.md) FUN_00bf4fec

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md) · 呼出先 1件 [`00c5bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc00.md)
- 新版 呼出元 1件 [`00bf4f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4f98.md) · 呼出先 1件 [`00c5f520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f520.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf16d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bf5010"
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
      "00bf5008",
      "READ",
      [
        "storage",
        "00c9cdb8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bf16d4",
      "DATA",
      [
        "storage",
        "00c97bc8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bf5008",
      "READ",
      [
        "storage",
        "00ca0ad8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf5010",
      "DATA",
      [
        "storage",
        "00c9b8e8",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf16d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md#insn-00bf16d4) · [`00bf16c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md#insn-00bf16c4)
- 新版 [`00bf5010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4fec.md#insn-00bf5010) · [`00bf5000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4fec.md#insn-00bf5000)

~~~diff
- 00bf16d4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bf16d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bf16d4 bytes 680200f9
+ 00bf5010 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 00bf5010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00bf5010 bytes 680200f9
- 00bf16c4 ["INT_ADD", "register:40f0:8", ["const:bf16c4:8", "const:4:8"]]
- 00bf16c4 ["CALL", null, ["callee:00c5f520:8"]]
+ 00bf5000 ["INT_ADD", "register:40f0:8", ["const:bf5000:8", "const:4:8"]]
+ 00bf5000 ["CALL", null, ["callee:00c5f520:8"]]
- 00bf16c4 bytes 4fa90194
+ 00bf5000 bytes 48a90194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43b24a35006d34bc4f4011081fd67580"></a>

### [`00bf1800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md) → [`00bf513c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf513c.md) _ZNSt6__ndk119__shared_weak_count16__release_sharedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 11.11% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf184c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf5188"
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
      "unmatched:00bf184c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf519c"
      ]
    ]
  ],
  "added": [
    [
      "00bf5188",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf519c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf184c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md#insn-00bf184c) · [`00bf181c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md#insn-00bf181c)
- 新版 [`00bf5188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf513c.md#insn-00bf5188) · [`00bf5158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf513c.md#insn-00bf5158)

~~~diff
- 00bf184c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bf184c ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bf184c bytes a80000b4
+ 00bf5188 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bf5188 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bf5188 bytes a80000b4
- 00bf181c ["INT_ADD", "register:40f0:8", ["const:bf181c:8", "const:4:8"]]
- 00bf181c ["CALL", null, ["callee:00c58950:8"]]
+ 00bf5158 ["INT_ADD", "register:40f0:8", ["const:bf5158:8", "const:4:8"]]
+ 00bf5158 ["CALL", null, ["callee:00c58950:8"]]
- 00bf181c bytes 018e0194
+ 00bf5158 bytes fe8d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c73c1cda5378aa0b478a981c3ef58b6"></a>

### [`00bf1dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md) → [`00bf5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5700.md) _ZNSt6__ndk121__throw_runtime_errorEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md) · 呼出先 4件 [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2f0.md)
- 新版 呼出元 1件 [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md) · 呼出先 4件 [`00c3c9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c62c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c10.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1e00"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00bf573c"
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
      "unmatched:00bf1df8",
      "READ",
      [
        "storage",
        "00c9cdd0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bf1df8",
      "PARAM",
      [
        "storage",
        "00c97b88",
        "_ZTISt13runtime_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "unmatched:00bf1dfc",
      "READ",
      [
        "storage",
        "00c9cdd8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bf5734",
      "READ",
      [
        "storage",
        "00ca0af0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf5734",
      "PARAM",
      [
        "storage",
        "00c9b8a8",
        "_ZTISt13runtime_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf5738",
      "READ",
      [
        "storage",
        "00ca0af8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md#insn-00bf1e00) · [`00bf1ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md#insn-00bf1ddc)
- 新版 [`00bf573c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5700.md#insn-00bf573c) · [`00bf5718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5700.md#insn-00bf5718)

~~~diff
- 00bf1e00 ["INT_ADD", "register:40f0:8", ["const:bf1e00:8", "const:4:8"]]
- 00bf1e00 ["CALL", null, ["callee:00c5cb60:8"]]
- 00bf1e00 bytes 109d0194
+ 00bf573c ["INT_ADD", "register:40f0:8", ["const:bf573c:8", "const:4:8"]]
+ 00bf573c ["CALL", null, ["callee:00c5cb60:8"]]
+ 00bf573c bytes 099d0194
- 00bf1ddc ["INT_ADD", "register:40f0:8", ["const:bf1ddc:8", "const:4:8"]]
- 00bf1ddc ["CALL", null, ["callee:00c5cb40:8"]]
+ 00bf5718 ["INT_ADD", "register:40f0:8", ["const:bf5718:8", "const:4:8"]]
+ 00bf5718 ["CALL", null, ["callee:00c5cb40:8"]]
- 00bf1ddc bytes 119d0194
+ 00bf5718 bytes 0a9d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aca8085d5829cb4d0ad6141a0ae90944"></a>

### [`00bf1e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md) → [`00bf5754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5754.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md) · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)
- 新版 呼出元 1件 [`00c5ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccc0.md) · 呼出先 3件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcf0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 89.47% / 新版 91.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1e80"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1e90"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf57bc"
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
      "unmatched:00bf1e90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf57fc"
      ]
    ]
  ],
  "added": [
    [
      "00bf57cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf57fc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md#insn-00bf1e80) · [`00bf1e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md#insn-00bf1e90)
- 新版 [`00bf57bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5754.md#insn-00bf57bc)

~~~diff
- 00bf1e80 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bf1e80 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf1e80 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bf1e80 ["COPY", "register:4008:8", ["tmp:0:8"]]
- 00bf1e80 bytes 21018b9a
- 00bf1e90 ["CBRANCH", null, ["local:b4:8", "register:102:1"]]
- 00bf1e90 bytes 82010054
+ 00bf57bc ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00bf57bc ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bf57bc ["COPY", "tmp:0:8", ["register:4058:8"]]
+ 00bf57bc ["COPY", "register:4008:8", ["tmp:0:8"]]
+ 00bf57bc bytes 21018b9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a9efe323d61d3cce32507af2530fd93"></a>

### [`00bf2d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md) → [`00bf66a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf66a0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEmc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5ba10.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5f330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f330.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.77% / 新版 98.77%

CFGの説明率　旧版 86.96% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf2df0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf672c"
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
      "unmatched:00bf2df0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf6760"
      ]
    ]
  ],
  "added": [
    [
      "00bf672c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf6760"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf2df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md#insn-00bf2df0) · [`00bf2db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md#insn-00bf2db0)
- 新版 [`00bf672c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf66a0.md#insn-00bf672c) · [`00bf66ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf66a0.md#insn-00bf66ec)

~~~diff
- 00bf2df0 ["CBRANCH", null, ["local:b9:8", "register:102:1"]]
- 00bf2df0 bytes a2010054
+ 00bf672c ["CBRANCH", null, ["local:b10:8", "register:102:1"]]
+ 00bf672c bytes a2010054
- 00bf2db0 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf2db0 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bf2db0 ["CBRANCH", null, ["local:b5:8", "tmp:1:1"]]
+ 00bf66ec ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf66ec ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
+ 00bf66ec ["CBRANCH", null, ["local:b6:8", "tmp:1:1"]]
- 00bf2db0 bytes 69020054
+ 00bf66ec bytes 69020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bda4bc2543d1107407d107890e70fac1"></a>

### [`00bf2f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md) → [`00bf685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf685c.md) FUN_00bf685c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bf2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md) [`00c373cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c373cc.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`00bf67e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf67e4.md) [`00c3ad08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ad08.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 78.38% / 新版 78.38%

CFGの説明率　旧版 70.00% / 新版 63.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf2f4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf2f50"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf2f5c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf2f60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf68c0"
      ]
    ]
  ],
  "added": [
    [
      "00bf689c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf68c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md#insn-00bf2f4c) · [`00bf2f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md#insn-00bf2f50) · [`00bf2f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md#insn-00bf2f5c)

~~~diff
- 00bf2f4c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf2f4c ["COPY", "tmp:1:8", ["register:4058:8"]]
- 00bf2f4c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf2f4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:1:8"]]
- 00bf2f4c bytes 7315809a
- 00bf2f50 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bf2f50 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf2f50 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bf2f50 ["COPY", "register:40a0:8", ["tmp:0:8"]]
- 00bf2f50 bytes 34018a9a
- 00bf2f5c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf2f5c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00bf2f5c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf2f5c ["COPY", "tmp:1:8", ["register:4010:8"]]
- 00bf2f5c bytes 3531829a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f55a95d737089c9ca84bfd69803de5e"></a>

### [`00bf2fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md) → [`00bf68f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf68f0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendERKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcf0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 58.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf2fdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf6918"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf30b0"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf2fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md#insn-00bf2fdc) · [`00bf30b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md#insn-00bf30b0)
- 新版 [`00bf6918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf68f0.md#insn-00bf6918)

~~~diff
- 00bf2fdc ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bf2fdc ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf2fdc ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bf2fdc ["COPY", "register:4050:8", ["tmp:0:8"]]
- 00bf2fdc bytes 6a018a9a
- 00bf30b0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bf30b0 ["RETURN", null, ["register:0:8"]]
- 00bf30b0 bytes c0035fd6
+ 00bf6918 ["COPY", "tmp:0:8", ["register:4058:8"]]
+ 00bf6918 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bf6918 ["COPY", "tmp:0:8", ["register:4050:8"]]
+ 00bf6918 ["COPY", "register:4050:8", ["tmp:0:8"]]
+ 00bf6918 bytes 6a018a9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23b76856201c740daa69bcc2aa71607f"></a>

### [`00bf313c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md) → [`00bf6a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6a78.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 78.12% / 新版 78.12%

CFGの説明率　旧版 75.00% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3180"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf318c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3198"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md#insn-00bf3180) · [`00bf318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md#insn-00bf318c) · [`00bf3198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md#insn-00bf3198)

~~~diff
- 00bf3180 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf3180 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00bf3180 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf3180 ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:1:8"]]
- 00bf3180 bytes 4815809a
- 00bf318c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf318c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00bf318c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf318c ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00bf318c bytes 2231849a
- 00bf3198 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bf3198 ["COPY", "tmp:1:4", ["register:4050:4"]]
- 00bf3198 ["CBRANCH", null, ["const:2:4", "register:102:1"]]
- 00bf3198 ["INT_NEGATE", "tmp:1:4", ["tmp:0:4"]]
- 00bf3198 bytes 53219f5a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40835f116a400561c56a062cf8363250"></a>

### [`00bf33b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md) → [`00bf6cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6cf4.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3400"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3440"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf6d3c"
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
      "unmatched:00bf3460",
      "PARAM",
      [
        "storage",
        "002af704",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bf3464",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00444ed0"
      ]
    ]
  ],
  "added": [
    [
      "00bf6d9c",
      "PARAM",
      [
        "storage",
        "002b03bb",
        null,
        "string"
      ]
    ],
    [
      "00bf6da0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00444ed0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3400) · [`00bf3440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3440) · [`00bf3464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3464)

~~~diff
- 00bf3400 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf3400 ["COPY", "tmp:1:8", ["register:4058:8"]]
- 00bf3400 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf3400 ["COPY", "tmp:1:8", ["register:4010:8"]]
- 00bf3400 bytes 7331829a
- 00bf3440 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bf3440 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bf3440 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf3440 ["COPY", "tmp:1:4", ["register:4040:4"]]
- 00bf3440 bytes e803881a
- 00bf3464 ["INT_ADD", "register:40f0:8", ["const:bf3464:8", "const:4:8"]]
- 00bf3464 ["CALL", null, ["callee:00444ed0:8"]]
- 00bf3464 bytes 0f3ee197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78a5fc0628b7d416bb506297e258f7f8"></a>

### [`00bf3570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md) → [`00bf6eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6eac.md) FUN_00bf6eac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bf3468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3468.md) [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00bf6da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6da4.md) [`00c09dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 78.95% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf35e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf6f24"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf35e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md#insn-00bf35e8) · [`00bf35a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md#insn-00bf35a8)
- 新版 [`00bf6f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6eac.md#insn-00bf6f24) · [`00bf6ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6eac.md#insn-00bf6ee4)

~~~diff
- 00bf35e8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf35e8 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00bf35e8 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf35e8 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "const:1:8"]]
- 00bf35e8 bytes 5515949a
+ 00bf6f24 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00bf6f24 ["COPY", "tmp:1:8", ["register:4050:8"]]
+ 00bf6f24 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
+ 00bf6f24 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "const:1:8"]]
+ 00bf6f24 bytes 5515949a
- 00bf35a8 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 00bf35a8 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
+ 00bf6ee4 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 00bf6ee4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00bf35a8 bytes 330600b4
+ 00bf6ee4 bytes 330600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63e534734bd2187bf9a2a30389237e86"></a>

### [`00bf3694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md) → [`00bf6fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6fd0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) · 呼出先 3件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)
- 新版 呼出元 1件 [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) · 呼出先 3件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcf0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 80.70% / 新版 80.70%

CFGの説明率　旧版 72.73% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf36dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf36e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf36f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf36f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf7058"
      ]
    ]
  ],
  "added": [
    [
      "00bf702c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf7058"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf36dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf36dc) · [`00bf36e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf36e4) · [`00bf36f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf36f0)

~~~diff
- 00bf36dc ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bf36dc ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf36dc ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bf36dc ["COPY", "register:4008:8", ["tmp:0:8"]]
- 00bf36dc bytes 21018b9a
- 00bf36e4 ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00bf36e4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bf36e4 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bf36e4 ["COPY", "register:40b0:8", ["tmp:0:8"]]
- 00bf36e4 bytes 96018a9a
- 00bf36f0 ["CBRANCH", null, ["local:b3:8", "register:102:1"]]
- 00bf36f0 bytes 62010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28db6edecd020465de755f253950ef3c"></a>

### [`00bf3778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3778.md) → [`00bf70b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf70b4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccc0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3794"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf70d0"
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
      "unmatched:00bf3794",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf70f4"
      ]
    ]
  ],
  "added": [
    [
      "00bf70d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf70f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3778.md#insn-00bf3794) · [`00bf3790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3778.md#insn-00bf3790)
- 新版 [`00bf70d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf70b4.md#insn-00bf70d0)

~~~diff
- 00bf3794 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf3794 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bf3794 bytes 23010054
+ 00bf70d0 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf70d0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bf70d0 bytes 23010054
- 00bf3790 ["COPY", "tmp:0:8", ["register:4020:8"]]
- 00bf3790 ["INT_LESSEQUAL", "register:105:1", ["tmp:0:8", "register:4048:8"]]
- 00bf3790 ["INT_SBORROW", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00bf3790 ["INT_SUB", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00bf3790 bytes 290104eb
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-905d89ec26d93ae988963c70fd6fe8c5"></a>

### [`00bf37c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md) → [`00bf7104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7104.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 98.15% / 新版 98.15%

CFGの説明率　旧版 84.38% / 新版 87.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf38e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf38e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf38e8"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf38e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md#insn-00bf38e4) · [`00bf38e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md#insn-00bf38e8)
- 新版 [`00bf7220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7104.md#insn-00bf7220)

~~~diff
- 00bf38e4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bf38e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bf38e4 bytes 680200f9
- 00bf38e8 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bf38e8 ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00bf38e8 ["INT_ADD", "tmp:2:8", ["register:4098:8", "const:8:8"]]
- 00bf38e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bf38e8 bytes 69da00a9
+ 00bf7220 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 00bf7220 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00bf7220 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bacaa0eed31c7c75e8e230dcde9170a"></a>

### [`00bf3a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md) → [`00bf7350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7350.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmPKwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 1件 [`00c62c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c30.md) · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 99.15% / 新版 99.15%

CFGの説明率　旧版 92.11% / 新版 94.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf3a50"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf738c"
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
      "unmatched:00bf3a50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf7520"
      ]
    ]
  ],
  "added": [
    [
      "00bf738c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf7520"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md#insn-00bf3a50) · [`00bf3a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md#insn-00bf3a8c)
- 新版 [`00bf738c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7350.md#insn-00bf738c) · [`00bf73c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7350.md#insn-00bf73c8)

~~~diff
- 00bf3a50 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf3a50 ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
- 00bf3a50 bytes a30c0054
+ 00bf738c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf738c ["CBRANCH", null, ["local:b25:8", "tmp:0:1"]]
+ 00bf738c bytes a30c0054
- 00bf3a8c ["CBRANCH", null, ["local:b4:8", "register:102:1"]]
+ 00bf73c8 ["CBRANCH", null, ["local:b3:8", "register:102:1"]]
- 00bf3a8c bytes 82010054
+ 00bf73c8 bytes 82010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b29207bfa341df7ceb14b8b3e64e553"></a>

### [`00bf4248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4248.md) → [`00bf7b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7b84.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEaSEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf425c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf4260"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf4260"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4248.md#insn-00bf425c) · [`00bf4260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4248.md#insn-00bf4260)
- 新版 [`00bf7b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7b84.md#insn-00bf7b98)

~~~diff
- 00bf425c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bf425c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00bf425c ["INT_ADD", "register:4040:8", ["register:4040:8", "const:4:8"]]
- 00bf425c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bf425c bytes 09450038
- 00bf4260 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bf4260 ["COPY", "tmp:1:4", ["register:4008:4"]]
- 00bf4260 ["COPY", "tmp:2:4", ["tmp:0:4"]]
- 00bf4260 ["COPY", "tmp:3:8", ["register:4040:8"]]
- 00bf4260 bytes 017d0029
+ 00bf7b98 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bf7b98 ["COPY", "tmp:1:8", ["register:4040:8"]]
+ 00bf7b98 ["INT_ADD", "register:4040:8", ["register:4040:8", "const:4:8"]]
+ 00bf7b98 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bf7b98 bytes 09450038
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dced83fbb2608b1c898e7a706742903c"></a>

### [`00bf4378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md) → [`00bf7cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7cb4.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmPKwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 1件 [`00c62c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c70.md) · 呼出先 3件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 86.67% / 新版 81.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf4438"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf7d74"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf4438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md#insn-00bf4438) · [`00bf43ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md#insn-00bf43ac)
- 新版 [`00bf7d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7cb4.md#insn-00bf7d74) · [`00bf7ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7cb4.md#insn-00bf7ce8)

~~~diff
- 00bf4438 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf4438 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00bf4438 ["COPY", "tmp:2:1", ["tmp:1:1"]]
- 00bf4438 ["COPY", "tmp:3:1", ["const:2:1"]]
- 00bf4438 bytes e28256fa
+ 00bf7d74 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00bf7d74 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
+ 00bf7d74 ["COPY", "tmp:2:1", ["tmp:1:1"]]
+ 00bf7d74 ["COPY", "tmp:3:1", ["const:2:1"]]
+ 00bf7d74 bytes e28256fa
- 00bf43ac ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf43ac ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00bf7ce8 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf7ce8 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00bf43ac bytes 43070054
+ 00bf7ce8 bytes 43070054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b6724e2115c401f3380a91f79f83cc1"></a>

### [`00bf449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf449c.md) → [`00bf7dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7dd8.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE13find_first_ofEPKwmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 78.57% / 新版 73.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf451c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf7e58"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf449c.md#insn-00bf451c) · [`00bf44c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf449c.md#insn-00bf44c4)
- 新版 [`00bf7e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7dd8.md#insn-00bf7e58) · [`00bf7e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7dd8.md#insn-00bf7e00)

~~~diff
- 00bf451c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf451c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00bf451c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf451c ["INT_NEGATE", "tmp:1:8", ["const:0:8"]]
- 00bf451c bytes 00119fda
+ 00bf7e58 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00bf7e58 ["COPY", "tmp:1:8", ["register:4040:8"]]
+ 00bf7e58 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
+ 00bf7e58 ["INT_NEGATE", "tmp:1:8", ["const:0:8"]]
+ 00bf7e58 bytes 00119fda
- 00bf44c4 ["INT_EQUAL", "tmp:0:1", ["register:4018:8", "const:0:8"]]
- 00bf44c4 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
+ 00bf7e00 ["INT_EQUAL", "tmp:0:1", ["register:4018:8", "const:0:8"]]
+ 00bf7e00 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00bf44c4 bytes e30200b4
+ 00bf7e00 bytes e30200b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44a9eeab65f266e6b2fdc9cf78671358"></a>

### [`00bf4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md) → [`00bf8154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8154.md) FUN_00bf8154

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bf477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00bf80b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf80b8.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.89% / 新版 95.89%

CFGの説明率　旧版 84.00% / 新版 87.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf487c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf81b8"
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
      "unmatched:00bf487c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf8244"
      ]
    ]
  ],
  "added": [
    [
      "00bf81b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf8244"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf487c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md#insn-00bf487c) · [`00bf4854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md#insn-00bf4854)
- 新版 [`00bf81b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8154.md#insn-00bf81b8) · [`00bf8190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8154.md#insn-00bf8190)

~~~diff
- 00bf487c ["CBRANCH", null, ["local:b13:8", "register:102:1"]]
- 00bf487c bytes 62040054
+ 00bf81b8 ["CBRANCH", null, ["local:b12:8", "register:102:1"]]
+ 00bf81b8 bytes 62040054
- 00bf4854 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf4854 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bf4854 ["CBRANCH", null, ["local:b5:8", "tmp:1:1"]]
+ 00bf8190 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf8190 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
+ 00bf8190 ["CBRANCH", null, ["local:b4:8", "tmp:1:1"]]
- 00bf4854 bytes e9010054
+ 00bf8190 bytes e9010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb468d5dffad6752666ea94383d0538d"></a>

### [`00bfefb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md) → [`00c028f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c028f0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7getlineEPclc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6c0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c62fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fe0.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.29% / 新版 98.29%

CFGの説明率　旧版 65.79% / 新版 64.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bff158"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c02a94"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bff158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md#insn-00bff158) · [`00bfeff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md#insn-00bfeff4)
- 新版 [`00c02a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c028f0.md#insn-00c02a94) · [`00c02930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c028f0.md#insn-00c02930)

~~~diff
- 00bff158 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bff158 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bff158 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00bff158 ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00bff158 bytes 2801881a
+ 00c02a94 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00c02a94 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00c02a94 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00c02a94 ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
+ 00c02a94 bytes 2801881a
- 00bfeff4 ["INT_ADD", "register:40f0:8", ["const:bfeff4:8", "const:4:8"]]
- 00bfeff4 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02930 ["INT_ADD", "register:40f0:8", ["const:c02930:8", "const:4:8"]]
+ 00c02930 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfeff4 bytes 43700194
+ 00c02930 bytes 3c700194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-741294e8aadc8df55e787d03bbe12a2a"></a>

### [`00bff5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md) → [`00c02ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02ee8.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE8readsomeEPcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 89.06% / 新版 89.06%

CFGの説明率　旧版 80.00% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bff668"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00c02fa4"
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
      "unmatched:00bff668",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00c02fa4",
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

- 旧版 [`00bff668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md#insn-00bff668) · [`00bff5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md#insn-00bff5dc)
- 新版 [`00c02fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02ee8.md#insn-00c02fa4) · [`00c02f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02ee8.md#insn-00c02f18)

~~~diff
- 00bff668 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bff668 ["INT_ADD", "register:40f0:8", ["const:bff668:8", "const:4:8"]]
- 00bff668 ["CALLIND", null, ["register:0:8"]]
- 00bff668 bytes 20013fd6
+ 00c02fa4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c02fa4 ["INT_ADD", "register:40f0:8", ["const:c02fa4:8", "const:4:8"]]
+ 00c02fa4 ["CALLIND", null, ["register:0:8"]]
+ 00c02fa4 bytes 20013fd6
- 00bff5dc ["INT_ADD", "register:40f0:8", ["const:bff5dc:8", "const:4:8"]]
- 00bff5dc ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02f18 ["INT_ADD", "register:40f0:8", ["const:c02f18:8", "const:4:8"]]
+ 00c02f18 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff5dc bytes c96e0194
+ 00c02f18 bytes c26e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f74e1f721fabf391967afc9f7693983"></a>

### [`00c05d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md) → [`00c0967c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c0967c.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEC1EOS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c05dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md) [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c09728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09728.md) [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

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
      "site": "00c05d68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c05d8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c05d8c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c05d60",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00c05d68",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00c05d88",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0969c",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ],
    [
      "00c096a4",
      "DATA",
      [
        "storage",
        "00c95d00",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00c096c4",
      "READ",
      [
        "storage",
        "00c9fc10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c05d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md#insn-00c05d68) · [`00c05d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md#insn-00c05d8c) · [`00c05d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md#insn-00c05d98)

~~~diff
- 00c05d68 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00c05d68 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00c05d68 ["INT_ADD", "register:4000:8", ["register:4000:8", "const:8:8"]]
- 00c05d68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00c05d68 bytes 088400f8
- 00c05d8c ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c05d8c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00c05d8c ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00c05d8c ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00c05d8c bytes 7ffe04a9
- 00c05d98 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00c05d98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c05d98 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43a831baf4c3e23d56d8701972b9da19"></a>

### [`00c065ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md) → [`00c09ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09ee8.md) _ZNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md) [`00c630c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630c0.md)

変更の種類 cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c065b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c065b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c065b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c065b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c065b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c065b8",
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
      "00c09eec",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c09ef0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c09ef4",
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

- 旧版 [`00c065b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md#insn-00c065b0) · [`00c065b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md#insn-00c065b4) · [`00c065b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md#insn-00c065b8)

~~~diff
- 00c065b0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c065b0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c065b0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00c065b0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c065b0 bytes fd7bbca9
- 00c065b4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c065b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00c065b4 bytes f70b00f9
- 00c065b8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c065b8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c065b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c065b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c065b8 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8d02e952ad04e42b632f405f450596b"></a>

### [`00c088b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c088b0.md) → [`00c0c1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c1ec.md) _ZNKSt6__ndk17collateIcE10do_compareEPKcS3_S3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 69.23% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c088f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c0c22c"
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
      "unmatched:00c088f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0c200"
      ]
    ]
  ],
  "added": [
    [
      "00c0c22c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0c200"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c088f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c088b0.md#insn-00c088f0) · [`00c088b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c088b0.md#insn-00c088b8)
- 新版 [`00c0c22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c1ec.md#insn-00c0c22c) · [`00c0c1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c1ec.md#insn-00c0c1f4)

~~~diff
- 00c088f0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c088f0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00c088f0 bytes a1feff54
+ 00c0c22c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00c0c22c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00c0c22c bytes a1feff54
- 00c088b8 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
+ 00c0c1f4 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00c088b8 bytes 00020054
+ 00c0c1f4 bytes 00020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d11a3afc489ebf32120bb64ee7793249"></a>

### [`00c08a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md) → [`00c0c3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c3d0.md) _ZNKSt6__ndk17collateIwE12do_transformEPKwS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 98.11% / 新版 98.11%

CFGの説明率　旧版 54.55% / 新版 54.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08aa8) · [`00c08b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08b08) · [`00c08b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08b3c)
- 新版 [`00c0c444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c3d0.md#insn-00c0c444) · [`00c0c478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c3d0.md#insn-00c0c478)

~~~diff
- 00c08aa8 ["COPY", "register:40e8:8", ["register:8:8"]]
- 00c08aa8 bytes fd030091
- 00c08b08 ["INT_ADD", "register:40f0:8", ["const:c08b08:8", "const:4:8"]]
- 00c08b08 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c0c444 ["INT_ADD", "register:40f0:8", ["const:c0c444:8", "const:4:8"]]
+ 00c0c444 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c08b08 bytes ae410194
+ 00c0c444 bytes a7410194
- 00c08b3c ["INT_ADD", "register:40f0:8", ["const:c08b3c:8", "const:4:8"]]
- 00c08b3c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c0c478 ["INT_ADD", "register:40f0:8", ["const:c0c478:8", "const:4:8"]]
+ 00c0c478 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c08b3c bytes fd410194
+ 00c0c478 bytes f6410194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3852dd32175ed4902a3910ce9162c9ca"></a>

### [`00c08b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08b68.md) → [`00c0c4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4a4.md) _ZNKSt6__ndk17collateIwE7do_hashEPKwS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 40.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08b90"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c0c4cc"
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
      "unmatched:00c08b90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0c4b4"
      ]
    ]
  ],
  "added": [
    [
      "00c0c4cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0c4b4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c08b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08b68.md#insn-00c08b90) · [`00c08b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08b68.md#insn-00c08b70)
- 新版 [`00c0c4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4a4.md#insn-00c0c4cc) · [`00c0c4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4a4.md#insn-00c0c4ac)

~~~diff
- 00c08b90 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c08b90 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00c08b90 bytes 41ffff54
+ 00c0c4cc ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00c0c4cc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00c0c4cc bytes 41ffff54
- 00c08b70 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
+ 00c0c4ac ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00c08b70 bytes 40010054
+ 00c0c4ac bytes 40010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f040ec987f5896e27a6ce58ec111a428"></a>

### [`00c09f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md) → [`00c0d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d890.md) FUN_00c0d890

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c09f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f4c.md) · 呼出先 6件 [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0d888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d888.md) · 呼出先 6件 [`00c3b164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 91.63% / 新版 91.63%

CFGの説明率　旧版 70.00% / 新版 72.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c09f5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c09f5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c09f60"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c09f5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c09f60",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00c0d974",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0a054"
      ]
    ]
  ],
  "added": [
    [
      "00c0d898",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00c0d89c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00c0d974",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d990"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c09f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c09f5c) · [`00c09f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c09f60) · [`00c0a044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c0a044)

~~~diff
- 00c09f5c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c09f5c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c09f5c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:130:8"]]
- 00c09f5c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c09f5c bytes fd7b13a9
- 00c09f60 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00c09f60 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00c09f60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:140:8"]]
- 00c09f60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c09f60 bytes fc6f14a9
- 00c0a044 ["CBRANCH", null, ["local:b23:8", "register:101:1"]]
- 00c0a044 bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ff10837f9e2001b8a717adfd02ef915"></a>

### [`00c0a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md) → [`00c0dccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0dccc.md) FUN_00c0dccc

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0a388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a388.md) · 呼出先 6件 [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0dcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0dcc4.md) · 呼出先 6件 [`00c3b2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 88.45% / 新版 88.45%

CFGの説明率　旧版 61.05% / 新版 59.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a480"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a488"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a494"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c0ddb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0a490"
      ]
    ],
    [
      "unmatched:00c0a480",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0dde8"
      ]
    ],
    [
      "unmatched:00c0a488",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0ddd4"
      ]
    ]
  ],
  "added": [
    [
      "00c0ddb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0ddcc"
      ]
    ],
    [
      "00c0ddbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0dde8"
      ]
    ],
    [
      "00c0ddc4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0ddd4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0a480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a480) · [`00c0a488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a488) · [`00c0a494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a494)

~~~diff
- 00c0a480 ["CBRANCH", null, ["local:b17:8", "register:101:1"]]
- 00c0a480 bytes 60010054
- 00c0a488 ["INT_NOTEQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00c0a488 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00c0a488 bytes 950000b5
- 00c0a494 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00c0a494 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00c0a494 bytes d50100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23b4b03ae2bef17e956099cf168d9ed9"></a>

### [`00c0a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md) → [`00c0e108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e108.md) FUN_00c0e108

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7c4.md) · 呼出先 6件 [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e100.md) · 呼出先 6件 [`00c3b400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 93.23% / 新版 93.23%

CFGの説明率　旧版 70.53% / 新版 71.28%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a8bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a8c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0a8d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c0e1ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0a8cc"
      ]
    ],
    [
      "unmatched:00c0a8bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0e224"
      ]
    ],
    [
      "unmatched:00c0a8c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0e210"
      ]
    ]
  ],
  "added": [
    [
      "00c0e1ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0e208"
      ]
    ],
    [
      "00c0e1f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0e224"
      ]
    ],
    [
      "00c0e200",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0e210"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0a8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a8bc) · [`00c0a8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a8c4) · [`00c0a8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a8d0)

~~~diff
- 00c0a8bc ["CBRANCH", null, ["local:b18:8", "register:101:1"]]
- 00c0a8bc bytes 60010054
- 00c0a8c4 ["INT_NOTEQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00c0a8c4 ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00c0a8c4 bytes 950000b5
- 00c0a8d0 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00c0a8d0 ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00c0a8d0 bytes d50100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8b2756c972eb0faea1f054a01a56bc1"></a>

### [`00c0cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md) → [`00c1091c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c1091c.md) FUN_00c1091c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0cfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfd8.md) · 呼出先 6件 [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c10914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c10914.md) · 呼出先 6件 [`00c3b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 83.47% / 新版 83.47%

CFGの説明率　旧版 50.54% / 新版 49.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cff4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cff4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cff8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0cff4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0cff8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0cffc",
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
      "00c10930",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c10934",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c10938",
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

- 旧版 [`00c0cff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0cff4) · [`00c0cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0cff8) · [`00c0cffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0cffc)

~~~diff
- 00c0cff4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c0cff4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c0cff4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1b0:8"]]
- 00c0cff4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cff4 bytes f85f1ba9
- 00c0cff8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c0cff8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0cff8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1c0:8"]]
- 00c0cff8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cff8 bytes f6571ca9
- 00c0cffc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c0cffc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c0cffc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1d0:8"]]
- 00c0cffc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cffc bytes f44f1da9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d12117858c287e59b4f07a5aac2daa46"></a>

### [`00c0f1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f1e4.md) → [`00c12b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c12b20.md) _ZNSt6__ndk19__num_getIwE17__stage2_int_loopEwiPcRS2_RjwRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSD_Pw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8d0.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 1件 [`00c631f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631f0.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 85.59% / 新版 85.59%

CFGの説明率　旧版 41.46% / 新版 39.53%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f388"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f394"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f398"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0f200",
      "READ",
      [
        "storage",
        "Stack[0x8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f2e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c12c34"
      ]
    ],
    [
      "unmatched:00c0f31c",
      "READ",
      [
        "storage",
        "00c9cef0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c12b3c",
      "READ",
      [
        "storage",
        "Stack[0x8]",
        null,
        null
      ]
    ],
    [
      "00c12c20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c12c34"
      ]
    ],
    [
      "00c12c58",
      "READ",
      [
        "storage",
        "00ca0c10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0f21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f1e4.md#insn-00c0f21c) · [`00c0f2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f1e4.md#insn-00c0f2e4) · [`00c0f354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f1e4.md#insn-00c0f354)

~~~diff
- 00c0f21c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00c0f21c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c0f21c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00c0f21c ["COPY", "register:4040:8", ["tmp:0:8"]]
- 00c0f21c bytes 4801899a
- 00c0f2e4 ["CBRANCH", null, ["local:b16:8", "register:101:1"]]
- 00c0f2e4 bytes a0000054
- 00c0f354 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00c0f354 ["RETURN", null, ["register:0:8"]]
- 00c0f354 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7fa735e2c2f96e3eef26a7c79283853"></a>

### [`00c1074c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1074c.md) → [`00c14088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14088.md) _ZNKSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_putES4_RNS_8ios_baseEcy

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c14098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14098.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c10754",
      "PARAM",
      [
        "storage",
        "002ac4ae",
        null,
        null
      ]
    ],
    [
      "unmatched:00c10758",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c14098"
      ]
    ]
  ],
  "added": [
    [
      "00c14090",
      "PARAM",
      [
        "storage",
        "002ad12e",
        null,
        null
      ]
    ],
    [
      "00c14094",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c14098"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c10750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1074c.md#insn-00c10750) · [`00c10754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1074c.md#insn-00c10754) · [`00c10758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1074c.md#insn-00c10758)

~~~diff
- 00c10750 ["COPY", "register:4028:8", ["const:2ac000:8"]]
- 00c10750 bytes e5b4ff90
- 00c10754 ["COPY", "tmp:0:8", ["const:4ae:8"]]
- 00c10754 ["INT_CARRY", "register:105:1", ["register:4028:8", "tmp:0:8"]]
- 00c10754 ["INT_SCARRY", "register:106:1", ["register:4028:8", "tmp:0:8"]]
- 00c10754 ["INT_ADD", "tmp:1:8", ["register:4028:8", "tmp:0:8"]]
- 00c10754 bytes a5b81291
- 00c10758 ["BRANCH", null, ["callee:00c14098:8"]]
- 00c10758 bytes 01000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92aa827fd1b02a2bd2b4a8d592367fee"></a>

### [`00c10e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e0c.md) → [`00c14748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14748.md) _ZNKSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_putES4_RNS_8ios_baseEce

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c10e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c14758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14758.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c10e14",
      "PARAM",
      [
        "storage",
        "002ad858",
        null,
        null
      ]
    ],
    [
      "unmatched:00c10e18",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c14758"
      ]
    ]
  ],
  "added": [
    [
      "00c14750",
      "PARAM",
      [
        "storage",
        "002ae4f9",
        null,
        null
      ]
    ],
    [
      "00c14754",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c14758"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c10e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e0c.md#insn-00c10e10) · [`00c10e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e0c.md#insn-00c10e14) · [`00c10e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e0c.md#insn-00c10e18)

~~~diff
- 00c10e10 ["COPY", "register:4020:8", ["const:2ad000:8"]]
- 00c10e10 bytes e4b4ffb0
- 00c10e14 ["COPY", "tmp:0:8", ["const:858:8"]]
- 00c10e14 ["INT_CARRY", "register:105:1", ["register:4020:8", "tmp:0:8"]]
- 00c10e14 ["INT_SCARRY", "register:106:1", ["register:4020:8", "tmp:0:8"]]
- 00c10e14 ["INT_ADD", "tmp:1:8", ["register:4020:8", "tmp:0:8"]]
- 00c10e14 bytes 84602191
- 00c10e18 ["BRANCH", null, ["callee:00c14758:8"]]
- 00c10e18 bytes 01000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdb229b3a761bac6df44a52ab6d5f7b3"></a>

### [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) → [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) FUN_00c14df4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 14件 [`00c10094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md) [`00c102e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md) [`00c1052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md) [`00c1075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md) [`00c1098c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md) · 呼出先 2件 [`00c5c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c480.md) [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md)
- 新版 呼出元 14件 [`00c139d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139d0.md) [`00c13c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13c1c.md) [`00c13e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13e68.md) [`00c14098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14098.md) [`00c142c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c142c8.md) · 呼出先 2件 [`00c5fda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fda0.md) [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 20.00% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1153c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1153c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c14e78"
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
      "unmatched:00c1153c",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c14e78",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c1153c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md#insn-00c1153c) · [`00c11570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md#insn-00c11570)
- 新版 [`00c14e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md#insn-00c14e78)

~~~diff
- 00c1153c ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
- 00c1153c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00c1153c ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00c1153c ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5020:16"]]
- 00c1153c bytes a0073ead
- 00c11570 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00c11570 ["RETURN", null, ["register:0:8"]]
- 00c11570 bytes c0035fd6
+ 00c14e78 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
+ 00c14e78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00c14e78 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
+ 00c14e78 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5020:16"]]
+ 00c14e78 bytes a0073ead
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6579ac341262491fab08d16c1a21d7c3"></a>

### [`00c12540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12540.md) → [`00c15e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15e7c.md) _ZNKSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_putES4_RNS_8ios_baseEwe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c12550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15e8c.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c12548",
      "PARAM",
      [
        "storage",
        "002ad858",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1254c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c15e8c"
      ]
    ]
  ],
  "added": [
    [
      "00c15e84",
      "PARAM",
      [
        "storage",
        "002ae4f9",
        null,
        null
      ]
    ],
    [
      "00c15e88",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c15e8c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c12544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12540.md#insn-00c12544) · [`00c12548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12540.md#insn-00c12548) · [`00c1254c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12540.md#insn-00c1254c)

~~~diff
- 00c12544 ["COPY", "register:4020:8", ["const:2ad000:8"]]
- 00c12544 bytes c4b4fff0
- 00c12548 ["COPY", "tmp:0:8", ["const:858:8"]]
- 00c12548 ["INT_CARRY", "register:105:1", ["register:4020:8", "tmp:0:8"]]
- 00c12548 ["INT_SCARRY", "register:106:1", ["register:4020:8", "tmp:0:8"]]
- 00c12548 ["INT_ADD", "tmp:1:8", ["register:4020:8", "tmp:0:8"]]
- 00c12548 bytes 84602191
- 00c1254c ["BRANCH", null, ["callee:00c15e8c:8"]]
- 00c1254c bytes 01000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea17625ac81243a85e8f3beb12bea0c8"></a>

### [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) → [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) FUN_00c16534

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 9件 [`00c117c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md) [`00c11a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md) [`00c11c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md) [`00c11e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md) [`00c120c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 9件 [`00c15104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15104.md) [`00c15350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15350.md) [`00c1559c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c1559c.md) [`00c157cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c157cc.md) [`00c159fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c159fc.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.04% / 新版 95.04%

CFGの説明率　旧版 64.10% / 新版 64.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12cd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c16610"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12d7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c12cd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c12d7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c166dc"
      ]
    ]
  ],
  "added": [
    [
      "00c16610",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00c166b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c166dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c12cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md#insn-00c12cd4) · [`00c12d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md#insn-00c12d7c)
- 新版 [`00c16610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md#insn-00c16610)

~~~diff
- 00c12cd4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00c12cd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c12cd4 bytes e80700f9
- 00c12d7c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00c12d7c ["CBRANCH", null, ["local:b21:8", "tmp:0:1"]]
- 00c12d7c bytes 2b010054
+ 00c16610 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
+ 00c16610 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c16610 bytes e80700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-560b32dd5fe348e86eb0772fb1e2f001"></a>

### [`00c14700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14700.md) → [`00c1803c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c1803c.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11do_get_dateES4_S4_RNS_8ios_baseERjP2tm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5baa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5baa0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3c0.md)

変更の種類 call, call_count, constant, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00c14738"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00c18074"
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
      "unmatched:00c14738",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00c18074",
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

- 旧版 [`00c14738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14700.md#insn-00c14738)
- 新版 [`00c18074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c1803c.md#insn-00c18074)

~~~diff
- 00c14738 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c14738 ["INT_ADD", "register:40f0:8", ["const:c14738:8", "const:4:8"]]
- 00c14738 ["CALLIND", null, ["register:0:8"]]
- 00c14738 bytes 00013fd6
+ 00c18074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c18074 ["INT_ADD", "register:40f0:8", ["const:c18074:8", "const:4:8"]]
+ 00c18074 ["CALLIND", null, ["register:0:8"]]
+ 00c18074 bytes 00013fd6
~~~


<a id="compare-9c24eaa4100c2da276a0dc0bd3e2511c"></a>

### [`00c148e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md) → [`00c18220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18220.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE17__get_weekdaynameERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c768.md)

変更の種類 branch_condition_or_target, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 82.98% / 新版 82.98%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c14918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md#insn-00c14918) · [`00c1493c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md#insn-00c1493c) · [`00c14948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md#insn-00c14948)
- 新版 [`00c18254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18220.md#insn-00c18254) · [`00c18278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18220.md#insn-00c18278) · [`00c18284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18220.md#insn-00c18284)

~~~diff
- 00c14918 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c14918 ["INT_ADD", "register:40f0:8", ["const:c14918:8", "const:4:8"]]
- 00c14918 ["CALLIND", null, ["register:0:8"]]
+ 00c18254 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c18254 ["INT_ADD", "register:40f0:8", ["const:c18254:8", "const:4:8"]]
+ 00c18254 ["CALLIND", null, ["register:0:8"]]
- 00c14918 bytes 00013fd6
+ 00c18254 bytes 00013fd6
- 00c1493c ["INT_ADD", "register:40f0:8", ["const:c1493c:8", "const:4:8"]]
- 00c1493c ["CALL", null, ["callee:00c0c768:8"]]
+ 00c18278 ["INT_ADD", "register:40f0:8", ["const:c18278:8", "const:4:8"]]
+ 00c18278 ["CALL", null, ["callee:00c0c768:8"]]
- 00c1493c bytes 3cd1ff97
+ 00c18278 bytes 3cd1ff97
- 00c14948 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c14948 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00c14948 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00c14948 ["CBRANCH", null, ["local:b4:8", "tmp:2:1"]]
+ 00c18284 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00c18284 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
+ 00c18284 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
+ 00c18284 ["CBRANCH", null, ["local:b5:8", "tmp:2:1"]]
- 00c14948 bytes 0c020054
+ 00c18284 bytes 0c020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f6e1c3d3517a4afe4a856c4f74bf481"></a>

### [`00c155f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md) → [`00c18f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18f30.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE17__get_white_spaceERS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f940.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63260.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 91.80% / 新版 91.80%

CFGの説明率　旧版 61.97% / 新版 64.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c15604"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c15604"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c18f40"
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
      "unmatched:00c15604",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c15748",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00c190ac"
      ]
    ],
    [
      "00c190c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c157b8"
      ]
    ]
  ],
  "added": [
    [
      "00c18f40",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c19084",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00c190ac"
      ]
    ],
    [
      "00c190c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c190f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c15604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c15604) · [`00c156ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c156ec) · [`00c157b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c157b4)

~~~diff
- 00c15604 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c15604 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c15604 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00c15604 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c15604 bytes f44f03a9
- 00c156ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c156ec ["INT_ADD", "register:40f0:8", ["const:c156ec:8", "const:4:8"]]
- 00c156ec ["CALLIND", null, ["register:0:8"]]
- 00c156ec bytes 00013fd6
- 00c157b4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00c157b4 ["RETURN", null, ["register:0:8"]]
- 00c157b4 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e8ff4dbfe4c93a36e39eaf18872363c"></a>

### [`00c159d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md) → [`00c19310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c19310.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE13__get_percentERS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f950.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63270.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 37.88% / 新版 39.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c159e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c159e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c19320"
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
      "unmatched:00c159e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c1939c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c194a0"
      ]
    ],
    [
      "00c1946c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c193bc"
      ]
    ]
  ],
  "added": [
    [
      "00c19320",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c1939c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c193bc"
      ]
    ],
    [
      "00c1946c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c194a0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c159e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c159e4) · [`00c15a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c15a98) · [`00c15acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c15acc)

~~~diff
- 00c159e4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c159e4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c159e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00c159e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c159e4 bytes f44f03a9
- 00c15a98 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c15a98 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00c15a98 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c15a98 ["COPY", "tmp:1:8", ["register:40a0:8"]]
- 00c15a98 bytes f403949a
- 00c15acc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15acc ["INT_ADD", "register:40f0:8", ["const:c15acc:8", "const:4:8"]]
- 00c15acc ["CALLIND", null, ["register:0:8"]]
- 00c15acc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21fc26473791aec4898cb0cf6d4e2beb"></a>

### [`00c1662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md) → [`00c19f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c19/00c19f68.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE17__get_weekdaynameERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0fc40.md)

変更の種類 branch_condition_or_target, call, call_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.34% / 新版 72.34%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c16630"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c16630"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c16634"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c16630",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c16634",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c16638",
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
      "00c19f6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c19f70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c19f74",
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

- 旧版 [`00c16630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md#insn-00c16630) · [`00c16634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md#insn-00c16634) · [`00c16638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md#insn-00c16638)

~~~diff
- 00c16630 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c16630 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c16630 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00c16630 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c16630 bytes fd7bbca9
- 00c16634 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c16634 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c16634 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00c16634 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c16634 bytes f85f01a9
- 00c16638 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c16638 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c16638 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c16638 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c16638 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31dc6320d317159c3cc3e1958bc18dd2"></a>

### [`00c16838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md) → [`00c1a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1a174.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE15__get_monthnameERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0fc40.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 82.22% / 新版 82.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1689c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c1a1d8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00c16890"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c16890",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c0c304"
      ]
    ],
    [
      "unmatched:00c1689c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1a210"
      ]
    ]
  ],
  "added": [
    [
      "00c1a1cc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c0fc40"
      ]
    ],
    [
      "00c1a1d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1a210"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c16890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md#insn-00c16890) · [`00c1689c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md#insn-00c1689c)
- 新版 [`00c1a1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1a174.md#insn-00c1a1cc)

~~~diff
- 00c16890 ["INT_ADD", "register:40f0:8", ["const:c16890:8", "const:4:8"]]
- 00c16890 ["CALL", null, ["ram:c0c304:8"]]
- 00c16890 bytes 9dd6ff97
- 00c1689c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c1689c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00c1689c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00c1689c ["CBRANCH", null, ["local:b4:8", "tmp:2:1"]]
- 00c1689c bytes cc010054
+ 00c1a1cc ["INT_ADD", "register:40f0:8", ["const:c1a1cc:8", "const:4:8"]]
+ 00c1a1cc ["CALL", null, ["ram:c0fc40:8"]]
+ 00c1a1cc bytes 9dd6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b84e290bc2a2df6238627fc71bcfa22b"></a>

### [`00c16a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md) → [`00c1a344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1a344.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE10__get_yearERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00c16a6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00c1a3a8"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c16a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md#insn-00c16a6c) · [`00c16a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md#insn-00c16a34)
- 新版 [`00c1a3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1a344.md#insn-00c1a3a8) · [`00c1a370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1a344.md#insn-00c1a370)

~~~diff
- 00c16a6c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00c16a6c ["RETURN", null, ["register:0:8"]]
- 00c16a6c bytes c0035fd6
+ 00c1a3a8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00c1a3a8 ["RETURN", null, ["register:0:8"]]
+ 00c1a3a8 bytes c0035fd6
- 00c16a34 ["INT_ADD", "register:40f0:8", ["const:c16a34:8", "const:4:8"]]
- 00c16a34 ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1a370 ["INT_ADD", "register:40f0:8", ["const:c1a370:8", "const:4:8"]]
+ 00c1a370 ["CALL", null, ["callee:00c1b240:8"]]
- 00c16a34 bytes b4030094
+ 00c1a370 bytes b4030094
~~~


<a id="compare-d843bd4df24d7425762c542c036e7b93"></a>

### [`00c17144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md) → [`00c1aa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1aa80.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE10__get_hourERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 call_argument_candidate, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1aa9c",
      "incomplete_value": true,
      "site": "00c1aaac",
      "value": [
        "live",
        "register:4018:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1aaa0",
      "incomplete_value": true,
      "site": "00c1aaac",
      "value": [
        "live",
        "register:4020:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1aaa4",
      "incomplete_value": true,
      "site": "00c1aaac",
      "value": [
        "live",
        "register:4028:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 4
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c17170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md#insn-00c17170) · [`00c17150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md#insn-00c17150)
- 新版 [`00c1aaac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1aa80.md#insn-00c1aaac) · [`00c1aa8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1aa80.md#insn-00c1aa8c)

~~~diff
- 00c17170 ["INT_ADD", "register:40f0:8", ["const:c17170:8", "const:4:8"]]
- 00c17170 ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1aaac ["INT_ADD", "register:40f0:8", ["const:c1aaac:8", "const:4:8"]]
+ 00c1aaac ["CALL", null, ["callee:00c1b240:8"]]
- 00c17170 bytes e5010094
+ 00c1aaac bytes e5010094
- 00c17150 ["COPY", "register:40e8:8", ["register:8:8"]]
- 00c17150 bytes fd030091
+ 00c1aa8c ["COPY", "register:40e8:8", ["register:8:8"]]
+ 00c1aa8c bytes fd030091
~~~


<a id="compare-701b7f7869f39cfb62f2fbf8aeede877"></a>

### [`00c172cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c172cc.md) → [`00c1ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1ac08.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE12__get_minuteERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 57.14% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c172d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c172d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c172d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c172d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c172d4",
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
      "00c1ac0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c1ac10",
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

- 旧版 [`00c172d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c172cc.md#insn-00c172d0) · [`00c172d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c172cc.md#insn-00c172d4)
- 新版 [`00c1ac0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1ac08.md#insn-00c1ac0c)

~~~diff
- 00c172d0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c172d0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c172d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00c172d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c172d0 bytes fd7bbea9
- 00c172d4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c172d4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c172d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00c172d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c172d4 bytes f44f01a9
+ 00c1ac0c ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00c1ac0c ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00c1ac0c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 00c1ac0c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00c1ac0c bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a58f69651657b5c4b03a71757b2d29a"></a>

### [`00c1732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md) → [`00c1ac68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1ac68.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE17__get_white_spaceERS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f970.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63290.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 94.35% / 新版 94.35%

CFGの説明率　旧版 47.62% / 新版 48.39%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1733c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1733c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1ac78"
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
      "unmatched:00c1733c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c173e4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00c1743c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00c1ac78",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c1ad20",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00c1ad78",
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

- 旧版 [`00c1733c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c1733c) · [`00c173e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c173e4) · [`00c1743c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c1743c)

~~~diff
- 00c1733c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c1733c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c1733c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00c1733c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1733c bytes f44f03a9
- 00c173e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c173e4 ["INT_ADD", "register:40f0:8", ["const:c173e4:8", "const:4:8"]]
- 00c173e4 ["CALLIND", null, ["register:0:8"]]
- 00c173e4 bytes 00013fd6
- 00c1743c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1743c ["INT_ADD", "register:40f0:8", ["const:c1743c:8", "const:4:8"]]
- 00c1743c ["CALLIND", null, ["register:0:8"]]
- 00c1743c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3804664847a094bd9d9922ea4946c4ce"></a>

### [`00c1751c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md) → [`00c1ae58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1ae58.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11__get_am_pmERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0fc40.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.86% / 新版 75.86%

CFGの説明率　旧版 56.25% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c17520"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c17520"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c17524"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c17520",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c17524",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c17528",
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
      "00c1ae5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c1ae60",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c1ae64",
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

- 旧版 [`00c17520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md#insn-00c17520) · [`00c17524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md#insn-00c17524) · [`00c17528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md#insn-00c17528)

~~~diff
- 00c17520 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c17520 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c17520 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00c17520 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c17520 bytes fd7bbca9
- 00c17524 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c17524 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c17524 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00c17524 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c17524 bytes f85f01a9
- 00c17528 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c17528 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c17528 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c17528 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c17528 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4764191663dc3897ec9a5d8ed842ee87"></a>

### [`00c17664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17664.md) → [`00c1afa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1afa0.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE13__get_weekdayERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 call_argument_candidate, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 4件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1766c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1766c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1afa8"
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
      "unmatched:00c1766c",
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
      "00c1afa8",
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

- 旧版 [`00c1766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17664.md#insn-00c1766c) · [`00c17690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17664.md#insn-00c17690)
- 新版 [`00c1afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1afa0.md#insn-00c1afcc) · [`00c1afa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1a/00c1afa0.md#insn-00c1afa8)

~~~diff
- 00c1766c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c1766c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c1766c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00c1766c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1766c bytes f44f01a9
- 00c17690 ["INT_ADD", "register:40f0:8", ["const:c17690:8", "const:4:8"]]
- 00c17690 ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1afcc ["INT_ADD", "register:40f0:8", ["const:c1afcc:8", "const:4:8"]]
+ 00c1afcc ["CALL", null, ["callee:00c1b240:8"]]
- 00c17690 bytes 9d000094
+ 00c1afcc bytes 9d000094
+ 00c1afa8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00c1afa8 ["COPY", "tmp:1:8", ["register:4098:8"]]
+ 00c1afa8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
+ 00c1afa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00c1afa8 bytes f44f01a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6547b632479067604c228cdbe3c15a7"></a>

### [`00c176c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c176c4.md) → [`00c1b000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b000.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11__get_year4ERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c1b240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b240.md)

変更の種類 call_argument_candidate, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1b014",
      "incomplete_value": true,
      "site": "00c1b02c",
      "value": [
        "live",
        "register:4010:8"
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
      "definition_site": "00c1b01c",
      "incomplete_value": true,
      "site": "00c1b02c",
      "value": [
        "live",
        "register:4018:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1b020",
      "incomplete_value": true,
      "site": "00c1b02c",
      "value": [
        "live",
        "register:4020:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 3
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c176f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c176c4.md#insn-00c176f0) · [`00c176d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c176c4.md#insn-00c176d0)
- 新版 [`00c1b02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b000.md#insn-00c1b02c) · [`00c1b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b000.md#insn-00c1b00c)

~~~diff
- 00c176f0 ["INT_ADD", "register:40f0:8", ["const:c176f0:8", "const:4:8"]]
- 00c176f0 ["CALL", null, ["callee:00c1b240:8"]]
+ 00c1b02c ["INT_ADD", "register:40f0:8", ["const:c1b02c:8", "const:4:8"]]
+ 00c1b02c ["CALL", null, ["callee:00c1b240:8"]]
- 00c176f0 bytes 85000094
+ 00c1b02c bytes 85000094
- 00c176d0 ["COPY", "register:40e8:8", ["register:8:8"]]
- 00c176d0 bytes fd030091
+ 00c1b00c ["COPY", "register:40e8:8", ["register:8:8"]]
+ 00c1b00c bytes fd030091
~~~


<a id="compare-747ba66fcf545d9461428a2a279b6c5d"></a>

### [`00c17714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md) → [`00c1b050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1b050.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE13__get_percentERS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f980.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c632a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c632a0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 88.71% / 新版 88.71%

CFGの説明率　旧版 45.00% / 新版 46.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c17758"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1786c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c1b094"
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
      "unmatched:00c17758",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1b0c8"
      ]
    ],
    [
      "unmatched:00c1786c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1b1e4"
      ]
    ],
    [
      "unmatched:00c17780",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00c1b094",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1b0c8"
      ]
    ],
    [
      "00c1b1a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1b1e4"
      ]
    ],
    [
      "00c1b0bc",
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

- 旧版 [`00c17758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c17758) · [`00c17780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c17780) · [`00c17810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c17810)

~~~diff
- 00c17758 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00c17758 bytes a0010054
- 00c17780 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17780 ["INT_ADD", "register:40f0:8", ["const:c17780:8", "const:4:8"]]
- 00c17780 ["CALLIND", null, ["register:0:8"]]
- 00c17780 bytes 00013fd6
- 00c17810 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17810 ["INT_ADD", "register:40f0:8", ["const:c17810:8", "const:4:8"]]
- 00c17810 ["CALLIND", null, ["register:0:8"]]
- 00c17810 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d460101b118ecbc7efa768bb4a594912"></a>

### [`00c182f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md) → [`00c1bc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1bc2c.md) _ZNKSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_putES4_RNS_8ios_baseEwPK2tmcc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f9a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c632c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c632c0.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.11% / 新版 85.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 6件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1832c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1bc68"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1bc54",
      "incomplete_value": true,
      "site": "00c1bc6c",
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
            "const:10:8"
          ]
        ]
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
      "unmatched:00c1832c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c1bc68",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c1832c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md#insn-00c1832c) · [`00c18330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md#insn-00c18330)
- 新版 [`00c1bc6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1bc2c.md#insn-00c1bc6c) · [`00c1bc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1b/00c1bc2c.md#insn-00c1bc68)

~~~diff
- 00c1832c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00c1832c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c1832c bytes e80700f9
- 00c18330 ["INT_ADD", "register:40f0:8", ["const:c18330:8", "const:4:8"]]
- 00c18330 ["CALL", null, ["callee:00c632c0:8"]]
+ 00c1bc6c ["INT_ADD", "register:40f0:8", ["const:c1bc6c:8", "const:4:8"]]
+ 00c1bc6c ["CALL", null, ["callee:00c632c0:8"]]
- 00c18330 bytes 9c1d0194
+ 00c1bc6c bytes 951d0194
+ 00c1bc68 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
+ 00c1bc68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c1bc68 bytes e80700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f23c8846a2fab21677d0f21cee5eca73"></a>

### [`00c1877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c1877c.md) → [`00c1c0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c0b8.md) _ZNKSt6__ndk117moneypunct_bynameIcLb0EE16do_negative_signEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 41.67% / 新版 41.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c18794"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1c0d0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c18788"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c18788",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1c0dc"
      ]
    ]
  ],
  "added": [
    [
      "00c1c0c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c1c0dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c18788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c1877c.md#insn-00c18788) · [`00c18794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c1877c.md#insn-00c18794)
- 新版 [`00c1c0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c0b8.md#insn-00c1c0c4)

~~~diff
- 00c18788 ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
- 00c18788 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00c18788 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00c18788 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00c18788 bytes ca000037
- 00c18794 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00c18794 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00c18794 bytes 0001803d
+ 00c1c0c4 ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
+ 00c1c0c4 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00c1c0c4 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00c1c0c4 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00c1c0c4 bytes ca000037
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55320c47a0e5ba9b2efcb2678295a953"></a>

### [`00c18818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18818.md) → [`00c1c154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c154.md) _ZNKSt6__ndk117moneypunct_bynameIcLb1EE14do_curr_symbolEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1881c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18818.md#insn-00c1881c) · [`00c18820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18818.md#insn-00c18820) · [`00c18824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18818.md#insn-00c18824)
- 新版 [`00c1c160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c154.md#insn-00c1c160)

~~~diff
- 00c1881c ["COPY", "register:4048:8", ["register:4000:8"]]
- 00c1881c bytes e90300aa
- 00c18820 ["INT_ADD", "register:4048:8", ["register:4048:8", "const:30:8"]]
- 00c18820 ["LOAD", "tmp:0:1", ["const:1b1:8", "register:4048:8"]]
- 00c18820 ["INT_ZEXT", "register:4050:8", ["tmp:0:1"]]
- 00c18820 bytes 2a0d4338
- 00c18824 ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
- 00c18824 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00c18824 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00c18824 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00c1c160 ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
+ 00c1c160 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00c1c160 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00c1c160 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00c18824 bytes ca000037
+ 00c1c160 bytes ca000037
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-032b4d3263aa18ab517af671799aecd0"></a>

### [`00c18848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18848.md) → [`00c1c184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c184.md) _ZNKSt6__ndk117moneypunct_bynameIcLb1EE16do_positive_signEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c18860"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c18864"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1c19c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c18860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18848.md#insn-00c18860) · [`00c18864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18848.md#insn-00c18864)
- 新版 [`00c1c19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c184.md#insn-00c1c19c)

~~~diff
- 00c18860 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00c18860 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00c18860 bytes 0001803d
- 00c18864 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:10:8"]]
- 00c18864 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c18864 bytes 090900f9
+ 00c1c19c ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00c1c19c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00c1c19c bytes 0001803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7fb9ddee295155bb40f940ecb93ac7f"></a>

### [`00c188e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c188e4.md) → [`00c1c220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c220.md) _ZNKSt6__ndk117moneypunct_bynameIwLb0EE11do_groupingEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c188e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c188e4.md#insn-00c188e8) · [`00c188ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c188e4.md#insn-00c188ec) · [`00c188f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c188e4.md#insn-00c188f0)
- 新版 [`00c1c22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c1c/00c1c220.md#insn-00c1c22c)

~~~diff
- 00c188e8 ["COPY", "register:4048:8", ["register:4000:8"]]
- 00c188e8 bytes e90300aa
- 00c188ec ["INT_ADD", "register:4048:8", ["register:4048:8", "const:18:8"]]
- 00c188ec ["LOAD", "tmp:0:1", ["const:1b1:8", "register:4048:8"]]
- 00c188ec ["INT_ZEXT", "register:4050:8", ["tmp:0:1"]]
- 00c188ec bytes 2a8d4138
- 00c188f0 ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
- 00c188f0 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00c188f0 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00c188f0 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00c1c22c ["INT_RIGHT", "tmp:0:4", ["register:4050:4", "const:0:4"]]
+ 00c1c22c ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00c1c22c ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00c1c22c ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00c188f0 bytes ca000037
+ 00c1c22c bytes ca000037
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1972f826c4351eba7832014b6fb99c29"></a>

### [`00c1de90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md) → [`00c217cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c21/00c217cc.md) _ZNSt6__ndk111__money_putIwE8__formatEPwRS2_S3_jPKwS5_RKNS_5ctypeIwEEbRKNS_10money_base7patternEwwRKNS_12basic_stringIcNS_11char_traitsIcEEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5fa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa50.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c63370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63370.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 72.11% / 新版 72.11%

CFGの説明率　旧版 40.98% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 15件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1de98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1de98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1de9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c1de98",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1de9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1dea0",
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
      "00c217d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00c217d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00c217dc",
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

- 旧版 [`00c1de98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1de98) · [`00c1de9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1de9c) · [`00c1dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1dea0)

~~~diff
- 00c1de98 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c1de98 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c1de98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00c1de98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1de98 bytes fd7b06a9
- 00c1de9c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00c1de9c ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00c1de9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00c1de9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1de9c bytes fc6f07a9
- 00c1dea0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00c1dea0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00c1dea0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00c1dea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1dea0 bytes fa6708a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48ded26e81538a6fec471f4fed8a9383"></a>

### [`00c1e778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e778.md) → [`00c220b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c220b4.md) _ZNSt6__ndk114codecvt_bynameIwc9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633a0.md)

変更の種類 cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 63.64% / 新版 63.64%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e77c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e77c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e780"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c1e77c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1e780",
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
      "00c220b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c220bc",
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

- 旧版 [`00c1e77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e778.md#insn-00c1e77c) · [`00c1e780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e778.md#insn-00c1e780)
- 新版 [`00c220b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c220b4.md#insn-00c220b8)

~~~diff
- 00c1e77c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c1e77c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c1e77c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00c1e77c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c1e77c bytes fd7bbea9
- 00c1e780 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c1e780 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00c1e780 bytes f30b00f9
+ 00c220b8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00c220b8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00c220b8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 00c220b8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00c220b8 bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed8a535f59c695b3f7bfe3d2df6c8991"></a>

### [`00c1e7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7e0.md) → [`00c2211c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c2211c.md) _ZNSt6__ndk114codecvt_bynameIDic9mbstate_tED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fac0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c633e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c633e0.md)

変更の種類 cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 63.64% / 新版 63.64%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e7e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e7e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e7e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c1e7e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1e7e8",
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
      "00c22120",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c22124",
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

- 旧版 [`00c1e7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7e0.md#insn-00c1e7e4) · [`00c1e7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7e0.md#insn-00c1e7e8)
- 新版 [`00c22120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c2211c.md#insn-00c22120)

~~~diff
- 00c1e7e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c1e7e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c1e7e4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00c1e7e4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c1e7e4 bytes fd7bbea9
- 00c1e7e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c1e7e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00c1e7e8 bytes f30b00f9
+ 00c22120 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00c22120 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00c22120 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 00c22120 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00c22120 bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b8a92de507cae7131104d95d477c633"></a>

### [`00c1e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md) → [`00c221b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c221b0.md) FUN_00c221b0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.68% / 新版 74.68%

CFGの説明率　旧版 56.25% / 新版 54.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e878"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e878"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1e87c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c1e878",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1e87c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c1e880",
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
      "00c221b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c221b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c221bc",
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

- 旧版 [`00c1e878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md#insn-00c1e878) · [`00c1e87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md#insn-00c1e87c) · [`00c1e880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md#insn-00c1e880)

~~~diff
- 00c1e878 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c1e878 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c1e878 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00c1e878 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00c1e878 bytes fd7bbda9
- 00c1e87c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c1e87c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00c1e87c bytes f50b00f9
- 00c1e880 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c1e880 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c1e880 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c1e880 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c1e880 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c732cda7487883e0a7116aab34acd4c6"></a>

### [`00c31d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md) → [`00c356c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c356c0.md) _ZNSt6__ndk118__time_get_storageIcE4initERKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c60020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60020.md) · 呼出先 4件 [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f990.md) [`00c60000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60000.md)
- 新版 呼出元 1件 [`00c63940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63940.md) · 呼出先 4件 [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c632b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c632b0.md) [`00c63920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63920.md)

変更の種類 constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 94.94% / 新版 94.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3571c",
      "PARAM",
      [
        "storage",
        "002b27f1",
        null,
        null
      ]
    ],
    [
      "00c35744",
      "PARAM",
      [
        "storage",
        "002ac503",
        null,
        null
      ]
    ],
    [
      "00c35790",
      "PARAM",
      [
        "storage",
        "002af737",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3571c",
      "PARAM",
      [
        "storage",
        "002b34f5",
        null,
        null
      ]
    ],
    [
      "00c35744",
      "PARAM",
      [
        "storage",
        "002ad183",
        null,
        null
      ]
    ],
    [
      "00c35790",
      "PARAM",
      [
        "storage",
        "002b03ee",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c31db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md#insn-00c31db0) · [`00c31db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md#insn-00c31db4) · [`00c31dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md#insn-00c31dbc)
- 新版 [`00c356ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c356c0.md#insn-00c356ec) · [`00c356f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c356c0.md#insn-00c356f0)

~~~diff
- 00c31db0 ["COPY", "register:40a8:8", ["const:2b2000:8"]]
+ 00c356ec ["COPY", "register:40a8:8", ["const:2b3000:8"]]
- 00c31db0 bytes 15b4ffb0
+ 00c356ec bytes f5b3ffd0
- 00c31db4 ["COPY", "tmp:0:8", ["const:7f1:8"]]
- 00c31db4 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c31db4 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c31db4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c356f0 ["COPY", "tmp:0:8", ["const:4f5:8"]]
+ 00c356f0 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c356f0 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c356f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c31db4 bytes b5c61f91
+ 00c356f0 bytes b5d61391
- 00c31dbc ["COPY", "register:40b8:8", ["const:2ac000:8"]]
- 00c31dbc bytes d7b3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b08e2c85fb288b94afd92144f80d368b"></a>

### [`00c483f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c483f4.md) → [`00c4bd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bd30.md) FUN_00c4bd30

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4bda8",
      "PARAM",
      [
        "storage",
        "002ae6e0",
        null,
        null
      ]
    ],
    [
      "00c4bda8",
      "PARAM",
      [
        "storage",
        "0029ee20",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4bda8",
      "PARAM",
      [
        "storage",
        "002af397",
        null,
        null
      ]
    ],
    [
      "00c4bda8",
      "PARAM",
      [
        "storage",
        "0029faa0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c48444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c483f4.md#insn-00c48444) · [`00c48454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c483f4.md#insn-00c48454) · [`00c48458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c483f4.md#insn-00c48458)
- 新版 [`00c4bd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bd30.md#insn-00c4bd80) · [`00c4bd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bd30.md#insn-00c4bd90) · [`00c4bd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bd30.md#insn-00c4bd94)

~~~diff
- 00c48444 ["INT_ADD", "register:40f0:8", ["const:c48444:8", "const:4:8"]]
- 00c48444 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4bd80 ["INT_ADD", "register:40f0:8", ["const:c4bd80:8", "const:4:8"]]
+ 00c4bd80 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c48444 bytes e34b0094
+ 00c4bd80 bytes dc4b0094
- 00c48454 ["COPY", "register:4048:8", ["const:2ae000:8"]]
+ 00c4bd90 ["COPY", "register:4048:8", ["const:2af000:8"]]
- 00c48454 bytes 29b3ffd0
+ 00c4bd90 bytes 29b3ff90
- 00c48458 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c48458 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c48458 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c48458 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4bd94 ["COPY", "tmp:0:8", ["const:397:8"]]
+ 00c4bd94 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4bd94 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4bd94 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c48458 bytes 29811b91
+ 00c4bd94 bytes 295d0e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0fa9dd1e13b31bcdce6a939982e9bd05"></a>

### [`00c52b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md) → [`00c5648c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5648c.md) FUN_00c5648c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c52e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c567c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c56658",
      "PARAM",
      [
        "storage",
        "002a9a53",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c56658",
      "PARAM",
      [
        "storage",
        "002aa6b2",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c52b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md#insn-00c52b7c) · [`00c52b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md#insn-00c52b9c) · [`00c52bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md#insn-00c52bc4)
- 新版 [`00c564b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5648c.md#insn-00c564b8) · [`00c564d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5648c.md#insn-00c564d8) · [`00c56500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5648c.md#insn-00c56500)

~~~diff
- 00c52b7c ["INT_ADD", "register:40f0:8", ["const:c52b7c:8", "const:4:8"]]
- 00c52b7c ["CALL", null, ["callee:00c567c4:8"]]
+ 00c564b8 ["INT_ADD", "register:40f0:8", ["const:c564b8:8", "const:4:8"]]
+ 00c564b8 ["CALL", null, ["callee:00c567c4:8"]]
- 00c52b7c bytes c3000094
+ 00c564b8 bytes c3000094
- 00c52b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52b9c ["INT_ADD", "register:40f0:8", ["const:c52b9c:8", "const:4:8"]]
- 00c52b9c ["CALLIND", null, ["register:0:8"]]
+ 00c564d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c564d8 ["INT_ADD", "register:40f0:8", ["const:c564d8:8", "const:4:8"]]
+ 00c564d8 ["CALLIND", null, ["register:0:8"]]
- 00c52b9c bytes 00013fd6
+ 00c564d8 bytes 00013fd6
- 00c52bc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52bc4 ["INT_ADD", "register:40f0:8", ["const:c52bc4:8", "const:4:8"]]
- 00c52bc4 ["CALLIND", null, ["register:0:8"]]
+ 00c56500 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c56500 ["INT_ADD", "register:40f0:8", ["const:c56500:8", "const:4:8"]]
+ 00c56500 ["CALLIND", null, ["register:0:8"]]
- 00c52bc4 bytes 00013fd6
+ 00c56500 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (63)

[一覧の目次](README.md)

<a id="compare-152f63c6d3bb996e23430d20bf034043"></a>

### [`00b46868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46868.md) → [`00b4a1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a1a4.md) _ZN8firebase4util17jniresultcallback14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b46868"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46868"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4686c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46868",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4686c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4687c",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a1a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a1a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a1b8",
      "READ",
      [
        "storage",
        "01155800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46868.md#insn-00b46868) · [`00b4686c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46868.md#insn-00b4686c) · [`00b46884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46868.md#insn-00b46884)

~~~diff
- 00b46868 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b46868 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b46868 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46868 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46868 bytes f44fbea9
- 00b4686c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4686c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4686c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4686c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4686c bytes fd7b01a9
- 00b46884 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46884 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b46884 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cfa75cee752704f5d129d104939292a"></a>

### [`00b46914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md) → [`00b4a250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a250.md) _ZN8firebase4util17jniresultcallback13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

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
      "site": "00b46954"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a290"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46930"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46928",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a294"
      ]
    ],
    [
      "unmatched:00b46938",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a264",
      "READ",
      [
        "storage",
        "01155800",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a26c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a294"
      ]
    ],
    [
      "00b4a274",
      "PARAM",
      [
        "storage",
        "002b11a4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md#insn-00b46930) · [`00b4694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md#insn-00b4694c) · [`00b46954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md#insn-00b46954)
- 新版 [`00b4a288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a250.md#insn-00b4a288)

~~~diff
- 00b46930 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46930 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46930 bytes 410100b5
- 00b4694c ["INT_ADD", "register:40f0:8", ["const:b4694c:8", "const:4:8"]]
- 00b4694c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4a288 ["INT_ADD", "register:40f0:8", ["const:b4a288:8", "const:4:8"]]
+ 00b4a288 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4694c bytes 3d560494
+ 00b4a288 bytes 36560494
- 00b46954 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:990:8"]]
- 00b46954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46954 bytes 80ca04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b88c57ed4178420aa71ed71b19033f7f"></a>

### [`00b469c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b469c0.md) → [`00b4a2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a2fc.md) _ZN8firebase4util26cppthreaddispatchercontext19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b469ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a328"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a310",
      "incomplete_value": true,
      "site": "00b4a310",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b469d4",
      "incomplete_value": true,
      "site": "00b469d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a30c",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a310",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b469f0"
      ]
    ],
    [
      "unmatched:00b469e0",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a30c",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a310",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a32c"
      ]
    ],
    [
      "00b4a31c",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b469d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b469c0.md#insn-00b469d4) · [`00b469e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b469c0.md#insn-00b469e4) · [`00b469ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b469c0.md#insn-00b469ec)
- 新版 [`00b4a310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a2fc.md#insn-00b4a310)

~~~diff
- 00b469d4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b469d4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4a310 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a310 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b469d4 bytes e80000b5
+ 00b4a310 bytes e80000b5
- 00b469e4 ["INT_ADD", "register:40f0:8", ["const:b469e4:8", "const:4:8"]]
- 00b469e4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b469e4 bytes 17560494
- 00b469ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00b469ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b469ec bytes 60de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3f0745c1d450e4537fcfd6d6373dcd6"></a>

### [`00b46a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md) → [`00b4a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a3c0.md) _ZN8firebase4util26cppthreaddispatchercontext10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b46a84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a88"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46a84",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46a88",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a3d0",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a3c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a3c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a3d0",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md#insn-00b46a84) · [`00b46a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md#insn-00b46a88) · [`00b46a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md#insn-00b46a98)
- 新版 [`00b4a3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a3c0.md#insn-00b4a3d4)

~~~diff
- 00b46a84 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46a84 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46a84 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46a84 bytes f30f1ef8
- 00b46a88 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46a88 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46a88 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46a88 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46a88 bytes fd7b01a9
- 00b46a98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46a98 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b4a3d4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a3d4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b46a98 bytes 080100b5
+ 00b4a3d4 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-989d7d666ad8b824deb712de9b9b5a23"></a>

### [`00b46ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md) → [`00b4a410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a410.md) _ZN8firebase4util26cppthreaddispatchercontext15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 58.97% / 新版 58.97%

CFGの説明率　旧版 6.25% / 新版 8.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46b5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a498"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4a444",
      "incomplete_value": true,
      "site": "00b4a450",
      "value": [
        "LOAD",
        "8",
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
                "register:4048:8"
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
    "old": {
      "definition_site": "00b46b08",
      "incomplete_value": true,
      "site": "00b46b14",
      "value": [
        "LOAD",
        "8",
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
                "register:4048:8"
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
      "00b4a424",
      "READ",
      [
        "storage",
        "011269c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a430",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46b60"
      ]
    ],
    [
      "unmatched:00b46b08",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a424",
      "READ",
      [
        "storage",
        "01155830",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a430",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a49c"
      ]
    ],
    [
      "00b4a444",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md#insn-00b46b14) · [`00b46b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md#insn-00b46b28) · [`00b46b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md#insn-00b46b40)
- 新版 [`00b4a450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a410.md#insn-00b4a450)

~~~diff
- 00b46b14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46b14 ["INT_ADD", "register:40f0:8", ["const:b46b14:8", "const:4:8"]]
- 00b46b14 ["CALLIND", null, ["register:0:8"]]
+ 00b4a450 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4a450 ["INT_ADD", "register:40f0:8", ["const:b4a450:8", "const:4:8"]]
+ 00b4a450 ["CALLIND", null, ["register:0:8"]]
- 00b46b14 bytes 00013fd6
+ 00b4a450 bytes 00013fd6
- 00b46b28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46b28 ["INT_ADD", "register:40f0:8", ["const:b46b28:8", "const:4:8"]]
- 00b46b28 ["CALLIND", null, ["register:0:8"]]
- 00b46b28 bytes 00013fd6
- 00b46b40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46b40 ["INT_ADD", "register:40f0:8", ["const:b46b40:8", "const:4:8"]]
- 00b46b40 ["CALLIND", null, ["register:0:8"]]
- 00b46b40 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82576ac1032bb03a2f55b56bc25fdabb"></a>

### [`00b46b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46b70.md) → [`00b4a4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a4ac.md) _ZN8firebase4util26cppthreaddispatchercontext12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 45.00% / 新版 45.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46b70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46b74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46b74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46b70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46b74",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46b78",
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
      "00b4a4ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4a4b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a4b4",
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

- 旧版 [`00b46b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46b70.md#insn-00b46b70) · [`00b46b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46b70.md#insn-00b46b74) · [`00b46b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46b70.md#insn-00b46b78)

~~~diff
- 00b46b70 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b46b70 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b46b70 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46b70 bytes f50f1df8
- 00b46b74 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b46b74 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b46b74 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46b74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46b74 bytes f44f01a9
- 00b46b78 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46b78 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46b78 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b46b78 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46b78 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f4f7bc83f5d758748a6545151f7820d"></a>

### [`00b46cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md) → [`00b4a5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a5f8.md) _ZN8firebase4util26cppthreaddispatchercontext13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b46cfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a638"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46cd8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46cd0",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46cd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a63c"
      ]
    ],
    [
      "unmatched:00b46ce0",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a60c",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a614",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a63c"
      ]
    ],
    [
      "00b4a61c",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md#insn-00b46cd8) · [`00b46cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md#insn-00b46cf4) · [`00b46cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md#insn-00b46cfc)
- 新版 [`00b4a630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a5f8.md#insn-00b4a630)

~~~diff
- 00b46cd8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46cd8 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b46cd8 bytes 410100b5
- 00b46cf4 ["INT_ADD", "register:40f0:8", ["const:b46cf4:8", "const:4:8"]]
- 00b46cf4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4a630 ["INT_ADD", "register:40f0:8", ["const:b4a630:8", "const:4:8"]]
+ 00b4a630 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46cf4 bytes 53550494
+ 00b4a630 bytes 4c550494
- 00b46cfc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
- 00b46cfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46cfc bytes 80de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d21f8855a7c1a33f316367e5b7b5dd0c"></a>

### [`00b46d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d68.md) → [`00b4a6a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a6a4.md) _ZN8firebase4util19cppthreaddispatcher19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocator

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
      "site": "00b46d68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46d68",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46d6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a6b4",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a6a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a6a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a6b4",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d68.md#insn-00b46d68) · [`00b46d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d68.md#insn-00b46d6c) · [`00b46d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d68.md#insn-00b46d7c)
- 新版 [`00b4a6b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a6a4.md#insn-00b4a6b8)

~~~diff
- 00b46d68 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46d68 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46d68 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46d68 bytes f30f1ef8
- 00b46d6c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46d6c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46d6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46d6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46d6c bytes fd7b01a9
- 00b46d7c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46d7c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4a6b8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a6b8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b46d7c bytes e80000b5
+ 00b4a6b8 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-560e7db086dec2fff398a389427b8ae0"></a>

### [`00b46da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md) → [`00b4a6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a6e4.md) _ZN8firebase4util19cppthreaddispatcher19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocator

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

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
      "site": "00b46dd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a710"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a6f8",
      "incomplete_value": true,
      "site": "00b4a6f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46dbc",
      "incomplete_value": true,
      "site": "00b46dbc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a6f4",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46dc4",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46dcc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4a6f4",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a700",
      "PARAM",
      [
        "storage",
        "002bba9d",
        null,
        "string"
      ]
    ],
    [
      "00b4a708",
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

- 旧版 [`00b46dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md#insn-00b46dbc) · [`00b46dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md#insn-00b46dcc) · [`00b46dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md#insn-00b46dd4)
- 新版 [`00b4a6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a6e4.md#insn-00b4a6f8)

~~~diff
- 00b46dbc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46dbc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b4a6f8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a6f8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46dbc bytes e80000b5
+ 00b4a6f8 bytes e80000b5
- 00b46dcc ["INT_ADD", "register:40f0:8", ["const:b46dcc:8", "const:4:8"]]
- 00b46dcc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46dcc bytes 1d550494
- 00b46dd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b46dd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46dd4 bytes 60fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de0d8eb444325aca34f5262322417ac4"></a>

### [`00b46de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46de8.md) → [`00b4a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a724.md) _ZN8firebase4util19cppthreaddispatcher10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b46e18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a754"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a738",
      "incomplete_value": true,
      "site": "00b4a738",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46dfc",
      "incomplete_value": true,
      "site": "00b46dfc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a734",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a738",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46e1c"
      ]
    ],
    [
      "unmatched:00b46e08",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a734",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a738",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a758"
      ]
    ],
    [
      "00b4a744",
      "PARAM",
      [
        "storage",
        "002bba9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46de8.md#insn-00b46dfc) · [`00b46e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46de8.md#insn-00b46e10) · [`00b46e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46de8.md#insn-00b46e18)
- 新版 [`00b4a738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a724.md#insn-00b4a738)

~~~diff
- 00b46dfc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46dfc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4a738 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a738 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46dfc bytes 080100b5
+ 00b4a738 bytes 080100b5
- 00b46e10 ["INT_ADD", "register:40f0:8", ["const:b46e10:8", "const:4:8"]]
- 00b46e10 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46e10 bytes 0c550494
- 00b46e18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b46e18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46e18 bytes 60fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4c1225cda72044cef1bbe95e4357929"></a>

### [`00b46e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md) → [`00b4a768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a768.md) _ZN8firebase4util19cppthreaddispatcher10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a798"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46e3c",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46e40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a79c"
      ]
    ],
    [
      "unmatched:00b46e48",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a778",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a77c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a79c"
      ]
    ],
    [
      "00b4a784",
      "PARAM",
      [
        "storage",
        "002bba9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md#insn-00b46e40) · [`00b46e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md#insn-00b46e54) · [`00b46e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md#insn-00b46e5c)
- 新版 [`00b4a790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a768.md#insn-00b4a790)

~~~diff
- 00b46e40 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46e40 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b46e40 bytes 080100b5
- 00b46e54 ["INT_ADD", "register:40f0:8", ["const:b46e54:8", "const:4:8"]]
- 00b46e54 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4a790 ["INT_ADD", "register:40f0:8", ["const:b4a790:8", "const:4:8"]]
+ 00b4a790 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46e54 bytes fb540494
+ 00b4a790 bytes f4540494
- 00b46e5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b46e5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46e5c bytes 60fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bed882795eacef6ee6e962ebf3c2a1f"></a>

### [`00b46e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e7c.md) → [`00b4a7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a7b8.md) _ZN8firebase4util19cppthreaddispatcher15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.36% / 新版 74.36%

CFGの説明率　旧版 20.00% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e80"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46e7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46e80",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46e84",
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
      "00b4a7b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4a7bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a7c0",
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

- 旧版 [`00b46e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e7c.md#insn-00b46e7c) · [`00b46e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e7c.md#insn-00b46e80) · [`00b46e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e7c.md#insn-00b46e84)

~~~diff
- 00b46e7c ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b46e7c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b46e7c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46e7c bytes f50f1df8
- 00b46e80 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b46e80 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b46e80 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46e80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46e80 bytes f44f01a9
- 00b46e84 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46e84 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46e84 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b46e84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46e84 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97da82e0d8ae384853a37ef9c5310a28"></a>

### [`00b46fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md) → [`00b4a8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a8f4.md) _ZN8firebase4util19cppthreaddispatcher14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b46ff8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a934"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46fd4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46fcc",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46fd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a938"
      ]
    ],
    [
      "unmatched:00b46fdc",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a908",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a910",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a938"
      ]
    ],
    [
      "00b4a918",
      "PARAM",
      [
        "storage",
        "002bba9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md#insn-00b46fd4) · [`00b46ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md#insn-00b46ff0) · [`00b46ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md#insn-00b46ff8)
- 新版 [`00b4a92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a8f4.md#insn-00b4a92c)

~~~diff
- 00b46fd4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46fd4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46fd4 bytes 410100b5
- 00b46ff0 ["INT_ADD", "register:40f0:8", ["const:b46ff0:8", "const:4:8"]]
- 00b46ff0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4a92c ["INT_ADD", "register:40f0:8", ["const:b4a92c:8", "const:4:8"]]
+ 00b4a92c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46ff0 bytes 94540494
+ 00b4a92c bytes 8d540494
- 00b46ff8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b46ff8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46ff8 bytes 80fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b8cdc8f93555fa2f0d194b833c2e4cc"></a>

### [`00b47064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md) → [`00b4a9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a9a0.md) _ZN8firebase4util19cppthreaddispatcher13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b470a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a9e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47080"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47078",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a9e4"
      ]
    ],
    [
      "unmatched:00b47088",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a9b4",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a9bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a9e4"
      ]
    ],
    [
      "00b4a9c4",
      "PARAM",
      [
        "storage",
        "002bba9d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md#insn-00b47080) · [`00b4709c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md#insn-00b4709c) · [`00b470a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md#insn-00b470a4)
- 新版 [`00b4a9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a9a0.md#insn-00b4a9d8)

~~~diff
- 00b47080 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47080 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b47080 bytes 410100b5
- 00b4709c ["INT_ADD", "register:40f0:8", ["const:b4709c:8", "const:4:8"]]
- 00b4709c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4a9d8 ["INT_ADD", "register:40f0:8", ["const:b4a9d8:8", "const:4:8"]]
+ 00b4a9d8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4709c bytes 69540494
+ 00b4a9d8 bytes 62540494
- 00b470a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b470a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b470a4 bytes 80fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9d3befb8ff2a47793616a0a57691c89"></a>

### [`00b47110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47110.md) → [`00b4aa4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aa4c.md) _ZN8firebase4util3log19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b4713c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4aa78"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4aa60",
      "incomplete_value": true,
      "site": "00b4aa60",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47124",
      "incomplete_value": true,
      "site": "00b47124",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4aa5c",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aa60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47140"
      ]
    ],
    [
      "unmatched:00b47130",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4aa5c",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aa60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4aa7c"
      ]
    ],
    [
      "00b4aa6c",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47110.md#insn-00b47124) · [`00b47134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47110.md#insn-00b47134) · [`00b4713c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47110.md#insn-00b4713c)
- 新版 [`00b4aa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aa4c.md#insn-00b4aa60)

~~~diff
- 00b47124 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b47124 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4aa60 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4aa60 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47124 bytes e80000b5
+ 00b4aa60 bytes e80000b5
- 00b47134 ["INT_ADD", "register:40f0:8", ["const:b47134:8", "const:4:8"]]
- 00b47134 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47134 bytes 43540494
- 00b4713c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b4713c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4713c bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-761a45b7fcfb7d165058278af51c5825"></a>

### [`00b47150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47150.md) → [`00b4aa8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aa8c.md) _ZN8firebase4util3log19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b4717c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4aab8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4aaa0",
      "incomplete_value": true,
      "site": "00b4aaa0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47164",
      "incomplete_value": true,
      "site": "00b47164",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4aa9c",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aaa0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47180"
      ]
    ],
    [
      "unmatched:00b4716c",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4aa9c",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aaa0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4aabc"
      ]
    ],
    [
      "00b4aaa8",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47150.md#insn-00b47164) · [`00b47174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47150.md#insn-00b47174) · [`00b4717c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47150.md#insn-00b4717c)
- 新版 [`00b4aaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aa8c.md#insn-00b4aaa0)

~~~diff
- 00b47164 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b47164 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4aaa0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4aaa0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47164 bytes e80000b5
+ 00b4aaa0 bytes e80000b5
- 00b47174 ["INT_ADD", "register:40f0:8", ["const:b47174:8", "const:4:8"]]
- 00b47174 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47174 bytes 33540494
- 00b4717c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b4717c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4717c bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36ff9e9d03220336ceef96258a4f9f2c"></a>

### [`00b47190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47190.md) → [`00b4aacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aacc.md) _ZN8firebase4util3log10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b471c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4aafc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4aae0",
      "incomplete_value": true,
      "site": "00b4aae0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b471a4",
      "incomplete_value": true,
      "site": "00b471a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4aadc",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b471b0",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b471b8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4aadc",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aaec",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ],
    [
      "00b4aaf4",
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

- 旧版 [`00b471a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47190.md#insn-00b471a4) · [`00b471b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47190.md#insn-00b471b8) · [`00b471c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47190.md#insn-00b471c0)
- 新版 [`00b4aae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aacc.md#insn-00b4aae0)

~~~diff
- 00b471a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b471a4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4aae0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4aae0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b471a4 bytes 080100b5
+ 00b4aae0 bytes 080100b5
- 00b471b8 ["INT_ADD", "register:40f0:8", ["const:b471b8:8", "const:4:8"]]
- 00b471b8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b471b8 bytes 22540494
- 00b471c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b471c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b471c0 bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e3ea784894542f6fbf4082207bc601f"></a>

### [`00b471d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md) → [`00b4ab10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ab10.md) _ZN8firebase4util3log10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b47204"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ab40"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4ab24",
      "incomplete_value": true,
      "site": "00b4ab24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b471e8",
      "incomplete_value": true,
      "site": "00b471e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4ab20",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ab24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47208"
      ]
    ],
    [
      "unmatched:00b471f0",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4ab20",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ab24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ab44"
      ]
    ],
    [
      "00b4ab2c",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b471e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md#insn-00b471e8) · [`00b471fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md#insn-00b471fc) · [`00b47204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md#insn-00b47204)
- 新版 [`00b4ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ab10.md#insn-00b4ab24) · [`00b4ab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ab10.md#insn-00b4ab38)

~~~diff
- 00b471e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b471e8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b4ab24 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4ab24 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b471e8 bytes 080100b5
+ 00b4ab24 bytes 080100b5
- 00b471fc ["INT_ADD", "register:40f0:8", ["const:b471fc:8", "const:4:8"]]
- 00b471fc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ab38 ["INT_ADD", "register:40f0:8", ["const:b4ab38:8", "const:4:8"]]
+ 00b4ab38 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b471fc bytes 11540494
+ 00b4ab38 bytes 0a540494
- 00b47204 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b47204 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47204 bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-870a4a2927f3725e2511dd1b1415c5e8"></a>

### [`00b472c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b472c0.md) → [`00b4abfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4abfc.md) _ZN8firebase4util3log12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 52.50% / 新版 52.50%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b472c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b472c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b472c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b472c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b472c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b472c8",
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
      "00b4abfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4ac00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4ac04",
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

- 旧版 [`00b472c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b472c0.md#insn-00b472c0) · [`00b472c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b472c0.md#insn-00b472c4) · [`00b472c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b472c0.md#insn-00b472c8)

~~~diff
- 00b472c0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b472c0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b472c0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b472c0 bytes f50f1df8
- 00b472c4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b472c4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b472c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b472c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b472c4 bytes f44f01a9
- 00b472c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b472c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b472c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b472c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b472c8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50fe37a20c359e0e438b2874e1ce99d1"></a>

### [`00b47360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md) → [`00b4ac9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ac9c.md) _ZN8firebase4util3log14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b473a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4acdc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4737c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47374",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4737c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ace0"
      ]
    ],
    [
      "unmatched:00b47384",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4acb0",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4acb8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ace0"
      ]
    ],
    [
      "00b4acc0",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4737c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md#insn-00b4737c) · [`00b47398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md#insn-00b47398) · [`00b473a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md#insn-00b473a0)
- 新版 [`00b4acd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ac9c.md#insn-00b4acd4)

~~~diff
- 00b4737c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4737c ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b4737c bytes 410100b5
- 00b47398 ["INT_ADD", "register:40f0:8", ["const:b47398:8", "const:4:8"]]
- 00b47398 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4acd4 ["INT_ADD", "register:40f0:8", ["const:b4acd4:8", "const:4:8"]]
+ 00b4acd4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47398 bytes aa530494
+ 00b4acd4 bytes a3530494
- 00b473a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a18:8"]]
- 00b473a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b473a0 bytes 800e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-898e8f34810ba44b8e818309b18280be"></a>

### [`00b4740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md) → [`00b4ad48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ad48.md) _ZN8firebase4util3log13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ad88",
      "incomplete_value": true,
      "site": "00b4ad88",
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
            "const:888:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4744c",
      "incomplete_value": true,
      "site": "00b4744c",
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
            "const:a18:8"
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
      "definition_site": "00b4ad64",
      "incomplete_value": true,
      "site": "00b4ad64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47428",
      "incomplete_value": true,
      "site": "00b47428",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ad6c",
      "incomplete_value": false,
      "site": "00b4ad80",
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
            "const:ab1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47430",
      "incomplete_value": false,
      "site": "00b47444",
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
            "const:d9e:8"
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
      "00b4ad5c",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad6c",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ],
    [
      "00b4ad88",
      "WRITE",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ad5c",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad6c",
      "PARAM",
      [
        "storage",
        "002bcab1",
        null,
        "string"
      ]
    ],
    [
      "00b4ad88",
      "WRITE",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md#insn-00b47444) · [`00b4744c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md#insn-00b4744c) · [`00b47418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md#insn-00b47418)
- 新版 [`00b4ad80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ad48.md#insn-00b4ad80) · [`00b4ad88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ad48.md#insn-00b4ad88) · [`00b4ad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ad48.md#insn-00b4ad54)

~~~diff
- 00b47444 ["INT_ADD", "register:40f0:8", ["const:b47444:8", "const:4:8"]]
- 00b47444 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ad80 ["INT_ADD", "register:40f0:8", ["const:b4ad80:8", "const:4:8"]]
+ 00b4ad80 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47444 bytes 7f530494
+ 00b4ad80 bytes 78530494
- 00b4744c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a18:8"]]
- 00b4744c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ad88 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
+ 00b4ad88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4744c bytes 800e05f9
+ 00b4ad88 bytes 804604f9
- 00b47418 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ad54 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b47418 bytes f42e00f0
+ 00b4ad54 bytes 543000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4108dc359a69ea6a993d0edf930e712c"></a>

### [`00b4747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md) → [`00b4adb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4adb8.md) _ZN8firebase4util3log10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4add4",
      "incomplete_value": false,
      "site": "00b4add8",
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
      "definition_site": "00b47498",
      "incomplete_value": false,
      "site": "00b4749c",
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
      "definition_site": "00b4ade4",
      "incomplete_value": true,
      "site": "00b4adf0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b474a8",
      "incomplete_value": true,
      "site": "00b474b4",
      "value": [
        "LOAD",
        "8",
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
      "00b4add4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4ade4",
      "DATA",
      [
        "storage",
        "01126a30",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4add4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4ade4",
      "DATA",
      [
        "storage",
        "011558a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4749c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b4749c) · [`00b47494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b47494) · [`00b47498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b47498)
- 新版 [`00b4add8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4adb8.md#insn-00b4add8) · [`00b4add0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4adb8.md#insn-00b4add0) · [`00b4add4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4adb8.md#insn-00b4add4)

~~~diff
- 00b4749c ["INT_ADD", "register:40f0:8", ["const:b4749c:8", "const:4:8"]]
- 00b4749c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4add8 ["INT_ADD", "register:40f0:8", ["const:b4add8:8", "const:4:8"]]
+ 00b4add8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4749c bytes a5530494
+ 00b4add8 bytes 9e530494
- 00b47494 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4add0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b47494 bytes 00bbffd0
+ 00b4add0 bytes 00bbff90
- 00b47498 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b47498 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47498 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47498 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4add4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4add4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4add4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4add4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47498 bytes 003c1691
+ 00b4add4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17a3ecbded46f88285cecde30990c2db"></a>

### [`00b474f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474f8.md) → [`00b4ae34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ae34.md) _ZN8firebase4util10uribuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00b474f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b474f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b474fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4ae44",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ae34",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4ae38",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4ae44",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b474f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474f8.md#insn-00b474f8) · [`00b474fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474f8.md#insn-00b474fc) · [`00b4751c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474f8.md#insn-00b4751c)

~~~diff
- 00b474f8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b474f8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b474f8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b474f8 bytes f30f1ef8
- 00b474fc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b474fc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b474fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b474fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b474fc bytes fd7b01a9
- 00b4751c ["INT_ADD", "register:40f0:8", ["const:b4751c:8", "const:4:8"]]
- 00b4751c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4751c bytes 49530494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a012d7efe7e060325ce6833379df5957"></a>

### [`00b47538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md) → [`00b4ae74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ae74.md) _ZN8firebase4util10uribuilder10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4aea4",
      "incomplete_value": true,
      "site": "00b4aea4",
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
    "old": {
      "definition_site": "00b47568",
      "incomplete_value": true,
      "site": "00b47568",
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
            "const:a38:8"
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
      "definition_site": "00b4ae88",
      "incomplete_value": true,
      "site": "00b4ae88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4754c",
      "incomplete_value": true,
      "site": "00b4754c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ae94",
      "incomplete_value": false,
      "site": "00b4ae9c",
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
            "const:fb4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47558",
      "incomplete_value": false,
      "site": "00b47560",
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
            "const:2fd:8"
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
      "00b4ae84",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ae94",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b4aea4",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ae84",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ae94",
      "PARAM",
      [
        "storage",
        "002affb4",
        null,
        "string"
      ]
    ],
    [
      "00b4aea4",
      "WRITE",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47560) · [`00b47568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47568) · [`00b47544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47544)
- 新版 [`00b4ae9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ae74.md#insn-00b4ae9c) · [`00b4aea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ae74.md#insn-00b4aea4) · [`00b4ae80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ae74.md#insn-00b4ae80)

~~~diff
- 00b47560 ["INT_ADD", "register:40f0:8", ["const:b47560:8", "const:4:8"]]
- 00b47560 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ae9c ["INT_ADD", "register:40f0:8", ["const:b4ae9c:8", "const:4:8"]]
+ 00b4ae9c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47560 bytes 38530494
+ 00b4ae9c bytes 31530494
- 00b47568 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
- 00b47568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4aea4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00b4aea4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47568 bytes 601e05f9
+ 00b4aea4 bytes 605604f9
- 00b47544 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ae80 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47544 bytes f32e00f0
+ 00b4ae80 bytes 533000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57524a4ec2611558470cd6659e3dc950"></a>

### [`00b4757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md) → [`00b4aeb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aeb8.md) _ZN8firebase4util10uribuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4aee8",
      "incomplete_value": true,
      "site": "00b4aee8",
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
    "old": {
      "definition_site": "00b475ac",
      "incomplete_value": true,
      "site": "00b475ac",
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
            "const:a38:8"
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
      "definition_site": "00b4aecc",
      "incomplete_value": true,
      "site": "00b4aecc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47590",
      "incomplete_value": true,
      "site": "00b47590",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4aed4",
      "incomplete_value": false,
      "site": "00b4aee0",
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
            "const:fb4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47598",
      "incomplete_value": false,
      "site": "00b475a4",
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
            "const:2fd:8"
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
      "00b4aec8",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aed4",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b4aee8",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4aec8",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aed4",
      "PARAM",
      [
        "storage",
        "002affb4",
        null,
        "string"
      ]
    ],
    [
      "00b4aee8",
      "WRITE",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b475a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b475a4) · [`00b475ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b475ac) · [`00b47588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b47588)
- 新版 [`00b4aee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aeb8.md#insn-00b4aee0) · [`00b4aee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aeb8.md#insn-00b4aee8) · [`00b4aec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aeb8.md#insn-00b4aec4)

~~~diff
- 00b475a4 ["INT_ADD", "register:40f0:8", ["const:b475a4:8", "const:4:8"]]
- 00b475a4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4aee0 ["INT_ADD", "register:40f0:8", ["const:b4aee0:8", "const:4:8"]]
+ 00b4aee0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b475a4 bytes 27530494
+ 00b4aee0 bytes 20530494
- 00b475ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
- 00b475ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4aee8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00b4aee8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b475ac bytes 601e05f9
+ 00b4aee8 bytes 605604f9
- 00b47588 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4aec4 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47588 bytes f32e00f0
+ 00b4aec4 bytes 533000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95b0a31c0c00c07a9303f83b86d3312c"></a>

### [`00b475cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md) → [`00b4af08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4af08.md) _ZN8firebase4util10uribuilder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 64.10% / 新版 64.10%

CFGの説明率　旧版 33.33% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4af90",
      "incomplete_value": true,
      "site": "00b4af90",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47654",
      "incomplete_value": true,
      "site": "00b47654",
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
            "const:a40:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47628"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4af64"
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
      "00b4af1c",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47600",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47628",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4af88"
      ]
    ]
  ],
  "added": [
    [
      "00b4af1c",
      "READ",
      [
        "storage",
        "011558b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4af3c",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4af64",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4af88"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md#insn-00b4760c) · [`00b47620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md#insn-00b47620) · [`00b47628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md#insn-00b47628)

~~~diff
- 00b4760c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4760c ["INT_ADD", "register:40f0:8", ["const:b4760c:8", "const:4:8"]]
- 00b4760c ["CALLIND", null, ["register:0:8"]]
- 00b4760c bytes 00013fd6
- 00b47620 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47620 ["INT_ADD", "register:40f0:8", ["const:b47620:8", "const:4:8"]]
- 00b47620 ["CALLIND", null, ["register:0:8"]]
- 00b47620 bytes 00013fd6
- 00b47628 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00b47628 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc98ce7b516f7bb1e1b10aad44154c73"></a>

### [`00b47668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md) → [`00b4afa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4afa4.md) _ZN8firebase4util10uribuilder12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 77.78% / 新版 70.00%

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
      "site": "00b476a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b030",
      "incomplete_value": true,
      "site": "00b4b030",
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
    "old": {
      "definition_site": "00b476f4",
      "incomplete_value": true,
      "site": "00b476f4",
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
            "const:a38:8"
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
      "site": "00b4afe0"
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
      "00b4afb8",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4afc4",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b476a4",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4afb8",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4afc4",
      "READ",
      [
        "storage",
        "011558b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4afe0",
      "WRITE",
      [
        "storage",
        "011558b0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md#insn-00b47680) · [`00b476a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md#insn-00b476a0) · [`00b476a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md#insn-00b476a4)
- 新版 [`00b4afbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4afa4.md#insn-00b4afbc)

~~~diff
- 00b47680 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47680 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b4afbc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4afbc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b47680 bytes c10300b4
+ 00b4afbc bytes c10300b4
- 00b476a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b476a0 ["INT_ADD", "register:40f0:8", ["const:b476a0:8", "const:4:8"]]
- 00b476a0 ["CALLIND", null, ["register:0:8"]]
- 00b476a0 bytes 00013fd6
- 00b476a4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b476a4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b476a4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a40:8"]]
- 00b476a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b476a4 bytes bf022939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10e1f6603577e7ff1e699ff9dd4fb6d9"></a>

### [`00b47708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md) → [`00b4b044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b044.md) _ZN8firebase4util10uribuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b47748"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b084"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47724"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4771c",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47724",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b088"
      ]
    ],
    [
      "unmatched:00b4772c",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b058",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b060",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b088"
      ]
    ],
    [
      "00b4b068",
      "PARAM",
      [
        "storage",
        "002affb4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md#insn-00b47724) · [`00b47740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md#insn-00b47740) · [`00b47748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md#insn-00b47748)
- 新版 [`00b4b07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b044.md#insn-00b4b07c)

~~~diff
- 00b47724 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47724 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47724 bytes 410100b5
- 00b47740 ["INT_ADD", "register:40f0:8", ["const:b47740:8", "const:4:8"]]
- 00b47740 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b07c ["INT_ADD", "register:40f0:8", ["const:b4b07c:8", "const:4:8"]]
+ 00b4b07c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47740 bytes c0520494
+ 00b4b07c bytes b9520494
- 00b47748 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a38:8"]]
- 00b47748 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47748 bytes 801e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a19cb28efddb4a66b0561db8e43fb15f"></a>

### [`00b47778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md) → [`00b4b0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0b4.md) _ZN8firebase4util10uribuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4b0d0",
      "incomplete_value": false,
      "site": "00b4b0d4",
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
      "definition_site": "00b47794",
      "incomplete_value": false,
      "site": "00b47798",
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
      "definition_site": "00b4b0e0",
      "incomplete_value": true,
      "site": "00b4b0ec",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b477a4",
      "incomplete_value": true,
      "site": "00b477b0",
      "value": [
        "LOAD",
        "8",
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
      "00b4b0d0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4b0e0",
      "DATA",
      [
        "storage",
        "01126a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b0d0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4b0e0",
      "DATA",
      [
        "storage",
        "011558b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b47798) · [`00b47790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b47790) · [`00b47794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b47794)
- 新版 [`00b4b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0b4.md#insn-00b4b0d4) · [`00b4b0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0b4.md#insn-00b4b0cc) · [`00b4b0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0b4.md#insn-00b4b0d0)

~~~diff
- 00b47798 ["INT_ADD", "register:40f0:8", ["const:b47798:8", "const:4:8"]]
- 00b47798 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4b0d4 ["INT_ADD", "register:40f0:8", ["const:b4b0d4:8", "const:4:8"]]
+ 00b4b0d4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47798 bytes e6520494
+ 00b4b0d4 bytes df520494
- 00b47790 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4b0cc ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b47790 bytes 00bbffb0
+ 00b4b0cc bytes e0baffd0
- 00b47794 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b47794 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47794 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47794 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b0d0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4b0d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b0d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b0d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47794 bytes 00600f91
+ 00b4b0d0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-214b014184257988bd8a0a2845556df8"></a>

### [`00b477b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md) → [`00b4b0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0f0.md) _ZN8firebase4util10uribuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b130",
      "incomplete_value": true,
      "site": "00b4b130",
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
    "old": {
      "definition_site": "00b477f4",
      "incomplete_value": true,
      "site": "00b477f4",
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
            "const:a38:8"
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
      "definition_site": "00b4b10c",
      "incomplete_value": true,
      "site": "00b4b10c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b477d0",
      "incomplete_value": true,
      "site": "00b477d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b114",
      "incomplete_value": false,
      "site": "00b4b128",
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
            "const:fb4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b477d8",
      "incomplete_value": false,
      "site": "00b477ec",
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
            "const:2fd:8"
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
      "00b4b104",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b114",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b4b130",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b104",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b114",
      "PARAM",
      [
        "storage",
        "002affb4",
        null,
        "string"
      ]
    ],
    [
      "00b4b130",
      "WRITE",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b477ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477ec) · [`00b477f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477f4) · [`00b477c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477c0)
- 新版 [`00b4b128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0f0.md#insn-00b4b128) · [`00b4b130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0f0.md#insn-00b4b130) · [`00b4b0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b0f0.md#insn-00b4b0fc)

~~~diff
- 00b477ec ["INT_ADD", "register:40f0:8", ["const:b477ec:8", "const:4:8"]]
- 00b477ec ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b128 ["INT_ADD", "register:40f0:8", ["const:b4b128:8", "const:4:8"]]
+ 00b4b128 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b477ec bytes 95520494
+ 00b4b128 bytes 8e520494
- 00b477f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a38:8"]]
- 00b477f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b130 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00b4b130 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b477f4 bytes 801e05f9
+ 00b4b130 bytes 805604f9
- 00b477c0 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4b0fc ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b477c0 bytes f42e00f0
+ 00b4b0fc bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09217a3bf8740db8ef69872a1cc75c67"></a>

### [`00b47824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md) → [`00b4b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b160.md) _ZN8firebase4util10uribuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4b17c",
      "incomplete_value": false,
      "site": "00b4b180",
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
      "definition_site": "00b47840",
      "incomplete_value": false,
      "site": "00b47844",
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
      "definition_site": "00b4b18c",
      "incomplete_value": true,
      "site": "00b4b198",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b47850",
      "incomplete_value": true,
      "site": "00b4785c",
      "value": [
        "LOAD",
        "8",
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
      "00b4b17c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4b18c",
      "DATA",
      [
        "storage",
        "01126a60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b17c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4b18c",
      "DATA",
      [
        "storage",
        "011558d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b47844) · [`00b4783c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b4783c) · [`00b47840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b47840)
- 新版 [`00b4b180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b160.md#insn-00b4b180) · [`00b4b178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b160.md#insn-00b4b178) · [`00b4b17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b160.md#insn-00b4b17c)

~~~diff
- 00b47844 ["INT_ADD", "register:40f0:8", ["const:b47844:8", "const:4:8"]]
- 00b47844 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4b180 ["INT_ADD", "register:40f0:8", ["const:b4b180:8", "const:4:8"]]
+ 00b4b180 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47844 bytes bb520494
+ 00b4b180 bytes b4520494
- 00b4783c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4b178 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4783c bytes 00bbffd0
+ 00b4b178 bytes e0bafff0
- 00b47840 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b47840 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47840 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47840 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b17c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4b17c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b17c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b17c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47840 bytes 003c1691
+ 00b4b17c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-386085d3ab8f7142f53b03091e4da652"></a>

### [`00b47860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md) → [`00b4b19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b19c.md) _ZN8firebase4util3url19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b4b1c8",
      "incomplete_value": true,
      "site": "00b4b1c8",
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
    "old": {
      "definition_site": "00b4788c",
      "incomplete_value": true,
      "site": "00b4788c",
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
            "const:a68:8"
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
      "definition_site": "00b4b1b0",
      "incomplete_value": true,
      "site": "00b4b1b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47874",
      "incomplete_value": true,
      "site": "00b47874",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b1bc",
      "incomplete_value": false,
      "site": "00b4b1c0",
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
            "const:eb9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47880",
      "incomplete_value": false,
      "site": "00b47884",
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
            "const:117:8"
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
      "00b4b1ac",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b1bc",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ],
    [
      "00b4b1c8",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b1ac",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b1bc",
      "PARAM",
      [
        "storage",
        "002bdeb9",
        null,
        "string"
      ]
    ],
    [
      "00b4b1c8",
      "WRITE",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b47884) · [`00b4788c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b4788c) · [`00b4786c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b4786c)
- 新版 [`00b4b1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b19c.md#insn-00b4b1c0) · [`00b4b1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b19c.md#insn-00b4b1c8) · [`00b4b1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b19c.md#insn-00b4b1a8)

~~~diff
- 00b47884 ["INT_ADD", "register:40f0:8", ["const:b47884:8", "const:4:8"]]
- 00b47884 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b1c0 ["INT_ADD", "register:40f0:8", ["const:b4b1c0:8", "const:4:8"]]
+ 00b4b1c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47884 bytes 6f520494
+ 00b4b1c0 bytes 68520494
- 00b4788c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4788c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b1c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00b4b1c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4788c bytes 603605f9
+ 00b4b1c8 bytes 606e04f9
- 00b4786c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b1a8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4786c bytes f32e00f0
+ 00b4b1a8 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e90858dfe2b175b8c16a9530587ebdff"></a>

### [`00b478a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478a0.md) → [`00b4b1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b1dc.md) _ZN8firebase4util3url19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b478cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b208"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4b1f0",
      "incomplete_value": true,
      "site": "00b4b1f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b478b4",
      "incomplete_value": true,
      "site": "00b478b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b1ec",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b1f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b478d0"
      ]
    ],
    [
      "unmatched:00b478bc",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b1ec",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b1f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b20c"
      ]
    ],
    [
      "00b4b1f8",
      "PARAM",
      [
        "storage",
        "002bdeb9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b478c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478a0.md#insn-00b478c4) · [`00b478cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478a0.md#insn-00b478cc) · [`00b478dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478a0.md#insn-00b478dc)

~~~diff
- 00b478c4 ["INT_ADD", "register:40f0:8", ["const:b478c4:8", "const:4:8"]]
- 00b478c4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b478c4 bytes 5f520494
- 00b478cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b478cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b478cc bytes 603605f9
- 00b478dc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b478dc ["RETURN", null, ["register:0:8"]]
- 00b478dc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a09629cf88e4fcc149b92a90133bc21"></a>

### [`00b478e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478e0.md) → [`00b4b21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b21c.md) _ZN8firebase4util3url10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b478e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b478e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b478e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b478e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b478e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4b22c",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b21c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4b220",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4b22c",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b478e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478e0.md#insn-00b478e0) · [`00b478e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478e0.md#insn-00b478e4) · [`00b478f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478e0.md#insn-00b478f4)
- 新版 [`00b4b230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b21c.md#insn-00b4b230)

~~~diff
- 00b478e0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b478e0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b478e0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b478e0 bytes f30f1ef8
- 00b478e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b478e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b478e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b478e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b478e4 bytes fd7b01a9
- 00b478f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b478f4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4b230 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4b230 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b478f4 bytes 080100b5
+ 00b4b230 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af1939bb49432eb50c33203d736b0f05"></a>

### [`00b47924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md) → [`00b4b260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b260.md) _ZN8firebase4util3url10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b290",
      "incomplete_value": true,
      "site": "00b4b290",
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
    "old": {
      "definition_site": "00b47954",
      "incomplete_value": true,
      "site": "00b47954",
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
            "const:a68:8"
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
      "definition_site": "00b4b274",
      "incomplete_value": true,
      "site": "00b4b274",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47938",
      "incomplete_value": true,
      "site": "00b47938",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b27c",
      "incomplete_value": false,
      "site": "00b4b288",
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
            "const:eb9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47940",
      "incomplete_value": false,
      "site": "00b4794c",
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
            "const:117:8"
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
      "00b4b270",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b27c",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ],
    [
      "00b4b290",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b270",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b27c",
      "PARAM",
      [
        "storage",
        "002bdeb9",
        null,
        "string"
      ]
    ],
    [
      "00b4b290",
      "WRITE",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4794c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b4794c) · [`00b47954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b47954) · [`00b47930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b47930)
- 新版 [`00b4b288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b260.md#insn-00b4b288) · [`00b4b290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b260.md#insn-00b4b290) · [`00b4b26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b260.md#insn-00b4b26c)

~~~diff
- 00b4794c ["INT_ADD", "register:40f0:8", ["const:b4794c:8", "const:4:8"]]
- 00b4794c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b288 ["INT_ADD", "register:40f0:8", ["const:b4b288:8", "const:4:8"]]
+ 00b4b288 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4794c bytes 3d520494
+ 00b4b288 bytes 36520494
- 00b47954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b47954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00b4b290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47954 bytes 603605f9
+ 00b4b290 bytes 606e04f9
- 00b47930 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b26c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47930 bytes f32e00f0
+ 00b4b26c bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2ac9f5cf34b03b53b2dde5cc1aebd71"></a>

### [`00b47974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47974.md) → [`00b4b2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b2b0.md) _ZN8firebase4util3url15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 82.05% / 新版 82.05%

CFGの説明率　旧版 42.86% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b338",
      "incomplete_value": true,
      "site": "00b4b338",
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
    "old": {
      "definition_site": "00b479fc",
      "incomplete_value": true,
      "site": "00b479fc",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b479b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b479f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4b2c4",
      "READ",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b479a8",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b338",
      "WRITE",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b2c4",
      "READ",
      [
        "storage",
        "011558e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b2e4",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b338",
      "WRITE",
      [
        "storage",
        "011558e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b479b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47974.md#insn-00b479b4) · [`00b479f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47974.md#insn-00b479f0) · [`00b479fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47974.md#insn-00b479fc)
- 新版 [`00b4b338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b2b0.md#insn-00b4b338)

~~~diff
- 00b479b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b479b4 ["INT_ADD", "register:40f0:8", ["const:b479b4:8", "const:4:8"]]
- 00b479b4 ["CALLIND", null, ["register:0:8"]]
- 00b479b4 bytes 00013fd6
- 00b479f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b479f0 ["INT_ADD", "register:40f0:8", ["const:b479f0:8", "const:4:8"]]
- 00b479f0 ["CALLIND", null, ["register:0:8"]]
- 00b479f0 bytes 00013fd6
- 00b479fc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b479fc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a70:8"]]
- 00b479fc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4b338 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4b338 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8e0:8"]]
+ 00b4b338 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b479fc bytes a0c22939
+ 00b4b338 bytes a0822339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df3b0b9a702cf6848f2006a4e37619e1"></a>

### [`00b47a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47a10.md) → [`00b4b34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b34c.md) _ZN8firebase4util3url12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 40.00% / 新版 44.44%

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
      "site": "00b47a4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b3d8",
      "incomplete_value": true,
      "site": "00b4b3d8",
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
    "old": {
      "definition_site": "00b47a9c",
      "incomplete_value": true,
      "site": "00b47a9c",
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
            "const:a68:8"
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
      "site": "00b4b388"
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
      "00b4b360",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b36c",
      "READ",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47a4c",
      "WRITE",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b360",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b36c",
      "READ",
      [
        "storage",
        "011558e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b388",
      "WRITE",
      [
        "storage",
        "011558e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47a10.md#insn-00b47a28) · [`00b47a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47a10.md#insn-00b47a4c) · [`00b47a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47a10.md#insn-00b47a98)
- 新版 [`00b4b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b34c.md#insn-00b4b364) · [`00b4b3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b34c.md#insn-00b4b3d4)

~~~diff
- 00b47a28 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47a28 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4b364 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4b364 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b47a28 bytes c10300b4
+ 00b4b364 bytes c10300b4
- 00b47a4c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b47a4c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b47a4c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a70:8"]]
- 00b47a4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b47a4c bytes bfc22939
- 00b47a98 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47a98 ["INT_ADD", "register:40f0:8", ["const:b47a98:8", "const:4:8"]]
- 00b47a98 ["CALLIND", null, ["register:0:8"]]
+ 00b4b3d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b3d4 ["INT_ADD", "register:40f0:8", ["const:b4b3d4:8", "const:4:8"]]
+ 00b4b3d4 ["CALLIND", null, ["register:0:8"]]
- 00b47a98 bytes 00013fd6
+ 00b4b3d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e63b8b6c8d6784896e2a6346671677c"></a>

### [`00b47ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md) → [`00b4b3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b3ec.md) _ZN8firebase4util3url14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b47af0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b42c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47acc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47ac4",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47acc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b430"
      ]
    ],
    [
      "unmatched:00b47ad4",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b400",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b408",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b430"
      ]
    ],
    [
      "00b4b410",
      "PARAM",
      [
        "storage",
        "002bdeb9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md#insn-00b47acc) · [`00b47ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md#insn-00b47ae8) · [`00b47af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md#insn-00b47af0)
- 新版 [`00b4b424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b3ec.md#insn-00b4b424)

~~~diff
- 00b47acc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47acc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b47acc bytes 410100b5
- 00b47ae8 ["INT_ADD", "register:40f0:8", ["const:b47ae8:8", "const:4:8"]]
- 00b47ae8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b424 ["INT_ADD", "register:40f0:8", ["const:b4b424:8", "const:4:8"]]
+ 00b4b424 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47ae8 bytes d6510494
+ 00b4b424 bytes cf510494
- 00b47af0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b47af0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47af0 bytes 803605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a9b0e6227c8f8fc2de0dee24b3be259"></a>

### [`00b47b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md) → [`00b4b45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b45c.md) _ZN8firebase4util3url11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4b478",
      "incomplete_value": false,
      "site": "00b4b47c",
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
      "definition_site": "00b47b3c",
      "incomplete_value": false,
      "site": "00b47b40",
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
      "definition_site": "00b4b488",
      "incomplete_value": true,
      "site": "00b4b494",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b47b4c",
      "incomplete_value": true,
      "site": "00b47b58",
      "value": [
        "LOAD",
        "8",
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
      "00b4b478",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4b488",
      "DATA",
      [
        "storage",
        "01126a78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b478",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4b488",
      "DATA",
      [
        "storage",
        "011558e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b40) · [`00b47b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b38) · [`00b47b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b3c)
- 新版 [`00b4b47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b45c.md#insn-00b4b47c) · [`00b4b474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b45c.md#insn-00b4b474) · [`00b4b478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b45c.md#insn-00b4b478)

~~~diff
- 00b47b40 ["INT_ADD", "register:40f0:8", ["const:b47b40:8", "const:4:8"]]
- 00b47b40 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4b47c ["INT_ADD", "register:40f0:8", ["const:b4b47c:8", "const:4:8"]]
+ 00b4b47c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47b40 bytes fc510494
+ 00b4b47c bytes f5510494
- 00b47b38 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4b474 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b47b38 bytes 00bbffb0
+ 00b4b474 bytes e0baffd0
- 00b47b3c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b47b3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47b3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47b3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b478 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4b478 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b478 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b478 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47b3c bytes 00600f91
+ 00b4b478 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f96e5c2af4b057834307060f7ce067af"></a>

### [`00b47b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md) → [`00b4b498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b498.md) _ZN8firebase4util3url13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b4d8",
      "incomplete_value": true,
      "site": "00b4b4d8",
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
    "old": {
      "definition_site": "00b47b9c",
      "incomplete_value": true,
      "site": "00b47b9c",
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
            "const:a68:8"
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
      "definition_site": "00b4b4b4",
      "incomplete_value": true,
      "site": "00b4b4b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47b78",
      "incomplete_value": true,
      "site": "00b47b78",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b4bc",
      "incomplete_value": false,
      "site": "00b4b4d0",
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
            "const:eb9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47b80",
      "incomplete_value": false,
      "site": "00b47b94",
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
            "const:117:8"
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
      "00b4b4ac",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b4bc",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ],
    [
      "00b4b4d8",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b4ac",
      "READ",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b4bc",
      "PARAM",
      [
        "storage",
        "002bdeb9",
        null,
        "string"
      ]
    ],
    [
      "00b4b4d8",
      "WRITE",
      [
        "storage",
        "011558d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md#insn-00b47b94) · [`00b47b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md#insn-00b47b9c) · [`00b47b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md#insn-00b47b68)
- 新版 [`00b4b4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b498.md#insn-00b4b4d0) · [`00b4b4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b498.md#insn-00b4b4d8) · [`00b4b4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b498.md#insn-00b4b4a4)

~~~diff
- 00b47b94 ["INT_ADD", "register:40f0:8", ["const:b47b94:8", "const:4:8"]]
- 00b47b94 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b4d0 ["INT_ADD", "register:40f0:8", ["const:b4b4d0:8", "const:4:8"]]
+ 00b4b4d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47b94 bytes ab510494
+ 00b4b4d0 bytes a4510494
- 00b47b9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b47b9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b4d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00b4b4d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47b9c bytes 803605f9
+ 00b4b4d8 bytes 806e04f9
- 00b47b68 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4b4a4 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b47b68 bytes f42e00f0
+ 00b4b4a4 bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29d8cc4550354d8f5ca2fcbfaa6fbe00"></a>

### [`00b47c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md) → [`00b4b544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b544.md) _ZN8firebase4util18file_output_stream19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00b4b570",
      "incomplete_value": true,
      "site": "00b4b570",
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
    "old": {
      "definition_site": "00b47c34",
      "incomplete_value": true,
      "site": "00b47c34",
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
            "const:a90:8"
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
      "definition_site": "00b4b558",
      "incomplete_value": true,
      "site": "00b4b558",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c1c",
      "incomplete_value": true,
      "site": "00b47c1c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b564",
      "incomplete_value": false,
      "site": "00b4b568",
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
            "const:1db:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47c28",
      "incomplete_value": false,
      "site": "00b47c2c",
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
            "const:524:8"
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
      "00b4b554",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b564",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b4b570",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b554",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b564",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ],
    [
      "00b4b570",
      "WRITE",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c2c) · [`00b47c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c34) · [`00b47c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c14)
- 新版 [`00b4b568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b544.md#insn-00b4b568) · [`00b4b570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b544.md#insn-00b4b570) · [`00b4b550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b544.md#insn-00b4b550)

~~~diff
- 00b47c2c ["INT_ADD", "register:40f0:8", ["const:b47c2c:8", "const:4:8"]]
- 00b47c2c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b568 ["INT_ADD", "register:40f0:8", ["const:b4b568:8", "const:4:8"]]
+ 00b4b568 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47c2c bytes 85510494
+ 00b4b568 bytes 7e510494
- 00b47c34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
- 00b47c34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b570 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00b4b570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47c34 bytes 604a05f9
+ 00b4b570 bytes 608204f9
- 00b47c14 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b550 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47c14 bytes f32e00f0
+ 00b4b550 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8dee98412f73deffcee9f876fdd9cc4c"></a>

### [`00b47c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md) → [`00b4b584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b584.md) _ZN8firebase4util18file_output_stream19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00b4b5b0",
      "incomplete_value": true,
      "site": "00b4b5b0",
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
    "old": {
      "definition_site": "00b47c74",
      "incomplete_value": true,
      "site": "00b47c74",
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
            "const:a90:8"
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
      "definition_site": "00b4b598",
      "incomplete_value": true,
      "site": "00b4b598",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c5c",
      "incomplete_value": true,
      "site": "00b47c5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b5a0",
      "incomplete_value": false,
      "site": "00b4b5a8",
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
            "const:1db:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47c64",
      "incomplete_value": false,
      "site": "00b47c6c",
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
            "const:524:8"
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
      "00b4b594",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b5a0",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b4b5b0",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b594",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b5a0",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ],
    [
      "00b4b5b0",
      "WRITE",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c6c) · [`00b47c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c74) · [`00b47c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c54)
- 新版 [`00b4b5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b584.md#insn-00b4b5a8) · [`00b4b5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b584.md#insn-00b4b5b0) · [`00b4b590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b584.md#insn-00b4b590)

~~~diff
- 00b47c6c ["INT_ADD", "register:40f0:8", ["const:b47c6c:8", "const:4:8"]]
- 00b47c6c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b5a8 ["INT_ADD", "register:40f0:8", ["const:b4b5a8:8", "const:4:8"]]
+ 00b4b5a8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47c6c bytes 75510494
+ 00b4b5a8 bytes 6e510494
- 00b47c74 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
- 00b47c74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b5b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00b4b5b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47c74 bytes 604a05f9
+ 00b4b5b0 bytes 608204f9
- 00b47c54 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b590 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47c54 bytes f32e00f0
+ 00b4b590 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0456ba9ea9286547f07771bb7420f14"></a>

### [`00b47c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md) → [`00b4b5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b5c4.md) _ZN8firebase4util18file_output_stream10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b47cb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b5f4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4b5d8",
      "incomplete_value": true,
      "site": "00b4b5d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c9c",
      "incomplete_value": true,
      "site": "00b47c9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b5d4",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b5d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47cbc"
      ]
    ],
    [
      "unmatched:00b47ca8",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b5d4",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b5d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b5f8"
      ]
    ],
    [
      "00b4b5e4",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md#insn-00b47c9c) · [`00b47cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md#insn-00b47cb0) · [`00b47cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md#insn-00b47cb8)
- 新版 [`00b4b5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b5c4.md#insn-00b4b5d8)

~~~diff
- 00b47c9c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b47c9c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4b5d8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4b5d8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47c9c bytes 080100b5
+ 00b4b5d8 bytes 080100b5
- 00b47cb0 ["INT_ADD", "register:40f0:8", ["const:b47cb0:8", "const:4:8"]]
- 00b47cb0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47cb0 bytes 64510494
- 00b47cb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
- 00b47cb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47cb8 bytes 604a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0476835282ec8a8c1cceb5de1ba17b99"></a>

### [`00b47ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md) → [`00b4b608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b608.md) _ZN8firebase4util18file_output_stream10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b47cfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b638"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4b61c",
      "incomplete_value": true,
      "site": "00b4b61c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47ce0",
      "incomplete_value": true,
      "site": "00b47ce0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b618",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b61c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47d00"
      ]
    ],
    [
      "unmatched:00b47ce8",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b618",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b61c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b63c"
      ]
    ],
    [
      "00b4b624",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md#insn-00b47cf4) · [`00b47cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md#insn-00b47cfc) · [`00b47d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md#insn-00b47d0c)
- 新版 [`00b4b630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b608.md#insn-00b4b630)

~~~diff
- 00b47cf4 ["INT_ADD", "register:40f0:8", ["const:b47cf4:8", "const:4:8"]]
- 00b47cf4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b630 ["INT_ADD", "register:40f0:8", ["const:b4b630:8", "const:4:8"]]
+ 00b4b630 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47cf4 bytes 53510494
+ 00b4b630 bytes 4c510494
- 00b47cfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
- 00b47cfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47cfc bytes 604a05f9
- 00b47d0c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47d0c ["RETURN", null, ["register:0:8"]]
- 00b47d0c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f362bcd93b33bd0c730e9f673648ddb1"></a>

### [`00b47d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md) → [`00b4b658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b658.md) _ZN8firebase4util18file_output_stream15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 82.05% / 新版 82.05%

CFGの説明率　旧版 33.33% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b6e0",
      "incomplete_value": true,
      "site": "00b4b6e0",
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
    "old": {
      "definition_site": "00b47da4",
      "incomplete_value": true,
      "site": "00b47da4",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47d5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47d88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4b66c",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47d50",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6e0",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b66c",
      "READ",
      [
        "storage",
        "01155908",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b68c",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6e0",
      "WRITE",
      [
        "storage",
        "01155908",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md#insn-00b47d5c) · [`00b47d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md#insn-00b47d88) · [`00b47da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md#insn-00b47da4)
- 新版 [`00b4b6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b658.md#insn-00b4b6e0)

~~~diff
- 00b47d5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47d5c ["INT_ADD", "register:40f0:8", ["const:b47d5c:8", "const:4:8"]]
- 00b47d5c ["CALLIND", null, ["register:0:8"]]
- 00b47d5c bytes 00013fd6
- 00b47d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47d88 ["INT_ADD", "register:40f0:8", ["const:b47d88:8", "const:4:8"]]
- 00b47d88 ["CALLIND", null, ["register:0:8"]]
- 00b47d88 bytes 00013fd6
- 00b47da4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b47da4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a98:8"]]
- 00b47da4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4b6e0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4b6e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:908:8"]]
+ 00b4b6e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b47da4 bytes a0622a39
+ 00b4b6e0 bytes a0222439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43276034477aed3ac6a0e0cdfd77af29"></a>

### [`00b47db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47db8.md) → [`00b4b6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b6f4.md) _ZN8firebase4util18file_output_stream12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 82.50% / 新版 82.50%

CFGの説明率　旧版 70.00% / 新版 77.78%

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
      "site": "00b47db8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47dbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47dbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47db8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47dbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47dc0",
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
      "00b4b6f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4b6f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4b6fc",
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

- 旧版 [`00b47db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47db8.md#insn-00b47db8) · [`00b47dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47db8.md#insn-00b47dbc) · [`00b47dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47db8.md#insn-00b47dc0)

~~~diff
- 00b47db8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b47db8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b47db8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b47db8 bytes f50f1df8
- 00b47dbc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b47dbc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b47dbc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b47dbc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47dbc bytes f44f01a9
- 00b47dc0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b47dc0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b47dc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b47dc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47dc0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-322c41b2809f2b4a1e92982fef64c2f2"></a>

### [`00b47e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md) → [`00b4b794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b794.md) _ZN8firebase4util18file_output_stream14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b47e98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b7d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47e74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47e6c",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47e74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b7d8"
      ]
    ],
    [
      "unmatched:00b47e7c",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b7a8",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b7b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b7d8"
      ]
    ],
    [
      "00b4b7b8",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md#insn-00b47e74) · [`00b47e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md#insn-00b47e90) · [`00b47e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md#insn-00b47e98)
- 新版 [`00b4b7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b794.md#insn-00b4b7cc)

~~~diff
- 00b47e74 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47e74 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47e74 bytes 410100b5
- 00b47e90 ["INT_ADD", "register:40f0:8", ["const:b47e90:8", "const:4:8"]]
- 00b47e90 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b7cc ["INT_ADD", "register:40f0:8", ["const:b4b7cc:8", "const:4:8"]]
+ 00b4b7cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47e90 bytes ec500494
+ 00b4b7cc bytes e5500494
- 00b47e98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a90:8"]]
- 00b47e98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47e98 bytes 804a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-216d6a87754b390cfcfeb8047482d5e6"></a>

### [`00b47f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md) → [`00b4b840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b840.md) _ZN8firebase4util18file_output_stream13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b880",
      "incomplete_value": true,
      "site": "00b4b880",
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
    "old": {
      "definition_site": "00b47f44",
      "incomplete_value": true,
      "site": "00b47f44",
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
            "const:a90:8"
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
      "definition_site": "00b4b85c",
      "incomplete_value": true,
      "site": "00b4b85c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47f20",
      "incomplete_value": true,
      "site": "00b47f20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b864",
      "incomplete_value": false,
      "site": "00b4b878",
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
            "const:1db:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47f28",
      "incomplete_value": false,
      "site": "00b47f3c",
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
            "const:524:8"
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
      "00b4b854",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b864",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b4b880",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b854",
      "READ",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b864",
      "PARAM",
      [
        "storage",
        "002b11db",
        null,
        "string"
      ]
    ],
    [
      "00b4b880",
      "WRITE",
      [
        "storage",
        "01155900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f3c) · [`00b47f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f44) · [`00b47f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f10)
- 新版 [`00b4b878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b840.md#insn-00b4b878) · [`00b4b880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b840.md#insn-00b4b880) · [`00b4b84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b840.md#insn-00b4b84c)

~~~diff
- 00b47f3c ["INT_ADD", "register:40f0:8", ["const:b47f3c:8", "const:4:8"]]
- 00b47f3c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b878 ["INT_ADD", "register:40f0:8", ["const:b4b878:8", "const:4:8"]]
+ 00b4b878 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47f3c bytes c1500494
+ 00b4b878 bytes ba500494
- 00b47f44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a90:8"]]
- 00b47f44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b880 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00b4b880 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47f44 bytes 804a05f9
+ 00b4b880 bytes 808204f9
- 00b47f10 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4b84c ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b47f10 bytes f42e00f0
+ 00b4b84c bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5be38d7d3c93abb94aa896e12c1e0d6d"></a>

### [`00b47f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f74.md) → [`00b4b8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8b0.md) _ZN8firebase4util18file_output_stream10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4b8cc",
      "incomplete_value": false,
      "site": "00b4b8d0",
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
      "definition_site": "00b47f90",
      "incomplete_value": false,
      "site": "00b47f94",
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
      "definition_site": "00b4b8dc",
      "incomplete_value": true,
      "site": "00b4b8e8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b47fa0",
      "incomplete_value": true,
      "site": "00b47fac",
      "value": [
        "LOAD",
        "8",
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
      "00b4b8cc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4b8dc",
      "DATA",
      [
        "storage",
        "01126ab8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b8cc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4b8dc",
      "DATA",
      [
        "storage",
        "01155928",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f74.md#insn-00b47f94) · [`00b47f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f74.md#insn-00b47f8c) · [`00b47f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f74.md#insn-00b47f90)
- 新版 [`00b4b8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8b0.md#insn-00b4b8d0) · [`00b4b8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8b0.md#insn-00b4b8c8) · [`00b4b8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8b0.md#insn-00b4b8cc)

~~~diff
- 00b47f94 ["INT_ADD", "register:40f0:8", ["const:b47f94:8", "const:4:8"]]
- 00b47f94 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4b8d0 ["INT_ADD", "register:40f0:8", ["const:b4b8d0:8", "const:4:8"]]
+ 00b4b8d0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47f94 bytes e7500494
+ 00b4b8d0 bytes e0500494
- 00b47f8c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4b8c8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b47f8c bytes 00bbffd0
+ 00b4b8c8 bytes e0bafff0
- 00b47f90 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b47f90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47f90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47f90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b8cc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4b8cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b8cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b8cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47f90 bytes 003c1691
+ 00b4b8cc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75a08fe9e8c4fb311191f9fa4b9ff25b"></a>

### [`00b47fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md) → [`00b4b8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8ec.md) _ZN8firebase4util16dex_class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4b918",
      "incomplete_value": true,
      "site": "00b4b918",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47fdc",
      "incomplete_value": true,
      "site": "00b47fdc",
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
            "const:ac0:8"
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
      "definition_site": "00b4b900",
      "incomplete_value": true,
      "site": "00b4b900",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47fc4",
      "incomplete_value": true,
      "site": "00b47fc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b90c",
      "incomplete_value": false,
      "site": "00b4b910",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47fd0",
      "incomplete_value": false,
      "site": "00b47fd4",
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
            "const:a3d:8"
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
      "00b4b8fc",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b90c",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b4b918",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b8fc",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b90c",
      "PARAM",
      [
        "storage",
        "002b9750",
        null,
        "string"
      ]
    ],
    [
      "00b4b918",
      "WRITE",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fd4) · [`00b47fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fdc) · [`00b47fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fbc)
- 新版 [`00b4b910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8ec.md#insn-00b4b910) · [`00b4b918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8ec.md#insn-00b4b918) · [`00b4b8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b8ec.md#insn-00b4b8f8)

~~~diff
- 00b47fd4 ["INT_ADD", "register:40f0:8", ["const:b47fd4:8", "const:4:8"]]
- 00b47fd4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b910 ["INT_ADD", "register:40f0:8", ["const:b4b910:8", "const:4:8"]]
+ 00b4b910 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b47fd4 bytes 9b500494
+ 00b4b910 bytes 94500494
- 00b47fdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
- 00b47fdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b918 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:930:8"]]
+ 00b4b918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47fdc bytes 606205f9
+ 00b4b918 bytes 609a04f9
- 00b47fbc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b8f8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47fbc bytes f32e00f0
+ 00b4b8f8 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fdfae010689448ba2cd04be0aea09a5"></a>

### [`00b47ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ff0.md) → [`00b4b92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b92c.md) _ZN8firebase4util16dex_class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4b958",
      "incomplete_value": true,
      "site": "00b4b958",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4801c",
      "incomplete_value": true,
      "site": "00b4801c",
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
            "const:ac0:8"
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
      "definition_site": "00b4b940",
      "incomplete_value": true,
      "site": "00b4b940",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48004",
      "incomplete_value": true,
      "site": "00b48004",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b948",
      "incomplete_value": false,
      "site": "00b4b950",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4800c",
      "incomplete_value": false,
      "site": "00b48014",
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
            "const:a3d:8"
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
      "00b4b93c",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b948",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b4b958",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b93c",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b948",
      "PARAM",
      [
        "storage",
        "002b9750",
        null,
        "string"
      ]
    ],
    [
      "00b4b958",
      "WRITE",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ff0.md#insn-00b48014) · [`00b4801c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ff0.md#insn-00b4801c) · [`00b47ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ff0.md#insn-00b47ffc)
- 新版 [`00b4b950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b92c.md#insn-00b4b950) · [`00b4b958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b92c.md#insn-00b4b958) · [`00b4b938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b92c.md#insn-00b4b938)

~~~diff
- 00b48014 ["INT_ADD", "register:40f0:8", ["const:b48014:8", "const:4:8"]]
- 00b48014 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b950 ["INT_ADD", "register:40f0:8", ["const:b4b950:8", "const:4:8"]]
+ 00b4b950 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48014 bytes 8b500494
+ 00b4b950 bytes 84500494
- 00b4801c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
- 00b4801c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b958 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:930:8"]]
+ 00b4b958 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4801c bytes 606205f9
+ 00b4b958 bytes 609a04f9
- 00b47ffc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b938 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b47ffc bytes f32e00f0
+ 00b4b938 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-988c67079f8db72e339ec3fcd7ae81aa"></a>

### [`00b48030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md) → [`00b4b96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b96c.md) _ZN8firebase4util16dex_class_loader10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4b99c",
      "incomplete_value": true,
      "site": "00b4b99c",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48060",
      "incomplete_value": true,
      "site": "00b48060",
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
            "const:ac0:8"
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
      "definition_site": "00b4b980",
      "incomplete_value": true,
      "site": "00b4b980",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48044",
      "incomplete_value": true,
      "site": "00b48044",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b98c",
      "incomplete_value": false,
      "site": "00b4b994",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48050",
      "incomplete_value": false,
      "site": "00b48058",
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
            "const:a3d:8"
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
      "00b4b97c",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b98c",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b4b99c",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b97c",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b98c",
      "PARAM",
      [
        "storage",
        "002b9750",
        null,
        "string"
      ]
    ],
    [
      "00b4b99c",
      "WRITE",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b48058) · [`00b48060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b48060) · [`00b4803c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b4803c)
- 新版 [`00b4b994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b96c.md#insn-00b4b994) · [`00b4b99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b96c.md#insn-00b4b99c) · [`00b4b978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b96c.md#insn-00b4b978)

~~~diff
- 00b48058 ["INT_ADD", "register:40f0:8", ["const:b48058:8", "const:4:8"]]
- 00b48058 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4b994 ["INT_ADD", "register:40f0:8", ["const:b4b994:8", "const:4:8"]]
+ 00b4b994 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48058 bytes 7a500494
+ 00b4b994 bytes 73500494
- 00b48060 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
- 00b48060 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b99c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:930:8"]]
+ 00b4b99c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48060 bytes 606205f9
+ 00b4b99c bytes 609a04f9
- 00b4803c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4b978 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4803c bytes f32e00d0
+ 00b4b978 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edba4cbc3354f55c9fd25a4912f6659d"></a>

### [`00b48074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md) → [`00b4b9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b9b0.md) _ZN8firebase4util16dex_class_loader10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b48074"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48078"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48078"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b48074",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b48078",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4b9c0",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b9b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4b9b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4b9c0",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md#insn-00b48074) · [`00b48078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md#insn-00b48078) · [`00b48088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md#insn-00b48088)
- 新版 [`00b4b9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b9b0.md#insn-00b4b9c4)

~~~diff
- 00b48074 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b48074 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b48074 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b48074 bytes f30f1ef8
- 00b48078 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b48078 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b48078 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b48078 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b48078 bytes fd7b01a9
- 00b48088 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b48088 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4b9c4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4b9c4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b48088 bytes 080100b5
+ 00b4b9c4 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76d74aeb4200d870e1c6dc90cdbc29df"></a>

### [`00b480c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md) → [`00b4ba00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba00.md) _ZN8firebase4util16dex_class_loader15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 22.22% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4814c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ba88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4ba34",
      "incomplete_value": true,
      "site": "00b4ba40",
      "value": [
        "LOAD",
        "8",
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
                "const:930:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b480f8",
      "incomplete_value": true,
      "site": "00b48104",
      "value": [
        "LOAD",
        "8",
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
                "const:ac0:8"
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
      "00b4ba14",
      "READ",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b480f8",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4814c",
      "WRITE",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ba14",
      "READ",
      [
        "storage",
        "01155938",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ba34",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ba88",
      "WRITE",
      [
        "storage",
        "01155938",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md#insn-00b48104) · [`00b4814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md#insn-00b4814c)
- 新版 [`00b4ba40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba00.md#insn-00b4ba40) · [`00b4ba88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba00.md#insn-00b4ba88)

~~~diff
- 00b48104 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48104 ["INT_ADD", "register:40f0:8", ["const:b48104:8", "const:4:8"]]
- 00b48104 ["CALLIND", null, ["register:0:8"]]
+ 00b4ba40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ba40 ["INT_ADD", "register:40f0:8", ["const:b4ba40:8", "const:4:8"]]
+ 00b4ba40 ["CALLIND", null, ["register:0:8"]]
- 00b48104 bytes 00013fd6
+ 00b4ba40 bytes 00013fd6
- 00b4814c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4814c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ac8:8"]]
- 00b4814c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4814c bytes a0222b39
+ 00b4ba88 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ba88 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:938:8"]]
+ 00b4ba88 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ba88 bytes a0e22439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcff05ae1613ffcdf92cff1c378897a9"></a>

### [`00b48160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md) → [`00b4ba9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba9c.md) _ZN8firebase4util16dex_class_loader12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 50.00% / 新版 55.56%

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
      "site": "00b4819c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4bb28",
      "incomplete_value": true,
      "site": "00b4bb28",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b481ec",
      "incomplete_value": true,
      "site": "00b481ec",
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
            "const:ac0:8"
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
      "site": "00b4bad8"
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
      "00b4bab0",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b48180",
      "READ",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4819c",
      "WRITE",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bab0",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4babc",
      "READ",
      [
        "storage",
        "01155938",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bad8",
      "WRITE",
      [
        "storage",
        "01155938",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md#insn-00b48178) · [`00b4819c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md#insn-00b4819c) · [`00b481e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md#insn-00b481e8)
- 新版 [`00b4bab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba9c.md#insn-00b4bab4) · [`00b4bb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4ba9c.md#insn-00b4bb24)

~~~diff
- 00b48178 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b48178 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4bab4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4bab4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b48178 bytes c10300b4
+ 00b4bab4 bytes c10300b4
- 00b4819c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4819c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4819c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ac8:8"]]
- 00b4819c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4819c bytes bf222b39
- 00b481e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b481e8 ["INT_ADD", "register:40f0:8", ["const:b481e8:8", "const:4:8"]]
- 00b481e8 ["CALLIND", null, ["register:0:8"]]
+ 00b4bb24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4bb24 ["INT_ADD", "register:40f0:8", ["const:b4bb24:8", "const:4:8"]]
+ 00b4bb24 ["CALLIND", null, ["register:0:8"]]
- 00b481e8 bytes 00013fd6
+ 00b4bb24 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-152cc8f098bea985a256cb9846be51fb"></a>

### [`00b48200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md) → [`00b4bb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bb3c.md) _ZN8firebase4util16dex_class_loader14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bb7c",
      "incomplete_value": true,
      "site": "00b4bb7c",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48240",
      "incomplete_value": true,
      "site": "00b48240",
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
            "const:ac0:8"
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
      "definition_site": "00b4bb58",
      "incomplete_value": true,
      "site": "00b4bb58",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4821c",
      "incomplete_value": true,
      "site": "00b4821c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bb60",
      "incomplete_value": false,
      "site": "00b4bb74",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48224",
      "incomplete_value": false,
      "site": "00b48238",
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
            "const:a3d:8"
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
      "00b4bb50",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bb60",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b4bb7c",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bb50",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bb60",
      "PARAM",
      [
        "storage",
        "002b9750",
        null,
        "string"
      ]
    ],
    [
      "00b4bb7c",
      "WRITE",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b48238) · [`00b48240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b48240) · [`00b4820c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b4820c)
- 新版 [`00b4bb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bb3c.md#insn-00b4bb74) · [`00b4bb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bb3c.md#insn-00b4bb7c) · [`00b4bb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bb3c.md#insn-00b4bb48)

~~~diff
- 00b48238 ["INT_ADD", "register:40f0:8", ["const:b48238:8", "const:4:8"]]
- 00b48238 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bb74 ["INT_ADD", "register:40f0:8", ["const:b4bb74:8", "const:4:8"]]
+ 00b4bb74 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48238 bytes 02500494
+ 00b4bb74 bytes fb4f0494
- 00b48240 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
- 00b48240 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bb7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:930:8"]]
+ 00b4bb7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48240 bytes 806205f9
+ 00b4bb7c bytes 809a04f9
- 00b4820c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4bb48 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4820c bytes f42e00d0
+ 00b4bb48 bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97cd36180e895c5e974e2727de1b9af7"></a>

### [`00b48270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48270.md) → [`00b4bbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbac.md) _ZN8firebase4util16dex_class_loader11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4bbc8",
      "incomplete_value": false,
      "site": "00b4bbcc",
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
      "definition_site": "00b4828c",
      "incomplete_value": false,
      "site": "00b48290",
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
      "definition_site": "00b4bbd8",
      "incomplete_value": true,
      "site": "00b4bbe4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4829c",
      "incomplete_value": true,
      "site": "00b482a8",
      "value": [
        "LOAD",
        "8",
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
      "00b4bbc8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4bbd8",
      "DATA",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bbc8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4bbd8",
      "DATA",
      [
        "storage",
        "01155940",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48270.md#insn-00b48290) · [`00b48288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48270.md#insn-00b48288) · [`00b4828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48270.md#insn-00b4828c)
- 新版 [`00b4bbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbac.md#insn-00b4bbcc) · [`00b4bbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbac.md#insn-00b4bbc4) · [`00b4bbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbac.md#insn-00b4bbc8)

~~~diff
- 00b48290 ["INT_ADD", "register:40f0:8", ["const:b48290:8", "const:4:8"]]
- 00b48290 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4bbcc ["INT_ADD", "register:40f0:8", ["const:b4bbcc:8", "const:4:8"]]
+ 00b4bbcc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b48290 bytes 28500494
+ 00b4bbcc bytes 21500494
- 00b48288 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4bbc4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b48288 bytes 00bbff90
+ 00b4bbc4 bytes e0baffd0
- 00b4828c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4828c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4828c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4828c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4bbc8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4bbc8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bbc8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bbc8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4828c bytes 00600f91
+ 00b4bbc8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c03fc75678b490f5f78fd40fa7e4be5e"></a>

### [`00b482ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md) → [`00b4bbe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbe8.md) _ZN8firebase4util16dex_class_loader13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bc28",
      "incomplete_value": true,
      "site": "00b4bc28",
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
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b482ec",
      "incomplete_value": true,
      "site": "00b482ec",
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
            "const:ac0:8"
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
      "definition_site": "00b4bc04",
      "incomplete_value": true,
      "site": "00b4bc04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b482c8",
      "incomplete_value": true,
      "site": "00b482c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bc0c",
      "incomplete_value": false,
      "site": "00b4bc20",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b482d0",
      "incomplete_value": false,
      "site": "00b482e4",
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
            "const:a3d:8"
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
      "00b4bbfc",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bc0c",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b4bc28",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bbfc",
      "READ",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bc0c",
      "PARAM",
      [
        "storage",
        "002b9750",
        null,
        "string"
      ]
    ],
    [
      "00b4bc28",
      "WRITE",
      [
        "storage",
        "01155930",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b482e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482e4) · [`00b482ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482ec) · [`00b482b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482b8)
- 新版 [`00b4bc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbe8.md#insn-00b4bc20) · [`00b4bc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbe8.md#insn-00b4bc28) · [`00b4bbf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bbe8.md#insn-00b4bbf4)

~~~diff
- 00b482e4 ["INT_ADD", "register:40f0:8", ["const:b482e4:8", "const:4:8"]]
- 00b482e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bc20 ["INT_ADD", "register:40f0:8", ["const:b4bc20:8", "const:4:8"]]
+ 00b4bc20 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b482e4 bytes d74f0494
+ 00b4bc20 bytes d04f0494
- 00b482ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
- 00b482ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bc28 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:930:8"]]
+ 00b4bc28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b482ec bytes 806205f9
+ 00b4bc28 bytes 809a04f9
- 00b482b8 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4bbf4 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b482b8 bytes f42e00d0
+ 00b4bbf4 bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f65d2f4ed715812fdcfed72912abd706"></a>

### [`00b4831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4831c.md) → [`00b4bc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc58.md) _ZN8firebase4util16dex_class_loader10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4bc74",
      "incomplete_value": false,
      "site": "00b4bc78",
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
      "definition_site": "00b48338",
      "incomplete_value": false,
      "site": "00b4833c",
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
      "definition_site": "00b4bc84",
      "incomplete_value": true,
      "site": "00b4bc90",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48348",
      "incomplete_value": true,
      "site": "00b48354",
      "value": [
        "LOAD",
        "8",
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
      "00b4bc74",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4bc84",
      "DATA",
      [
        "storage",
        "01126ae0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4bc74",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4bc84",
      "DATA",
      [
        "storage",
        "01155950",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4833c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4831c.md#insn-00b4833c) · [`00b48334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4831c.md#insn-00b48334) · [`00b48338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4831c.md#insn-00b48338)
- 新版 [`00b4bc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc58.md#insn-00b4bc78) · [`00b4bc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc58.md#insn-00b4bc70) · [`00b4bc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc58.md#insn-00b4bc74)

~~~diff
- 00b4833c ["INT_ADD", "register:40f0:8", ["const:b4833c:8", "const:4:8"]]
- 00b4833c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4bc78 ["INT_ADD", "register:40f0:8", ["const:b4bc78:8", "const:4:8"]]
+ 00b4bc78 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4833c bytes fd4f0494
+ 00b4bc78 bytes f64f0494
- 00b48334 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4bc70 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b48334 bytes 00bbffb0
+ 00b4bc70 bytes e0bafff0
- 00b48338 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b48338 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48338 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48338 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4bc74 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4bc74 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bc74 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bc74 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48338 bytes 003c1691
+ 00b4bc74 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df1546859829d061aaea99ed593ae00f"></a>

### [`00b48358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md) → [`00b4bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc94.md) _ZN8firebase4util9resources19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0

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
      "definition_site": "00b4bcc0",
      "incomplete_value": true,
      "site": "00b4bcc0",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48384",
      "incomplete_value": true,
      "site": "00b48384",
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
            "const:ae8:8"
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
      "definition_site": "00b4bca8",
      "incomplete_value": true,
      "site": "00b4bca8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4836c",
      "incomplete_value": true,
      "site": "00b4836c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bcb4",
      "incomplete_value": false,
      "site": "00b4bcb8",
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
            "const:68d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48378",
      "incomplete_value": false,
      "site": "00b4837c",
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
            "const:8ad:8"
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
      "00b4bca4",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bcb4",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4bcc0",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bca4",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bcb4",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ],
    [
      "00b4bcc0",
      "WRITE",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4837c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md#insn-00b4837c) · [`00b48384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md#insn-00b48384) · [`00b48364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md#insn-00b48364)
- 新版 [`00b4bcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc94.md#insn-00b4bcb8) · [`00b4bcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc94.md#insn-00b4bcc0) · [`00b4bca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bc94.md#insn-00b4bca0)

~~~diff
- 00b4837c ["INT_ADD", "register:40f0:8", ["const:b4837c:8", "const:4:8"]]
- 00b4837c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bcb8 ["INT_ADD", "register:40f0:8", ["const:b4bcb8:8", "const:4:8"]]
+ 00b4bcb8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4837c bytes b14f0494
+ 00b4bcb8 bytes aa4f0494
- 00b48384 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00b48384 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bcc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:958:8"]]
+ 00b4bcc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48384 bytes 607605f9
+ 00b4bcc0 bytes 60ae04f9
- 00b48364 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4bca0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48364 bytes f32e00d0
+ 00b4bca0 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03ecdcb9fd294403b3f572248a661a32"></a>

### [`00b48398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md) → [`00b4bcd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bcd4.md) _ZN8firebase4util9resources19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4bd00",
      "incomplete_value": true,
      "site": "00b4bd00",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b483c4",
      "incomplete_value": true,
      "site": "00b483c4",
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
            "const:ae8:8"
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
      "definition_site": "00b4bce8",
      "incomplete_value": true,
      "site": "00b4bce8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b483ac",
      "incomplete_value": true,
      "site": "00b483ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bcf0",
      "incomplete_value": false,
      "site": "00b4bcf8",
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
            "const:68d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b483b4",
      "incomplete_value": false,
      "site": "00b483bc",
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
            "const:8ad:8"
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
      "00b4bce4",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bcf0",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4bd00",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bce4",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bcf0",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ],
    [
      "00b4bd00",
      "WRITE",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b483bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md#insn-00b483bc) · [`00b483c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md#insn-00b483c4) · [`00b483a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md#insn-00b483a4)
- 新版 [`00b4bcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bcd4.md#insn-00b4bcf8) · [`00b4bd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bcd4.md#insn-00b4bd00) · [`00b4bce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bcd4.md#insn-00b4bce0)

~~~diff
- 00b483bc ["INT_ADD", "register:40f0:8", ["const:b483bc:8", "const:4:8"]]
- 00b483bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bcf8 ["INT_ADD", "register:40f0:8", ["const:b4bcf8:8", "const:4:8"]]
+ 00b4bcf8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b483bc bytes a14f0494
+ 00b4bcf8 bytes 9a4f0494
- 00b483c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00b483c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bd00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:958:8"]]
+ 00b4bd00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b483c4 bytes 607605f9
+ 00b4bd00 bytes 60ae04f9
- 00b483a4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4bce0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b483a4 bytes f32e00d0
+ 00b4bce0 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbf4f81fd6e1add7c86aaae5a5be1a41"></a>

### [`00b483d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md) → [`00b4bd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd14.md) _ZN8firebase4util9resources10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4bd44",
      "incomplete_value": true,
      "site": "00b4bd44",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48408",
      "incomplete_value": true,
      "site": "00b48408",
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
            "const:ae8:8"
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
      "definition_site": "00b4bd28",
      "incomplete_value": true,
      "site": "00b4bd28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b483ec",
      "incomplete_value": true,
      "site": "00b483ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bd34",
      "incomplete_value": false,
      "site": "00b4bd3c",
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
            "const:68d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b483f8",
      "incomplete_value": false,
      "site": "00b48400",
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
            "const:8ad:8"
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
      "00b4bd24",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd34",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4bd44",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bd24",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd34",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ],
    [
      "00b4bd44",
      "WRITE",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b48400) · [`00b48408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b48408) · [`00b483e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b483e4)
- 新版 [`00b4bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd14.md#insn-00b4bd3c) · [`00b4bd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd14.md#insn-00b4bd44) · [`00b4bd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd14.md#insn-00b4bd20)

~~~diff
- 00b48400 ["INT_ADD", "register:40f0:8", ["const:b48400:8", "const:4:8"]]
- 00b48400 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bd3c ["INT_ADD", "register:40f0:8", ["const:b4bd3c:8", "const:4:8"]]
+ 00b4bd3c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48400 bytes 904f0494
+ 00b4bd3c bytes 894f0494
- 00b48408 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00b48408 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bd44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:958:8"]]
+ 00b4bd44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48408 bytes 607605f9
+ 00b4bd44 bytes 60ae04f9
- 00b483e4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4bd20 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b483e4 bytes f32e00d0
+ 00b4bd20 bytes 533000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b5e66f8c2bfc4f303ddd9fa9cf503d4"></a>

### [`00b4841c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md) → [`00b4bd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd58.md) _ZN8firebase4util9resources10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b4844c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4bd88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4bd6c",
      "incomplete_value": true,
      "site": "00b4bd6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48430",
      "incomplete_value": true,
      "site": "00b48430",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4bd68",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b48450"
      ]
    ],
    [
      "unmatched:00b48438",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4bd68",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4bd8c"
      ]
    ],
    [
      "00b4bd74",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md#insn-00b48444) · [`00b4844c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md#insn-00b4844c) · [`00b4845c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md#insn-00b4845c)
- 新版 [`00b4bd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bd58.md#insn-00b4bd80)

~~~diff
- 00b48444 ["INT_ADD", "register:40f0:8", ["const:b48444:8", "const:4:8"]]
- 00b48444 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bd80 ["INT_ADD", "register:40f0:8", ["const:b4bd80:8", "const:4:8"]]
+ 00b4bd80 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48444 bytes 7f4f0494
+ 00b4bd80 bytes 784f0494
- 00b4844c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00b4844c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4844c bytes 607605f9
- 00b4845c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4845c ["RETURN", null, ["register:0:8"]]
- 00b4845c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e80e7d20011def05f7c3c69266d72f34"></a>

### [`00b4846c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md) → [`00b4bda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bda8.md) _ZN8firebase4util9resources15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.18% / 新版 87.18%

CFGの説明率　旧版 50.00% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4be30",
      "incomplete_value": true,
      "site": "00b4be30",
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
            "const:960:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b484f4",
      "incomplete_value": true,
      "site": "00b484f4",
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
            "const:af0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b484ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4bde8"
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
      "00b4bdbc",
      "READ",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b484a0",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be30",
      "WRITE",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bdbc",
      "READ",
      [
        "storage",
        "01155960",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bddc",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be30",
      "WRITE",
      [
        "storage",
        "01155960",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b484ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md#insn-00b484ac) · [`00b484f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md#insn-00b484f4)
- 新版 [`00b4be30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bda8.md#insn-00b4be30) · [`00b4bde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bda8.md#insn-00b4bde8)

~~~diff
- 00b484ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00b484ac ["INT_ADD", "register:40f0:8", ["const:b484ac:8", "const:4:8"]]
- 00b484ac ["CALLIND", null, ["register:0:8"]]
- 00b484ac bytes 00013fd6
- 00b484f4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b484f4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:af0:8"]]
- 00b484f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4be30 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4be30 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:960:8"]]
+ 00b4be30 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b484f4 bytes a0c22b39
+ 00b4be30 bytes a0822539
+ 00b4bde8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4bde8 ["INT_ADD", "register:40f0:8", ["const:b4bde8:8", "const:4:8"]]
+ 00b4bde8 ["CALLIND", null, ["register:0:8"]]
+ 00b4bde8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2e1a19e70dfe4b2921a330d68791687"></a>

### [`00b48508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md) → [`00b4be44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4be44.md) _ZN8firebase4util9resources12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4be80",
      "incomplete_value": true,
      "site": "00b4be80",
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
            "const:960:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48544",
      "incomplete_value": true,
      "site": "00b48544",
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
            "const:af0:8"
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
      "definition_site": "00b4bed0",
      "incomplete_value": true,
      "site": "00b4bed0",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48594",
      "incomplete_value": true,
      "site": "00b48594",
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
            "const:ae8:8"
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
      "definition_site": "00b4be5c",
      "incomplete_value": true,
      "site": "00b4be5c",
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
      "definition_site": "00b48520",
      "incomplete_value": true,
      "site": "00b48520",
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
      "00b4be58",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be64",
      "READ",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4be80",
      "WRITE",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4be58",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be64",
      "READ",
      [
        "storage",
        "01155960",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4be80",
      "WRITE",
      [
        "storage",
        "01155960",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48544) · [`00b48590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48590) · [`00b48594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48594)
- 新版 [`00b4be80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4be44.md#insn-00b4be80) · [`00b4becc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4be44.md#insn-00b4becc) · [`00b4bed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4be44.md#insn-00b4bed0)

~~~diff
- 00b48544 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b48544 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b48544 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:af0:8"]]
- 00b48544 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4be80 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4be80 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4be80 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:960:8"]]
+ 00b4be80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b48544 bytes bfc22b39
+ 00b4be80 bytes bf822539
- 00b48590 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48590 ["INT_ADD", "register:40f0:8", ["const:b48590:8", "const:4:8"]]
- 00b48590 ["CALLIND", null, ["register:0:8"]]
+ 00b4becc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4becc ["INT_ADD", "register:40f0:8", ["const:b4becc:8", "const:4:8"]]
+ 00b4becc ["CALLIND", null, ["register:0:8"]]
- 00b48590 bytes 00013fd6
+ 00b4becc bytes 00013fd6
- 00b48594 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00b48594 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b48594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4bed0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:958:8"]]
+ 00b4bed0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4bed0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b48594 bytes 9f7605f9
+ 00b4bed0 bytes 9fae04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3b5b0d8d6cfd3314672d7034abcaa61"></a>

### [`00b485a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md) → [`00b4bee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bee4.md) _ZN8firebase4util9resources14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bf24",
      "incomplete_value": true,
      "site": "00b4bf24",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b485e8",
      "incomplete_value": true,
      "site": "00b485e8",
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
            "const:ae8:8"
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
      "definition_site": "00b4bf00",
      "incomplete_value": true,
      "site": "00b4bf00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b485c4",
      "incomplete_value": true,
      "site": "00b485c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bf08",
      "incomplete_value": false,
      "site": "00b4bf1c",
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
            "const:68d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b485cc",
      "incomplete_value": false,
      "site": "00b485e0",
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
            "const:8ad:8"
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
      "00b4bef8",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bf08",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4bf24",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bef8",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bf08",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ],
    [
      "00b4bf24",
      "WRITE",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b485e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485e0) · [`00b485e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485e8) · [`00b485b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485b4)
- 新版 [`00b4bf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bee4.md#insn-00b4bf1c) · [`00b4bf24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bee4.md#insn-00b4bf24) · [`00b4bef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bee4.md#insn-00b4bef0)

~~~diff
- 00b485e0 ["INT_ADD", "register:40f0:8", ["const:b485e0:8", "const:4:8"]]
- 00b485e0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bf1c ["INT_ADD", "register:40f0:8", ["const:b4bf1c:8", "const:4:8"]]
+ 00b4bf1c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b485e0 bytes 184f0494
+ 00b4bf1c bytes 114f0494
- 00b485e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00b485e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bf24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:958:8"]]
+ 00b4bf24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b485e8 bytes 807605f9
+ 00b4bf24 bytes 80ae04f9
- 00b485b4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4bef0 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b485b4 bytes f42e00d0
+ 00b4bef0 bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d06879e026dffc68756c013aab4e1df6"></a>

### [`00b48618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md) → [`00b4bf54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf54.md) _ZN8firebase4util9resources11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4bf70",
      "incomplete_value": false,
      "site": "00b4bf74",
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
      "definition_site": "00b48634",
      "incomplete_value": false,
      "site": "00b48638",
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
      "definition_site": "00b4bf80",
      "incomplete_value": true,
      "site": "00b4bf8c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48644",
      "incomplete_value": true,
      "site": "00b48650",
      "value": [
        "LOAD",
        "8",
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
      "00b4bf70",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4bf80",
      "DATA",
      [
        "storage",
        "01126af8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bf70",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4bf80",
      "DATA",
      [
        "storage",
        "01155968",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48638) · [`00b48630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48630) · [`00b48634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48634)
- 新版 [`00b4bf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf54.md#insn-00b4bf74) · [`00b4bf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf54.md#insn-00b4bf6c) · [`00b4bf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf54.md#insn-00b4bf70)

~~~diff
- 00b48638 ["INT_ADD", "register:40f0:8", ["const:b48638:8", "const:4:8"]]
- 00b48638 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4bf74 ["INT_ADD", "register:40f0:8", ["const:b4bf74:8", "const:4:8"]]
+ 00b4bf74 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b48638 bytes 3e4f0494
+ 00b4bf74 bytes 374f0494
- 00b48630 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4bf6c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b48630 bytes 00bbff90
+ 00b4bf6c bytes e0baffd0
- 00b48634 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b48634 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48634 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48634 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4bf70 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4bf70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bf70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bf70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48634 bytes 00600f91
+ 00b4bf70 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d648c92610212056797b7f2ffff13b1"></a>

### [`00b48654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md) → [`00b4bf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf90.md) _ZN8firebase4util9resources13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bfd0",
      "incomplete_value": true,
      "site": "00b4bfd0",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48694",
      "incomplete_value": true,
      "site": "00b48694",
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
            "const:ae8:8"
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
      "definition_site": "00b4bfac",
      "incomplete_value": true,
      "site": "00b4bfac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48670",
      "incomplete_value": true,
      "site": "00b48670",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bfb4",
      "incomplete_value": false,
      "site": "00b4bfc8",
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
            "const:68d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48678",
      "incomplete_value": false,
      "site": "00b4868c",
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
            "const:8ad:8"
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
      "00b4bfa4",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bfb4",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4bfd0",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bfa4",
      "READ",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bfb4",
      "PARAM",
      [
        "storage",
        "002b668d",
        null,
        "string"
      ]
    ],
    [
      "00b4bfd0",
      "WRITE",
      [
        "storage",
        "01155958",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4868c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b4868c) · [`00b48694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b48694) · [`00b48660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b48660)
- 新版 [`00b4bfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf90.md#insn-00b4bfc8) · [`00b4bfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf90.md#insn-00b4bfd0) · [`00b4bf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4bf90.md#insn-00b4bf9c)

~~~diff
- 00b4868c ["INT_ADD", "register:40f0:8", ["const:b4868c:8", "const:4:8"]]
- 00b4868c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4bfc8 ["INT_ADD", "register:40f0:8", ["const:b4bfc8:8", "const:4:8"]]
+ 00b4bfc8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4868c bytes ed4e0494
+ 00b4bfc8 bytes e64e0494
- 00b48694 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00b48694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bfd0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:958:8"]]
+ 00b4bfd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48694 bytes 807605f9
+ 00b4bfd0 bytes 80ae04f9
- 00b48660 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4bf9c ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b48660 bytes f42e00d0
+ 00b4bf9c bytes 543000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e1937e9d9d084789a85ad5aef8e1917"></a>

### [`00b486c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md) → [`00b4c000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c000.md) _ZN8firebase4util9resources10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4c01c",
      "incomplete_value": false,
      "site": "00b4c020",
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
      "definition_site": "00b486e0",
      "incomplete_value": false,
      "site": "00b486e4",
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
      "definition_site": "00b4c02c",
      "incomplete_value": true,
      "site": "00b4c038",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b486f0",
      "incomplete_value": true,
      "site": "00b486fc",
      "value": [
        "LOAD",
        "8",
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
      "00b4c01c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4c02c",
      "DATA",
      [
        "storage",
        "01126b00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c01c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4c02c",
      "DATA",
      [
        "storage",
        "01155970",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b486e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486e4) · [`00b486dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486dc) · [`00b486e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486e0)
- 新版 [`00b4c020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c000.md#insn-00b4c020) · [`00b4c018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c000.md#insn-00b4c018) · [`00b4c01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c000.md#insn-00b4c01c)

~~~diff
- 00b486e4 ["INT_ADD", "register:40f0:8", ["const:b486e4:8", "const:4:8"]]
- 00b486e4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4c020 ["INT_ADD", "register:40f0:8", ["const:b4c020:8", "const:4:8"]]
+ 00b4c020 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b486e4 bytes 134f0494
+ 00b4c020 bytes 0c4f0494
- 00b486dc ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4c018 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b486dc bytes 00bbffb0
+ 00b4c018 bytes e0baffd0
- 00b486e0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b486e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b486e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b486e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c01c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4c01c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c01c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c01c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b486e0 bytes 003c1691
+ 00b4c01c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2f0b257fab7815e599fb03af547b385"></a>

### [`00b48700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md) → [`00b4c03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c03c.md) _ZN8firebase4util8activity19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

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
      "definition_site": "00b4c068",
      "incomplete_value": true,
      "site": "00b4c068",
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
    "old": {
      "definition_site": "00b4872c",
      "incomplete_value": true,
      "site": "00b4872c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4c050",
      "incomplete_value": true,
      "site": "00b4c050",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48714",
      "incomplete_value": true,
      "site": "00b48714",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c05c",
      "incomplete_value": false,
      "site": "00b4c060",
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
            "const:369:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48720",
      "incomplete_value": false,
      "site": "00b48724",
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
            "const:65b:8"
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
      "00b4c04c",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c05c",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ],
    [
      "00b4c068",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c04c",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c05c",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ],
    [
      "00b4c068",
      "WRITE",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b48724) · [`00b4872c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b4872c) · [`00b4870c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b4870c)
- 新版 [`00b4c060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c03c.md#insn-00b4c060) · [`00b4c068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c03c.md#insn-00b4c068) · [`00b4c048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c03c.md#insn-00b4c048)

~~~diff
- 00b48724 ["INT_ADD", "register:40f0:8", ["const:b48724:8", "const:4:8"]]
- 00b48724 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c060 ["INT_ADD", "register:40f0:8", ["const:b4c060:8", "const:4:8"]]
+ 00b4c060 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48724 bytes c74e0494
+ 00b4c060 bytes c04e0494
- 00b4872c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00b4872c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c068 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00b4c068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4872c bytes 608605f9
+ 00b4c068 bytes 60be04f9
- 00b4870c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c048 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4870c bytes f32e00d0
+ 00b4c048 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adbed6f21acd80d78a12d9ea48092c27"></a>

### [`00b48740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md) → [`00b4c07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c07c.md) _ZN8firebase4util8activity19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4c0a8",
      "incomplete_value": true,
      "site": "00b4c0a8",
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
    "old": {
      "definition_site": "00b4876c",
      "incomplete_value": true,
      "site": "00b4876c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4c090",
      "incomplete_value": true,
      "site": "00b4c090",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48754",
      "incomplete_value": true,
      "site": "00b48754",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c098",
      "incomplete_value": false,
      "site": "00b4c0a0",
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
            "const:369:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4875c",
      "incomplete_value": false,
      "site": "00b48764",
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
            "const:65b:8"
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
      "00b4c08c",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c098",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ],
    [
      "00b4c0a8",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c08c",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c098",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ],
    [
      "00b4c0a8",
      "WRITE",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b48764) · [`00b4876c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b4876c) · [`00b4874c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b4874c)
- 新版 [`00b4c0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c07c.md#insn-00b4c0a0) · [`00b4c0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c07c.md#insn-00b4c0a8) · [`00b4c088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c07c.md#insn-00b4c088)

~~~diff
- 00b48764 ["INT_ADD", "register:40f0:8", ["const:b48764:8", "const:4:8"]]
- 00b48764 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c0a0 ["INT_ADD", "register:40f0:8", ["const:b4c0a0:8", "const:4:8"]]
+ 00b4c0a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48764 bytes b74e0494
+ 00b4c0a0 bytes b04e0494
- 00b4876c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00b4876c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c0a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00b4c0a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4876c bytes 608605f9
+ 00b4c0a8 bytes 60be04f9
- 00b4874c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c088 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4874c bytes f32e00d0
+ 00b4c088 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-533341a8de128e2299359d50f2b7ca87"></a>

### [`00b48780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md) → [`00b4c0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c0bc.md) _ZN8firebase4util8activity10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b487b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c0ec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4c0d0",
      "incomplete_value": true,
      "site": "00b4c0d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48794",
      "incomplete_value": true,
      "site": "00b48794",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4c0cc",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b487a0",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b487a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4c0cc",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c0dc",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ],
    [
      "00b4c0e4",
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

- 旧版 [`00b48794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b48794) · [`00b487a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b487a8) · [`00b487b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b487b0)
- 新版 [`00b4c0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c0bc.md#insn-00b4c0d0)

~~~diff
- 00b48794 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b48794 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4c0d0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4c0d0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b48794 bytes 080100b5
+ 00b4c0d0 bytes 080100b5
- 00b487a8 ["INT_ADD", "register:40f0:8", ["const:b487a8:8", "const:4:8"]]
- 00b487a8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b487a8 bytes a64e0494
- 00b487b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00b487b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b487b0 bytes 608605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-080f8bf83a063a00613b25f961e7030a"></a>

### [`00b487c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md) → [`00b4c100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c100.md) _ZN8firebase4util8activity10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c130",
      "incomplete_value": true,
      "site": "00b4c130",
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
    "old": {
      "definition_site": "00b487f4",
      "incomplete_value": true,
      "site": "00b487f4",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4c114",
      "incomplete_value": true,
      "site": "00b4c114",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b487d8",
      "incomplete_value": true,
      "site": "00b487d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c11c",
      "incomplete_value": false,
      "site": "00b4c128",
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
            "const:369:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b487e0",
      "incomplete_value": false,
      "site": "00b487ec",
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
            "const:65b:8"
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
      "00b4c110",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c11c",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ],
    [
      "00b4c130",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c110",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c11c",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ],
    [
      "00b4c130",
      "WRITE",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b487ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487ec) · [`00b487f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487f4) · [`00b487d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487d0)
- 新版 [`00b4c128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c100.md#insn-00b4c128) · [`00b4c130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c100.md#insn-00b4c130) · [`00b4c10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c100.md#insn-00b4c10c)

~~~diff
- 00b487ec ["INT_ADD", "register:40f0:8", ["const:b487ec:8", "const:4:8"]]
- 00b487ec ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c128 ["INT_ADD", "register:40f0:8", ["const:b4c128:8", "const:4:8"]]
+ 00b4c128 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b487ec bytes 954e0494
+ 00b4c128 bytes 8e4e0494
- 00b487f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00b487f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c130 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00b4c130 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b487f4 bytes 608605f9
+ 00b4c130 bytes 60be04f9
- 00b487d0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c10c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b487d0 bytes f32e00d0
+ 00b4c10c bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9cd107d8e501914a9f6392e91607fb5"></a>

### [`00b48814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md) → [`00b4c150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c150.md) _ZN8firebase4util8activity15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4c1d8",
      "incomplete_value": true,
      "site": "00b4c1d8",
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
    "old": {
      "definition_site": "00b4889c",
      "incomplete_value": true,
      "site": "00b4889c",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4c184",
      "incomplete_value": true,
      "site": "00b4c190",
      "value": [
        "LOAD",
        "8",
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
                "const:978:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48848",
      "incomplete_value": true,
      "site": "00b48854",
      "value": [
        "LOAD",
        "8",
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
                "const:b08:8"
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
      "00b4c164",
      "READ",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c184",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c1d8",
      "WRITE",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c164",
      "READ",
      [
        "storage",
        "01155980",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c184",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c1d8",
      "WRITE",
      [
        "storage",
        "01155980",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b48854) · [`00b4889c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b4889c) · [`00b48824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b48824)
- 新版 [`00b4c190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c150.md#insn-00b4c190) · [`00b4c1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c150.md#insn-00b4c1d8) · [`00b4c160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c150.md#insn-00b4c160)

~~~diff
- 00b48854 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48854 ["INT_ADD", "register:40f0:8", ["const:b48854:8", "const:4:8"]]
- 00b48854 ["CALLIND", null, ["register:0:8"]]
+ 00b4c190 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c190 ["INT_ADD", "register:40f0:8", ["const:b4c190:8", "const:4:8"]]
+ 00b4c190 ["CALLIND", null, ["register:0:8"]]
- 00b48854 bytes 00013fd6
+ 00b4c190 bytes 00013fd6
- 00b4889c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4889c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b10:8"]]
- 00b4889c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4c1d8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4c1d8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:980:8"]]
+ 00b4c1d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4889c bytes a0422c39
+ 00b4c1d8 bytes a0022639
- 00b48824 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4c160 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b48824 bytes f52e00d0
+ 00b4c160 bytes 553000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5342c97173e8414b84ba145d1303f275"></a>

### [`00b488b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md) → [`00b4c1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c1ec.md) _ZN8firebase4util8activity12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 77.78% / 新版 70.00%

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
      "site": "00b488ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4c278",
      "incomplete_value": true,
      "site": "00b4c278",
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
    "old": {
      "definition_site": "00b4893c",
      "incomplete_value": true,
      "site": "00b4893c",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c228"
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
      "00b4c200",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c20c",
      "READ",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b488ec",
      "WRITE",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c200",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c20c",
      "READ",
      [
        "storage",
        "01155980",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c228",
      "WRITE",
      [
        "storage",
        "01155980",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b488c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b488c8) · [`00b488e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b488e8) · [`00b488ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b488ec)
- 新版 [`00b4c204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c1ec.md#insn-00b4c204)

~~~diff
- 00b488c8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b488c8 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b4c204 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4c204 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b488c8 bytes c10300b4
+ 00b4c204 bytes c10300b4
- 00b488e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b488e8 ["INT_ADD", "register:40f0:8", ["const:b488e8:8", "const:4:8"]]
- 00b488e8 ["CALLIND", null, ["register:0:8"]]
- 00b488e8 bytes 00013fd6
- 00b488ec ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b488ec ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b488ec ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b10:8"]]
- 00b488ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b488ec bytes bf422c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8fbca6ad1799abe5eccdeb777aa5146"></a>

### [`00b48950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md) → [`00b4c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c28c.md) _ZN8firebase4util8activity14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b48990"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c2cc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4896c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b48964",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4896c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c2d0"
      ]
    ],
    [
      "unmatched:00b48974",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4c2a0",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c2a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c2d0"
      ]
    ],
    [
      "00b4c2b0",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4896c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b4896c) · [`00b48988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b48988) · [`00b48990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b48990)
- 新版 [`00b4c2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c28c.md#insn-00b4c2c4)

~~~diff
- 00b4896c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4896c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4896c bytes 410100b5
- 00b48988 ["INT_ADD", "register:40f0:8", ["const:b48988:8", "const:4:8"]]
- 00b48988 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c2c4 ["INT_ADD", "register:40f0:8", ["const:b4c2c4:8", "const:4:8"]]
+ 00b4c2c4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48988 bytes 2e4e0494
+ 00b4c2c4 bytes 274e0494
- 00b48990 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00b48990 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48990 bytes 808605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a07b6424ca79dac5ed00dba5f482e28"></a>

### [`00b489c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md) → [`00b4c2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c2fc.md) _ZN8firebase4util8activity11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c880.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c601a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601a0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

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
      "definition_site": "00b4c318",
      "incomplete_value": false,
      "site": "00b4c31c",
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
      "definition_site": "00b489dc",
      "incomplete_value": false,
      "site": "00b489e0",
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
      "definition_site": "00b4c328",
      "incomplete_value": true,
      "site": "00b4c334",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b489ec",
      "incomplete_value": true,
      "site": "00b489f8",
      "value": [
        "LOAD",
        "8",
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
      "00b4c318",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4c328",
      "DATA",
      [
        "storage",
        "01126b18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c318",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4c328",
      "DATA",
      [
        "storage",
        "01155988",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b489e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489e0) · [`00b489d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489d8) · [`00b489dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489dc)
- 新版 [`00b4c31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c2fc.md#insn-00b4c31c) · [`00b4c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c2fc.md#insn-00b4c314) · [`00b4c318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c2fc.md#insn-00b4c318)

~~~diff
- 00b489e0 ["INT_ADD", "register:40f0:8", ["const:b489e0:8", "const:4:8"]]
- 00b489e0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4c31c ["INT_ADD", "register:40f0:8", ["const:b4c31c:8", "const:4:8"]]
+ 00b4c31c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b489e0 bytes 544e0494
+ 00b4c31c bytes 4d4e0494
- 00b489d8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4c314 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b489d8 bytes 00bbff90
+ 00b4c314 bytes e0baffb0
- 00b489dc ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b489dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b489dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b489dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c318 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4c318 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c318 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c318 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b489dc bytes 00600f91
+ 00b4c318 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c5f5a9c618cf56acdea7423f37456a7"></a>

### [`00b489fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md) → [`00b4c338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c338.md) _ZN8firebase4util8activity13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b48a3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c378"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48a18"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b48a10",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b48a18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c37c"
      ]
    ],
    [
      "unmatched:00b48a20",
      "PARAM",
      [
        "storage",
        "002be65b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4c34c",
      "READ",
      [
        "storage",
        "01155978",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c354",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c37c"
      ]
    ],
    [
      "00b4c35c",
      "PARAM",
      [
        "storage",
        "002bf369",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a18) · [`00b48a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a34) · [`00b48a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a3c)
- 新版 [`00b4c370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c338.md#insn-00b4c370)

~~~diff
- 00b48a18 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b48a18 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b48a18 bytes 410100b5
- 00b48a34 ["INT_ADD", "register:40f0:8", ["const:b48a34:8", "const:4:8"]]
- 00b48a34 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c370 ["INT_ADD", "register:40f0:8", ["const:b4c370:8", "const:4:8"]]
+ 00b4c370 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48a34 bytes 034e0494
+ 00b4c370 bytes fc4d0494
- 00b48a3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00b48a3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48a3c bytes 808605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b68e62f2643da02c1ccd97702502463"></a>

### [`00b48a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md) → [`00b4c3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3a8.md) _ZN8firebase4util8activity10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4c3c4",
      "incomplete_value": false,
      "site": "00b4c3c8",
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
      "definition_site": "00b48a88",
      "incomplete_value": false,
      "site": "00b48a8c",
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
      "definition_site": "00b4c3d4",
      "incomplete_value": true,
      "site": "00b4c3e0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48a98",
      "incomplete_value": true,
      "site": "00b48aa4",
      "value": [
        "LOAD",
        "8",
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
      "00b4c3c4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4c3d4",
      "DATA",
      [
        "storage",
        "01126b68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c3c4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4c3d4",
      "DATA",
      [
        "storage",
        "011559d8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a8c) · [`00b48a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a84) · [`00b48a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a88)
- 新版 [`00b4c3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3a8.md#insn-00b4c3c8) · [`00b4c3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3a8.md#insn-00b4c3c0) · [`00b4c3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3a8.md#insn-00b4c3c4)

~~~diff
- 00b48a8c ["INT_ADD", "register:40f0:8", ["const:b48a8c:8", "const:4:8"]]
- 00b48a8c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4c3c8 ["INT_ADD", "register:40f0:8", ["const:b4c3c8:8", "const:4:8"]]
+ 00b4c3c8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b48a8c bytes 294e0494
+ 00b4c3c8 bytes 224e0494
- 00b48a84 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4c3c0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b48a84 bytes 00bbffb0
+ 00b4c3c0 bytes e0baffd0
- 00b48a88 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b48a88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48a88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48a88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c3c4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4c3c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c3c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c3c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48a88 bytes 003c1691
+ 00b4c3c4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-460191521a8310ffc49c7cc5ddb3897a"></a>

### [`00b48aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md) → [`00b4c3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3e4.md) _ZN8firebase4util10array_list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00b4c410",
      "incomplete_value": true,
      "site": "00b4c410",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ad4",
      "incomplete_value": true,
      "site": "00b48ad4",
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
            "const:b70:8"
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
      "definition_site": "00b4c3f8",
      "incomplete_value": true,
      "site": "00b4c3f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48abc",
      "incomplete_value": true,
      "site": "00b48abc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c404",
      "incomplete_value": false,
      "site": "00b4c408",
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
            "const:dc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ac8",
      "incomplete_value": false,
      "site": "00b48acc",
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
            "const:f8:8"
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
      "00b4c3f4",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c404",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b4c410",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c3f4",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c404",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ],
    [
      "00b4c410",
      "WRITE",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48acc) · [`00b48ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48ad4) · [`00b48ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48ab4)
- 新版 [`00b4c408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3e4.md#insn-00b4c408) · [`00b4c410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3e4.md#insn-00b4c410) · [`00b4c3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c3e4.md#insn-00b4c3f0)

~~~diff
- 00b48acc ["INT_ADD", "register:40f0:8", ["const:b48acc:8", "const:4:8"]]
- 00b48acc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c408 ["INT_ADD", "register:40f0:8", ["const:b4c408:8", "const:4:8"]]
+ 00b4c408 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48acc bytes dd4d0494
+ 00b4c408 bytes d64d0494
- 00b48ad4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
- 00b48ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c410 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e0:8"]]
+ 00b4c410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48ad4 bytes 60ba05f9
+ 00b4c410 bytes 60f204f9
- 00b48ab4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c3f0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48ab4 bytes f32e00d0
+ 00b4c3f0 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5de909f852ea743584a785f411b23ee2"></a>

### [`00b48ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md) → [`00b4c424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c424.md) _ZN8firebase4util10array_list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00b48b14"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c450"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4c438",
      "incomplete_value": true,
      "site": "00b4c438",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48afc",
      "incomplete_value": true,
      "site": "00b48afc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4c434",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c438",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b48b18"
      ]
    ],
    [
      "unmatched:00b48b04",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4c434",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c438",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c454"
      ]
    ],
    [
      "00b4c440",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48b0c) · [`00b48b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48b14) · [`00b48b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48b24)

~~~diff
- 00b48b0c ["INT_ADD", "register:40f0:8", ["const:b48b0c:8", "const:4:8"]]
- 00b48b0c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48b0c bytes cd4d0494
- 00b48b14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
- 00b48b14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48b14 bytes 60ba05f9
- 00b48b24 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b48b24 ["RETURN", null, ["register:0:8"]]
- 00b48b24 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e53d67ca5aa8c23722495945f507d10"></a>

### [`00b48b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md) → [`00b4c464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c464.md) _ZN8firebase4util10array_list10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4c494",
      "incomplete_value": true,
      "site": "00b4c494",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b58",
      "incomplete_value": true,
      "site": "00b48b58",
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
            "const:b70:8"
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
      "definition_site": "00b4c478",
      "incomplete_value": true,
      "site": "00b4c478",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48b3c",
      "incomplete_value": true,
      "site": "00b48b3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c484",
      "incomplete_value": false,
      "site": "00b4c48c",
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
            "const:dc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b48",
      "incomplete_value": false,
      "site": "00b48b50",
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
            "const:f8:8"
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
      "00b4c474",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c484",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b4c494",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c474",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c484",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ],
    [
      "00b4c494",
      "WRITE",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b50) · [`00b48b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b58) · [`00b48b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b34)
- 新版 [`00b4c48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c464.md#insn-00b4c48c) · [`00b4c494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c464.md#insn-00b4c494) · [`00b4c470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c464.md#insn-00b4c470)

~~~diff
- 00b48b50 ["INT_ADD", "register:40f0:8", ["const:b48b50:8", "const:4:8"]]
- 00b48b50 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c48c ["INT_ADD", "register:40f0:8", ["const:b4c48c:8", "const:4:8"]]
+ 00b4c48c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48b50 bytes bc4d0494
+ 00b4c48c bytes b54d0494
- 00b48b58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
- 00b48b58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c494 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e0:8"]]
+ 00b4c494 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48b58 bytes 60ba05f9
+ 00b4c494 bytes 60f204f9
- 00b48b34 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c470 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48b34 bytes f32e00d0
+ 00b4c470 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20c8b300868eb2fd764f2509a926fb87"></a>

### [`00b48b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md) → [`00b4c4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4a8.md) _ZN8firebase4util10array_list10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c4d8",
      "incomplete_value": true,
      "site": "00b4c4d8",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b9c",
      "incomplete_value": true,
      "site": "00b48b9c",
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
            "const:b70:8"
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
      "definition_site": "00b4c4bc",
      "incomplete_value": true,
      "site": "00b4c4bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48b80",
      "incomplete_value": true,
      "site": "00b48b80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c4c4",
      "incomplete_value": false,
      "site": "00b4c4d0",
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
            "const:dc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b88",
      "incomplete_value": false,
      "site": "00b48b94",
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
            "const:f8:8"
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
      "00b4c4b8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c4c4",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b4c4d8",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c4b8",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c4c4",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ],
    [
      "00b4c4d8",
      "WRITE",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b94) · [`00b48b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b9c) · [`00b48b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b78)
- 新版 [`00b4c4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4a8.md#insn-00b4c4d0) · [`00b4c4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4a8.md#insn-00b4c4d8) · [`00b4c4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4a8.md#insn-00b4c4b4)

~~~diff
- 00b48b94 ["INT_ADD", "register:40f0:8", ["const:b48b94:8", "const:4:8"]]
- 00b48b94 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c4d0 ["INT_ADD", "register:40f0:8", ["const:b4c4d0:8", "const:4:8"]]
+ 00b4c4d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48b94 bytes ab4d0494
+ 00b4c4d0 bytes a44d0494
- 00b48b9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
- 00b48b9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c4d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e0:8"]]
+ 00b4c4d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48b9c bytes 60ba05f9
+ 00b4c4d8 bytes 60f204f9
- 00b48b78 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c4b4 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48b78 bytes f32e00d0
+ 00b4c4b4 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fdf6424c7efcf600574b5a450de1d75"></a>

### [`00b48bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md) → [`00b4c4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4f8.md) _ZN8firebase4util10array_list15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4c580",
      "incomplete_value": true,
      "site": "00b4c580",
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
            "const:9e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c44",
      "incomplete_value": true,
      "site": "00b48c44",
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
            "const:b78:8"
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
      "definition_site": "00b4c52c",
      "incomplete_value": true,
      "site": "00b4c538",
      "value": [
        "LOAD",
        "8",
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
                "const:9e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48bf0",
      "incomplete_value": true,
      "site": "00b48bfc",
      "value": [
        "LOAD",
        "8",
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
                "const:b70:8"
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
      "00b4c50c",
      "READ",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c52c",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c580",
      "WRITE",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c50c",
      "READ",
      [
        "storage",
        "011559e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c52c",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c580",
      "WRITE",
      [
        "storage",
        "011559e8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48bfc) · [`00b48c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48c44) · [`00b48bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48bcc)
- 新版 [`00b4c538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4f8.md#insn-00b4c538) · [`00b4c580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4f8.md#insn-00b4c580) · [`00b4c508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c4f8.md#insn-00b4c508)

~~~diff
- 00b48bfc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48bfc ["INT_ADD", "register:40f0:8", ["const:b48bfc:8", "const:4:8"]]
- 00b48bfc ["CALLIND", null, ["register:0:8"]]
+ 00b4c538 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c538 ["INT_ADD", "register:40f0:8", ["const:b4c538:8", "const:4:8"]]
+ 00b4c538 ["CALLIND", null, ["register:0:8"]]
- 00b48bfc bytes 00013fd6
+ 00b4c538 bytes 00013fd6
- 00b48c44 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b48c44 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b78:8"]]
- 00b48c44 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4c580 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4c580 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9e8:8"]]
+ 00b4c580 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b48c44 bytes a0e22d39
+ 00b4c580 bytes a0a22739
- 00b48bcc ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4c508 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b48bcc bytes f52e00d0
+ 00b4c508 bytes 553000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77a3e075e0ba5407a09047590ae7b05f"></a>

### [`00b48c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md) → [`00b4c594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c594.md) _ZN8firebase4util10array_list12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4c5d0",
      "incomplete_value": true,
      "site": "00b4c5d0",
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
            "const:9e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c94",
      "incomplete_value": true,
      "site": "00b48c94",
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
            "const:b78:8"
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
      "definition_site": "00b4c620",
      "incomplete_value": true,
      "site": "00b4c620",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ce4",
      "incomplete_value": true,
      "site": "00b48ce4",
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
            "const:b70:8"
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
      "definition_site": "00b4c5ac",
      "incomplete_value": true,
      "site": "00b4c5ac",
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
      "definition_site": "00b48c70",
      "incomplete_value": true,
      "site": "00b48c70",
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
      "00b4c5a8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c5b4",
      "READ",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c5d0",
      "WRITE",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c5a8",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c5b4",
      "READ",
      [
        "storage",
        "011559e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c5d0",
      "WRITE",
      [
        "storage",
        "011559e8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48c94) · [`00b48ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48ce0) · [`00b48ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48ce4)
- 新版 [`00b4c5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c594.md#insn-00b4c5d0) · [`00b4c61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c594.md#insn-00b4c61c) · [`00b4c620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c594.md#insn-00b4c620)

~~~diff
- 00b48c94 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b48c94 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b48c94 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b78:8"]]
- 00b48c94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4c5d0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4c5d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4c5d0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9e8:8"]]
+ 00b4c5d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b48c94 bytes bfe22d39
+ 00b4c5d0 bytes bfa22739
- 00b48ce0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48ce0 ["INT_ADD", "register:40f0:8", ["const:b48ce0:8", "const:4:8"]]
- 00b48ce0 ["CALLIND", null, ["register:0:8"]]
+ 00b4c61c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c61c ["INT_ADD", "register:40f0:8", ["const:b4c61c:8", "const:4:8"]]
+ 00b4c61c ["CALLIND", null, ["register:0:8"]]
- 00b48ce0 bytes 00013fd6
+ 00b4c61c bytes 00013fd6
- 00b48ce4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
- 00b48ce4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b48ce4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4c620 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e0:8"]]
+ 00b4c620 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4c620 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b48ce4 bytes 9fba05f9
+ 00b4c620 bytes 9ff204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-929c4335faf7790c026a9eb0b5075b11"></a>

### [`00b48cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md) → [`00b4c634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c634.md) _ZN8firebase4util10array_list14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c674",
      "incomplete_value": true,
      "site": "00b4c674",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48d38",
      "incomplete_value": true,
      "site": "00b48d38",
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
            "const:b70:8"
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
      "definition_site": "00b4c650",
      "incomplete_value": true,
      "site": "00b4c650",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48d14",
      "incomplete_value": true,
      "site": "00b48d14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c658",
      "incomplete_value": false,
      "site": "00b4c66c",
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
            "const:dc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48d1c",
      "incomplete_value": false,
      "site": "00b48d30",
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
            "const:f8:8"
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
      "00b4c648",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c658",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b4c674",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c648",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c658",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ],
    [
      "00b4c674",
      "WRITE",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d30) · [`00b48d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d38) · [`00b48d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d04)
- 新版 [`00b4c66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c634.md#insn-00b4c66c) · [`00b4c674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c634.md#insn-00b4c674) · [`00b4c640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c634.md#insn-00b4c640)

~~~diff
- 00b48d30 ["INT_ADD", "register:40f0:8", ["const:b48d30:8", "const:4:8"]]
- 00b48d30 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c66c ["INT_ADD", "register:40f0:8", ["const:b4c66c:8", "const:4:8"]]
+ 00b4c66c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48d30 bytes 444d0494
+ 00b4c66c bytes 3d4d0494
- 00b48d38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
- 00b48d38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c674 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e0:8"]]
+ 00b4c674 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48d38 bytes 80ba05f9
+ 00b4c674 bytes 80f204f9
- 00b48d04 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4c640 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b48d04 bytes f42e00d0
+ 00b4c640 bytes 543000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-709cf48044d5664c1da2e7a390954f54"></a>

### [`00b48d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md) → [`00b4c6a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6a4.md) _ZN8firebase4util10array_list11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1e0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb00.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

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
      "definition_site": "00b4c6c0",
      "incomplete_value": false,
      "site": "00b4c6c4",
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
      "definition_site": "00b48d84",
      "incomplete_value": false,
      "site": "00b48d88",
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
      "definition_site": "00b4c6d0",
      "incomplete_value": true,
      "site": "00b4c6dc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48d94",
      "incomplete_value": true,
      "site": "00b48da0",
      "value": [
        "LOAD",
        "8",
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
      "00b4c6c0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4c6d0",
      "DATA",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c6c0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4c6d0",
      "DATA",
      [
        "storage",
        "011559f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d88) · [`00b48d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d80) · [`00b48d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d84)
- 新版 [`00b4c6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6a4.md#insn-00b4c6c4) · [`00b4c6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6a4.md#insn-00b4c6bc) · [`00b4c6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6a4.md#insn-00b4c6c0)

~~~diff
- 00b48d88 ["INT_ADD", "register:40f0:8", ["const:b48d88:8", "const:4:8"]]
- 00b48d88 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4c6c4 ["INT_ADD", "register:40f0:8", ["const:b4c6c4:8", "const:4:8"]]
+ 00b4c6c4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b48d88 bytes 6a4d0494
+ 00b4c6c4 bytes 634d0494
- 00b48d80 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4c6bc ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b48d80 bytes 00bbff90
+ 00b4c6bc bytes e0baffb0
- 00b48d84 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b48d84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48d84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48d84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c6c0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4c6c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c6c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c6c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48d84 bytes 00600f91
+ 00b4c6c0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ae8a34dee4dc9312780f1c9b5573fb9"></a>

### [`00b48da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md) → [`00b4c6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6e0.md) _ZN8firebase4util10array_list13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c720",
      "incomplete_value": true,
      "site": "00b4c720",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48de4",
      "incomplete_value": true,
      "site": "00b48de4",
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
            "const:b70:8"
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
      "definition_site": "00b4c6fc",
      "incomplete_value": true,
      "site": "00b4c6fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48dc0",
      "incomplete_value": true,
      "site": "00b48dc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c704",
      "incomplete_value": false,
      "site": "00b4c718",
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
            "const:dc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48dc8",
      "incomplete_value": false,
      "site": "00b48ddc",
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
            "const:f8:8"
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
      "00b4c6f4",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c704",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b4c720",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c6f4",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c704",
      "PARAM",
      [
        "storage",
        "002a7dc3",
        null,
        "string"
      ]
    ],
    [
      "00b4c720",
      "WRITE",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48ddc) · [`00b48de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48de4) · [`00b48db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48db0)
- 新版 [`00b4c718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6e0.md#insn-00b4c718) · [`00b4c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6e0.md#insn-00b4c720) · [`00b4c6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c6e0.md#insn-00b4c6ec)

~~~diff
- 00b48ddc ["INT_ADD", "register:40f0:8", ["const:b48ddc:8", "const:4:8"]]
- 00b48ddc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c718 ["INT_ADD", "register:40f0:8", ["const:b4c718:8", "const:4:8"]]
+ 00b4c718 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48ddc bytes 194d0494
+ 00b4c718 bytes 124d0494
- 00b48de4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
- 00b48de4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c720 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e0:8"]]
+ 00b4c720 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48de4 bytes 80ba05f9
+ 00b4c720 bytes 80f204f9
- 00b48db0 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4c6ec ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b48db0 bytes f42e00d0
+ 00b4c6ec bytes 543000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d48682912475cf2538423a784346a80"></a>

### [`00b48e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e14.md) → [`00b4c750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c750.md) _ZN8firebase4util10array_list10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4c76c",
      "incomplete_value": false,
      "site": "00b4c770",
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
      "definition_site": "00b48e30",
      "incomplete_value": false,
      "site": "00b48e34",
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
      "definition_site": "00b4c77c",
      "incomplete_value": true,
      "site": "00b4c788",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48e40",
      "incomplete_value": true,
      "site": "00b48e4c",
      "value": [
        "LOAD",
        "8",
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
      "00b4c76c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4c77c",
      "DATA",
      [
        "storage",
        "01126b98",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c76c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4c77c",
      "DATA",
      [
        "storage",
        "01155a08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e14.md#insn-00b48e34) · [`00b48e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e14.md#insn-00b48e2c) · [`00b48e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e14.md#insn-00b48e30)
- 新版 [`00b4c770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c750.md#insn-00b4c770) · [`00b4c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c750.md#insn-00b4c768) · [`00b4c76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c750.md#insn-00b4c76c)

~~~diff
- 00b48e34 ["INT_ADD", "register:40f0:8", ["const:b48e34:8", "const:4:8"]]
- 00b48e34 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4c770 ["INT_ADD", "register:40f0:8", ["const:b4c770:8", "const:4:8"]]
+ 00b4c770 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b48e34 bytes 3f4d0494
+ 00b4c770 bytes 384d0494
- 00b48e2c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4c768 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b48e2c bytes 00bbffb0
+ 00b4c768 bytes e0baffd0
- 00b48e30 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b48e30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48e30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48e30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c76c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4c76c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c76c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c76c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48e30 bytes 003c1691
+ 00b4c76c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0073fde4d98f1478bbd7d01d073c1b60"></a>

### [`00b48e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md) → [`00b4c78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c78c.md) _ZN8firebase4util21asset_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00b4c7b8",
      "incomplete_value": true,
      "site": "00b4c7b8",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48e7c",
      "incomplete_value": true,
      "site": "00b48e7c",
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
            "const:ba0:8"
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
      "definition_site": "00b4c7a0",
      "incomplete_value": true,
      "site": "00b4c7a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48e64",
      "incomplete_value": true,
      "site": "00b48e64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c7ac",
      "incomplete_value": false,
      "site": "00b4c7b0",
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
            "const:535:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48e70",
      "incomplete_value": false,
      "site": "00b48e74",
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
            "const:848:8"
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
      "00b4c79c",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c7ac",
      "PARAM",
      [
        "storage",
        "002bf848",
        null,
        "string"
      ]
    ],
    [
      "00b4c7b8",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c79c",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c7ac",
      "PARAM",
      [
        "storage",
        "002c0535",
        null,
        "string"
      ]
    ],
    [
      "00b4c7b8",
      "WRITE",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e74) · [`00b48e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e7c) · [`00b48e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e5c)
- 新版 [`00b4c7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c78c.md#insn-00b4c7b0) · [`00b4c7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c78c.md#insn-00b4c7b8) · [`00b4c798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c78c.md#insn-00b4c798)

~~~diff
- 00b48e74 ["INT_ADD", "register:40f0:8", ["const:b48e74:8", "const:4:8"]]
- 00b48e74 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c7b0 ["INT_ADD", "register:40f0:8", ["const:b4c7b0:8", "const:4:8"]]
+ 00b4c7b0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48e74 bytes f34c0494
+ 00b4c7b0 bytes ec4c0494
- 00b48e7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
- 00b48e7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c7b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a10:8"]]
+ 00b4c7b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48e7c bytes 60d205f9
+ 00b4c7b8 bytes 600a05f9
- 00b48e5c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c798 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48e5c bytes f32e00d0
+ 00b4c798 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af6e432e800b177772cc30b9f084f05c"></a>

### [`00b48e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md) → [`00b4c7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c7cc.md) _ZN8firebase4util21asset_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00b4c7f8",
      "incomplete_value": true,
      "site": "00b4c7f8",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ebc",
      "incomplete_value": true,
      "site": "00b48ebc",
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
            "const:ba0:8"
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
      "definition_site": "00b4c7e0",
      "incomplete_value": true,
      "site": "00b4c7e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48ea4",
      "incomplete_value": true,
      "site": "00b48ea4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c7e8",
      "incomplete_value": false,
      "site": "00b4c7f0",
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
            "const:535:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48eac",
      "incomplete_value": false,
      "site": "00b48eb4",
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
            "const:848:8"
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
      "00b4c7dc",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c7e8",
      "PARAM",
      [
        "storage",
        "002bf848",
        null,
        "string"
      ]
    ],
    [
      "00b4c7f8",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c7dc",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c7e8",
      "PARAM",
      [
        "storage",
        "002c0535",
        null,
        "string"
      ]
    ],
    [
      "00b4c7f8",
      "WRITE",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48eb4) · [`00b48ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48ebc) · [`00b48e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48e9c)
- 新版 [`00b4c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c7cc.md#insn-00b4c7f0) · [`00b4c7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c7cc.md#insn-00b4c7f8) · [`00b4c7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c7cc.md#insn-00b4c7d8)

~~~diff
- 00b48eb4 ["INT_ADD", "register:40f0:8", ["const:b48eb4:8", "const:4:8"]]
- 00b48eb4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c7f0 ["INT_ADD", "register:40f0:8", ["const:b4c7f0:8", "const:4:8"]]
+ 00b4c7f0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48eb4 bytes e34c0494
+ 00b4c7f0 bytes dc4c0494
- 00b48ebc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
- 00b48ebc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c7f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a10:8"]]
+ 00b4c7f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48ebc bytes 60d205f9
+ 00b4c7f8 bytes 600a05f9
- 00b48e9c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c7d8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48e9c bytes f32e00d0
+ 00b4c7d8 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd9c0e15f67b5057e3b00e413a619626"></a>

### [`00b48ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md) → [`00b4c80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c80c.md) _ZN8firebase4util21asset_file_descriptor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4c83c",
      "incomplete_value": true,
      "site": "00b4c83c",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48f00",
      "incomplete_value": true,
      "site": "00b48f00",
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
            "const:ba0:8"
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
      "definition_site": "00b4c820",
      "incomplete_value": true,
      "site": "00b4c820",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48ee4",
      "incomplete_value": true,
      "site": "00b48ee4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c82c",
      "incomplete_value": false,
      "site": "00b4c834",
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
            "const:535:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ef0",
      "incomplete_value": false,
      "site": "00b48ef8",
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
            "const:848:8"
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
      "00b4c81c",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c82c",
      "PARAM",
      [
        "storage",
        "002bf848",
        null,
        "string"
      ]
    ],
    [
      "00b4c83c",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c81c",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c82c",
      "PARAM",
      [
        "storage",
        "002c0535",
        null,
        "string"
      ]
    ],
    [
      "00b4c83c",
      "WRITE",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48ef8) · [`00b48f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48f00) · [`00b48edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48edc)
- 新版 [`00b4c834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c80c.md#insn-00b4c834) · [`00b4c83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c80c.md#insn-00b4c83c) · [`00b4c818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c80c.md#insn-00b4c818)

~~~diff
- 00b48ef8 ["INT_ADD", "register:40f0:8", ["const:b48ef8:8", "const:4:8"]]
- 00b48ef8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c834 ["INT_ADD", "register:40f0:8", ["const:b4c834:8", "const:4:8"]]
+ 00b4c834 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48ef8 bytes d24c0494
+ 00b4c834 bytes cb4c0494
- 00b48f00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
- 00b48f00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c83c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a10:8"]]
+ 00b4c83c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48f00 bytes 60d205f9
+ 00b4c83c bytes 600a05f9
- 00b48edc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4c818 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b48edc bytes f32e00d0
+ 00b4c818 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58a1c194c0eca03be6278077318300bd"></a>

### [`00b48f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md) → [`00b4c850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c850.md) _ZN8firebase4util21asset_file_descriptor10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48f14"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48f18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48f18"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b48f14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b48f18",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4c860",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c850",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4c854",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4c860",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md#insn-00b48f14) · [`00b48f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md#insn-00b48f18) · [`00b48f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md#insn-00b48f3c)
- 新版 [`00b4c878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c850.md#insn-00b4c878)

~~~diff
- 00b48f14 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b48f14 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b48f14 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b48f14 bytes f30f1ef8
- 00b48f18 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b48f18 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b48f18 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b48f18 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b48f18 bytes fd7b01a9
- 00b48f3c ["INT_ADD", "register:40f0:8", ["const:b48f3c:8", "const:4:8"]]
- 00b48f3c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4c878 ["INT_ADD", "register:40f0:8", ["const:b4c878:8", "const:4:8"]]
+ 00b4c878 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b48f3c bytes c14c0494
+ 00b4c878 bytes ba4c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20814804bac86db92d8381b57300e936"></a>

### [`00b48f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md) → [`00b4c8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c8a0.md) _ZN8firebase4util21asset_file_descriptor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 28.57% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4c928",
      "incomplete_value": true,
      "site": "00b4c928",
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
            "const:a18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48fec",
      "incomplete_value": true,
      "site": "00b48fec",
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
            "const:ba8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48fa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4c8e0"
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
      "00b4c8b4",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c8c0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b48ff0"
      ]
    ],
    [
      "unmatched:00b48f98",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c8b4",
      "READ",
      [
        "storage",
        "01155a18",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c8c0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c92c"
      ]
    ],
    [
      "00b4c8d4",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md#insn-00b48fa4) · [`00b48fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md#insn-00b48fec) · [`00b48ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md#insn-00b48ffc)
- 新版 [`00b4c928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c8a0.md#insn-00b4c928)

~~~diff
- 00b48fa4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48fa4 ["INT_ADD", "register:40f0:8", ["const:b48fa4:8", "const:4:8"]]
- 00b48fa4 ["CALLIND", null, ["register:0:8"]]
- 00b48fa4 bytes 00013fd6
- 00b48fec ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b48fec ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ba8:8"]]
- 00b48fec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4c928 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4c928 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a18:8"]]
+ 00b4c928 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b48fec bytes a0a22e39
+ 00b4c928 bytes a0622839
- 00b48ffc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b48ffc ["RETURN", null, ["register:0:8"]]
- 00b48ffc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-518aa4fdeb1412bc78e8797ecd65a10a"></a>

### [`00b49000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md) → [`00b4c93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c93c.md) _ZN8firebase4util21asset_file_descriptor12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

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
      "definition_site": "00b4c978",
      "incomplete_value": true,
      "site": "00b4c978",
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
            "const:a18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4903c",
      "incomplete_value": true,
      "site": "00b4903c",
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
            "const:ba8:8"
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
      "definition_site": "00b4c9c8",
      "incomplete_value": true,
      "site": "00b4c9c8",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4908c",
      "incomplete_value": true,
      "site": "00b4908c",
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
            "const:ba0:8"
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
      "definition_site": "00b4c954",
      "incomplete_value": true,
      "site": "00b4c954",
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
      "definition_site": "00b49018",
      "incomplete_value": true,
      "site": "00b49018",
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
      "00b4c950",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c95c",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c978",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c950",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c95c",
      "READ",
      [
        "storage",
        "01155a18",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c978",
      "WRITE",
      [
        "storage",
        "01155a18",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md#insn-00b49018) · [`00b4903c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md#insn-00b4903c) · [`00b49074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md#insn-00b49074)
- 新版 [`00b4c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c93c.md#insn-00b4c954) · [`00b4c978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c93c.md#insn-00b4c978)

~~~diff
- 00b49018 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49018 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4c954 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4c954 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b49018 bytes c10300b4
+ 00b4c954 bytes c10300b4
- 00b4903c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4903c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4903c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ba8:8"]]
- 00b4903c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4c978 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4c978 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4c978 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a18:8"]]
+ 00b4c978 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4903c bytes bfa22e39
+ 00b4c978 bytes bf622839
- 00b49074 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49074 ["INT_ADD", "register:40f0:8", ["const:b49074:8", "const:4:8"]]
- 00b49074 ["CALLIND", null, ["register:0:8"]]
- 00b49074 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f332efb8f253e20727aa941d8ad0487e"></a>

### [`00b490a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md) → [`00b4c9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c9dc.md) _ZN8firebase4util21asset_file_descriptor14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b490e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ca1c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b490bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b490b4",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b490bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ca20"
      ]
    ],
    [
      "unmatched:00b490c4",
      "PARAM",
      [
        "storage",
        "002bf848",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4c9f0",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c9f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ca20"
      ]
    ],
    [
      "00b4ca00",
      "PARAM",
      [
        "storage",
        "002c0535",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b490bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490bc) · [`00b490d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490d8) · [`00b490e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490e0)
- 新版 [`00b4ca14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4c9dc.md#insn-00b4ca14)

~~~diff
- 00b490bc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b490bc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b490bc bytes 410100b5
- 00b490d8 ["INT_ADD", "register:40f0:8", ["const:b490d8:8", "const:4:8"]]
- 00b490d8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ca14 ["INT_ADD", "register:40f0:8", ["const:b4ca14:8", "const:4:8"]]
+ 00b4ca14 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b490d8 bytes 5a4c0494
+ 00b4ca14 bytes 534c0494
- 00b490e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
- 00b490e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b490e0 bytes 80d205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d183020618a9d1a0865f0e8a3f555660"></a>

### [`00b49110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md) → [`00b4ca4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca4c.md) _ZN8firebase4util21asset_file_descriptor11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4ca68",
      "incomplete_value": false,
      "site": "00b4ca6c",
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
      "definition_site": "00b4912c",
      "incomplete_value": false,
      "site": "00b49130",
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
      "definition_site": "00b4ca78",
      "incomplete_value": true,
      "site": "00b4ca84",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4913c",
      "incomplete_value": true,
      "site": "00b49148",
      "value": [
        "LOAD",
        "8",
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
      "00b4ca68",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4ca78",
      "DATA",
      [
        "storage",
        "01126bb0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4ca68",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4ca78",
      "DATA",
      [
        "storage",
        "01155a20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b49130) · [`00b49128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b49128) · [`00b4912c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b4912c)
- 新版 [`00b4ca6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca4c.md#insn-00b4ca6c) · [`00b4ca64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca4c.md#insn-00b4ca64) · [`00b4ca68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca4c.md#insn-00b4ca68)

~~~diff
- 00b49130 ["INT_ADD", "register:40f0:8", ["const:b49130:8", "const:4:8"]]
- 00b49130 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4ca6c ["INT_ADD", "register:40f0:8", ["const:b4ca6c:8", "const:4:8"]]
+ 00b4ca6c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49130 bytes 804c0494
+ 00b4ca6c bytes 794c0494
- 00b49128 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4ca64 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b49128 bytes e0bafff0
+ 00b4ca64 bytes e0baffb0
- 00b4912c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4912c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4912c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4912c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ca68 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4ca68 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ca68 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ca68 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4912c bytes 00600f91
+ 00b4ca68 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29cbc166eccb0e0caaa23aa5f75b5d58"></a>

### [`00b4914c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md) → [`00b4ca88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca88.md) _ZN8firebase4util21asset_file_descriptor13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cac8",
      "incomplete_value": true,
      "site": "00b4cac8",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4918c",
      "incomplete_value": true,
      "site": "00b4918c",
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
            "const:ba0:8"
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
      "definition_site": "00b4caa4",
      "incomplete_value": true,
      "site": "00b4caa4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49168",
      "incomplete_value": true,
      "site": "00b49168",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4caac",
      "incomplete_value": false,
      "site": "00b4cac0",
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
            "const:535:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49170",
      "incomplete_value": false,
      "site": "00b49184",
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
            "const:848:8"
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
      "00b4ca9c",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4caac",
      "PARAM",
      [
        "storage",
        "002bf848",
        null,
        "string"
      ]
    ],
    [
      "00b4cac8",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ca9c",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4caac",
      "PARAM",
      [
        "storage",
        "002c0535",
        null,
        "string"
      ]
    ],
    [
      "00b4cac8",
      "WRITE",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b49184) · [`00b4918c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b4918c) · [`00b49158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b49158)
- 新版 [`00b4cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca88.md#insn-00b4cac0) · [`00b4cac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca88.md#insn-00b4cac8) · [`00b4ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ca88.md#insn-00b4ca94)

~~~diff
- 00b49184 ["INT_ADD", "register:40f0:8", ["const:b49184:8", "const:4:8"]]
- 00b49184 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cac0 ["INT_ADD", "register:40f0:8", ["const:b4cac0:8", "const:4:8"]]
+ 00b4cac0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49184 bytes 2f4c0494
+ 00b4cac0 bytes 284c0494
- 00b4918c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
- 00b4918c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cac8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a10:8"]]
+ 00b4cac8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4918c bytes 80d205f9
+ 00b4cac8 bytes 800a05f9
- 00b49158 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ca94 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b49158 bytes f42e00b0
+ 00b4ca94 bytes 543000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8225165d6259538b97907e5978c11b61"></a>

### [`00b491bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491bc.md) → [`00b4caf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4caf8.md) _ZN8firebase4util21asset_file_descriptor10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4cb14",
      "incomplete_value": false,
      "site": "00b4cb18",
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
      "definition_site": "00b491d8",
      "incomplete_value": false,
      "site": "00b491dc",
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
      "definition_site": "00b4cb24",
      "incomplete_value": true,
      "site": "00b4cb30",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b491e8",
      "incomplete_value": true,
      "site": "00b491f4",
      "value": [
        "LOAD",
        "8",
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
      "00b4cb14",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4cb24",
      "DATA",
      [
        "storage",
        "01126bb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cb14",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4cb24",
      "DATA",
      [
        "storage",
        "01155a28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b491dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491bc.md#insn-00b491dc) · [`00b491d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491bc.md#insn-00b491d4) · [`00b491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491bc.md#insn-00b491d8)
- 新版 [`00b4cb18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4caf8.md#insn-00b4cb18) · [`00b4cb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4caf8.md#insn-00b4cb10) · [`00b4cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4caf8.md#insn-00b4cb14)

~~~diff
- 00b491dc ["INT_ADD", "register:40f0:8", ["const:b491dc:8", "const:4:8"]]
- 00b491dc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4cb18 ["INT_ADD", "register:40f0:8", ["const:b4cb18:8", "const:4:8"]]
+ 00b4cb18 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b491dc bytes 554c0494
+ 00b4cb18 bytes 4e4c0494
- 00b491d4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4cb10 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b491d4 bytes 00bbff90
+ 00b4cb10 bytes e0baffd0
- 00b491d8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b491d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b491d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b491d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4cb14 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4cb14 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cb14 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cb14 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b491d8 bytes 003c1691
+ 00b4cb14 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-053ddca11647c5ad9444f62f636e0aed"></a>

### [`00b491f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md) → [`00b4cb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cb34.md) _ZN8firebase4util13boolean_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00b4cb60",
      "incomplete_value": true,
      "site": "00b4cb60",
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
      "definition_site": "00b49224",
      "incomplete_value": true,
      "site": "00b49224",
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
      "definition_site": "00b4cb48",
      "incomplete_value": true,
      "site": "00b4cb48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4920c",
      "incomplete_value": true,
      "site": "00b4920c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cb54",
      "incomplete_value": false,
      "site": "00b4cb58",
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
      "definition_site": "00b49218",
      "incomplete_value": false,
      "site": "00b4921c",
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
      "00b4cb44",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cb54",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b4cb60",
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
      "00b4cb44",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cb54",
      "PARAM",
      [
        "storage",
        "002a90cc",
        null,
        "string"
      ]
    ],
    [
      "00b4cb60",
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

- 旧版 [`00b4921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b4921c) · [`00b49224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b49224) · [`00b49204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b49204)
- 新版 [`00b4cb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cb34.md#insn-00b4cb58) · [`00b4cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cb34.md#insn-00b4cb60) · [`00b4cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cb34.md#insn-00b4cb40)

~~~diff
- 00b4921c ["INT_ADD", "register:40f0:8", ["const:b4921c:8", "const:4:8"]]
- 00b4921c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cb58 ["INT_ADD", "register:40f0:8", ["const:b4cb58:8", "const:4:8"]]
+ 00b4cb58 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4921c bytes 094c0494
+ 00b4cb58 bytes 024c0494
- 00b49224 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
- 00b49224 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cb60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a30:8"]]
+ 00b4cb60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49224 bytes 60e205f9
+ 00b4cb60 bytes 601a05f9
- 00b49204 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4cb40 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b49204 bytes f32e00b0
+ 00b4cb40 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


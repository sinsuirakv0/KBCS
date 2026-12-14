# v16.0.4 → v16.1.0 · 最優先の変更候補 (67)

[一覧の目次](README.md)

<a id="compare-a0186c904134ccef632826ade66944fa"></a>

### [`00b5661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md) → [`00b59f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59f58.md) _ZN8firebase4util21JDoubleArrayToVariantEP7_JNIEnvP13_jdoubleArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7b0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c600d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600d0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 35.29% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5662c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5662c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56630"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5662c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b56630",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b56720",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a01c"
      ]
    ]
  ],
  "added": [
    [
      "00b59f68",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b59f6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5a05c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a01c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b5662c) · [`00b56630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b56630) · [`00b56704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b56704)
- 新版 [`00b5a040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59f58.md#insn-00b5a040)

~~~diff
- 00b5662c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5662c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5662c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b5662c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5662c bytes f65705a9
- 00b56630 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b56630 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b56630 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b56630 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b56630 bytes f44f06a9
- 00b56704 ["INT_ADD", "register:40f0:8", ["const:b56704:8", "const:4:8"]]
- 00b56704 ["CALL", null, ["callee:00c5f490:8"]]
+ 00b5a040 ["INT_ADD", "register:40f0:8", ["const:b5a040:8", "const:4:8"]]
+ 00b5a040 ["CALL", null, ["callee:00c5f490:8"]]
- 00b56704 bytes 1b150494
+ 00b5a040 bytes 14150494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e33aaf083096969df5a79c175ad89ab9"></a>

### [`00b56798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md) → [`00b5a0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a0d4.md) _ZN8firebase4util21JObjectArrayToVariantEP7_JNIEnvP13_jobjectArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7c0.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c740.md)
- 新版 呼出元 1件 [`00c600e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600e0.md) · 呼出先 7件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c60060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60060.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.76% / 新版 79.76%

CFGの説明率　旧版 7.69% / 新版 5.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5679c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b567a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b567a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5679c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b567a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b567a4",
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
      "00b5a0d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b5a0dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5a0e0",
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

- 旧版 [`00b5679c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b5679c) · [`00b567a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b567a0) · [`00b567a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b567a4)

~~~diff
- 00b5679c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b5679c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 00b5679c bytes fb1300f9
- 00b567a0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b567a0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b567a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b567a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b567a0 bytes fa6703a9
- 00b567a4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b567a4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b567a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b567a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b567a4 bytes f85f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd10cf9d5cf0f198663fef8be4474e20"></a>

### [`00b568e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md) → [`00b5a224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a224.md) _ZN8firebase4util15JArrayToVariantEP7_JNIEnvP7_jarray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c630.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6e0.md) [`00c5c700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c700.md) [`00c5c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c710.md)
- 新版 呼出元 1件 [`00c5ff50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff50.md) · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60000.md) [`00c60020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60020.md) [`00c60030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60030.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 37.64% / 新版 37.64%

CFGの説明率　旧版 6.90% / 新版 4.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 26件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56944"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b569dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56a4c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5a254",
      "READ",
      [
        "storage",
        "01126ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b56944",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a2a4"
      ]
    ],
    [
      "00b5a2bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b56990"
      ]
    ]
  ],
  "added": [
    [
      "00b5a254",
      "READ",
      [
        "storage",
        "01155b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a280",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a2a4"
      ]
    ],
    [
      "00b5a2bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a2cc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b56910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b56910) · [`00b56928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b56928) · [`00b5693c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b5693c)
- 新版 [`00b5a264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a224.md#insn-00b5a264)

~~~diff
- 00b56910 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b56910 ["INT_ADD", "register:40f0:8", ["const:b56910:8", "const:4:8"]]
- 00b56910 ["CALLIND", null, ["register:0:8"]]
- 00b56910 bytes 20013fd6
- 00b56928 ["INT_ADD", "register:40f0:8", ["const:b56928:8", "const:4:8"]]
- 00b56928 ["CALL", null, ["callee:00499fe8:8"]]
+ 00b5a264 ["INT_ADD", "register:40f0:8", ["const:b5a264:8", "const:4:8"]]
+ 00b5a264 ["CALL", null, ["callee:00499fe8:8"]]
- 00b56928 bytes 2405e597
+ 00b5a264 bytes 61ffe497
- 00b5693c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5693c ["INT_ADD", "register:40f0:8", ["const:b5693c:8", "const:4:8"]]
- 00b5693c ["CALLIND", null, ["register:0:8"]]
- 00b5693c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-565becdf624712272aeae4157646b09b"></a>

### [`00b56d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md) → [`00b5a660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a660.md) _ZN8firebase4util25ByteBufferToJavaByteArrayEP7_JNIEnvPKhm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b56d6c",
      "incomplete_value": true,
      "site": "00b56d70",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "ordinal": 1,
    "slot": 5
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56d84"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b5a6c0"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b56d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md#insn-00b56d70) · [`00b56d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md#insn-00b56d84)
- 新版 [`00b5a6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a660.md#insn-00b5a6ac) · [`00b5a6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a660.md#insn-00b5a6c0)

~~~diff
- 00b56d70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56d70 ["INT_ADD", "register:40f0:8", ["const:b56d70:8", "const:4:8"]]
- 00b56d70 ["CALLIND", null, ["register:0:8"]]
+ 00b5a6ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a6ac ["INT_ADD", "register:40f0:8", ["const:b5a6ac:8", "const:4:8"]]
+ 00b5a6ac ["CALLIND", null, ["register:0:8"]]
- 00b56d70 bytes 00013fd6
+ 00b5a6ac bytes 00013fd6
- 00b56d84 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b56d84 ["RETURN", null, ["register:0:8"]]
- 00b56d84 bytes c0035fd6
+ 00b5a6c0 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b5a6c0 ["RETURN", null, ["register:0:8"]]
+ 00b5a6c0 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26544ee768d53ca549e307a1fdc55281"></a>

### [`00b56d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d88.md) → [`00b5a6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a6c4.md) _ZN8firebase4util14JniUriToStringEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c620.md) · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5ff40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff40.md) · 呼出先 3件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a6e0",
      "incomplete_value": true,
      "site": "00b5a6ec",
      "value": [
        "LOAD",
        "8",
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
                "const:ee0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b56da4",
      "incomplete_value": true,
      "site": "00b56db0",
      "value": [
        "LOAD",
        "8",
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
                "const:70:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56dc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56ddc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5a6e0",
      "READ",
      [
        "storage",
        "01127070",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a708",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b56df0"
      ]
    ],
    [
      "unmatched:00b56e44",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b5a6e0",
      "READ",
      [
        "storage",
        "01155ee0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a708",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5a72c"
      ]
    ],
    [
      "00b5a780",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b56db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d88.md#insn-00b56db0) · [`00b56dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d88.md#insn-00b56dc4) · [`00b56ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d88.md#insn-00b56ddc)
- 新版 [`00b5a6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a6c4.md#insn-00b5a6ec)

~~~diff
- 00b56db0 ["INT_ADD", "register:40f0:8", ["const:b56db0:8", "const:4:8"]]
- 00b56db0 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b5a6ec ["INT_ADD", "register:40f0:8", ["const:b5a6ec:8", "const:4:8"]]
+ 00b5a6ec ["CALL", null, ["callee:00499dd4:8"]]
- 00b56db0 bytes 7d03e597
+ 00b5a6ec bytes bafde497
- 00b56dc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56dc4 ["INT_ADD", "register:40f0:8", ["const:b56dc4:8", "const:4:8"]]
- 00b56dc4 ["CALLIND", null, ["register:0:8"]]
- 00b56dc4 bytes 00013fd6
- 00b56ddc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56ddc ["INT_ADD", "register:40f0:8", ["const:b56ddc:8", "const:4:8"]]
- 00b56ddc ["CALLIND", null, ["register:0:8"]]
- 00b56ddc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f783efb6aa8006e80e7f69c8dcdfeeff"></a>

### [`00b56e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56e50.md) → [`00b5a78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a78c.md) _ZN8firebase4util13CharsToJniUriEP7_JNIEnvPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5e0.md) · 呼出先 2件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)
- 新版 呼出元 1件 [`00c5ff00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff00.md) · 呼出先 2件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_call_alignment

命令の説明率　旧版 88.41% / 新版 88.41%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `return_value_candidate` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a7b0",
      "incomplete_value": true,
      "site": "00b5a7bc",
      "value": [
        "LOAD",
        "8",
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
                "const:8a8:8"
              ]
            ]
          ]
        ]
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
      "definition_site": "00b5a7b4",
      "incomplete_value": true,
      "site": "00b5a7bc",
      "value": [
        "LOAD",
        "8",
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
                "const:8b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56eb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b56e74",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b56e78",
      "READ",
      [
        "storage",
        "01126a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a7d8",
      "READ",
      [
        "storage",
        "01126a50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5a7b0",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a7b4",
      "READ",
      [
        "storage",
        "011558b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a7d8",
      "READ",
      [
        "storage",
        "011558c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b56e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56e50.md#insn-00b56e80) · [`00b56eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56e50.md#insn-00b56eb0) · [`00b56f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56e50.md#insn-00b56f08)
- 新版 [`00b5a7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a78c.md#insn-00b5a7bc) · [`00b5a844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a78c.md#insn-00b5a844)

~~~diff
- 00b56e80 ["INT_ADD", "register:40f0:8", ["const:b56e80:8", "const:4:8"]]
- 00b56e80 ["CALL", null, ["callee:0058bc94:8"]]
+ 00b5a7bc ["INT_ADD", "register:40f0:8", ["const:b5a7bc:8", "const:4:8"]]
+ 00b5a7bc ["CALL", null, ["callee:0058bc94:8"]]
- 00b56e80 bytes f9cae897
+ 00b5a7bc bytes 36c5e897
- 00b56eb0 ["INT_ADD", "register:40f0:8", ["const:b56eb0:8", "const:4:8"]]
- 00b56eb0 ["CALL", null, ["callee:00499dd4:8"]]
- 00b56eb0 bytes 3d03e597
- 00b56f08 ["INT_ADD", "register:40f0:8", ["const:b56f08:8", "const:4:8"]]
- 00b56f08 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b5a844 ["INT_ADD", "register:40f0:8", ["const:b5a844:8", "const:4:8"]]
+ 00b5a844 ["CALL", null, ["callee:00499dd4:8"]]
- 00b56f08 bytes 2703e597
+ 00b5a844 bytes 64fde497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ece91e7b347f0ba2a07b02414fc3192e"></a>

### [`00b56f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56f64.md) → [`00b5a8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a8a0.md) _ZN8firebase4util14ParseUriStringEP7_JNIEnvPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md)

変更の種類 call, call_argument_candidate, call_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 80.49% / 新版 80.49%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a8c8",
      "incomplete_value": true,
      "site": "00b5a8dc",
      "value": [
        "LOAD",
        "8",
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
                "const:ed0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a8cc",
      "incomplete_value": true,
      "site": "00b5a8dc",
      "value": [
        "LOAD",
        "8",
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
                "const:ee8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a8d8",
      "incomplete_value": true,
      "site": "00b5a8dc",
      "value": [
        "live",
        "register:4000:8"
      ]
    },
    "old": {
      "definition_site": "00b56f9c",
      "incomplete_value": true,
      "site": "00b56fa0",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 1,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b56f8c",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b56f90",
      "READ",
      [
        "storage",
        "01127078",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b56fb4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5a8c8",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8cc",
      "READ",
      [
        "storage",
        "01155ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8f0",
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

- 旧版 [`00b56fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56f64.md#insn-00b56fa0) · [`00b56fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56f64.md#insn-00b56fb4) · [`00b56fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56f64.md#insn-00b56fcc)
- 新版 [`00b5a8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a8a0.md#insn-00b5a8dc)

~~~diff
- 00b56fa0 ["INT_ADD", "register:40f0:8", ["const:b56fa0:8", "const:4:8"]]
- 00b56fa0 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00b5a8dc ["INT_ADD", "register:40f0:8", ["const:b5a8dc:8", "const:4:8"]]
+ 00b5a8dc ["CALL", null, ["callee:00c5f7f0:8"]]
- 00b56fa0 bytes cc130494
+ 00b5a8dc bytes c5130494
- 00b56fb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56fb4 ["INT_ADD", "register:40f0:8", ["const:b56fb4:8", "const:4:8"]]
- 00b56fb4 ["CALLIND", null, ["register:0:8"]]
- 00b56fb4 bytes 00013fd6
- 00b56fcc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56fcc ["INT_ADD", "register:40f0:8", ["const:b56fcc:8", "const:4:8"]]
- 00b56fcc ["CALLIND", null, ["register:0:8"]]
- 00b56fcc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb09b842c4cc234edd4dc7fd8b3f5878"></a>

### [`00b57008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57008.md) → [`00b5a944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a944.md) _ZN8firebase4util10CharsToURLEP7_JNIEnvPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 51.22% / 新版 51.22%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57008"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5700c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5700c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57008",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5700c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57010",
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
      "00b5a944",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5a948",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5a94c",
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

- 旧版 [`00b57008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57008.md#insn-00b57008) · [`00b5700c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57008.md#insn-00b5700c) · [`00b57010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57008.md#insn-00b57010)

~~~diff
- 00b57008 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b57008 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b57008 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b57008 bytes f50f1df8
- 00b5700c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5700c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5700c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5700c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5700c bytes f44f01a9
- 00b57010 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b57010 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b57010 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b57010 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57010 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c4a37f4c119b4f7b67d23e380504145"></a>

### [`00b57130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md) → [`00b5aa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aa6c.md) _ZN8firebase4util22LocalToGlobalReferenceEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.87% / 新版 60.87%

CFGの説明率　旧版 20.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57134"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57138"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57138"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57134",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57138",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5713c",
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
      "00b5aa70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5aa74",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5aa78",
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

- 旧版 [`00b57134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md#insn-00b57134) · [`00b57138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md#insn-00b57138) · [`00b5713c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md#insn-00b5713c)

~~~diff
- 00b57134 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b57134 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b57134 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b57134 bytes f50f1df8
- 00b57138 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b57138 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b57138 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b57138 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57138 bytes f44f01a9
- 00b5713c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5713c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5713c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5713c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5713c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-350ce90a51acdc37c85f8708bdada62c"></a>

### [`00b571b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md) → [`00b5aaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aaf4.md) _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c270.md) · 呼出先 6件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)
- 新版 呼出元 1件 [`00c5fb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb90.md) · 呼出先 6件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 73.08% / 新版 73.08%

CFGの説明率　旧版 25.64% / 新版 27.03%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b571cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b571cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b572d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b571cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b571dc",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ],
    [
      "00b5ab34",
      "READ",
      [
        "storage",
        "011270c0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5ab08",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5ab18",
      "PARAM",
      [
        "storage",
        "01155f38",
        null,
        null
      ]
    ],
    [
      "00b5ab34",
      "READ",
      [
        "storage",
        "01155f30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b571cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b571cc) · [`00b57204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b57204) · [`00b57238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b57238)

~~~diff
- 00b571cc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b571cc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b571cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b571cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b571cc bytes fd7b05a9
- 00b57204 ["INT_EQUAL", "tmp:0:1", ["register:40d8:8", "const:0:8"]]
- 00b57204 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00b57204 bytes 1b0200b4
- 00b57238 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b57238 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00b57238 bytes 880000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d8fd4ba0109a03b5fe22e657fcab962"></a>

### [`00b573c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md) → [`00b5acfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5acfc.md) _ZN8firebase4util32JniResultCallback_nativeOnResultEP7_JNIEnvP8_jobjectS4_hhP8_jstringll

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 67.11% / 新版 67.11%

CFGの説明率　旧版 12.50% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b573c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b573c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b573c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b573c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b573c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b573cc",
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
      "00b5ad00",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b5ad04",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5ad08",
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

- 旧版 [`00b573c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b573c4) · [`00b573c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b573c8) · [`00b573cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b573cc)

~~~diff
- 00b573c4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b573c4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b573c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b573c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b573c4 bytes fc6f02a9
- 00b573c8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b573c8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b573c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b573c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b573c8 bytes fa6703a9
- 00b573cc ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b573cc ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b573cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b573cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b573cc bytes f85f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5c984384d891ad458fbecbd1d7dd23a"></a>

### [`00b57500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57500.md) → [`00b5ae3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5ae3c.md) _ZN8firebase4util17JavaThreadContext6CancelEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57500"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57504"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57504"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57500",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57504",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5ae54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b5756c"
      ]
    ]
  ],
  "added": [
    [
      "00b5ae3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5ae40",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5ae54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5aea8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57500.md#insn-00b57500) · [`00b57504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57500.md#insn-00b57504) · [`00b57528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57500.md#insn-00b57528)
- 新版 [`00b5ae64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5ae3c.md#insn-00b5ae64)

~~~diff
- 00b57500 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b57500 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b57500 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b57500 bytes f30f1ef8
- 00b57504 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b57504 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b57504 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b57504 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57504 bytes fd7b01a9
- 00b57528 ["INT_ADD", "register:40f0:8", ["const:b57528:8", "const:4:8"]]
- 00b57528 ["CALL", null, ["callee:0057728c:8"]]
+ 00b5ae64 ["INT_ADD", "register:40f0:8", ["const:b5ae64:8", "const:4:8"]]
+ 00b5ae64 ["CALL", null, ["callee:0057728c:8"]]
- 00b57528 bytes cd76e897
+ 00b5ae64 bytes 0a71e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f741742d84cc9c5ef69f03384d1959e2"></a>

### [`00b57578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57578.md) → [`00b5aeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aeb4.md) _ZN8firebase4util17JavaThreadContext24ReleaseExecuteCancelLockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57578"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5757c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5757c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57578",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5757c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5aed4",
      "READ",
      [
        "storage",
        "011269d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5aeb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5aeb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5aed4",
      "READ",
      [
        "storage",
        "01155848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57578.md#insn-00b57578) · [`00b5757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57578.md#insn-00b5757c) · [`00b575a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57578.md#insn-00b575a0)
- 新版 [`00b5aedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aeb4.md#insn-00b5aedc)

~~~diff
- 00b57578 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b57578 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b57578 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b57578 bytes f30f1ef8
- 00b5757c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5757c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5757c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5757c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5757c bytes fd7b01a9
- 00b575a0 ["INT_ADD", "register:40f0:8", ["const:b575a0:8", "const:4:8"]]
- 00b575a0 ["CALL", null, ["callee:0057728c:8"]]
+ 00b5aedc ["INT_ADD", "register:40f0:8", ["const:b5aedc:8", "const:4:8"]]
+ 00b5aedc ["CALL", null, ["callee:0057728c:8"]]
- 00b575a0 bytes af76e897
+ 00b5aedc bytes ec70e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2f6c9d71304e5a77362cc6e49233138"></a>

### [`00b575f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b575f0.md) → [`00b5af2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5af2c.md) _ZN8firebase4util17JavaThreadContext24AcquireExecuteCancelLockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 14.29% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5af4c",
      "incomplete_value": true,
      "site": "00b5af54",
      "value": [
        "LOAD",
        "8",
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
                "const:850:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b57610",
      "incomplete_value": true,
      "site": "00b57618",
      "value": [
        "LOAD",
        "8",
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
                "const:9e0:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57630"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b5af6c"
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
      "00b5af4c",
      "READ",
      [
        "storage",
        "011269e0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b57630",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5af4c",
      "READ",
      [
        "storage",
        "01155850",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5af6c",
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

- 旧版 [`00b57618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b575f0.md#insn-00b57618) · [`00b57630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b575f0.md#insn-00b57630) · [`00b57670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b575f0.md#insn-00b57670)
- 新版 [`00b5af54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5af2c.md#insn-00b5af54)

~~~diff
- 00b57618 ["INT_ADD", "register:40f0:8", ["const:b57618:8", "const:4:8"]]
- 00b57618 ["CALL", null, ["callee:00499fe8:8"]]
+ 00b5af54 ["INT_ADD", "register:40f0:8", ["const:b5af54:8", "const:4:8"]]
+ 00b5af54 ["CALL", null, ["callee:00499fe8:8"]]
- 00b57618 bytes e801e597
+ 00b5af54 bytes 25fce497
- 00b57630 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57630 ["INT_ADD", "register:40f0:8", ["const:b57630:8", "const:4:8"]]
- 00b57630 ["CALLIND", null, ["register:0:8"]]
- 00b57630 bytes 00013fd6
- 00b57670 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b57670 ["RETURN", null, ["register:0:8"]]
- 00b57670 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44647b3a8b8ab64f8978a66015255057"></a>

### [`00b57674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md) → [`00b5afb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5afb0.md) _ZN8firebase4util17JavaThreadContext9TerminateEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6b0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5ffd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffd0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 36.62% / 新版 36.62%

CFGの説明率　旧版 18.18% / 新版 19.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b576b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57700"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5772c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5afc4",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5afd4",
      "READ",
      [
        "storage",
        "011269c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5afd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b576b4"
      ]
    ]
  ],
  "added": [
    [
      "00b5afc4",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5afd4",
      "READ",
      [
        "storage",
        "01155830",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5afd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5aff0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b57690) · [`00b576ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b576ac) · [`00b576b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b576b0)
- 新版 [`00b5afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5afb0.md#insn-00b5afcc)

~~~diff
- 00b57690 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b57690 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
+ 00b5afcc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b5afcc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b57690 bytes a10300b4
+ 00b5afcc bytes a10300b4
- 00b576ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00b576ac ["INT_ADD", "register:40f0:8", ["const:b576ac:8", "const:4:8"]]
- 00b576ac ["CALLIND", null, ["register:0:8"]]
- 00b576ac bytes 00013fd6
- 00b576b0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b576b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b576b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9c0:8"]]
- 00b576b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b576b0 bytes bf022739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c726b2334bd18b9b6fa1d6c045baa744"></a>

### [`00b57790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md) → [`00b5b0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b0cc.md) _ZN8firebase4util17JavaThreadContext13SetupInstanceEP7_JNIEnvPFvPvES4_S6_PS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5fdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fdd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5b0f4",
      "incomplete_value": true,
      "site": "00b5b100",
      "value": [
        "LOAD",
        "8",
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
                "const:828:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b577b8",
      "incomplete_value": true,
      "site": "00b577c4",
      "value": [
        "LOAD",
        "8",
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
                "const:9b8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5b0f8",
      "incomplete_value": true,
      "site": "00b5b100",
      "value": [
        "LOAD",
        "8",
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
                "const:838:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b577bc",
      "incomplete_value": true,
      "site": "00b577c4",
      "value": [
        "LOAD",
        "8",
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
                "const:9c8:8"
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
      "definition_site": "00b5b0f0",
      "incomplete_value": true,
      "site": "00b5b100",
      "value": [
        "live",
        "register:4008:8"
      ]
    },
    "old": null,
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
      "unmatched:00b577b8",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b577bc",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b57800",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5b0f4",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b0f8",
      "READ",
      [
        "storage",
        "01155838",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b13c",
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

- 旧版 [`00b577c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b577c4) · [`00b57800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b57800) · [`00b57810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b57810)
- 新版 [`00b5b100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b0cc.md#insn-00b5b100) · [`00b5b14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b0cc.md#insn-00b5b14c)

~~~diff
- 00b577c4 ["INT_ADD", "register:40f0:8", ["const:b577c4:8", "const:4:8"]]
- 00b577c4 ["CALL", null, ["callee:0058bc94:8"]]
+ 00b5b100 ["INT_ADD", "register:40f0:8", ["const:b5b100:8", "const:4:8"]]
+ 00b5b100 ["CALL", null, ["callee:0058bc94:8"]]
- 00b577c4 bytes a8c8e897
+ 00b5b100 bytes e5c2e897
- 00b57800 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57800 ["INT_ADD", "register:40f0:8", ["const:b57800:8", "const:4:8"]]
- 00b57800 ["CALLIND", null, ["register:0:8"]]
- 00b57800 bytes 00013fd6
- 00b57810 ["INT_ADD", "register:40f0:8", ["const:b57810:8", "const:4:8"]]
- 00b57810 ["CALL", null, ["callee:00c5fdd0:8"]]
+ 00b5b14c ["INT_ADD", "register:40f0:8", ["const:b5b14c:8", "const:4:8"]]
+ 00b5b14c ["CALL", null, ["callee:00c5fdd0:8"]]
- 00b57810 bytes 28130494
+ 00b5b14c bytes 21130494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afcb20c05203e13285921e4c5aa2b310"></a>

### [`00b57828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md) → [`00b5b164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b164.md) _ZN8firebase4util17JavaThreadContext15RunOnMainThreadEP7_JNIEnvP8_jobjectPFvPvES6_S8_PS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c690.md) · 呼出先 3件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)
- 新版 呼出元 1件 [`00c5ffb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffb0.md) · 呼出先 3件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5fdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fdd0.md) [`00c5fe90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe90.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 70.31% / 新版 70.31%

CFGの説明率　旧版 7.14% / 新版 7.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5787c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b578e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b5b1b8"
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
      "unmatched:00b57854",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b57858",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5787c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5b1dc"
      ]
    ]
  ],
  "added": [
    [
      "00b5b190",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b194",
      "READ",
      [
        "storage",
        "01155838",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b1b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5b1dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b57860) · [`00b57874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b57874) · [`00b5787c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b5787c)
- 新版 [`00b5b19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b164.md#insn-00b5b19c)

~~~diff
- 00b57860 ["INT_ADD", "register:40f0:8", ["const:b57860:8", "const:4:8"]]
- 00b57860 ["CALL", null, ["callee:0058bc94:8"]]
+ 00b5b19c ["INT_ADD", "register:40f0:8", ["const:b5b19c:8", "const:4:8"]]
+ 00b5b19c ["CALL", null, ["callee:0058bc94:8"]]
- 00b57860 bytes 81c8e897
+ 00b5b19c bytes bec2e897
- 00b57874 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57874 ["INT_ADD", "register:40f0:8", ["const:b57874:8", "const:4:8"]]
- 00b57874 ["CALLIND", null, ["register:0:8"]]
- 00b57874 bytes 00013fd6
- 00b5787c ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00b5787c bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5614d5dfb82eade6ba2b401d609d48ea"></a>

### [`00b57928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md) → [`00b5b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b264.md) _ZN8firebase4util17JavaThreadContext21RunOnBackgroundThreadEP7_JNIEnvPFvPvES4_S6_PS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6a0.md) · 呼出先 3件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)
- 新版 呼出元 1件 [`00c5ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffc0.md) · 呼出先 3件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5fdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fdd0.md) [`00c5fe90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe90.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 8.33% / 新版 7.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b57950",
      "incomplete_value": true,
      "site": "00b5795c",
      "value": [
        "LOAD",
        "8",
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
                "const:9b8:8"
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
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b57954",
      "incomplete_value": true,
      "site": "00b5795c",
      "value": [
        "LOAD",
        "8",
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
                "const:9c8:8"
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
    "new": null,
    "old": {
      "definition_site": "00b5794c",
      "incomplete_value": true,
      "site": "00b5795c",
      "value": [
        "live",
        "register:4008:8"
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
      "unmatched:00b57950",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b57954",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b318",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5b2d8"
      ]
    ]
  ],
  "added": [
    [
      "00b5b28c",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b290",
      "READ",
      [
        "storage",
        "01155838",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b2b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5b2d8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5795c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b5795c) · [`00b57970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b57970) · [`00b57998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b57998)
- 新版 [`00b5b298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b264.md#insn-00b5b298)

~~~diff
- 00b5795c ["INT_ADD", "register:40f0:8", ["const:b5795c:8", "const:4:8"]]
- 00b5795c ["CALL", null, ["callee:0058bc94:8"]]
+ 00b5b298 ["INT_ADD", "register:40f0:8", ["const:b5b298:8", "const:4:8"]]
+ 00b5b298 ["CALL", null, ["callee:0058bc94:8"]]
- 00b5795c bytes 42c8e897
+ 00b5b298 bytes 7fc2e897
- 00b57970 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57970 ["INT_ADD", "register:40f0:8", ["const:b57970:8", "const:4:8"]]
- 00b57970 ["CALLIND", null, ["register:0:8"]]
- 00b57970 bytes 00013fd6
- 00b57998 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57998 ["INT_ADD", "register:40f0:8", ["const:b57998:8", "const:4:8"]]
- 00b57998 ["CALLIND", null, ["register:0:8"]]
- 00b57998 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83bc0acf04d8a30d063b535f715c57ac"></a>

### [`00b57bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md) → [`00b5b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b4e8.md) _ZN8firebase4util16FindClassInFilesEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c660.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5ff80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff80.md) · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 70.76% / 新版 70.76%

CFGの説明率　旧版 22.50% / 新版 21.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `store_condition` 5件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 18件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57bb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57bb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57bb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57bb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57bb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57bb8",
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
      "00b5b4ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b5b4f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5b4f4",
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

- 旧版 [`00b57bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57bb0) · [`00b57bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57bb4) · [`00b57bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57bb8)

~~~diff
- 00b57bb0 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b57bb0 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b57bb0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00b57bb0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57bb0 bytes fc6f0aa9
- 00b57bb4 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b57bb4 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b57bb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 00b57bb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57bb4 bytes fa670ba9
- 00b57bb8 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b57bb8 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b57bb8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 00b57bb8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57bb8 bytes f85f0ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29ab98bc61fed209bb6731e3647b7606"></a>

### [`00b583dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md) → [`00b5bd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bd18.md) _ZN8firebase4util25GetResourceIdFromActivityEP7_JNIEnvP8_jobjectPKcNS0_12ResourceTypeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.91% / 新版 70.91%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b583dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b583dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b583e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b583dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b583e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b583e4",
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
      "00b5bd18",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b5bd1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5bd20",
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

- 旧版 [`00b583dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b583dc) · [`00b583e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b583e0) · [`00b583e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b583e4)

~~~diff
- 00b583dc ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b583dc ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b583dc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b583dc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b583dc bytes f85fbca9
- 00b583e0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b583e0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b583e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b583e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b583e0 bytes f65701a9
- 00b583e4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b583e4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b583e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b583e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b583e4 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0f6feafe9bb7b9c2d81a175acb98dca"></a>

### [`00b58594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md) → [`00b5bed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bed0.md) _ZN8firebase4util29GetResourceStringFromActivityEP7_JNIEnvP8_jobjecti

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.78% / 新版 97.78%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5bef8",
      "incomplete_value": false,
      "site": "00b5befc",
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
            "const:65d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b585bc",
      "incomplete_value": true,
      "site": "00b585c0",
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
            "const:87d:8"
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
    "new": null,
    "old": {
      "definition_site": "00b585c8",
      "incomplete_value": true,
      "site": "00b585d8",
      "value": [
        "LOAD",
        "8",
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
                "const:b58:8"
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
      "definition_site": "00b5bf5c",
      "incomplete_value": true,
      "site": "00b5bf60",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "old": null,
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
      "unmatched:00b585bc",
      "PARAM",
      [
        "storage",
        "002b587d",
        null,
        "string"
      ]
    ],
    [
      "00b5bf04",
      "READ",
      [
        "storage",
        "01126b58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5bef8",
      "PARAM",
      [
        "storage",
        "002b665d",
        null,
        "string"
      ]
    ],
    [
      "00b5bf04",
      "READ",
      [
        "storage",
        "011559c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b585c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b585c0) · [`00b585d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b585d8) · [`00b58624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b58624)
- 新版 [`00b5befc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bed0.md#insn-00b5befc) · [`00b5bf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bed0.md#insn-00b5bf14) · [`00b5bf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bed0.md#insn-00b5bf60)

~~~diff
- 00b585c0 ["INT_ADD", "register:40f0:8", ["const:b585c0:8", "const:4:8"]]
- 00b585c0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b5befc ["INT_ADD", "register:40f0:8", ["const:b5befc:8", "const:4:8"]]
+ 00b5befc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b585c0 bytes 5c0f0494
+ 00b5befc bytes 550f0494
- 00b585d8 ["INT_ADD", "register:40f0:8", ["const:b585d8:8", "const:4:8"]]
- 00b585d8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b5bf14 ["INT_ADD", "register:40f0:8", ["const:b5bf14:8", "const:4:8"]]
+ 00b5bf14 ["CALL", null, ["callee:00499dd4:8"]]
- 00b585d8 bytes 73fde497
+ 00b5bf14 bytes b0f7e497
- 00b58624 ["INT_ADD", "register:40f0:8", ["const:b58624:8", "const:4:8"]]
- 00b58624 ["CALL", null, ["callee:00c5fb70:8"]]
+ 00b5bf60 ["INT_ADD", "register:40f0:8", ["const:b5bf60:8", "const:4:8"]]
+ 00b5bf60 ["CALL", null, ["callee:00c5fb70:8"]]
- 00b58624 bytes 0b0f0494
+ 00b5bf60 bytes 040f0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f1ab498b6d86efe8777d6e3223077f4"></a>

### [`00b58648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58648.md) → [`00b5bf84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bf84.md) _ZN8firebase4util14GetPackageNameEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b5865c",
      "incomplete_value": true,
      "site": "00b58668",
      "value": [
        "LOAD",
        "8",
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
                "const:b38:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58694"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5bfe8",
      "incomplete_value": true,
      "site": "00b5bff0",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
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
      "00b5bf98",
      "READ",
      [
        "storage",
        "01126b38",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b58694",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5bf98",
      "READ",
      [
        "storage",
        "011559a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5bfd0",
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

- 旧版 [`00b58668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58648.md#insn-00b58668) · [`00b58694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58648.md#insn-00b58694) · [`00b586b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58648.md#insn-00b586b4)
- 新版 [`00b5bfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bf84.md#insn-00b5bfa4) · [`00b5bff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bf84.md#insn-00b5bff0)

~~~diff
- 00b58668 ["INT_ADD", "register:40f0:8", ["const:b58668:8", "const:4:8"]]
- 00b58668 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b5bfa4 ["INT_ADD", "register:40f0:8", ["const:b5bfa4:8", "const:4:8"]]
+ 00b5bfa4 ["CALL", null, ["callee:00499dd4:8"]]
- 00b58668 bytes 4ffde497
+ 00b5bfa4 bytes 8cf7e497
- 00b58694 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b58694 ["INT_ADD", "register:40f0:8", ["const:b58694:8", "const:4:8"]]
- 00b58694 ["CALLIND", null, ["register:0:8"]]
- 00b58694 bytes 00013fd6
- 00b586b4 ["INT_ADD", "register:40f0:8", ["const:b586b4:8", "const:4:8"]]
- 00b586b4 ["CALL", null, ["callee:00c5fb70:8"]]
+ 00b5bff0 ["INT_ADD", "register:40f0:8", ["const:b5bff0:8", "const:4:8"]]
+ 00b5bff0 ["CALL", null, ["callee:00c5fb70:8"]]
- 00b586b4 bytes e70e0494
+ 00b5bff0 bytes e00e0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4c92e1e91c47b908b6b402809046ef7"></a>

### [`00b586d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md) → [`00b5c014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c014.md) _ZN8firebase4util27GetAndClearExceptionMessageEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2a0.md) · 呼出先 1件 [`00c5c280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c280.md)
- 新版 呼出元 1件 [`00c5fbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbc0.md) · 呼出先 1件 [`00c5fba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fba0.md)

変更の種類 call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 69.70% / 新版 69.70%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b586d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b586dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b586dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b586d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b586dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b586e0",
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
      "00b5c014",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5c018",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5c01c",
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

- 旧版 [`00b586d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b586d8) · [`00b586dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b586dc) · [`00b586e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b586e0)

~~~diff
- 00b586d8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b586d8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b586d8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b586d8 bytes f50f1df8
- 00b586dc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b586dc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b586dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b586dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b586dc bytes f44f01a9
- 00b586e0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b586e0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b586e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b586e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b586e0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f24332bcc186adc94ffcfd111b5f4c3f"></a>

### [`00b5875c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b5875c.md) → [`00b5c098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c098.md) _ZN8firebase4util23GetMessageFromExceptionEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c280.md) · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5fba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fba0.md) · 呼出先 3件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 7.41% / 新版 6.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 8件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b587f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58874"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b5c130"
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
      "00b5c0b4",
      "READ",
      [
        "storage",
        "01127040",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5c100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c0e0"
      ]
    ],
    [
      "00b5c108",
      "READ",
      [
        "storage",
        "01127048",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5c0b4",
      "READ",
      [
        "storage",
        "01155eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5c100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c158"
      ]
    ],
    [
      "00b5c108",
      "READ",
      [
        "storage",
        "01155eb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b5875c.md#insn-00b58784) · [`00b587c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b5875c.md#insn-00b587c0) · [`00b587d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b5875c.md#insn-00b587d8)
- 新版 [`00b5c0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c098.md#insn-00b5c0c0)

~~~diff
- 00b58784 ["INT_ADD", "register:40f0:8", ["const:b58784:8", "const:4:8"]]
- 00b58784 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b5c0c0 ["INT_ADD", "register:40f0:8", ["const:b5c0c0:8", "const:4:8"]]
+ 00b5c0c0 ["CALL", null, ["callee:00499dd4:8"]]
- 00b58784 bytes 08fde497
+ 00b5c0c0 bytes 45f7e497
- 00b587c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b587c0 ["INT_ADD", "register:40f0:8", ["const:b587c0:8", "const:4:8"]]
- 00b587c0 ["CALLIND", null, ["register:0:8"]]
- 00b587c0 bytes 00013fd6
- 00b587d8 ["INT_ADD", "register:40f0:8", ["const:b587d8:8", "const:4:8"]]
- 00b587d8 ["CALL", null, ["callee:00499dd4:8"]]
- 00b587d8 bytes f3fce497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a372dfc608c5dcb304b7f7933683c1fa"></a>

### [`00b58900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58900.md) → [`00b5c23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c23c.md) _ZN8firebase4util12LogExceptionEP7_JNIEnvNS_8LogLevelEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c210.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3f0.md)
- 新版 呼出元 1件 [`00c5fb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb30.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c5fd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd10.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 75.14% / 新版 75.14%

CFGの説明率　旧版 19.57% / 新版 21.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 7件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5891c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5891c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58920"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5891c",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b58920",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "00b5c2b4",
      "READ",
      [
        "storage",
        "01127040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5c258",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ],
    [
      "00b5c25c",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "00b5c2b4",
      "READ",
      [
        "storage",
        "01155eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5891c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58900.md#insn-00b5891c) · [`00b58920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58900.md#insn-00b58920) · [`00b58984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58900.md#insn-00b58984)

~~~diff
- 00b5891c ["COPY", "tmp:0:8", ["register:4018:8"]]
- 00b5891c ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00b5891c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b5891c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5891c bytes e31308a9
- 00b58920 ["COPY", "tmp:0:8", ["register:4028:8"]]
- 00b58920 ["COPY", "tmp:1:8", ["register:4030:8"]]
- 00b58920 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00b58920 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b58920 bytes e51b09a9
- 00b58984 ["INT_ADD", "register:40f0:8", ["const:b58984:8", "const:4:8"]]
- 00b58984 ["CALL", null, ["callee:00499dd4:8"]]
- 00b58984 bytes 88fce497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb3310c949e36166aad7510313222644"></a>

### [`00b58bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md) → [`00b5c4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c4f0.md) DetachJVMThreads

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00b5c568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c568.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 25.00% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58bb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58bb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58bbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b58bb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b58bbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b58bd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5c4f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5c4f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5c514",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58bb8) · [`00b58bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58bbc) · [`00b58bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58bd8)

~~~diff
- 00b58bb8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b58bb8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b58bb8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b58bb8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b58bb8 bytes f44f01a9
- 00b58bbc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b58bbc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b58bbc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b58bbc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b58bbc bytes fd7b02a9
- 00b58bd8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00b58bd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b58bd8 bytes e80700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5859e0f05f092ccd04c9968c930a51a"></a>

### [`00b58c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md) → [`00b5c57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c57c.md) _ZN8firebase4util19GetThreadsafeJNIEnvEP7_JavaVM

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md) · 呼出先 4件 [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5c9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9f0.md)
- 新版 呼出元 1件 [`00c60010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60010.md) · 呼出先 4件 [`00b5c568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c568.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c60310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60310.md)

変更の種類 call_argument_candidate, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 86.11% / 新版 86.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5c5a4",
      "incomplete_value": true,
      "site": "00b5c5ac",
      "value": [
        "LOAD",
        "8",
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
                "const:788:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b58c68",
      "incomplete_value": true,
      "site": "00b58c70",
      "value": [
        "LOAD",
        "8",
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
                "const:a68:8"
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
      "definition_site": "00b5c5a8",
      "incomplete_value": true,
      "site": "00b5c5ac",
      "value": [
        "LOAD",
        "8",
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
                "register:4008:8"
              ],
              [
                "leaf",
                "const:760:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b58c6c",
      "incomplete_value": true,
      "site": "00b58c70",
      "value": [
        "LOAD",
        "8",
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
                "const:a40:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5c5bc",
      "incomplete_value": true,
      "site": "00b5c5c0",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
            ]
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
      "00b5c5a4",
      "READ",
      [
        "storage",
        "00c9ca68",
        null,
        "pointer"
      ]
    ],
    [
      "00b5c5a4",
      "PARAM",
      [
        "storage",
        "011272f8",
        "_ZN8firebase4util23pthread_key_initializedE",
        "undefined4"
      ]
    ],
    [
      "00b5c5a8",
      "READ",
      [
        "storage",
        "00c9ca40",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5c5a4",
      "READ",
      [
        "storage",
        "00ca0788",
        null,
        "pointer"
      ]
    ],
    [
      "00b5c5a4",
      "PARAM",
      [
        "storage",
        "01156168",
        "_ZN8firebase4util23pthread_key_initializedE",
        "undefined4"
      ]
    ],
    [
      "00b5c5a8",
      "READ",
      [
        "storage",
        "00ca0760",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c70) · [`00b58c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c84) · [`00b58c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c5c)
- 新版 [`00b5c5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c57c.md#insn-00b5c5ac) · [`00b5c5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c57c.md#insn-00b5c5c0) · [`00b5c598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c57c.md#insn-00b5c598)

~~~diff
- 00b58c70 ["INT_ADD", "register:40f0:8", ["const:b58c70:8", "const:4:8"]]
- 00b58c70 ["CALL", null, ["callee:00c60310:8"]]
+ 00b5c5ac ["INT_ADD", "register:40f0:8", ["const:b5c5ac:8", "const:4:8"]]
+ 00b5c5ac ["CALL", null, ["callee:00c60310:8"]]
- 00b58c70 bytes 600f0494
+ 00b5c5ac bytes 590f0494
- 00b58c84 ["INT_ADD", "register:40f0:8", ["const:b58c84:8", "const:4:8"]]
- 00b58c84 ["CALL", null, ["callee:00c5cd90:8"]]
+ 00b5c5c0 ["INT_ADD", "register:40f0:8", ["const:b5c5c0:8", "const:4:8"]]
+ 00b5c5c0 ["CALL", null, ["callee:00c5cd90:8"]]
- 00b58c84 bytes fb010494
+ 00b5c5c0 bytes f4010494
- 00b58c5c ["COPY", "register:4000:8", ["const:c9c000:8"]]
+ 00b5c598 ["COPY", "register:4000:8", ["const:ca0000:8"]]
- 00b58c5c bytes 200a0090
+ 00b5c598 bytes 200a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-281595cf6ba4214b99a886617d0dd192"></a>

### [`00b58cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md) → [`00b5c634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c634.md) _ZN8firebase7Variant18set_mutable_stringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8b0.md) · 呼出先 3件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc30.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c601d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601d0.md) · 呼出先 3件 [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f550.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 45.45% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58cf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58cf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58cfc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b58cf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b58cfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b58d24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c69c"
      ]
    ]
  ],
  "added": [
    [
      "00b5c634",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5c638",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5c660",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c69c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58cf8) · [`00b58cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58cfc) · [`00b58d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58d1c)

~~~diff
- 00b58cf8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b58cf8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b58cf8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b58cf8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b58cf8 bytes f44fbea9
- 00b58cfc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b58cfc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b58cfc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b58cfc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b58cfc bytes fd7b01a9
- 00b58d1c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00b58d1c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b58d1c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b58d1c ["COPY", "register:4040:8", ["tmp:0:8"]]
- 00b58d1c bytes 4801899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-496e39b77b06fdf573417f36b3c19de2"></a>

### [`00b58e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58e2c.md) → [`00b5c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c768.md) _ZNSt6__ndk127__tree_balance_after_insertIPNS_16__tree_node_baseIPvEEEEvT_S5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 75.96% / 新版 75.96%

CFGの説明率　旧版 37.78% / 新版 37.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58e34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58eb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58f4c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b58e38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c824"
      ]
    ],
    [
      "unmatched:00b58eb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c7fc"
      ]
    ],
    [
      "unmatched:00b58f50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c894"
      ]
    ]
  ],
  "added": [
    [
      "00b5c774",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c824"
      ]
    ],
    [
      "00b5c7f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c7fc"
      ]
    ],
    [
      "00b5c88c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c894"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58e2c.md#insn-00b58e34) · [`00b58e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58e2c.md#insn-00b58e38) · [`00b58eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58e2c.md#insn-00b58eb0)

~~~diff
- 00b58e34 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b58e34 ["INT_ADD", "tmp:1:8", ["register:4008:8", "const:18:8"]]
- 00b58e34 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b58e34 bytes 28600039
- 00b58e38 ["CBRANCH", null, ["local:b17:8", "register:101:1"]]
- 00b58e38 bytes 80050054
- 00b58eb0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:8:8"]]
- 00b58eb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:8"]]
- 00b58eb0 bytes 2b0500f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7fbc3fa67509c5ee296fb55ff2cd7eb"></a>

### [`00b58fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md) → [`00b5c908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c908.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 37.50% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5900c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b5c948"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5c970",
      "incomplete_value": true,
      "site": "00b5c974",
      "value": [
        "INT_AND",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:10:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:fffffffffffffff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b59034",
      "incomplete_value": true,
      "site": "00b59038",
      "value": [
        "INT_AND",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:fffffffffffffff0:8"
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
      "unmatched:00b5900c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c9ac"
      ]
    ]
  ],
  "added": [
    [
      "00b5c948",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5c9ac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5900c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md#insn-00b5900c) · [`00b59038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md#insn-00b59038)
- 新版 [`00b5c974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c908.md#insn-00b5c974) · [`00b5c948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c908.md#insn-00b5c948)

~~~diff
- 00b5900c ["CBRANCH", null, ["local:b13:8", "register:102:1"]]
- 00b5900c bytes 22030054
- 00b59038 ["INT_ADD", "register:40f0:8", ["const:b59038:8", "const:4:8"]]
- 00b59038 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5c974 ["INT_ADD", "register:40f0:8", ["const:b5c974:8", "const:4:8"]]
+ 00b5c974 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b59038 bytes 62000494
+ 00b5c974 bytes 5b000494
+ 00b5c948 ["CBRANCH", null, ["local:b11:8", "register:102:1"]]
+ 00b5c948 bytes 22030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50d0c9baa328e23c51e18689d2ce10d9"></a>

### [`00b59074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md) → [`00b5c9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c9b0.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c920.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c60240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60240.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c601f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601f0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 90.14% / 新版 90.14%

CFGの説明率　旧版 9.68% / 新版 10.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59098"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b590e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5910c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b59098",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca2c"
      ]
    ],
    [
      "unmatched:00b590e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca30"
      ]
    ],
    [
      "unmatched:00b5910c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca38"
      ]
    ]
  ],
  "added": [
    [
      "00b5c9d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca2c"
      ]
    ],
    [
      "00b5ca20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca30"
      ]
    ],
    [
      "00b5ca48",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ca38"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b59098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b59098) · [`00b590b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b590b0) · [`00b590e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b590e4)
- 新版 [`00b5c9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c9b0.md#insn-00b5c9ec)

~~~diff
- 00b59098 ["INT_EQUAL", "tmp:0:1", ["register:40c0:8", "const:0:8"]]
- 00b59098 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00b59098 bytes d80200b4
- 00b590b0 ["INT_ADD", "register:40f0:8", ["const:b590b0:8", "const:4:8"]]
- 00b590b0 ["CALL", null, ["callee:00c601f0:8"]]
+ 00b5c9ec ["INT_ADD", "register:40f0:8", ["const:b5c9ec:8", "const:4:8"]]
+ 00b5c9ec ["CALL", null, ["callee:00c601f0:8"]]
- 00b590b0 bytes 080e0494
+ 00b5c9ec bytes 010e0494
- 00b590e4 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b590e4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00b590e4 bytes 880000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a85d2ba03d250aaf652ed33cf1952f4a"></a>

### [`00b59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md) → [`00b5cacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cacc.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c970.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)
- 新版 呼出元 1件 [`00c60290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60290.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 77.38% / 新版 77.38%

CFGの説明率　旧版 29.03% / 新版 31.03%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b591c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b591f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59238"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b591c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cc18"
      ]
    ],
    [
      "unmatched:00b591f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cb44"
      ]
    ],
    [
      "unmatched:00b59238",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cba8"
      ]
    ]
  ],
  "added": [
    [
      "00b5cb04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cc18"
      ]
    ],
    [
      "00b5cb30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cb44"
      ]
    ],
    [
      "00b5cb74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cba8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b591c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b591c8) · [`00b591f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b591f4) · [`00b59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b59210)
- 新版 [`00b5cb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cacc.md#insn-00b5cb4c)

~~~diff
- 00b591c8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b591c8 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b591c8 ["CBRANCH", null, ["local:b23:8", "tmp:1:1"]]
- 00b591c8 bytes a8080054
- 00b591f4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b591f4 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b591f4 ["CBRANCH", null, ["local:b5:8", "tmp:1:1"]]
- 00b591f4 bytes a8000054
- 00b59210 ["INT_ADD", "register:40f0:8", ["const:b59210:8", "const:4:8"]]
- 00b59210 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5cb4c ["INT_ADD", "register:40f0:8", ["const:b5cb4c:8", "const:4:8"]]
+ 00b5cb4c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b59210 bytes ecff0394
+ 00b5cb4c bytes e5ff0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbe43abf4d3dfe27e86468684d5bdd16"></a>

### [`00b592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md) → [`00b5cc1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cc1c.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIS6_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c980.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c602a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602a0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 71.59% / 新版 71.59%

CFGの説明率　旧版 12.90% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59318"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59344"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59350"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b59318",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cd78"
      ]
    ],
    [
      "unmatched:00b59344",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cc94"
      ]
    ],
    [
      "unmatched:00b59354",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cd70"
      ]
    ]
  ],
  "added": [
    [
      "00b5cc54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cd78"
      ]
    ],
    [
      "00b5cc80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cc94"
      ]
    ],
    [
      "00b5cc90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cd70"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b59318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b59318) · [`00b59344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b59344) · [`00b59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b59350)

~~~diff
- 00b59318 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b59318 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b59318 ["CBRANCH", null, ["local:b23:8", "tmp:1:1"]]
- 00b59318 bytes 28090054
- 00b59344 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b59344 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b59344 ["CBRANCH", null, ["local:b4:8", "tmp:1:1"]]
- 00b59344 bytes a8000054
- 00b59350 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b59350 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b59350 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b59350 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b59350 bytes 1531899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f17c834af44dc6d0ddeb20008f4001f"></a>

### [`00b59440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md) → [`00b5cd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cd7c.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c950.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60270.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 82.02% / 新版 82.02%

CFGの説明率　旧版 29.63% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b594ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b594b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b594bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b594ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cdfc"
      ]
    ],
    [
      "unmatched:00b594bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ced4"
      ]
    ],
    [
      "unmatched:00b59524",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ce48"
      ]
    ]
  ],
  "added": [
    [
      "00b5cde8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5cdfc"
      ]
    ],
    [
      "00b5cdf8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ced4"
      ]
    ],
    [
      "00b5ce60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ce48"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b594ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b594ac) · [`00b594b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b594b8) · [`00b594bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b594bc)

~~~diff
- 00b594ac ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b594ac ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b594ac ["CBRANCH", null, ["local:b5:8", "tmp:1:1"]]
- 00b594ac bytes a8000054
- 00b594b8 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b594b8 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b594b8 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b594b8 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b594b8 bytes 1531899a
- 00b594bc ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00b594bc ["CBRANCH", null, ["local:b20:8", "tmp:0:1"]]
- 00b594bc bytes f50600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4dbe9d329715907082a76997248f6b5"></a>

### [`00b596b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md) → [`00b5cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cff0.md) _ZNSt6__ndk16__treeINS_12__value_typeIPKcNS_4listIN8firebase4util12CallbackDataENS_9allocatorIS7_EEEEEENS_19__map_value_compareIS3_SB_NS_4le

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c930.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 1件 [`00c60250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60250.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 80.36% / 新版 80.36%

CFGの説明率　旧版 33.33% / 新版 31.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59750"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59758"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5975c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b596f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d048"
      ]
    ],
    [
      "unmatched:00b59760",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0b4"
      ]
    ],
    [
      "unmatched:00b59774",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0a0"
      ]
    ]
  ],
  "added": [
    [
      "00b5d02c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d048"
      ]
    ],
    [
      "00b5d09c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0b4"
      ]
    ],
    [
      "00b5d0b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0a0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b596f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b596f0) · [`00b59730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b59730) · [`00b59750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b59750)
- 新版 [`00b5d06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5cff0.md#insn-00b5d06c)

~~~diff
- 00b596f0 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00b596f0 bytes e0000054
- 00b59730 ["INT_ADD", "register:40f0:8", ["const:b59730:8", "const:4:8"]]
- 00b59730 ["CALL", null, ["callee:00c60220:8"]]
+ 00b5d06c ["INT_ADD", "register:40f0:8", ["const:b5d06c:8", "const:4:8"]]
+ 00b5d06c ["CALL", null, ["callee:00c60220:8"]]
- 00b59730 bytes 740c0494
+ 00b5d06c bytes 6d0c0494
- 00b59750 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:8:8"]]
- 00b59750 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b59750 bytes 490500f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9e8b006e70ecaf8b17430a19599fd1a"></a>

### [`00b59794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59794.md) → [`00b5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d0d0.md) _ZNSt6__ndk113__tree_removeIPNS_16__tree_node_baseIPvEEEEvT_S5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 87.71% / 新版 87.71%

CFGの説明率　旧版 59.66% / 新版 61.74%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 6件

アドレスに依存する影響 `unresolved_branch_alignment` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b597d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5982c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59ac0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5979c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0f0"
      ]
    ],
    [
      "unmatched:00b59810",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d198"
      ]
    ],
    [
      "00b5d14c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d2e8"
      ]
    ]
  ],
  "added": [
    [
      "00b5d0d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d0f0"
      ]
    ],
    [
      "00b5d14c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d198"
      ]
    ],
    [
      "00b5d2dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5d2e8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5979c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59794.md#insn-00b5979c) · [`00b597d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59794.md#insn-00b597d0) · [`00b59810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59794.md#insn-00b59810)

~~~diff
- 00b5979c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00b5979c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b5979c bytes c90000b4
- 00b597d0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:10:8"]]
- 00b597d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b597d0 bytes 280900f9
- 00b59810 ["CBRANCH", null, ["local:b19:8", "register:101:1"]]
- 00b59810 bytes 60020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f75f4b5205615f9f74bd41070a2411c"></a>

### [`00b59b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md) → [`00b5d480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d480.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)
- 新版 呼出元 1件 [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) · 呼出先 2件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcf0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 97.96% / 新版 97.96%

CFGの説明率　旧版 27.27% / 新版 26.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5d4d0",
      "incomplete_value": true,
      "site": "00b5d4e4",
      "value": [
        "live",
        "register:4098:8"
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
      "definition_site": "00b5d4cc",
      "incomplete_value": true,
      "site": "00b5d4e4",
      "value": [
        "INT_SUB",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a8:8"
              ],
              [
                "live",
                "register:40a0:8"
              ]
            ]
          ],
          [
            "live",
            "register:4008:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b59bc8",
      "incomplete_value": true,
      "site": "00b59bd0",
      "value": [
        "live",
        "register:4038:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b59ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md#insn-00b59ba8) · [`00b59bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md#insn-00b59bd0) · [`00b59b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md#insn-00b59b70)
- 新版 [`00b5d4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d480.md#insn-00b5d4e4) · [`00b5d50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d480.md#insn-00b5d50c) · [`00b5d4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d480.md#insn-00b5d4ac)

~~~diff
- 00b59ba8 ["INT_ADD", "register:40f0:8", ["const:b59ba8:8", "const:4:8"]]
- 00b59ba8 ["CALL", null, ["callee:00c5fcf0:8"]]
+ 00b5d4e4 ["INT_ADD", "register:40f0:8", ["const:b5d4e4:8", "const:4:8"]]
+ 00b5d4e4 ["CALL", null, ["callee:00c5fcf0:8"]]
- 00b59ba8 bytes 0a0a0494
+ 00b5d4e4 bytes 030a0494
- 00b59bd0 ["INT_ADD", "register:40f0:8", ["const:b59bd0:8", "const:4:8"]]
- 00b59bd0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b5d50c ["INT_ADD", "register:40f0:8", ["const:b5d50c:8", "const:4:8"]]
+ 00b5d50c ["CALL", null, ["callee:00c5cc50:8"]]
- 00b59bd0 bytes d8fd0394
+ 00b5d50c bytes d1fd0394
- 00b59b70 ["BRANCH", null, ["local:b4:8"]]
+ 00b5d4ac ["BRANCH", null, ["local:b5:8"]]
- 00b59b70 bytes 04000014
+ 00b5d4ac bytes 04000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13cd9fb2f7bb1465471bb102fd72c411"></a>

### [`00b59c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md) → [`00b5d544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d544.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9__grow_byEmmmmmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 19.23% / 新版 17.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59c08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59c0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59c0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b59c08",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b59c0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b59c10",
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
      "00b5d544",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b5d548",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5d54c",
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

- 旧版 [`00b59c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59c08) · [`00b59c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59c0c) · [`00b59c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59c10)

~~~diff
- 00b59c08 ["COPY", "tmp:0:8", ["register:40d8:8"]]
- 00b59c08 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00b59c08 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b59c08 bytes fb0f1af8
- 00b59c0c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b59c0c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b59c0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b59c0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b59c0c bytes fa6701a9
- 00b59c10 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b59c10 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b59c10 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b59c10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b59c10 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8484883c307f8c995260a031686a4929"></a>

### [`00b59d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md) → [`00b5d658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5d658.md) Java_com_google_firebase_app_internal_cpp_Log_nativeLog

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c5fd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd10.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 30.77% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b59d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5d668"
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
      "unmatched:00b59d2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b59d84",
      "READ",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b59d88",
      "DATA",
      [
        "storage",
        "002e1a58",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5d668",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5d6c0",
      "READ",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b5d6c4",
      "DATA",
      [
        "storage",
        "002e2758",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b59d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59d2c) · [`00b59d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59d98) · [`00b59da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59da4)

~~~diff
- 00b59d2c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b59d2c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b59d2c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00b59d2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b59d2c bytes fd7b07a9
- 00b59d98 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b59d98 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b59d98 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00b59d98 ["COPY", "register:4010:8", ["tmp:0:8"]]
- 00b59d98 bytes 62018a9a
- 00b59da4 ["COPY", "tmp:0:8", ["register:4070:8"]]
- 00b59da4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b59da4 ["COPY", "tmp:0:8", ["register:4068:8"]]
- 00b59da4 ["COPY", "register:4018:8", ["tmp:0:8"]]
- 00b59da4 bytes c3018d9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04e432cc816a27e91758b01cc533fc91"></a>

### [`00b5a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md) → [`00b5da20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5da20.md) _ZN8firebase8internal16JObjectReferenceaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c60010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60010.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.13% / 新版 81.13%

CFGの説明率　旧版 11.76% / 新版 13.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a0e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a0e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a0ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5a0e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5a0ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5a0f0",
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
      "00b5da24",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5da28",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5da2c",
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

- 旧版 [`00b5a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a0e8) · [`00b5a0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a0ec) · [`00b5a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a0f0)

~~~diff
- 00b5a0e8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5a0e8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5a0e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5a0e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5a0e8 bytes f65701a9
- 00b5a0ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5a0ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5a0ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5a0ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5a0ec bytes f44f02a9
- 00b5a0f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5a0f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5a0f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b5a0f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5a0f0 bytes fd7b03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-386ad119cead22d3850f78416d32a1f2"></a>

### [`00b5a354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md) → [`00b5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5dc90.md) _ZN8firebase10app_common6AddAppEPNS_3AppEPNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_10InitResultENS3_4l

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca80.md) · 呼出先 20件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c603a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603a0.md) · 呼出先 20件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.02% / 新版 95.02%

CFGの説明率　旧版 33.71% / 新版 34.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 12件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a36c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a36c"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5dd34",
      "incomplete_value": false,
      "site": "00b5dd34",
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
            "const:180:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a3f8",
      "incomplete_value": false,
      "site": "00b5a3f8",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5a36c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5dce0",
      "PARAM",
      [
        "storage",
        "002ad0ef",
        null,
        "string"
      ]
    ],
    [
      "00b5dd00",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5dca8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5dce0",
      "PARAM",
      [
        "storage",
        "002add90",
        null,
        "string"
      ]
    ],
    [
      "00b5dd00",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a36c) · [`00b5a3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a3a8) · [`00b5a3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a3cc)
- 新版 [`00b5dce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5dc90.md#insn-00b5dce4) · [`00b5dd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5d/00b5dc90.md#insn-00b5dd08)

~~~diff
- 00b5a36c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5a36c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5a36c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00b5a36c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5a36c bytes fd7b09a9
- 00b5a3a8 ["INT_ADD", "register:40f0:8", ["const:b5a3a8:8", "const:4:8"]]
- 00b5a3a8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b5dce4 ["INT_ADD", "register:40f0:8", ["const:b5dce4:8", "const:4:8"]]
+ 00b5dce4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b5a3a8 bytes e2070494
+ 00b5dce4 bytes db070494
- 00b5a3cc ["INT_ADD", "register:40f0:8", ["const:b5a3cc:8", "const:4:8"]]
- 00b5a3cc ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5dd08 ["INT_ADD", "register:40f0:8", ["const:b5dd08:8", "const:4:8"]]
+ 00b5dd08 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5a3cc bytes 59060494
+ 00b5dd08 bytes 52060494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35ae749612d2df89b3e94ed71c61cbc2"></a>

### [`00b5a6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md) → [`00b5e004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e004.md) _ZN8firebase10app_common13FindAppByNameEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca20.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c60340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60340.md) · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 45.83% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 7件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a6d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a6d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5e014"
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
      "unmatched:00b5a6d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5e034",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5a708",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5e014",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5e034",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e044",
      "READ",
      [
        "storage",
        "01156188",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a6d8) · [`00b5a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a700) · [`00b5a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a70c)
- 新版 [`00b5e03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e004.md#insn-00b5e03c)

~~~diff
- 00b5a6d8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5a6d8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5a6d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b5a6d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5a6d8 bytes f44f05a9
- 00b5a700 ["INT_ADD", "register:40f0:8", ["const:b5a700:8", "const:4:8"]]
- 00b5a700 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5e03c ["INT_ADD", "register:40f0:8", ["const:b5e03c:8", "const:4:8"]]
+ 00b5e03c ["CALL", null, ["callee:00c5f650:8"]]
- 00b5a700 bytes 8c050494
+ 00b5e03c bytes 85050494
- 00b5a70c ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00b5a70c ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00b5a70c bytes b40500b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fd6690450017af1db8a6c1ee5ba3eda"></a>

### [`00b5a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md) → [`00b5e13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e13c.md) _ZN8firebase10app_common16IsDefaultAppNameEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca60.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 1件 [`00c60380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60380.md) · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5e14c",
      "incomplete_value": false,
      "site": "00b5e150",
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
            "const:702:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a810",
      "incomplete_value": false,
      "site": "00b5a814",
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
            "const:922:8"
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
      "00b5e14c",
      "PARAM",
      [
        "storage",
        "002b5922",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b5e14c",
      "PARAM",
      [
        "storage",
        "002b6702",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md#insn-00b5a814) · [`00b5a80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md#insn-00b5a80c) · [`00b5a810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md#insn-00b5a810)
- 新版 [`00b5e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e13c.md#insn-00b5e150) · [`00b5e148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e13c.md#insn-00b5e148) · [`00b5e14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e13c.md#insn-00b5e14c)

~~~diff
- 00b5a814 ["INT_ADD", "register:40f0:8", ["const:b5a814:8", "const:4:8"]]
- 00b5a814 ["CALL", null, ["callee:00c604a0:8"]]
+ 00b5e150 ["INT_ADD", "register:40f0:8", ["const:b5e150:8", "const:4:8"]]
+ 00b5e150 ["CALL", null, ["callee:00c604a0:8"]]
- 00b5a814 bytes db080494
+ 00b5e150 bytes d4080494
- 00b5a80c ["COPY", "register:4000:8", ["const:2b5000:8"]]
+ 00b5e148 ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 00b5a80c bytes c0bafff0
+ 00b5e148 bytes c0baff90
- 00b5a810 ["COPY", "tmp:0:8", ["const:922:8"]]
- 00b5a810 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b5a810 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b5a810 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5e14c ["COPY", "tmp:0:8", ["const:702:8"]]
+ 00b5e14c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5e14c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5e14c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b5a810 bytes 00882491
+ 00b5e14c bytes 00081c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e74f6191cc8857d90e9128bd521674dd"></a>

### [`00b5a89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md) → [`00b5e1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e1d8.md) _ZN8firebase10app_common10GetAllAppsEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca00.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60320.md) · 呼出先 7件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.18% / 新版 78.18%

CFGの説明率　旧版 25.45% / 新版 26.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `unresolved_branch_alignment` 7件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5aa00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5e33c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5a8e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5e1f8",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e204",
      "READ",
      [
        "storage",
        "01127310",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e21c",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5e1f8",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e204",
      "READ",
      [
        "storage",
        "01156180",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e21c",
      "READ",
      [
        "storage",
        "01156188",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a8d8) · [`00b5a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a8e4) · [`00b5a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a900)
- 新版 [`00b5e214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e1d8.md#insn-00b5e214)

~~~diff
- 00b5a8d8 ["INT_ADD", "register:40f0:8", ["const:b5a8d8:8", "const:4:8"]]
- 00b5a8d8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5e214 ["INT_ADD", "register:40f0:8", ["const:b5e214:8", "const:4:8"]]
+ 00b5e214 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5a8d8 bytes 16050494
+ 00b5e214 bytes 0f050494
- 00b5a8e4 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b5a8e4 ["CBRANCH", null, ["local:b36:8", "tmp:0:1"]]
- 00b5a8e4 bytes 480a00b4
- 00b5a900 ["CBRANCH", null, ["local:b22:8", "register:101:1"]]
- 00b5a900 bytes 00050054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f61e91419b3987af135dd131e569c767"></a>

### [`00b5aa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md) → [`00b5e390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e390.md) _ZN8firebase10app_common9RemoveAppEPNS_3AppE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca90.md) · 呼出先 16件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00c603b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603b0.md) · 呼出先 16件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.39% / 新版 89.39%

CFGの説明率　旧版 31.91% / 新版 31.91%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5abac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ac18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5e4e8"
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
      "00b5e3c4",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5aa98",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5aa9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5e500"
      ]
    ]
  ],
  "added": [
    [
      "00b5e3c4",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e3d4",
      "READ",
      [
        "storage",
        "01156188",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e3d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5e500"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5aa90) · [`00b5aa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5aa9c) · [`00b5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5ab00)
- 新版 [`00b5e3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e390.md#insn-00b5e3cc) · [`00b5e43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e390.md#insn-00b5e43c)

~~~diff
- 00b5aa90 ["INT_ADD", "register:40f0:8", ["const:b5aa90:8", "const:4:8"]]
- 00b5aa90 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5e3cc ["INT_ADD", "register:40f0:8", ["const:b5e3cc:8", "const:4:8"]]
+ 00b5e3cc ["CALL", null, ["callee:00c5f650:8"]]
- 00b5aa90 bytes a8040494
+ 00b5e3cc bytes a1040494
- 00b5aa9c ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00b5aa9c ["CBRANCH", null, ["local:b23:8", "tmp:0:1"]]
- 00b5aa9c bytes 550900b4
- 00b5ab00 ["INT_ADD", "register:40f0:8", ["const:b5ab00:8", "const:4:8"]]
- 00b5ab00 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5e43c ["INT_ADD", "register:40f0:8", ["const:b5e43c:8", "const:4:8"]]
+ 00b5e43c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5ab00 bytes b0f90394
+ 00b5e43c bytes a9f90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e909149f5eb82fd0fb3379debf32f9f0"></a>

### [`00b5ac64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md) → [`00b5e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e5a0.md) _ZN8firebase10app_common14DestroyAllAppsEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 50.00% / 新版 53.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5e5dc",
      "incomplete_value": true,
      "site": "00b5e5dc",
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
      "definition_site": "00b5aca0",
      "incomplete_value": true,
      "site": "00b5aca0",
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
      "site": "00b5acd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ad04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5e5c0",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e5c8",
      "READ",
      [
        "storage",
        "01127310",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e5d8",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5e5c0",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e5c8",
      "READ",
      [
        "storage",
        "01156180",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e5d8",
      "READ",
      [
        "storage",
        "01156188",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5ac94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5ac94) · [`00b5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5aca0) · [`00b5acd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5acd4)
- 新版 [`00b5e5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e5a0.md#insn-00b5e5d0) · [`00b5e5dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e5a0.md#insn-00b5e5dc)

~~~diff
- 00b5ac94 ["INT_ADD", "register:40f0:8", ["const:b5ac94:8", "const:4:8"]]
- 00b5ac94 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5e5d0 ["INT_ADD", "register:40f0:8", ["const:b5e5d0:8", "const:4:8"]]
+ 00b5e5d0 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5ac94 bytes 27040494
+ 00b5e5d0 bytes 20040494
- 00b5aca0 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b5aca0 ["CBRANCH", null, ["local:b31:8", "tmp:0:1"]]
+ 00b5e5dc ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b5e5dc ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 00b5aca0 bytes 880900b4
+ 00b5e5dc bytes 880900b4
- 00b5acd4 ["CBRANCH", null, ["local:b33:8", "register:101:1"]]
- 00b5acd4 bytes 40090054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4993aaff816f2f02c83d8e97e7310745"></a>

### [`00b5af20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md) → [`00b5e85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e85c.md) _ZN8firebase10app_common15RegisterLibraryEPKcS2_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca50.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca30.md) [`00c5ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca40.md)
- 新版 呼出元 1件 [`00c60370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60370.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c60350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60350.md) [`00c60360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60360.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.58% / 新版 81.58%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 7件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5af7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5e8b8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5af58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5e874",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5af48",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f650"
      ]
    ],
    [
      "unmatched:00b5af50",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5e874",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5e884",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f650"
      ]
    ],
    [
      "00b5e88c",
      "READ",
      [
        "storage",
        "00ca07a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5af48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af48) · [`00b5af58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af58) · [`00b5af7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af7c)

~~~diff
- 00b5af48 ["INT_ADD", "register:40f0:8", ["const:b5af48:8", "const:4:8"]]
- 00b5af48 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5af48 bytes 7a030494
- 00b5af58 ["INT_NOTEQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
- 00b5af58 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b5af58 bytes 760100b5
- 00b5af7c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b5af7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5af7c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c4a35bba200f4b0baf1c44c054029a3"></a>

### [`00b5afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md) → [`00b5e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e8f4.md) _ZN8firebase10app_common15LibraryRegistry15RegisterLibraryEPKcS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca30.md) · 呼出先 12件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c60350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60350.md) · 呼出先 12件 [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 91.08% / 新版 91.08%

CFGの説明率　旧版 43.00% / 新版 42.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `store_condition` 2件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b0b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b0b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b108"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5b080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5e9d8"
      ]
    ],
    [
      "unmatched:00b5b0a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:00b5b0b4",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5e9bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5e9d8"
      ]
    ],
    [
      "00b5e9e4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "00b5e9f0",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5b038) · [`00b5b06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5b06c) · [`00b5b080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5b080)
- 新版 [`00b5e974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e8f4.md#insn-00b5e974) · [`00b5e9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e8f4.md#insn-00b5e9a8)

~~~diff
- 00b5b038 ["INT_ADD", "register:40f0:8", ["const:b5b038:8", "const:4:8"]]
- 00b5b038 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5e974 ["INT_ADD", "register:40f0:8", ["const:b5e974:8", "const:4:8"]]
+ 00b5e974 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5b038 bytes 62f80394
+ 00b5e974 bytes 5bf80394
- 00b5b06c ["INT_ADD", "register:40f0:8", ["const:b5b06c:8", "const:4:8"]]
- 00b5b06c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b5e9a8 ["INT_ADD", "register:40f0:8", ["const:b5e9a8:8", "const:4:8"]]
+ 00b5e9a8 ["CALL", null, ["callee:00c5cc30:8"]]
- 00b5b06c bytes a9f80394
+ 00b5e9a8 bytes a2f80394
- 00b5b080 ["CBRANCH", null, ["local:b10:8", "register:102:1"]]
- 00b5b080 bytes e2000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3c0b4377c587b5621f97356db37adcf"></a>

### [`00b5b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md) → [`00b5ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5ed28.md) _ZN8firebase10app_common15LibraryRegistry15UpdateUserAgentEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca40.md) · 呼出先 5件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)
- 新版 呼出元 1件 [`00c60360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60360.md) · 呼出先 5件 [`00b5f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c60440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60440.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.24% / 新版 82.24%

CFGの説明率　旧版 25.00% / 新版 23.81%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b3fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b3fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b400"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5b3fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5b400",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5b418",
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
      "00b5ed38",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5ed3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5ed54",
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

- 旧版 [`00b5b3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b3fc) · [`00b5b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b400) · [`00b5b418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b418)

~~~diff
- 00b5b3fc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5b3fc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5b3fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00b5b3fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5b3fc bytes f44f09a9
- 00b5b400 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5b400 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5b400 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00b5b400 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5b400 bytes fd7b0aa9
- 00b5b418 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b5b418 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffb8:8"]]
- 00b5b418 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b5b418 bytes a8831bf8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b4df08e227029328320c33bae5b6b65"></a>

### [`00b5b64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b64c.md) → [`00b5ef88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5ef88.md) _ZN8firebase10app_common30RegisterLibrariesFromUserAgentEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.37% / 新版 88.37%

CFGの説明率　旧版 41.38% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b674"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5b660",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5b674",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00b5efb8",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5ef9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5efb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00b5efb8",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b64c.md#insn-00b5b660) · [`00b5b674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b64c.md#insn-00b5b674) · [`00b5b684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b64c.md#insn-00b5b684)
- 新版 [`00b5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5ef88.md#insn-00b5efc0)

~~~diff
- 00b5b660 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5b660 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5b660 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b5b660 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5b660 bytes fd7b06a9
- 00b5b674 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00b5b674 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5b674 bytes e80f00f9
- 00b5b684 ["INT_ADD", "register:40f0:8", ["const:b5b684:8", "const:4:8"]]
- 00b5b684 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5efc0 ["INT_ADD", "register:40f0:8", ["const:b5efc0:8", "const:4:8"]]
+ 00b5efc0 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5b684 bytes ab010494
+ 00b5efc0 bytes a4010494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fe81563a9ebbfeab2d62ebd22022772"></a>

### [`00b5b7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md) → [`00b5f0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f0e0.md) _ZN8firebase10app_common16RegisterSdkUsageEPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca70.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cae0.md)
- 新版 呼出元 1件 [`00c60390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60390.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c60400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60400.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 41.18% / 新版 41.18%

CFGの説明率　旧版 7.14% / 新版 8.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 6件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b7a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b7a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b7a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5b7a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5b7a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5b7ac",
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
      "00b5f0e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5f0e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5f0e8",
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

- 旧版 [`00b5b7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b7a4) · [`00b5b7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b7a8) · [`00b5b7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b7ac)

~~~diff
- 00b5b7a4 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b5b7a4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5b7a4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5b7a4 bytes f50f1df8
- 00b5b7a8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5b7a8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5b7a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5b7a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5b7a8 bytes f44f01a9
- 00b5b7ac ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5b7ac ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5b7ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5b7ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5b7ac bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b5d0b79af81dc4f4ab40fbf952ec229"></a>

### [`00b5b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md) → [`00b5f1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f1f0.md) _ZN8firebase10app_common12GetUserAgentEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca10.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60330.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 22.22% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b8f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b8f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5b8f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5f200",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5b8d4",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b5b8d8",
      "READ",
      [
        "storage",
        "01127308",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5f200",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f210",
      "READ",
      [
        "storage",
        "00ca07a0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5f214",
      "READ",
      [
        "storage",
        "01156178",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8cc) · [`00b5b8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8dc) · [`00b5b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8f0)
- 新版 [`00b5f208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f1f0.md#insn-00b5f208)

~~~diff
- 00b5b8cc ["INT_ADD", "register:40f0:8", ["const:b5b8cc:8", "const:4:8"]]
- 00b5b8cc ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5f208 ["INT_ADD", "register:40f0:8", ["const:b5f208:8", "const:4:8"]]
+ 00b5f208 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5b8cc bytes 19010494
+ 00b5f208 bytes 12010494
- 00b5b8dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00b5b8dc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b5b8dc bytes 400100b5
- 00b5b8f0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00b5b8f0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00b5b8f0 ["INT_ADD", "register:4040:8", ["register:4040:8", "const:8:8"]]
- 00b5b8f0 ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 00b5b8f0 bytes 1f8d00f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf5442ff1f37aec05978bcfe2d78eb8c"></a>

### [`00b5b934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b934.md) → [`00b5f270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f270.md) _ZN8firebase10app_common17GetLibraryVersionEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 98.90% / 新版 98.90%

CFGの説明率　旧版 34.62% / 新版 40.91%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5f2bc",
      "incomplete_value": true,
      "site": "00b5f2bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5b980",
      "incomplete_value": true,
      "site": "00b5b980",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
            ]
          ],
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
      "site": "00b5ba64"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b5f3a0"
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
      "00b5f2a4",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f2b4",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ],
    [
      "00b5f2b8",
      "READ",
      [
        "storage",
        "01127308",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5f2a4",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f2b4",
      "READ",
      [
        "storage",
        "00ca07a0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5f2b8",
      "READ",
      [
        "storage",
        "01156178",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b934.md#insn-00b5b970) · [`00b5b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b934.md#insn-00b5b980) · [`00b5b988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b934.md#insn-00b5b988)
- 新版 [`00b5f2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f270.md#insn-00b5f2ac) · [`00b5f2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f270.md#insn-00b5f2bc) · [`00b5f2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f270.md#insn-00b5f2c4)

~~~diff
- 00b5b970 ["INT_ADD", "register:40f0:8", ["const:b5b970:8", "const:4:8"]]
- 00b5b970 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5f2ac ["INT_ADD", "register:40f0:8", ["const:b5f2ac:8", "const:4:8"]]
+ 00b5f2ac ["CALL", null, ["callee:00c5f650:8"]]
- 00b5b970 bytes f0000494
+ 00b5f2ac bytes e9000494
- 00b5b980 ["INT_NOTEQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
- 00b5b980 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b5f2bc ["INT_NOTEQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
+ 00b5f2bc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b5b980 bytes 760100b5
+ 00b5f2bc bytes 760100b5
- 00b5b988 ["INT_ADD", "register:40f0:8", ["const:b5b988:8", "const:4:8"]]
- 00b5b988 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5f2c4 ["INT_ADD", "register:40f0:8", ["const:b5f2c4:8", "const:4:8"]]
+ 00b5f2c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5b988 bytes 0ef60394
+ 00b5f2c4 bytes 07f60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2522d809c7948ebd80dddeefb5cb023b"></a>

### [`00b5baa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5baa0.md) → [`00b5f3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f3dc.md) _ZN8firebase10app_common25GetOuterMostSdkAndVersionEPNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 32.88% / 新版 39.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 7件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5bac4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5bacc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5bb04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5bac4",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5bacc",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b5f44c",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5f400",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "00b5f408",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b5f44c",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5bac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5baa0.md#insn-00b5bac4) · [`00b5bacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5baa0.md#insn-00b5bacc) · [`00b5bb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5baa0.md#insn-00b5bb04)

~~~diff
- 00b5bac4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00b5bac4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5bac4 bytes e80f00f9
- 00b5bacc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:58:8"]]
- 00b5bacc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5bacc bytes e82f00f9
- 00b5bb04 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b5bb04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b5bb04 ["COPY", "tmp:2:8", ["register:4040:8"]]
- 00b5bb04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b5bb04 bytes 1f010039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e13b4a13d5aabc0cac22284194100fee"></a>

### [`00b5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md) → [`00b5f6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f6cc.md) _ZN8firebase10app_common19FindAppLoggerByNameEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 61.90% / 新版 65.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5f710",
      "incomplete_value": true,
      "site": "00b5f710",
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
      "definition_site": "00b5bdd4",
      "incomplete_value": true,
      "site": "00b5bdd4",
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
      "site": "00b5be74"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b5f7b0"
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
      "00b5f6fc",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f70c",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f798",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b5be68"
      ]
    ]
  ],
  "added": [
    [
      "00b5f6fc",
      "READ",
      [
        "storage",
        "01156170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f70c",
      "READ",
      [
        "storage",
        "01156188",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5f798",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5f7a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5bdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5bdc8) · [`00b5bdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5bdd4) · [`00b5be40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5be40)
- 新版 [`00b5f704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f6cc.md#insn-00b5f704) · [`00b5f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f6cc.md#insn-00b5f710) · [`00b5f77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f6cc.md#insn-00b5f77c)

~~~diff
- 00b5bdc8 ["INT_ADD", "register:40f0:8", ["const:b5bdc8:8", "const:4:8"]]
- 00b5bdc8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b5f704 ["INT_ADD", "register:40f0:8", ["const:b5f704:8", "const:4:8"]]
+ 00b5f704 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5bdc8 bytes daff0394
+ 00b5f704 bytes d3ff0394
- 00b5bdd4 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00b5bdd4 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
+ 00b5f710 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00b5f710 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00b5bdd4 bytes b40500b4
+ 00b5f710 bytes b40500b4
- 00b5be40 ["INT_ADD", "register:40f0:8", ["const:b5be40:8", "const:4:8"]]
- 00b5be40 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b5f77c ["INT_ADD", "register:40f0:8", ["const:b5f77c:8", "const:4:8"]]
+ 00b5f77c ["CALL", null, ["callee:00c5cc50:8"]]
- 00b5be40 bytes 3cf50394
+ 00b5f77c bytes 35f50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20b681fd99bac0ec102f2f37ed2f654b"></a>

### [`00b5c070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md) → [`00b5f9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f9ac.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb30.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c60450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60450.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.11% / 新版 86.11%

CFGの説明率　旧版 80.00% / 新版 68.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c080"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c080"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c084"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5c080",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5c084",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5c098",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5fa9c"
      ]
    ]
  ],
  "added": [
    [
      "00b5f9bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5f9c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5f9d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5fa9c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md#insn-00b5c080) · [`00b5c084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md#insn-00b5c084) · [`00b5c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md#insn-00b5c098)

~~~diff
- 00b5c080 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5c080 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5c080 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b5c080 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5c080 bytes f44f04a9
- 00b5c084 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5c084 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5c084 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b5c084 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5c084 bytes fd7b05a9
- 00b5c098 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00b5c098 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00b5c098 bytes 570600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20ef7378dc611e67d7ba082d9b40d1be"></a>

### [`00b5c4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md) → [`00b5fe0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe0c.md) _INIT_279

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00b5c520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c520.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00b5fe5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe5c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5fe50",
      "incomplete_value": false,
      "site": "00b5fe50",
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
            "const:170:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c514",
      "incomplete_value": false,
      "site": "00b5c514",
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
            "const:300:8"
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
      "definition_site": "00b5fe20",
      "incomplete_value": true,
      "site": "00b5fe30",
      "value": [
        "LOAD",
        "8",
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
                "const:740:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c4e4",
      "incomplete_value": true,
      "site": "00b5c4f4",
      "value": [
        "LOAD",
        "8",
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
                "const:a20:8"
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
      "definition_site": "00b5fe24",
      "incomplete_value": true,
      "site": "00b5fe30",
      "value": [
        "LOAD",
        "8",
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
                "const:7a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c4e8",
      "incomplete_value": true,
      "site": "00b5c4f4",
      "value": [
        "LOAD",
        "8",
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
                "const:a88:8"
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
      "00b5fe20",
      "READ",
      [
        "storage",
        "00c9ca20",
        null,
        "pointer"
      ]
    ],
    [
      "00b5fe20",
      "PARAM",
      [
        "storage",
        "00b5c520",
        "_ZN8firebase6LoggerD1Ev",
        null
      ]
    ],
    [
      "00b5fe24",
      "READ",
      [
        "storage",
        "00c9ca88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5fe20",
      "READ",
      [
        "storage",
        "00ca0740",
        null,
        "pointer"
      ]
    ],
    [
      "00b5fe20",
      "PARAM",
      [
        "storage",
        "00b5fe5c",
        "_ZN8firebase6LoggerD1Ev",
        null
      ]
    ],
    [
      "00b5fe24",
      "READ",
      [
        "storage",
        "00ca07a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5c4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c4f4) · [`00b5c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c514) · [`00b5c4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c4dc)
- 新版 [`00b5fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe0c.md#insn-00b5fe30) · [`00b5fe50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe0c.md#insn-00b5fe50) · [`00b5fe18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe0c.md#insn-00b5fe18)

~~~diff
- 00b5c4f4 ["INT_ADD", "register:40f0:8", ["const:b5c4f4:8", "const:4:8"]]
- 00b5c4f4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00b5fe30 ["INT_ADD", "register:40f0:8", ["const:b5fe30:8", "const:4:8"]]
+ 00b5fe30 ["CALL", null, ["callee:00c5ca80:8"]]
- 00b5c4f4 bytes 1bf30394
+ 00b5fe30 bytes 14f30394
- 00b5c514 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
- 00b5c514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00b5fe50 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:170:8"]]
+ 00b5fe50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00b5c514 bytes 138101f9
+ 00b5fe50 bytes 13b900f9
- 00b5c4dc ["COPY", "register:4000:8", ["const:c9c000:8"]]
+ 00b5fe18 ["COPY", "register:4000:8", ["const:ca0000:8"]]
- 00b5c4dc bytes 000a0090
+ 00b5fe18 bytes 000a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2ca3308a1aaea8fa38bef7f1894b6f6"></a>

### [`00b5c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md) → [`00b5ff34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5ff34.md) _ZNK8firebase10LoggerBase17FilterLogMessageVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5ff8c"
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
      "unmatched:00b5c63c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ffa0"
      ]
    ],
    [
      "unmatched:00b5c650",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5c670",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ffc8"
      ]
    ]
  ],
  "added": [
    [
      "00b5ff78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ffa0"
      ]
    ],
    [
      "00b5ff8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00b5ffac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5ffc8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5c63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c63c) · [`00b5c650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c650) · [`00b5c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c660)
- 新版 [`00b5ff9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5ff34.md#insn-00b5ff9c)

~~~diff
- 00b5c63c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b5c63c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00b5c63c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00b5c63c ["CBRANCH", null, ["local:b4:8", "tmp:2:1"]]
- 00b5c63c bytes 4c010054
- 00b5c650 ["COPY", "tmp:0:8", ["register:8:8"]]
- 00b5c650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00b5c650 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00b5c650 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00b5c650 bytes e10300ad
- 00b5c660 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c660 ["INT_ADD", "register:40f0:8", ["const:b5c660:8", "const:4:8"]]
- 00b5c660 ["CALLIND", null, ["register:0:8"]]
+ 00b5ff9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ff9c ["INT_ADD", "register:40f0:8", ["const:b5ff9c:8", "const:4:8"]]
+ 00b5ff9c ["CALLIND", null, ["register:0:8"]]
- 00b5c660 bytes 00013fd6
+ 00b5ff9c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-237a18a7d3a0268c306f273b4e8a5ffb"></a>

### [`00b5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md) → [`00b6009c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6009c.md) _ZNK8firebase10LoggerBase10LogWarningEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 36.54% / 新版 36.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 29件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c764"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c764"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5c768"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5c764",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5c768",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5c76c",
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
      "00b600a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b600a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b600a8",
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

- 旧版 [`00b5c764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c764) · [`00b5c768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c768) · [`00b5c76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c76c)

~~~diff
- 00b5c764 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b5c764 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5c764 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 00b5c764 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5c764 bytes fc5712a9
- 00b5c768 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5c768 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5c768 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:130:8"]]
- 00b5c768 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5c768 bytes f44f13a9
- 00b5c76c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5c76c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5c76c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:140:8"]]
- 00b5c76c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5c76c bytes fd7b14a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00b7ea0eb54e8460c8188b3cc1a43607"></a>

### [`00b5cc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md) → [`00b60594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60594.md) _ZN8firebase8callback10InitializeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5cb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb00.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 1件 [`00c60420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60420.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b605f4",
      "incomplete_value": false,
      "site": "00b605f4",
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
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ccb8",
      "incomplete_value": false,
      "site": "00b5ccb8",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b605fc",
      "incomplete_value": true,
      "site": "00b605fc",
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
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ccc0",
      "incomplete_value": true,
      "site": "00b5ccc0",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b605ac",
      "incomplete_value": true,
      "site": "00b605b0",
      "value": [
        "LOAD",
        "8",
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cc70",
      "incomplete_value": true,
      "site": "00b5cc74",
      "value": [
        "LOAD",
        "8",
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
                "const:320:8"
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
      "00b605a8",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b605b8",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b605ec",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b605a8",
      "READ",
      [
        "storage",
        "01156190",
        null,
        "undefined8"
      ]
    ],
    [
      "00b605b8",
      "READ",
      [
        "storage",
        "01156198",
        null,
        "undefined4"
      ]
    ],
    [
      "00b605ec",
      "READ",
      [
        "storage",
        "01156198",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5cc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5cc74) · [`00b5ccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5ccb8) · [`00b5ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5ccc0)
- 新版 [`00b605b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60594.md#insn-00b605b0) · [`00b605f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60594.md#insn-00b605f4) · [`00b605fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60594.md#insn-00b605fc)

~~~diff
- 00b5cc74 ["INT_ADD", "register:40f0:8", ["const:b5cc74:8", "const:4:8"]]
- 00b5cc74 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b605b0 ["INT_ADD", "register:40f0:8", ["const:b605b0:8", "const:4:8"]]
+ 00b605b0 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5cc74 bytes 2ffc0394
+ 00b605b0 bytes 28fc0394
- 00b5ccb8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:330:8"]]
- 00b5ccb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
+ 00b605f4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 00b605f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 00b5ccb8 bytes 349901f9
+ 00b605f4 bytes 34d100f9
- 00b5ccc0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:328:8"]]
- 00b5ccc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b605fc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:198:8"]]
+ 00b605fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b5ccc0 bytes a82a03b9
+ 00b605fc bytes a89a01b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fe2de17a29b3058b54d9e7a4e0e0d54"></a>

### [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) → [`00b60784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md) FUN_00b60784

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00b5ccec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ccec.md) [`00b5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md) [`00b5d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)
- 新版 呼出元 3件 [`00b60628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60628.md) [`00b60b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60b5c.md) [`00b60c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60c88.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa30.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b607b8",
      "incomplete_value": true,
      "site": "00b607b8",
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
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ce7c",
      "incomplete_value": true,
      "site": "00b5ce7c",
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
            "const:328:8"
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
      "definition_site": "00b607d8",
      "incomplete_value": true,
      "site": "00b607d8",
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
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ce9c",
      "incomplete_value": true,
      "site": "00b5ce9c",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b607ec",
      "incomplete_value": false,
      "site": "00b607ec",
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
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ceb0",
      "incomplete_value": false,
      "site": "00b5ceb0",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b60798",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b607ac",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b607b8",
      "WRITE",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b60798",
      "READ",
      [
        "storage",
        "01156190",
        null,
        "undefined8"
      ]
    ],
    [
      "00b607ac",
      "READ",
      [
        "storage",
        "01156198",
        null,
        "undefined4"
      ]
    ],
    [
      "00b607b8",
      "WRITE",
      [
        "storage",
        "01156198",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5ce68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce68) · [`00b5ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce7c) · [`00b5ce8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce8c)
- 新版 [`00b607a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md#insn-00b607a4) · [`00b607b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md#insn-00b607b8) · [`00b607c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md#insn-00b607c8)

~~~diff
- 00b5ce68 ["INT_ADD", "register:40f0:8", ["const:b5ce68:8", "const:4:8"]]
- 00b5ce68 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b607a4 ["INT_ADD", "register:40f0:8", ["const:b607a4:8", "const:4:8"]]
+ 00b607a4 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5ce68 bytes b2fb0394
+ 00b607a4 bytes abfb0394
- 00b5ce7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:328:8"]]
- 00b5ce7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
+ 00b607b8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:198:8"]]
+ 00b607b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
- 00b5ce7c bytes a12a03b9
+ 00b607b8 bytes a19a01b9
- 00b5ce8c ["INT_ADD", "register:40f0:8", ["const:b5ce8c:8", "const:4:8"]]
- 00b5ce8c ["CALL", null, ["callee:00c5fd80:8"]]
+ 00b607c8 ["INT_ADD", "register:40f0:8", ["const:b607c8:8", "const:4:8"]]
+ 00b607c8 ["CALL", null, ["callee:00c5fd80:8"]]
- 00b5ce8c bytes 75fd0394
+ 00b607c8 bytes 6efd0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d8628054aa2570c270eafecebdf9579"></a>

### [`00b5cf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md) → [`00b60844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60844.md) _ZN8firebase8callback11AddCallbackEPNS0_8CallbackE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ce20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce20.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md) [`00c5ce40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce40.md)
- 新版 呼出元 1件 [`00c60740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60740.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md) [`00c60760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60760.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 84.78% / 新版 84.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b608b8",
      "incomplete_value": true,
      "site": "00b608b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cf7c",
      "incomplete_value": true,
      "site": "00b5cf7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b608c4",
      "incomplete_value": true,
      "site": "00b608c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cf88",
      "incomplete_value": true,
      "site": "00b5cf88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:328:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b60864",
      "incomplete_value": true,
      "site": "00b60868",
      "value": [
        "LOAD",
        "8",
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cf28",
      "incomplete_value": true,
      "site": "00b5cf2c",
      "value": [
        "LOAD",
        "8",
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
                "const:320:8"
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
      "00b6085c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6086c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6087c",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b6085c",
      "READ",
      [
        "storage",
        "01156190",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6086c",
      "READ",
      [
        "storage",
        "01156190",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6087c",
      "READ",
      [
        "storage",
        "01156198",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf2c) · [`00b5cf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf38) · [`00b5cf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf7c)
- 新版 [`00b60868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60844.md#insn-00b60868) · [`00b60874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60844.md#insn-00b60874) · [`00b608b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60844.md#insn-00b608b8)

~~~diff
- 00b5cf2c ["INT_ADD", "register:40f0:8", ["const:b5cf2c:8", "const:4:8"]]
- 00b5cf2c ["CALL", null, ["callee:00c5f650:8"]]
+ 00b60868 ["INT_ADD", "register:40f0:8", ["const:b60868:8", "const:4:8"]]
+ 00b60868 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5cf2c bytes 81fb0394
+ 00b60868 bytes 7afb0394
- 00b5cf38 ["INT_ADD", "register:40f0:8", ["const:b5cf38:8", "const:4:8"]]
- 00b5cf38 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b60874 ["INT_ADD", "register:40f0:8", ["const:b60874:8", "const:4:8"]]
+ 00b60874 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5cf38 bytes 7efb0394
+ 00b60874 bytes 77fb0394
- 00b5cf7c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:330:8"]]
- 00b5cf7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
+ 00b608b8 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:1a0:8"]]
+ 00b608b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
- 00b5cf7c bytes f69a01f9
+ 00b608b8 bytes f6d200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9e18d4da90c4a0a3f724ccf9d693939"></a>

### [`00b5d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d130.md) → [`00b60a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60a6c.md) _ZN8firebase8callback19AddBlockingCallbackEPNS0_8CallbackE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5ce20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce20.md) [`00c5ce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce80.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d270.md) [`00c60740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60740.md) [`00c607a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 62.50% / 新版 38.46%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d134"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d138"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d138"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d134",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d138",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d13c",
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
      "00b60a70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b60a74",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b60a78",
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

- 旧版 [`00b5d134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d130.md#insn-00b5d134) · [`00b5d138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d130.md#insn-00b5d138) · [`00b5d13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d130.md#insn-00b5d13c)

~~~diff
- 00b5d134 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b5d134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00b5d134 bytes f51300f9
- 00b5d138 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5d138 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5d138 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b5d138 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d138 bytes f44f03a9
- 00b5d13c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5d13c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5d13c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b5d13c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d13c bytes fd7b04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eb077d81497033ba7b2a8865b5e1ed1"></a>

### [`00b5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md) → [`00b60b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60b5c.md) _ZN8firebase8callback14RemoveCallbackEPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b60784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.67% / 新版 70.67%

CFGの説明率　旧版 25.00% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 10件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d220"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d224"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d224"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d220",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d224",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d228",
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
      "00b60b5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b60b60",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b60b64",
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

- 旧版 [`00b5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d220) · [`00b5d224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d224) · [`00b5d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d228)

~~~diff
- 00b5d220 ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 00b5d220 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00b5d220 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d220 bytes f90f1bf8
- 00b5d224 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b5d224 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b5d224 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d224 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d224 bytes f85f01a9
- 00b5d228 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5d228 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5d228 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5d228 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d228 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06e92d5d5041925ce2e23abc11fd7497"></a>

### [`00b5d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md) → [`00b60c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60c88.md) _ZN8firebase8callback13PollCallbacksEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b60784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60784.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d270.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.10% / 新版 66.10%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 10件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d34c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d350"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d350"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d34c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d350",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d354",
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
      "00b60c88",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b60c8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b60c90",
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

- 旧版 [`00b5d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d34c) · [`00b5d350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d350) · [`00b5d354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d354)

~~~diff
- 00b5d34c ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00b5d34c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b5d34c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d34c bytes f70f1cf8
- 00b5d350 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5d350 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5d350 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d350 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d350 bytes f65701a9
- 00b5d354 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5d354 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5d354 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5d354 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d354 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb7646487e5260696a709e4c648aaff8"></a>

### [`00b5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md) → [`00b60eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60eac.md) _ZN8firebase8callback18CallbackDispatcherD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce70.md) · 呼出先 6件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)
- 新版 呼出元 1件 [`00c60790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60790.md) · 呼出先 6件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 80.39% / 新版 80.39%

CFGの説明率　旧版 17.50% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d5c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d5c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d634"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d59c",
      "PARAM",
      [
        "storage",
        "002ae148",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b5d5cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b60f3c"
      ]
    ],
    [
      "unmatched:00b5d624",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b60eec"
      ]
    ]
  ],
  "added": [
    [
      "00b60ed8",
      "PARAM",
      [
        "storage",
        "002aedff",
        null,
        "string"
      ]
    ],
    [
      "00b60f08",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b60f3c"
      ]
    ],
    [
      "00b60f60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b60eec"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d5a0) · [`00b5d5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d5c8) · [`00b5d5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d5cc)
- 新版 [`00b60edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b60eac.md#insn-00b60edc)

~~~diff
- 00b5d5a0 ["INT_ADD", "register:40f0:8", ["const:b5d5a0:8", "const:4:8"]]
- 00b5d5a0 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00b60edc ["INT_ADD", "register:40f0:8", ["const:b60edc:8", "const:4:8"]]
+ 00b60edc ["CALL", null, ["callee:00c5fa30:8"]]
- 00b5d5a0 bytes dcfa0394
+ 00b60edc bytes d5fa0394
- 00b5d5c8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00b5d5c8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b5d5c8 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00b5d5c8 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00b5d5c8 bytes 1f7d01a9
- 00b5d5cc ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00b5d5cc ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00b5d5cc bytes b50100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a384afea59b273f197f4ec3476d4835"></a>

### [`00b5d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md) → [`00b61044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61044.md) _ZNSt6__ndk120__shared_ptr_emplaceIN8firebase8callback13CallbackEntryENS_9allocatorIS3_EEED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 77.42% / 新版 77.42%

CFGの説明率　旧版 12.50% / 新版 7.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d708"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d70c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d70c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d708",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d70c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d720",
      "READ",
      [
        "storage",
        "00c9cab8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61044",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b61048",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b6105c",
      "READ",
      [
        "storage",
        "00ca07d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d708) · [`00b5d70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d70c) · [`00b5d72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d72c)

~~~diff
- 00b5d708 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b5d708 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5d708 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d708 bytes f50f1df8
- 00b5d70c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5d70c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5d70c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d70c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d70c bytes f44f01a9
- 00b5d72c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b5d72c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5d72c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e1e8f42c3e998e51d04c9ac561a7f97"></a>

### [`00b5d784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d784.md) → [`00b610c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b610c0.md) _ZNSt6__ndk120__shared_ptr_emplaceIN8firebase8callback13CallbackEntryENS_9allocatorIS3_EEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.61% / 新版 60.61%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d788"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d788"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d784",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d788",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d78c",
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
      "00b610c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b610c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b610c8",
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

- 旧版 [`00b5d784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d784.md#insn-00b5d784) · [`00b5d788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d784.md#insn-00b5d788) · [`00b5d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d784.md#insn-00b5d78c)

~~~diff
- 00b5d784 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b5d784 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5d784 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d784 bytes f50f1df8
- 00b5d788 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5d788 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5d788 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d788 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d788 bytes f44f01a9
- 00b5d78c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5d78c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5d78c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5d78c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d78c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-089c69dd368ab1de78884b2131863291"></a>

### [`00b5d878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md) → [`00b611b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b611b4.md) _ZN8firebase8callback16BlockingCallbackD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ceb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c607d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607d0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.62% / 新版 47.62%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d898"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b611d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b611d8",
      "incomplete_value": true,
      "site": "00b611dc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "live",
            "register:4040:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d89c",
      "incomplete_value": true,
      "site": "00b5d8a0",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d88c",
      "READ",
      [
        "storage",
        "00c9cab0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b5d898",
      "DATA",
      [
        "storage",
        "00c91698",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00b611e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b5d8c0"
      ]
    ]
  ],
  "added": [
    [
      "00b611c8",
      "READ",
      [
        "storage",
        "00ca07d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b611d4",
      "DATA",
      [
        "storage",
        "00c953b8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00b611e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b611fc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md#insn-00b5d898) · [`00b5d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md#insn-00b5d8a0) · [`00b5d8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md#insn-00b5d8c8)
- 新版 [`00b611dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b611b4.md#insn-00b611dc)

~~~diff
- 00b5d898 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b5d898 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b5d898 bytes 090000f9
- 00b5d8a0 ["INT_ADD", "register:40f0:8", ["const:b5d8a0:8", "const:4:8"]]
- 00b5d8a0 ["CALL", null, ["callee:00c607d0:8"]]
+ 00b611dc ["INT_ADD", "register:40f0:8", ["const:b611dc:8", "const:4:8"]]
+ 00b611dc ["CALL", null, ["callee:00c607d0:8"]]
- 00b5d8a0 bytes 84fd0394
+ 00b611dc bytes 7dfd0394
- 00b5d8c8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b5d8c8 ["RETURN", null, ["register:0:8"]]
- 00b5d8c8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76a9c664a218df9eac70f782ce78ac77"></a>

### [`00b5d8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d8cc.md) → [`00b61208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61208.md) _ZN8firebase8callback16BlockingCallbackD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ceb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c607d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607d0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 14.29% / 新版 6.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d8cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d8d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d8d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d8cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d8d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d8e0",
      "READ",
      [
        "storage",
        "00c9cab0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61208",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b6120c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b6121c",
      "READ",
      [
        "storage",
        "00ca07d0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d8cc.md#insn-00b5d8cc) · [`00b5d8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d8cc.md#insn-00b5d8d0) · [`00b5d8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d8cc.md#insn-00b5d8ec)

~~~diff
- 00b5d8cc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b5d8cc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b5d8cc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d8cc bytes f30f1ef8
- 00b5d8d0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5d8d0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5d8d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d8d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d8d0 bytes fd7b01a9
- 00b5d8ec ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b5d8ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b5d8ec bytes 090000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2f7b85f07d15efd43b35de3ad37911d"></a>

### [`00b5d91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d91c.md) → [`00b61258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61258.md) _ZN8firebase8callback16BlockingCallback3RunEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-b8d1031683bf18a31a7d36282bd48817"></a>

### [`00b5d92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md) → [`00b61268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61268.md) _ZN8firebase8callback13CallbackEntry7ExecuteEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce30.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60750.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 66.00% / 新版 66.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d92c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d930"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5d930"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5d92c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d930",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5d934",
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
      "00b61268",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b6126c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b61270",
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

- 旧版 [`00b5d92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d92c) · [`00b5d930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d930) · [`00b5d934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d934)

~~~diff
- 00b5d92c ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b5d92c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5d92c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5d92c bytes f50f1df8
- 00b5d930 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5d930 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5d930 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5d930 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d930 bytes f44f01a9
- 00b5d934 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5d934 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5d934 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5d934 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5d934 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-566be35e4df5778c21a9d307e5431866"></a>

### [`00b5da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5da30.md) → [`00b6136c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b6136c.md) _ZN8firebase15CleanupNotifierC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf50.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 1件 [`00c5f870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f870.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 43.75% / 新版 43.75%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5da30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5da30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5da34"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5da30",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5da34",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5da64",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b6136c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b61370",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b613a0",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5da30.md#insn-00b5da30) · [`00b5da34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5da30.md#insn-00b5da34) · [`00b5da44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5da30.md#insn-00b5da44)
- 新版 [`00b61380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b6136c.md#insn-00b61380)

~~~diff
- 00b5da30 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5da30 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5da30 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b5da30 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5da30 bytes f44fbea9
- 00b5da34 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5da34 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5da34 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5da34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5da34 bytes fd7b01a9
- 00b5da44 ["INT_ADD", "register:40f0:8", ["const:b5da44:8", "const:4:8"]]
- 00b5da44 ["CALL", null, ["callee:00c5f8d0:8"]]
+ 00b61380 ["INT_ADD", "register:40f0:8", ["const:b61380:8", "const:4:8"]]
+ 00b61380 ["CALL", null, ["callee:00c5f8d0:8"]]
- 00b5da44 bytes 5bf90394
+ 00b61380 bytes 54f90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf8a7686a2b7160142a4e11e9345618e"></a>

### [`00b5dab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dab0.md) → [`00b613ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b613ec.md) _ZN8firebase15CleanupNotifierD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c5f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f880.md) · 呼出先 8件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.24% / 新版 67.24%

CFGの説明率　旧版 5.56% / 新版 1.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dab0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dab0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dab4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5dab0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dab4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dab8",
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
      "00b613ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b613f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b613f4",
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

- 旧版 [`00b5dab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dab0.md#insn-00b5dab0) · [`00b5dab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dab0.md#insn-00b5dab4) · [`00b5dab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dab0.md#insn-00b5dab8)

~~~diff
- 00b5dab0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5dab0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5dab0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5dab0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5dab0 bytes f657bda9
- 00b5dab4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5dab4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5dab4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5dab4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dab4 bytes f44f01a9
- 00b5dab8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5dab8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5dab8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5dab8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dab8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b910a840508a9a37faff4e500ed75194"></a>

### [`00b5db98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md) → [`00b614d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b614d4.md) _ZN8firebase15CleanupNotifier10CleanupAllEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cac0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c603e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603e0.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.71% / 新版 60.71%

CFGの説明率　旧版 25.00% / 新版 8.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5db98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5db9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5db9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5db98",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5db9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dba0",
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
      "00b614d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b614d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b614dc",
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

- 旧版 [`00b5db98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5db98) · [`00b5db9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5db9c) · [`00b5dba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5dba0)

~~~diff
- 00b5db98 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b5db98 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5db98 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5db98 bytes f50f1df8
- 00b5db9c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5db9c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5db9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5db9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5db9c bytes f44f01a9
- 00b5dba0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5dba0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5dba0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5dba0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dba0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d05358d845c655aa79dc875bc96aceda"></a>

### [`00b5dc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md) → [`00b61544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61544.md) _ZN8firebase15CleanupNotifier19UnregisterAllOwnersEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cee0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ced0.md)
- 新版 呼出元 1件 [`00c60800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60800.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c607f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607f0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 40.82% / 新版 40.82%

CFGの説明率　旧版 9.52% / 新版 4.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dc08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dc08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dc0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5dc08",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dc0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dc20",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61544",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b61548",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b6155c",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5dc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc08) · [`00b5dc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc0c) · [`00b5dc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc30)

~~~diff
- 00b5dc08 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b5dc08 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b5dc08 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b5dc08 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5dc08 bytes f85fbca9
- 00b5dc0c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5dc0c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5dc0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5dc0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dc0c bytes f65701a9
- 00b5dc30 ["INT_ADD", "register:40f0:8", ["const:b5dc30:8", "const:4:8"]]
- 00b5dc30 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5dc30 bytes 40f80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34e6e04f122a922a02abc4687a921dcf"></a>

### [`00b5dccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md) → [`00b61608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61608.md) _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 60.53% / 新版 60.53%

CFGの説明率　旧版 9.30% / 新版 6.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 10件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dccc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dcd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dcd0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5dccc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dcd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dcd4",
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
      "00b61608",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b6160c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b61610",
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

- 旧版 [`00b5dccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5dccc) · [`00b5dcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5dcd0) · [`00b5dcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5dcd4)

~~~diff
- 00b5dccc ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00b5dccc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b5dccc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5dccc bytes f70f1cf8
- 00b5dcd0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5dcd0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5dcd0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5dcd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dcd0 bytes f65701a9
- 00b5dcd4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5dcd4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5dcd4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5dcd4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dcd4 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1b64e6e4d18e9038152652b4dfe61d4"></a>

### [`00b5dedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md) → [`00b61818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61818.md) _ZN8firebase15CleanupNotifier15UnregisterOwnerEPS0_Pv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ced0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c607f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607f0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 35.48% / 新版 35.48%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dedc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dedc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5dee0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5dedc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5dee0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5deec",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61818",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b6181c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b61828",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5dedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5dedc) · [`00b5dee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5dee0) · [`00b5defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5defc)
- 新版 [`00b61838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61818.md#insn-00b61838)

~~~diff
- 00b5dedc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5dedc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5dedc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b5dedc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5dedc bytes f44fbea9
- 00b5dee0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5dee0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5dee0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5dee0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5dee0 bytes fd7b01a9
- 00b5defc ["INT_ADD", "register:40f0:8", ["const:b5defc:8", "const:4:8"]]
- 00b5defc ["CALL", null, ["callee:00c5f650:8"]]
+ 00b61838 ["INT_ADD", "register:40f0:8", ["const:b61838:8", "const:4:8"]]
+ 00b61838 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5defc bytes 8df70394
+ 00b61838 bytes 86f70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48185c61f47e2f5610f8fb050467e15d"></a>

### [`00b5df58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5df58.md) → [`00b61894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61894.md) _ZN8firebase15CleanupNotifier13RegisterOwnerEPS0_Pv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cad0.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c603f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603f0.md) · 呼出先 8件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 57.48% / 新版 57.48%

CFGの説明率　旧版 5.07% / 新版 9.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 1件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5df58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5df5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5df5c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5df58",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5df5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5df78",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61894",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b61898",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b618b4",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5df58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5df58.md#insn-00b5df58) · [`00b5df5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5df58.md#insn-00b5df5c) · [`00b5df8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5df58.md#insn-00b5df8c)

~~~diff
- 00b5df58 ["COPY", "tmp:0:8", ["register:40d8:8"]]
- 00b5df58 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00b5df58 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5df58 bytes fb0f1af8
- 00b5df5c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b5df5c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b5df5c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5df5c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5df5c bytes fa6701a9
- 00b5df8c ["INT_ADD", "register:40f0:8", ["const:b5df8c:8", "const:4:8"]]
- 00b5df8c ["CALL", null, ["callee:00c5f650:8"]]
- 00b5df8c bytes 69f70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fafcb9bc5082d6530ce705630b671f3"></a>

### [`00b5e154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e154.md) → [`00b61a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61a90.md) _ZN8firebase15CleanupNotifier15UnregisterOwnerENSt6__ndk114__map_iteratorINS1_15__tree_iteratorINS1_12__value_typeIPvPS0_EEPNS1_11__tree_nod

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ced0.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 1件 [`00c607f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c607f0.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 36.11% / 新版 36.11%

CFGの説明率　旧版 4.41% / 新版 7.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e158"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e154",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e158",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e15c",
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
      "00b61a90",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b61a94",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b61a98",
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

- 旧版 [`00b5e154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e154.md#insn-00b5e154) · [`00b5e158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e154.md#insn-00b5e158) · [`00b5e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e154.md#insn-00b5e15c)

~~~diff
- 00b5e154 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5e154 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5e154 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b5e154 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5e154 bytes f657bda9
- 00b5e158 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5e158 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5e158 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5e158 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e158 bytes f44f01a9
- 00b5e15c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5e15c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5e15c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5e15c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e15c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d61295e4ba435cc70d29d66b9e30d2e1"></a>

### [`00b5e274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e274.md) → [`00b61bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61bb0.md) _ZN8firebase15CleanupNotifier11FindByOwnerEPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f840.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 27.78% / 新版 27.78%

CFGの説明率　旧版 6.45% / 新版 10.53%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e274"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e274"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e278"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e274",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e278",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e284",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b61bb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b61bb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b61bc0",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e274.md#insn-00b5e274) · [`00b5e278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e274.md#insn-00b5e278) · [`00b5e294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e274.md#insn-00b5e294)

~~~diff
- 00b5e274 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5e274 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5e274 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b5e274 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5e274 bytes f44fbea9
- 00b5e278 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5e278 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5e278 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5e278 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e278 bytes fd7b01a9
- 00b5e294 ["INT_ADD", "register:40f0:8", ["const:b5e294:8", "const:4:8"]]
- 00b5e294 ["CALL", null, ["callee:00c5f650:8"]]
- 00b5e294 bytes a7f60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91eabf1f1d8f5d5c2e1668ee78fc84a9"></a>

### [`00b5e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md) → [`00b61c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c40.md) _ZNSt6__ndk16__treeINS_12__value_typeIPvPFvS2_EEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tre

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cef0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cef0.md)
- 新版 呼出元 1件 [`00c60810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60810.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60810.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 20.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b61c54",
      "incomplete_value": true,
      "site": "00b61c5c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "live",
            "register:4008:8"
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


#### 変更候補の命令位置

- 旧版 [`00b5e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md#insn-00b5e320) · [`00b5e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md#insn-00b5e304) · [`00b5e32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md#insn-00b5e32c)
- 新版 [`00b61c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c40.md#insn-00b61c5c) · [`00b61c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c40.md#insn-00b61c40) · [`00b61c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c40.md#insn-00b61c68)

~~~diff
- 00b5e320 ["INT_ADD", "register:40f0:8", ["const:b5e320:8", "const:4:8"]]
- 00b5e320 ["CALL", null, ["callee:00c60810:8"]]
+ 00b61c5c ["INT_ADD", "register:40f0:8", ["const:b61c5c:8", "const:4:8"]]
+ 00b61c5c ["CALL", null, ["callee:00c60810:8"]]
- 00b5e320 bytes f4fa0394
+ 00b61c5c bytes edfa0394
- 00b5e304 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b5e304 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
+ 00b61c40 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b61c40 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b5e304 bytes e10100b4
+ 00b61c40 bytes e10100b4
- 00b5e32c ["INT_ADD", "register:40f0:8", ["const:b5e32c:8", "const:4:8"]]
- 00b5e32c ["CALL", null, ["callee:00c60810:8"]]
+ 00b61c68 ["INT_ADD", "register:40f0:8", ["const:b61c68:8", "const:4:8"]]
+ 00b61c68 ["CALL", null, ["callee:00c60810:8"]]
- 00b5e32c bytes f1fa0394
+ 00b61c68 bytes eafa0394
~~~


<a id="compare-f4c044674b96cbc5752badcff0f5f4fb"></a>

### [`00b5e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md) → [`00b61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c80.md) _ZNSt6__ndk16__treeINS_12__value_typeIPvPN8firebase15CleanupNotifierEEENS_19__map_value_compareIS2_S6_NS_4lessIS2_EELb1EEENS_9allocatorIS6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf00.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf00.md)
- 新版 呼出元 1件 [`00c60820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60820.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60820.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 20.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b61c94",
      "incomplete_value": true,
      "site": "00b61c9c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "live",
            "register:4008:8"
          ]
        ]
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
      "definition_site": "00b61ca4",
      "incomplete_value": true,
      "site": "00b61ca8",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b61ca0",
      "incomplete_value": true,
      "site": "00b61ca8",
      "value": [
        "LOAD",
        "8",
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
                "register:4098:8"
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
    "old": null,
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md#insn-00b5e360) · [`00b5e36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md#insn-00b5e36c) · [`00b5e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md#insn-00b5e344)
- 新版 [`00b61c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c80.md#insn-00b61c9c) · [`00b61ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c80.md#insn-00b61ca8) · [`00b61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61c80.md#insn-00b61c80)

~~~diff
- 00b5e360 ["INT_ADD", "register:40f0:8", ["const:b5e360:8", "const:4:8"]]
- 00b5e360 ["CALL", null, ["callee:00c60820:8"]]
+ 00b61c9c ["INT_ADD", "register:40f0:8", ["const:b61c9c:8", "const:4:8"]]
+ 00b61c9c ["CALL", null, ["callee:00c60820:8"]]
- 00b5e360 bytes e8fa0394
+ 00b61c9c bytes e1fa0394
- 00b5e36c ["INT_ADD", "register:40f0:8", ["const:b5e36c:8", "const:4:8"]]
- 00b5e36c ["CALL", null, ["callee:00c60820:8"]]
+ 00b61ca8 ["INT_ADD", "register:40f0:8", ["const:b61ca8:8", "const:4:8"]]
+ 00b61ca8 ["CALL", null, ["callee:00c60820:8"]]
- 00b5e36c bytes e5fa0394
+ 00b61ca8 bytes defa0394
- 00b5e344 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b5e344 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
+ 00b61c80 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b61c80 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b5e344 bytes e10100b4
+ 00b61c80 bytes e10100b4
~~~


<a id="compare-20462341b02a9d2049a6cc71d4e1973f"></a>

### [`00b5e384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e384.md) → [`00b61cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cc0.md) _INIT_281

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b5e390",
      "incomplete_value": false,
      "site": "00b5e394",
      "value": [
        "leaf",
        "const:28:8"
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
      "unmatched:00b5e3a8",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ],
    [
      "00b61cec",
      "WRITE",
      [
        "storage",
        "01127348",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b61ce4",
      "READ",
      [
        "storage",
        "00ca07e8",
        null,
        "pointer"
      ]
    ],
    [
      "00b61cec",
      "WRITE",
      [
        "storage",
        "011561b8",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e384.md#insn-00b5e394) · [`00b5e3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e384.md#insn-00b5e3a0) · [`00b5e3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e384.md#insn-00b5e3a4)
- 新版 [`00b61cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cc0.md#insn-00b61cd0) · [`00b61cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cc0.md#insn-00b61cdc) · [`00b61ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cc0.md#insn-00b61ce0)

~~~diff
- 00b5e394 ["INT_ADD", "register:40f0:8", ["const:b5e394:8", "const:4:8"]]
- 00b5e394 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b61cd0 ["INT_ADD", "register:40f0:8", ["const:b61cd0:8", "const:4:8"]]
+ 00b61cd0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5e394 bytes 8beb0394
+ 00b61cd0 bytes 84eb0394
- 00b5e3a0 ["INT_ADD", "register:40f0:8", ["const:b5e3a0:8", "const:4:8"]]
- 00b5e3a0 ["CALL", null, ["callee:00c5f8d0:8"]]
+ 00b61cdc ["INT_ADD", "register:40f0:8", ["const:b61cdc:8", "const:4:8"]]
+ 00b61cdc ["CALL", null, ["callee:00c5f8d0:8"]]
- 00b5e3a0 bytes 04f70394
+ 00b61cdc bytes fdf60394
- 00b5e3a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00b61ce0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00b5e3a4 bytes e80900d0
+ 00b61ce0 bytes e80900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce464fe02b8a0377f06be2af8027779e"></a>

### [`00b5e3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3bc.md) → [`00b61cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cf8.md) _ZN8firebase4PathC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b5e3c8",
      "incomplete_value": true,
      "site": "00b5e3cc",
      "value": [
        "live",
        "register:4008:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e3d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b61d10"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3bc.md#insn-00b5e3cc) · [`00b5e3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3bc.md#insn-00b5e3d4)
- 新版 [`00b61d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cf8.md#insn-00b61d08) · [`00b61d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61cf8.md#insn-00b61d10)

~~~diff
- 00b5e3cc ["INT_ADD", "register:40f0:8", ["const:b5e3cc:8", "const:4:8"]]
- 00b5e3cc ["CALL", null, ["callee:00c60840:8"]]
+ 00b61d08 ["INT_ADD", "register:40f0:8", ["const:b61d08:8", "const:4:8"]]
+ 00b61d08 ["CALL", null, ["callee:00c60840:8"]]
- 00b5e3cc bytes d5fa0394
+ 00b61d08 bytes cefa0394
- 00b5e3d4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b5e3d4 ["RETURN", null, ["register:0:8"]]
- 00b5e3d4 bytes c0035fd6
+ 00b61d10 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b61d10 ["RETURN", null, ["register:0:8"]]
+ 00b61d10 bytes c0035fd6
~~~


<a id="compare-a823e4e911ba10faf09dea7a334fb327"></a>

### [`00b5e3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3d8.md) → [`00b61d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61d14.md) _ZN8firebase4Path16NormalizeSlashesERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md) · 呼出先 3件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5cf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf40.md) [`00c5cf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf60.md)
- 新版 呼出元 1件 [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md) · 呼出先 3件 [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c60860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60860.md) [`00c60880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60880.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 72.58% / 新版 72.58%

CFGの説明率　旧版 11.32% / 新版 8.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 11件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e3dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e3dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e3e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e3dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e3e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e3e4",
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
      "00b61d18",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b61d1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b61d20",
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

- 旧版 [`00b5e3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3d8.md#insn-00b5e3dc) · [`00b5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3d8.md#insn-00b5e3e0) · [`00b5e3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3d8.md#insn-00b5e3e4)

~~~diff
- 00b5e3dc ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b5e3dc ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b5e3dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5e3dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e3dc bytes fc6f01a9
- 00b5e3e0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b5e3e0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b5e3e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5e3e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e3e0 bytes fa6702a9
- 00b5e3e4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b5e3e4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b5e3e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b5e3e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e3e4 bytes f85f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64ca3ef08126f04d1f2d8624e7d86ee2"></a>

### [`00b5e5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md) → [`00b61f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61f04.md) _ZN8firebase4PathC2ERKNSt6__ndk16vectorINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS6_IS8_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b620a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b620a8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 77.92% / 新版 77.92%

CFGの説明率　旧版 19.15% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e5ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b61f28"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e5f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e5ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e5f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b61f94"
      ]
    ],
    [
      "unmatched:00b5e61c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62034"
      ]
    ]
  ],
  "added": [
    [
      "00b61f28",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b61f34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b61f94"
      ]
    ],
    [
      "00b61f58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62034"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e5ec) · [`00b5e5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e5f8) · [`00b5e61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e61c)

~~~diff
- 00b5e5ec ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00b5e5ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5e5ec bytes e80f00f9
- 00b5e5f8 ["CBRANCH", null, ["local:b18:8", "register:101:1"]]
- 00b5e5f8 bytes 00030054
- 00b5e61c ["CBRANCH", null, ["local:b38:8", "register:102:1"]]
- 00b5e61c bytes e2060054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2a912762756ec7c39b59d2dfbfcc7ed"></a>

### [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) → [`00b620a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b620a8.md) FUN_00b620a8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`00b5e5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md) [`00b5e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e6fc.md) [`00b5f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md) [`00b5f2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f2b8.md) · 呼出先 3件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59920.md) [`00c5cf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf70.md)
- 新版 呼出元 4件 [`00b61f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b61/00b61f04.md) [`00b62038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62038.md) [`00b62a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62a44.md) [`00b62bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62bf4.md) · 呼出先 3件 [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5d240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d240.md) [`00c60890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60890.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.33% / 新版 78.33%

CFGの説明率　旧版 13.56% / 新版 15.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e76c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e770"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e770"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e76c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e770",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e774",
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
      "00b620a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b620ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b620b0",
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

- 旧版 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md#insn-00b5e76c) · [`00b5e770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md#insn-00b5e770) · [`00b5e774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md#insn-00b5e774)

~~~diff
- 00b5e76c ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00b5e76c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b5e76c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b5e76c bytes f70f1cf8
- 00b5e770 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b5e770 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b5e770 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b5e770 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e770 bytes f65701a9
- 00b5e774 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5e774 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5e774 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5e774 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5e774 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d39a3ef23c48d4a81ddf53fc0d23f30d"></a>

### [`00b5e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md) → [`00b62288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62288.md) _ZNK8firebase4Path8GetChildERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b5f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 89.80% / 新版 89.80%

CFGの説明率　旧版 7.41% / 新版 6.45%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e998"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e99c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5e9f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5e974",
      "PARAM",
      [
        "storage",
        "002a5336",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5e9f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62348"
      ]
    ]
  ],
  "added": [
    [
      "00b622b0",
      "PARAM",
      [
        "storage",
        "002a5fe0",
        null,
        null
      ]
    ],
    [
      "00b62330",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62348"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5e980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md#insn-00b5e980) · [`00b5e998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md#insn-00b5e998) · [`00b5e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md#insn-00b5e99c)
- 新版 [`00b622bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62288.md#insn-00b622bc)

~~~diff
- 00b5e980 ["INT_ADD", "register:40f0:8", ["const:b5e980:8", "const:4:8"]]
- 00b5e980 ["CALL", null, ["callee:00b5f804:8"]]
+ 00b622bc ["INT_ADD", "register:40f0:8", ["const:b622bc:8", "const:4:8"]]
+ 00b622bc ["CALL", null, ["callee:00b5f804:8"]]
- 00b5e980 bytes 52f5ff97
+ 00b622bc bytes 52f5ff97
- 00b5e998 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b5e998 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b5e998 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b5e998 ["INT_ADD", "tmp:1:8", ["register:4098:8", "const:1:8"]]
- 00b5e998 bytes 2115939a
- 00b5e99c ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b5e99c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b5e99c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00b5e99c ["COPY", "register:4010:8", ["tmp:0:8"]]
- 00b5e99c bytes 62018a9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b43a3b48730a78b6bae7ac9e2a910484"></a>

### [`00b5ea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md) → [`00b6234c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6234c.md) _ZNK8firebase4Path8GetChildERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b5f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 65.31% / 新版 65.31%

CFGの説明率　旧版 13.64% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ea14"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ea18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ea18"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5ea14",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5ea18",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5ea1c",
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
      "00b62350",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b62354",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b62358",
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

- 旧版 [`00b5ea14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md#insn-00b5ea14) · [`00b5ea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md#insn-00b5ea18) · [`00b5ea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md#insn-00b5ea1c)

~~~diff
- 00b5ea14 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 00b5ea14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00b5ea14 bytes f52300f9
- 00b5ea18 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5ea18 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5ea18 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b5ea18 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5ea18 bytes f44f05a9
- 00b5ea1c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5ea1c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5ea1c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b5ea1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5ea1c bytes fd7b06a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6ef0997c01fb72d84440fdfd430435d"></a>

### [`00b5ec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ec60.md) → [`00b6259c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6259c.md) _ZNK8firebase4Path8IsParentERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 82.76% / 新版 82.76%

CFGの説明率　旧版 39.02% / 新版 48.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ecb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ecf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ed00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5ecf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62660"
      ]
    ],
    [
      "unmatched:00b5ed00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62660"
      ]
    ],
    [
      "unmatched:00b5ed10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62614"
      ]
    ]
  ],
  "added": [
    [
      "00b6262c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62660"
      ]
    ],
    [
      "00b6263c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62660"
      ]
    ],
    [
      "00b6264c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b62614"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5ecb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ec60.md#insn-00b5ecb8) · [`00b5ecf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ec60.md#insn-00b5ecf0) · [`00b5ed00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ec60.md#insn-00b5ed00)

~~~diff
- 00b5ecb8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b5ecb8 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b5ecb8 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b5ecb8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "const:1:8"]]
- 00b5ecb8 bytes 4a15819a
- 00b5ecf0 ["CBRANCH", null, ["local:b27:8", "register:101:1"]]
- 00b5ecf0 bytes a0010054
- 00b5ed00 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b5ed00 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 00b5ed00 bytes 21010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5422e71399ec0fe2d53cce8a1e1abecc"></a>

### [`00b5ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ed48.md) → [`00b62684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62684.md) _ZNK8firebase4Path14GetDirectoriesEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf30.md) · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c980.md)
- 新版 呼出元 1件 [`00c60850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60850.md) · 呼出先 6件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c602a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 79.03% / 新版 79.03%

CFGの説明率　旧版 29.21% / 新版 41.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 4件, `unresolved_branch_alignment` 9件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ed60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ed60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5ed74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5ed60",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5ed74",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5edbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6269c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b626b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b626f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ed48.md#insn-00b5ed60) · [`00b5ed74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ed48.md#insn-00b5ed74) · [`00b5ed78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ed48.md#insn-00b5ed78)

~~~diff
- 00b5ed60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b5ed60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b5ed60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b5ed60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5ed60 bytes fd7b08a9
- 00b5ed74 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00b5ed74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b5ed74 bytes e81700f9
- 00b5ed78 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00b5ed78 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b5ed78 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00b5ed78 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00b5ed78 bytes 9f7e00a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8369c5aa85d743ecfdf192acb8e4a31"></a>

### [`00b5f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md) → [`00b62a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62a44.md) _ZNK8firebase4Path17PopFrontDirectoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b620a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b620a8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md) [`00c60850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60850.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 84.62% / 新版 81.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f130) · [`00b5f138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f138) · [`00b5f140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f140)
- 新版 [`00b62a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62a44.md#insn-00b62a6c) · [`00b62a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62a44.md#insn-00b62a74) · [`00b62a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62a44.md#insn-00b62a7c)

~~~diff
- 00b5f130 ["INT_RIGHT", "tmp:0:4", ["register:4048:4", "const:0:4"]]
- 00b5f130 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00b5f130 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00b5f130 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00b62a6c ["INT_RIGHT", "tmp:0:4", ["register:4048:4", "const:0:4"]]
+ 00b62a6c ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00b62a6c ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00b62a6c ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00b5f130 bytes 09040037
+ 00b62a6c bytes 09040037
- 00b5f138 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b5f138 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00b62a74 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b62a74 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00b5f138 bytes 080400b4
+ 00b62a74 bytes 080400b4
- 00b5f140 ["INT_ADD", "register:40f0:8", ["const:b5f140:8", "const:4:8"]]
- 00b5f140 ["CALL", null, ["callee:00c60850:8"]]
+ 00b62a7c ["INT_ADD", "register:40f0:8", ["const:b62a7c:8", "const:4:8"]]
+ 00b62a7c ["CALL", null, ["callee:00c60850:8"]]
- 00b5f140 bytes 7cf70394
+ 00b62a7c bytes 75f70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-705a3d4cc46bed577d8834c53b4239c3"></a>

### [`00b5fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md) → [`00b635a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b635a0.md) _ZN8firebase17FutureBackingDataD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfc0.md) · 呼出先 10件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)
- 新版 呼出元 1件 [`00c608e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608e0.md) · 呼出先 10件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.76% / 新版 98.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b635d4",
      "incomplete_value": false,
      "site": "00b635d8",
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
            "const:6a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5fc98",
      "incomplete_value": false,
      "site": "00b5fc9c",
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
            "const:9d7:8"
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
      "definition_site": "00b635fc",
      "incomplete_value": false,
      "site": "00b63600",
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
            "const:2aa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5fcc0",
      "incomplete_value": false,
      "site": "00b5fcc4",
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
            "const:5a6:8"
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
      "00b635d4",
      "PARAM",
      [
        "storage",
        "002c09d7",
        null,
        "string"
      ]
    ],
    [
      "00b635fc",
      "PARAM",
      [
        "storage",
        "002b25a6",
        null,
        "string"
      ]
    ],
    [
      "00b63634",
      "READ",
      [
        "storage",
        "00c9cad8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b635d4",
      "PARAM",
      [
        "storage",
        "002c16a3",
        null,
        "string"
      ]
    ],
    [
      "00b635fc",
      "PARAM",
      [
        "storage",
        "002b32aa",
        null,
        "string"
      ]
    ],
    [
      "00b63634",
      "READ",
      [
        "storage",
        "00ca07f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5fc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fc9c) · [`00b5fcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fcc4) · [`00b5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fc80)
- 新版 [`00b635d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b635a0.md#insn-00b635d8) · [`00b63600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b635a0.md#insn-00b63600) · [`00b635bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b635a0.md#insn-00b635bc)

~~~diff
- 00b5fc9c ["INT_ADD", "register:40f0:8", ["const:b5fc9c:8", "const:4:8"]]
- 00b5fc9c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b635d8 ["INT_ADD", "register:40f0:8", ["const:b635d8:8", "const:4:8"]]
+ 00b635d8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b5fc9c bytes a5f10394
+ 00b635d8 bytes 9ef10394
- 00b5fcc4 ["INT_ADD", "register:40f0:8", ["const:b5fcc4:8", "const:4:8"]]
- 00b5fcc4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b63600 ["INT_ADD", "register:40f0:8", ["const:b63600:8", "const:4:8"]]
+ 00b63600 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b5fcc4 bytes 9bf10394
+ 00b63600 bytes 94f10394
- 00b5fc80 ["INT_ADD", "register:40f0:8", ["const:b5fc80:8", "const:4:8"]]
- 00b5fc80 ["CALL", null, ["callee:00c608d0:8"]]
+ 00b635bc ["INT_ADD", "register:40f0:8", ["const:b635bc:8", "const:4:8"]]
+ 00b635bc ["CALL", null, ["callee:00c608d0:8"]]
- 00b5fc80 bytes ccf40394
+ 00b635bc bytes c5f40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3640bdc75833b3fff1ae3516a9f17dad"></a>

### [`00b5ffe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md) → [`00b63920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63920.md) _ZN8firebase26ReferenceCountedFutureImplD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d000.md) · 呼出先 11件 [`00b62634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)
- 新版 呼出元 2件 [`00c5f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8a0.md) [`00c60920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60920.md) · 呼出先 11件 [`00b65f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65f70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.83% / 新版 96.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b6394c",
      "incomplete_value": true,
      "site": "00b63950",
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
      "definition_site": "00b60010",
      "incomplete_value": true,
      "site": "00b60014",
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
      "00b63940",
      "READ",
      [
        "storage",
        "00c9c9e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b63950",
      "DATA",
      [
        "storage",
        "00c916f0",
        null,
        "undefined1[120]"
      ]
    ],
    [
      "00b63a00",
      "PARAM",
      [
        "storage",
        "0029f995",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b63940",
      "READ",
      [
        "storage",
        "00ca0700",
        null,
        "pointer"
      ]
    ],
    [
      "00b63950",
      "DATA",
      [
        "storage",
        "00c95410",
        null,
        "undefined1[120]"
      ]
    ],
    [
      "00b63a00",
      "PARAM",
      [
        "storage",
        "002a0615",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5fffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b5fffc) · [`00b60004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b60004) · [`00b6002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b6002c)
- 新版 [`00b63938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63920.md#insn-00b63938) · [`00b63940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63920.md#insn-00b63940) · [`00b63968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63920.md#insn-00b63968)

~~~diff
- 00b5fffc ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00b63938 ["COPY", "register:4050:8", ["const:ca0000:8"]]
- 00b5fffc bytes ea0900b0
+ 00b63938 bytes ea0900b0
- 00b60004 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:9e0:8"]]
- 00b60004 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b63940 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:700:8"]]
+ 00b63940 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b60004 bytes 4af144f9
+ 00b63940 bytes 4a8143f9
- 00b6002c ["INT_ADD", "register:40f0:8", ["const:b6002c:8", "const:4:8"]]
- 00b6002c ["CALL", null, ["callee:00c5f660:8"]]
+ 00b63968 ["INT_ADD", "register:40f0:8", ["const:b63968:8", "const:4:8"]]
+ 00b63968 ["CALL", null, ["callee:00c5f660:8"]]
- 00b6002c bytes 45ef0394
+ 00b63968 bytes 3eef0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-795e1c22c15f79c29344c6a07400f73c"></a>

### [`00b60800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md) → [`00b6413c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6413c.md) _ZN8firebase26ReferenceCountedFutureImpl14CompleteHandleERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 82.35% / 新版 77.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b641a4",
      "incomplete_value": false,
      "site": "00b641a8",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b60868",
      "incomplete_value": false,
      "site": "00b6086c",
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
            "const:d0b:8"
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
      "definition_site": "00b641bc",
      "incomplete_value": false,
      "site": "00b641c0",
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
            "const:2dd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b60880",
      "incomplete_value": false,
      "site": "00b60884",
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
            "const:53f:8"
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
      "00b641a4",
      "PARAM",
      [
        "storage",
        "002b7d0b",
        null,
        "string"
      ]
    ],
    [
      "00b641bc",
      "PARAM",
      [
        "storage",
        "002b353f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b641a4",
      "PARAM",
      [
        "storage",
        "002b8a60",
        null,
        "string"
      ]
    ],
    [
      "00b641bc",
      "PARAM",
      [
        "storage",
        "002b42dd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6086c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b6086c) · [`00b60884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b60884) · [`00b60820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b60820)
- 新版 [`00b641a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6413c.md#insn-00b641a8) · [`00b641c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6413c.md#insn-00b641c0) · [`00b6415c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6413c.md#insn-00b6415c)

~~~diff
- 00b6086c ["INT_ADD", "register:40f0:8", ["const:b6086c:8", "const:4:8"]]
- 00b6086c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b641a8 ["INT_ADD", "register:40f0:8", ["const:b641a8:8", "const:4:8"]]
+ 00b641a8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b6086c bytes b1ee0394
+ 00b641a8 bytes aaee0394
- 00b60884 ["INT_ADD", "register:40f0:8", ["const:b60884:8", "const:4:8"]]
- 00b60884 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b641c0 ["INT_ADD", "register:40f0:8", ["const:b641c0:8", "const:4:8"]]
+ 00b641c0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b60884 bytes abee0394
+ 00b641c0 bytes a4ee0394
- 00b60820 ["INT_ADD", "register:40f0:8", ["const:b60820:8", "const:4:8"]]
- 00b60820 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b6415c ["INT_ADD", "register:40f0:8", ["const:b6415c:8", "const:4:8"]]
+ 00b6415c ["CALL", null, ["callee:00c5f650:8"]]
- 00b60820 bytes 44ed0394
+ 00b6415c bytes 3ded0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bae2e330201ee32ca542b499de44cb0"></a>

### [`00b60934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md) → [`00b64270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64270.md) _ZN8firebase26ReferenceCountedFutureImpl27ReleaseMutexAndRunCallbacksERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1c0.md) · 呼出先 10件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c5fae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fae0.md) · 呼出先 10件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 69.09% / 新版 63.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60ae4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60aec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60b28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b642fc",
      "PARAM",
      [
        "storage",
        "002b7d0b",
        null,
        "string"
      ]
    ],
    [
      "00b64360",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ],
    [
      "unmatched:00b60af0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cb00"
      ]
    ]
  ],
  "added": [
    [
      "00b642fc",
      "PARAM",
      [
        "storage",
        "002b8a60",
        null,
        "string"
      ]
    ],
    [
      "00b64360",
      "PARAM",
      [
        "storage",
        "00b65afc",
        null,
        null
      ]
    ],
    [
      "00b6442c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cb00"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b609c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b609c4) · [`00b60a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b60a18) · [`00b60a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b60a30)
- 新版 [`00b64300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64270.md#insn-00b64300) · [`00b6436c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64270.md#insn-00b6436c)

~~~diff
- 00b609c4 ["INT_ADD", "register:40f0:8", ["const:b609c4:8", "const:4:8"]]
- 00b609c4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b64300 ["INT_ADD", "register:40f0:8", ["const:b64300:8", "const:4:8"]]
+ 00b64300 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b609c4 bytes 5bee0394
+ 00b64300 bytes 54ee0394
- 00b60a18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b60a18 ["INT_ADD", "register:40f0:8", ["const:b60a18:8", "const:4:8"]]
- 00b60a18 ["CALLIND", null, ["register:0:8"]]
- 00b60a18 bytes 00013fd6
- 00b60a30 ["INT_ADD", "register:40f0:8", ["const:b60a30:8", "const:4:8"]]
- 00b60a30 ["CALL", null, ["callee:00c5f850:8"]]
+ 00b6436c ["INT_ADD", "register:40f0:8", ["const:b6436c:8", "const:4:8"]]
+ 00b6436c ["CALL", null, ["callee:00c5f850:8"]]
- 00b60a30 bytes 40ed0394
+ 00b6436c bytes 39ed0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-415e2d27c0ed16b46f8de87c8c020b90"></a>

### [`00b60c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md) → [`00b645a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b645a4.md) _ZN8firebase26ReferenceCountedFutureImpl11RunCallbackEPNS_10FutureBaseEPFvRKS1_PvES5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b60c8c",
      "incomplete_value": true,
      "site": "00b60c9c",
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
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b60c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60c9c) · [`00b60ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60ca8) · [`00b60cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60cb0)
- 新版 [`00b645d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b645a4.md#insn-00b645d8) · [`00b645e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b645a4.md#insn-00b645e4) · [`00b645ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b645a4.md#insn-00b645ec)

~~~diff
- 00b60c9c ["INT_ADD", "register:40f0:8", ["const:b60c9c:8", "const:4:8"]]
- 00b60c9c ["CALL", null, ["callee:00c5f660:8"]]
+ 00b645d8 ["INT_ADD", "register:40f0:8", ["const:b645d8:8", "const:4:8"]]
+ 00b645d8 ["CALL", null, ["callee:00c5f660:8"]]
- 00b60c9c bytes 29ec0394
+ 00b645d8 bytes 22ec0394
- 00b60ca8 ["COPY", "register:0:8", ["register:40a0:8"]]
- 00b60ca8 ["INT_ADD", "register:40f0:8", ["const:b60ca8:8", "const:4:8"]]
- 00b60ca8 ["CALLIND", null, ["register:0:8"]]
+ 00b645e4 ["COPY", "register:0:8", ["register:40a0:8"]]
+ 00b645e4 ["INT_ADD", "register:40f0:8", ["const:b645e4:8", "const:4:8"]]
+ 00b645e4 ["CALLIND", null, ["register:0:8"]]
- 00b60ca8 bytes 80023fd6
+ 00b645e4 bytes 80023fd6
- 00b60cb0 ["INT_ADD", "register:40f0:8", ["const:b60cb0:8", "const:4:8"]]
- 00b60cb0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b645ec ["INT_ADD", "register:40f0:8", ["const:b645ec:8", "const:4:8"]]
+ 00b645ec ["CALL", null, ["callee:00c5f650:8"]]
- 00b60cb0 bytes 20ec0394
+ 00b645ec bytes 19ec0394
~~~


<a id="compare-0f3526f9e13bcfe2f29925eda4ef7b8c"></a>

### [`00b60ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md) → [`00b64608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64608.md) _ZNK8firebase26ReferenceCountedFutureImpl11is_orphanedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3a0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c5fcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcc0.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md#insn-00b60ce4) · [`00b60cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md#insn-00b60cf0)
- 新版 [`00b64620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64608.md#insn-00b64620) · [`00b6462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64608.md#insn-00b6462c)

~~~diff
- 00b60ce4 ["INT_ADD", "register:40f0:8", ["const:b60ce4:8", "const:4:8"]]
- 00b60ce4 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b64620 ["INT_ADD", "register:40f0:8", ["const:b64620:8", "const:4:8"]]
+ 00b64620 ["CALL", null, ["callee:00c5f650:8"]]
- 00b60ce4 bytes 13ec0394
+ 00b64620 bytes 0cec0394
- 00b60cf0 ["INT_ADD", "register:40f0:8", ["const:b60cf0:8", "const:4:8"]]
- 00b60cf0 ["CALL", null, ["callee:00c5f660:8"]]
+ 00b6462c ["INT_ADD", "register:40f0:8", ["const:b6462c:8", "const:4:8"]]
+ 00b6462c ["CALL", null, ["callee:00c5f660:8"]]
- 00b60cf0 bytes 14ec0394
+ 00b6462c bytes 0dec0394
~~~


<a id="compare-87d5684dbb15535b7ee67d749bacfe1e"></a>

### [`00b60d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md) → [`00b646ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b646ac.md) _ZN8firebase26ReferenceCountedFutureImpl15ReferenceFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 75.00% / 新版 81.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60d90) · [`00b60d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60d9c) · [`00b60da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60da4)
- 新版 [`00b646cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b646ac.md#insn-00b646cc) · [`00b646d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b646ac.md#insn-00b646d8) · [`00b646e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b646ac.md#insn-00b646e0)

~~~diff
- 00b60d90 ["INT_ADD", "register:40f0:8", ["const:b60d90:8", "const:4:8"]]
- 00b60d90 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b646cc ["INT_ADD", "register:40f0:8", ["const:b646cc:8", "const:4:8"]]
+ 00b646cc ["CALL", null, ["callee:00c5f650:8"]]
- 00b60d90 bytes e8eb0394
+ 00b646cc bytes e1eb0394
- 00b60d9c ["INT_ADD", "register:40f0:8", ["const:b60d9c:8", "const:4:8"]]
- 00b60d9c ["CALL", null, ["callee:00c5f650:8"]]
+ 00b646d8 ["INT_ADD", "register:40f0:8", ["const:b646d8:8", "const:4:8"]]
+ 00b646d8 ["CALL", null, ["callee:00c5f650:8"]]
- 00b60d9c bytes e5eb0394
+ 00b646d8 bytes deeb0394
- 00b60da4 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00b60da4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b646e0 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00b646e0 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b60da4 bytes a90100b4
+ 00b646e0 bytes a90100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


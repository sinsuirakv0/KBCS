# v16.0.4 → v16.1.0 · 命令位置の検査未完了 (4)

[一覧の目次](README.md)

<a id="compare-3bb219b817b1598e67b352cfce414019"></a>

### [`006ff3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3fc.md) → [`007014c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007014c4.md) FUN_007014c4

採用 · 移動量 `+0x20c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 14.29% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff3fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff3fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff400"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006ff3fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006ff400",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006ff42c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007014c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007014c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007014f4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3fc.md#insn-006ff3fc) · [`006ff400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3fc.md#insn-006ff400) · [`006ff42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3fc.md#insn-006ff42c)

~~~diff
- 006ff3fc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006ff3fc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006ff3fc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 006ff3fc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006ff3fc bytes fd7bbea9
- 006ff400 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006ff400 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 006ff400 bytes f30b00f9
- 006ff42c ["INT_ADD", "register:40f0:8", ["const:6ff42c:8", "const:4:8"]]
- 006ff42c ["CALL", null, ["ram:47b064:8"]]
- 006ff42c bytes 0eeff597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f22dec487cd25df44bde9b8d35da5650"></a>

### [`006ff4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff4a0.md) → [`00701568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701568.md) FUN_00701568

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff4b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00701580"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff4c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006ff4b8",
      "DATA",
      [
        "storage",
        "00c785c8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:006ff4bc",
      "DATA",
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
      "00701580",
      "DATA",
      [
        "storage",
        "00c7bee8",
        null,
        "undefined *"
      ]
    ],
    [
      "00701584",
      "DATA",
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

- 旧版 [`006ff4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff4a0.md#insn-006ff4b8) · [`006ff4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff4a0.md#insn-006ff4c0)
- 新版 [`00701580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701568.md#insn-00701580)

~~~diff
- 006ff4b8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 006ff4b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006ff4b8 bytes 080000f9
- 006ff4c0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 006ff4c0 ["RETURN", null, ["register:0:8"]]
- 006ff4c0 bytes c0035fd6
+ 00701580 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00701580 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00701580 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb233d12fa90f17ae6b58ffa7f7c4543"></a>

### [`007007bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007007bc.md) → [`00702884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702884.md) FUN_00702884

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 74.29% / 新版 74.29%

CFGの説明率　旧版 50.00% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007007e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007007e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007007ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007007ec",
      "DATA",
      [
        "storage",
        "00c78948",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00700800",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007028f4"
      ]
    ]
  ],
  "added": [
    [
      "007028b4",
      "DATA",
      [
        "storage",
        "00c7c268",
        null,
        "undefined *"
      ]
    ],
    [
      "007028c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007028f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007007e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007007bc.md#insn-007007e8) · [`007007ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007007bc.md#insn-007007ec) · [`007007f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007007bc.md#insn-007007f8)

~~~diff
- 007007e8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 007007e8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 007007e8 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 007007e8 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 007007e8 bytes 1ffc01a9
- 007007ec ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007007ec ["COPY", "tmp:1:8", ["register:4048:8"]]
- 007007ec ["COPY", "tmp:2:8", ["register:4000:8"]]
- 007007ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007007ec bytes 082400a9
- 007007f8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 007007f8 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 007007f8 ["INT_ADD", "register:40a0:8", ["register:40a0:8", "const:10:8"]]
- 007007f8 ["STORE", null, ["const:1b1:8", "register:40a0:8", "tmp:1:8"]]
- 007007f8 bytes 9f0e01f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-220bff1ccafae842ce60b90e2702d5fb"></a>

### [`007082c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082c4.md) → [`0070a3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a3d8.md) FUN_0070a3d8

採用 · 移動量 `+0x2114` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007082c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007082c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007082c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007082c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007082c8",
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
      "0070a3d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0070a3dc",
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

- 旧版 [`007082c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082c4.md#insn-007082c4) · [`007082c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082c4.md#insn-007082c8)
- 新版 [`0070a3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a3d8.md#insn-0070a3d8)

~~~diff
- 007082c4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007082c4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007082c4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 007082c4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007082c4 bytes fd7bbea9
- 007082c8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007082c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 007082c8 bytes f30b00f9
+ 0070a3d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 0070a3d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 0070a3d8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 0070a3d8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 0070a3d8 bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b36db1325e0b7467c29b2e43234df91"></a>

### [`0070e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e304.md) → [`0071047c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/0071047c.md) FUN_0071047c

採用 · 移動量 `+0x2178` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005f3168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f3/005f3168.md) · 呼出先 2件 [`00afd820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afd/00afd820.md) [`00afd87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afd/00afd87c.md)
- 新版 呼出元 1件 [`005f5380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f5/005f5380.md) · 呼出先 2件 [`00b00e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b00/00b00e3c.md) [`00b00e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b00/00b00e98.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 60.87% / 新版 60.87%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e32c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e348"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e358"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0070e32c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00afd820"
      ]
    ],
    [
      "007104ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0070e34c"
      ]
    ],
    [
      "unmatched:0070e348",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00afd87c"
      ]
    ]
  ],
  "added": [
    [
      "007104a4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00b00e3c"
      ]
    ],
    [
      "007104ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007104c4"
      ]
    ],
    [
      "007104c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00b00e98"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e304.md#insn-0070e32c) · [`0070e348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e304.md#insn-0070e348) · [`0070e358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e304.md#insn-0070e358)

~~~diff
- 0070e32c ["INT_ADD", "register:40f0:8", ["const:70e32c:8", "const:4:8"]]
- 0070e32c ["CALL", null, ["ram:afd820:8"]]
- 0070e32c bytes 3dbd0f94
- 0070e348 ["INT_ADD", "register:40f0:8", ["const:70e348:8", "const:4:8"]]
- 0070e348 ["CALL", null, ["ram:afd87c:8"]]
- 0070e348 bytes 4dbd0f94
- 0070e358 ["INT_ADD", "register:40f0:8", ["const:70e358:8", "const:4:8"]]
- 0070e358 ["CALL", null, ["ram:afd820:8"]]
- 0070e358 bytes 32bd0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ab7c74875455f737b9ac8226962fa2f"></a>

### [`0070e418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e418.md) → [`00710590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710590.md) FUN_00710590

採用 · 移動量 `+0x2178` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`00a54118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a54/00a54118.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0070a408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a408.md) [`00a57298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a57/00a57298.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00471498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471498.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.28% / 新版 90.28%

CFGの説明率　旧版 52.17% / 新版 63.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e448"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007105c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e458"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0070e448",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:0070e458",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071060c"
      ]
    ]
  ],
  "added": [
    [
      "007105c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "007105d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071060c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e418.md#insn-0070e448) · [`0070e458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e418.md#insn-0070e458)
- 新版 [`007105c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710590.md#insn-007105c0)

~~~diff
- 0070e448 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0070e448 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0070e448 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0070e448 bytes a8831ff8
- 0070e458 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 0070e458 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 0070e458 bytes e90100b4
+ 007105c0 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 007105c0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
+ 007105c0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 007105c0 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0efe682d30fd99c4481a5846bbd71ea9"></a>

### [`0070e768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e768.md) → [`007108e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007108e0.md) FUN_007108e0

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 57.14% / 新版 57.14%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e78c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00710904"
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
      "unmatched:0070e78c",
      "DATA",
      [
        "storage",
        "00c78ac8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0070e794",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0070e798",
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
      "00710904",
      "DATA",
      [
        "storage",
        "00c7c3e8",
        null,
        "undefined *"
      ]
    ],
    [
      "0071090c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00710910",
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

- 旧版 [`0070e78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e768.md#insn-0070e78c) · [`0070e790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e768.md#insn-0070e790) · [`0070e79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e768.md#insn-0070e79c)

~~~diff
- 0070e78c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0070e78c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0070e78c bytes 080000f9
- 0070e790 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 0070e790 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0070e790 bytes 0080803c
- 0070e79c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0070e79c ["RETURN", null, ["register:0:8"]]
- 0070e79c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98fac63c69a248588ddd9d05f7d059f0"></a>

### [`0070e8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e8d4.md) → [`00710a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710a4c.md) FUN_00710a4c

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e8f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e8fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00710a70"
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
      "unmatched:0070e8f8",
      "DATA",
      [
        "storage",
        "00c78bc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00710a70",
      "DATA",
      [
        "storage",
        "00c7c4e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e8d4.md#insn-0070e8f8) · [`0070e8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e8d4.md#insn-0070e8fc)
- 新版 [`00710a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710a4c.md#insn-00710a70)

~~~diff
- 0070e8f8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0070e8f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0070e8f8 bytes 080000f9
- 0070e8fc ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 0070e8fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0070e8fc bytes 0080803c
+ 00710a70 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00710a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00710a70 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f200f2189b3de101552bce3ca39d4c6"></a>

### [`0070e964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e964.md) → [`00710adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710adc.md) FUN_00710adc

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e988"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070e988"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00710b00"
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
      "unmatched:0070e988",
      "DATA",
      [
        "storage",
        "00c78c48",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0070e98c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0070e990",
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
      "00710b00",
      "DATA",
      [
        "storage",
        "00c7c568",
        null,
        "undefined *"
      ]
    ],
    [
      "00710b04",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00710b08",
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

- 旧版 [`0070e988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e964.md#insn-0070e988) · [`0070e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e964.md#insn-0070e994)
- 新版 [`00710b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710adc.md#insn-00710b00)

~~~diff
- 0070e988 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0070e988 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0070e988 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0070e988 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0070e988 bytes 082400a9
- 0070e994 ["COPY", "register:0:8", ["register:40f0:8"]]
- 0070e994 ["RETURN", null, ["register:0:8"]]
- 0070e994 bytes c0035fd6
+ 00710b00 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00710b00 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00710b00 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00710b00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00710b00 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df138e626ea6446aa6f65a8309220672"></a>

### [`0070ea40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ea40.md) → [`00710bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710bb8.md) FUN_00710bb8

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070ea64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00710bdc"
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
      "unmatched:0070ea64",
      "DATA",
      [
        "storage",
        "00c78cc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00710bdc",
      "DATA",
      [
        "storage",
        "00c7c5e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ea40.md#insn-0070ea64) · [`0070ea54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ea40.md#insn-0070ea54)
- 新版 [`00710bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710bb8.md#insn-00710bdc) · [`00710bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710bb8.md#insn-00710bcc)

~~~diff
- 0070ea64 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0070ea64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0070ea64 bytes 080000f9
+ 00710bdc ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00710bdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00710bdc bytes 080000f9
- 0070ea54 ["INT_ADD", "register:40f0:8", ["const:70ea54:8", "const:4:8"]]
- 0070ea54 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00710bcc ["INT_ADD", "register:40f0:8", ["const:710bcc:8", "const:4:8"]]
+ 00710bcc ["CALL", null, ["callee:00c5cae0:8"]]
- 0070ea54 bytes db291594
+ 00710bcc bytes c52f1594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9743b61202a702dd8ac4044f47a53a31"></a>

### [`0070eacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eacc.md) → [`00710c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710c44.md) FUN_00710c44

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070eacc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070eacc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00710c44"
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
      "unmatched:0070eacc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0070ead8",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0070eadc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ],
  "added": [
    [
      "00710c44",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00710c50",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "00710c54",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070eacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eacc.md#insn-0070eacc) · [`0070eadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eacc.md#insn-0070eadc)
- 新版 [`00710c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710c44.md#insn-00710c44)

~~~diff
- 0070eacc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0070eacc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0070eacc ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 0070eacc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0070eacc bytes fd7bbfa9
- 0070eadc ["INT_ADD", "register:40f0:8", ["const:70eadc:8", "const:4:8"]]
- 0070eadc ["CALL", null, ["callee:0043dd18:8"]]
- 0070eadc bytes 03b4f497
+ 00710c44 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00710c44 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00710c44 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 00710c44 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00710c44 bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-575b7fea1eae94265131db1d463fad61"></a>

### [`00716ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00716/00716ea4.md) → [`00719044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719044.md) FUN_00719044

採用 · 移動量 `+0x21a0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00715914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00715/00715914.md) [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) · 呼出先 6件 [`00af4f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af4/00af4f30.md) [`00af4f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af4/00af4f70.md) [`00af50d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af5/00af50d8.md) [`00af5488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af5/00af5488.md) [`00af6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af6/00af6718.md)
- 新版 呼出元 3件 [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`00717ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00717/00717ac8.md) [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) · 呼出先 6件 [`00af8238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af8/00af8238.md) [`00af8278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af8/00af8278.md) [`00af83cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af8/00af83cc.md) [`00af874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af8/00af874c.md) [`00af99c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af9/00af99c4.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00716ec4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00719064"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00716ec0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00716ec0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00af6b78"
      ]
    ],
    [
      "unmatched:00716ec4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007190b0"
      ]
    ],
    [
      "unmatched:00716ed0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00af6b78"
      ]
    ]
  ],
  "added": [
    [
      "00719060",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00af9e14"
      ]
    ],
    [
      "00719064",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007190b0"
      ]
    ],
    [
      "00719070",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00af9e14"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00716ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00716/00716ea4.md#insn-00716ec0) · [`00716ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00716/00716ea4.md#insn-00716ec4) · [`00716ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00716/00716ea4.md#insn-00716ed0)

~~~diff
- 00716ec0 ["INT_ADD", "register:40f0:8", ["const:716ec0:8", "const:4:8"]]
- 00716ec0 ["CALL", null, ["ram:af6b78:8"]]
- 00716ec0 bytes 2e7f0f94
- 00716ec4 ["INT_EQUAL", "tmp:0:1", ["register:4000:4", "const:0:4"]]
- 00716ec4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00716ec4 bytes 60020034
- 00716ed0 ["INT_ADD", "register:40f0:8", ["const:716ed0:8", "const:4:8"]]
- 00716ed0 ["CALL", null, ["ram:af6b78:8"]]
- 00716ed0 bytes 2a7f0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cd8c90e7abbc5af3b0d0a691ef2c1af"></a>

### [`007189cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/007189cc.md) → [`0071ab70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071a/0071ab70.md) FUN_0071ab70

採用 · 移動量 `+0x21a4` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.47% / 新版 76.47%

CFGの説明率　旧版 30.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007189cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007189cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007189d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007189cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:007189d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007189d4",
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
      "0071ab70",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0071ab74",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0071ab78",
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

- 旧版 [`007189cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/007189cc.md#insn-007189cc) · [`007189d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/007189cc.md#insn-007189d0) · [`007189d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/007189cc.md#insn-007189d4)

~~~diff
- 007189cc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007189cc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007189cc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 007189cc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007189cc bytes fd7bbca9
- 007189d0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007189d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 007189d0 bytes f70b00f9
- 007189d4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 007189d4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007189d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007189d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007189d4 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b3f595e4a3877d0ca8eb6044aaaa067"></a>

### [`00719b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b24.md) → [`0071bcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcc8.md) FUN_0071bcc8

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0071376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00713/0071376c.md) [`00714670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714670.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`00715954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00715/00715954.md) [`00716830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/00716830.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719b24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719b24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0071bcc8"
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
      "unmatched:00719b24",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00719b30",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00719b34",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ],
  "added": [
    [
      "0071bcc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0071bcd4",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "0071bcd8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00719b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b24.md#insn-00719b24) · [`00719b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b24.md#insn-00719b34)
- 新版 [`0071bcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcc8.md#insn-0071bcc8)

~~~diff
- 00719b24 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00719b24 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00719b24 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00719b24 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00719b24 bytes fd7bbfa9
- 00719b34 ["INT_ADD", "register:40f0:8", ["const:719b34:8", "const:4:8"]]
- 00719b34 ["CALL", null, ["callee:0043dd18:8"]]
- 00719b34 bytes ed87f497
+ 0071bcc8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 0071bcc8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 0071bcc8 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 0071bcc8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 0071bcc8 bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ae1e685ad6c5011191e266ee411efc3"></a>

### [`0071a5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a5ec.md) → [`0071c790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c790.md) FUN_0071c790

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 75.00% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a604"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0071c7a8"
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
      "unmatched:0071a604",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c7e4"
      ]
    ]
  ],
  "added": [
    [
      "0071c7a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c7e4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071a604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a5ec.md#insn-0071a604) · [`0071a60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a5ec.md#insn-0071a60c)
- 新版 [`0071c7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c790.md#insn-0071c7a8) · [`0071c7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c790.md#insn-0071c7b0)

~~~diff
- 0071a604 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 0071a604 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 0071a604 bytes f30100b4
+ 0071c7a8 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 0071c7a8 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 0071c7a8 bytes f30100b4
- 0071a60c ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 0071a60c ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
+ 0071c7b0 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 0071c7b0 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 0071a60c bytes 940200b4
+ 0071c7b0 bytes 940200b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c1d67f2c686e3eabb0a34e596fe74c2"></a>

### [`007261a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007261a0.md) → [`007282b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007282b0.md) FUN_007282b0

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 62.50% / 新版 58.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007261a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007261a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007261a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007261a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007261a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007261a8",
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
      "007282b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007282b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007282b8",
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

- 旧版 [`007261a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007261a0.md#insn-007261a0) · [`007261a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007261a0.md#insn-007261a4) · [`007261a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007261a0.md#insn-007261a8)

~~~diff
- 007261a0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007261a0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007261a0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 007261a0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007261a0 bytes fd7bbda9
- 007261a4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007261a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 007261a4 bytes f50b00f9
- 007261a8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007261a8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007261a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007261a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007261a8 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df202992c5edf742a32b3254777900a2"></a>

### [`00726240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726240.md) → [`00728350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728350.md) FUN_00728350

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 91.18% / 新版 91.18%

CFGの説明率　旧版 53.33% / 新版 53.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00726254"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00726278"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00728364"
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
      "unmatched:00726254",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007283c8"
      ]
    ],
    [
      "unmatched:00726278",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007283b0"
      ]
    ]
  ],
  "added": [
    [
      "00728364",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007283c8"
      ]
    ],
    [
      "00728388",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007283b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00726254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726240.md#insn-00726254) · [`00726278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726240.md#insn-00726278)
- 新版 [`00728364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728350.md#insn-00728364)

~~~diff
- 00726254 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00726254 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00726254 bytes 340300b4
- 00726278 ["CBRANCH", null, ["local:b9:8", "register:101:1"]]
- 00726278 bytes 40010054
+ 00728364 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 00728364 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00728364 bytes 340300b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d4977cd414954a21025a113b020f6fa"></a>

### [`00726408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726408.md) → [`00728518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728518.md) FUN_00728518

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007262c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007283d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007283d8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 68.42% / 新版 68.42%

CFGの説明率　旧版 44.44% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726408"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726408"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072640c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00726408",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0072640c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00726410",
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
      "00728518",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0072851c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00728520",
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

- 旧版 [`00726408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726408.md#insn-00726408) · [`0072640c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726408.md#insn-0072640c) · [`00726410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726408.md#insn-00726410)

~~~diff
- 00726408 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00726408 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00726408 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00726408 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00726408 bytes fd7bbda9
- 0072640c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0072640c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0072640c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0072640c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0072640c bytes f65701a9
- 00726410 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00726410 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00726410 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00726410 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00726410 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d44044baa1162da5a1820046f53eba2"></a>

### [`007264a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264a0.md) → [`007285b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007285b0.md) FUN_007285b0

採用 · 移動量 `+0x2110` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`007262c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md) [`0077c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c5d0.md) [`00a3a208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`007283d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007283d8.md) [`0077e824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077e824.md) [`00a3d3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d3b0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007264a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007264a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007285b0"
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
      "unmatched:007264a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007264ac",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007264b0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ],
  "added": [
    [
      "007285b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007285bc",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "007285c0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007264a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264a0.md#insn-007264a0) · [`007264b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264a0.md#insn-007264b0)
- 新版 [`007285b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007285b0.md#insn-007285b0)

~~~diff
- 007264a0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007264a0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007264a0 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 007264a0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007264a0 bytes fd7bbfa9
- 007264b0 ["INT_ADD", "register:40f0:8", ["const:7264b0:8", "const:4:8"]]
- 007264b0 ["CALL", null, ["callee:0043dd18:8"]]
- 007264b0 bytes 8e55f497
+ 007285b0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 007285b0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 007285b0 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 007285b0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 007285b0 bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bc96e5528ff28a49fe0ae3f2d7efef0"></a>

### [`00728aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728aec.md) → [`0072ac18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072ac18.md) FUN_0072ac18

採用 · 移動量 `+0x212c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`0082b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082b8e4.md) [`008ee520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md) [`008f45c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f4/008f45c8.md) [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) · 呼出先 0件 
- 新版 呼出元 5件 [`0082dfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082d/0082dfb4.md) [`008f0cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f0/008f0cf8.md) [`008f6da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f6/008f6da0.md) [`0098995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00989/0098995c.md) [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 73.33% / 新版 73.33%

CFGの説明率　旧版 45.45% / 新版 55.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00728b60"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "0072ac8c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00728b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728aec.md#insn-00728b60) · [`00728aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728aec.md#insn-00728aec)
- 新版 [`0072ac8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072ac18.md#insn-0072ac8c)

~~~diff
- 00728b60 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00728b60 ["RETURN", null, ["register:0:8"]]
- 00728b60 bytes c0035fd6
+ 0072ac8c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 0072ac8c ["RETURN", null, ["register:0:8"]]
+ 0072ac8c bytes c0035fd6
- 00728aec ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00728aec ["LOAD", "tmp:1:8", ["const:1b1:8", "tmp:0:8"]]
- 00728aec ["INT_ADD", "tmp:2:8", ["tmp:0:8", "const:8:8"]]
- 00728aec ["LOAD", "tmp:3:8", ["const:1b1:8", "tmp:2:8"]]
- 00728aec bytes 092040a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c385812c261b26716fd1cf86258388f9"></a>

### [`0072b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md) → [`0072d684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d684.md) FUN_0072d684

採用 · 移動量 `+0x212c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00791d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md) · 呼出先 3件 [`0072b470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b470.md) [`0081df84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081df84.md) [`0081e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e310.md)
- 新版 呼出元 1件 [`00793fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00793/00793fa8.md) · 呼出先 3件 [`0072d59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d59c.md) [`00820654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/00820654.md) [`008209e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00820/008209e0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 12.50% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0072b574"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "0072d6a0"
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
      "unmatched:0072b574",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0072b470"
      ]
    ],
    [
      "unmatched:0072b5a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0081e310"
      ]
    ]
  ],
  "added": [
    [
      "0072d6a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0072d59c"
      ]
    ],
    [
      "0072d6cc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008209e0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0072b574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md#insn-0072b574) · [`0072b578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md#insn-0072b578)
- 新版 [`0072d6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d684.md#insn-0072d6a0) · [`0072d6a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d684.md#insn-0072d6a4)

~~~diff
- 0072b574 ["INT_ADD", "register:40f0:8", ["const:72b574:8", "const:4:8"]]
- 0072b574 ["CALL", null, ["ram:72b470:8"]]
- 0072b574 bytes bfffff97
+ 0072d6a0 ["INT_ADD", "register:40f0:8", ["const:72d6a0:8", "const:4:8"]]
+ 0072d6a0 ["CALL", null, ["ram:72d59c:8"]]
+ 0072d6a0 bytes bfffff97
- 0072b578 ["INT_RIGHT", "tmp:0:4", ["register:4000:4", "const:0:4"]]
- 0072b578 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 0072b578 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 0072b578 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
+ 0072d6a4 ["INT_RIGHT", "tmp:0:4", ["register:4000:4", "const:0:4"]]
+ 0072d6a4 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 0072d6a4 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 0072d6a4 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 0072b578 bytes 60010036
+ 0072d6a4 bytes 60010036
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2ace88a1843259b761ff03aaae3d473"></a>

### [`0072f0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f0e8.md) → [`00731204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731204.md) FUN_00731204

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 44.44% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0072f0fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00731218"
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
      "unmatched:0072f0fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073124c"
      ]
    ]
  ],
  "added": [
    [
      "00731218",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073124c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0072f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f0e8.md#insn-0072f0fc) · [`0072f104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f0e8.md#insn-0072f104)
- 新版 [`00731218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731204.md#insn-00731218) · [`00731220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731204.md#insn-00731220)

~~~diff
- 0072f0fc ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 0072f0fc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 0072f0fc bytes b30100b4
+ 00731218 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 00731218 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00731218 bytes b30100b4
- 0072f104 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 0072f104 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00731220 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00731220 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 0072f104 bytes 600000b4
+ 00731220 bytes 600000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d5faed9b867d3bd4362508bb073675b"></a>

### [`0072f4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f4a4.md) → [`007315c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/007315c0.md) FUN_007315c0

採用 · 移動量 `+0x211c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00abe580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abe/00abe580.md)
- 新版 呼出元 1件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) · 呼出先 3件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00ac18bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac1/00ac18bc.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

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
      "site": "0072f4ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0072f514"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00731608"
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
      "unmatched:0072f4dc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "unmatched:0072f4ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00731668"
      ]
    ],
    [
      "unmatched:0072f514",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0072f4dc"
      ]
    ]
  ],
  "added": [
    [
      "007315f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "00731608",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00731668"
      ]
    ],
    [
      "00731630",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007315f8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0072f4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f4a4.md#insn-0072f4dc) · [`0072f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f4a4.md#insn-0072f4ec) · [`0072f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f4a4.md#insn-0072f514)

~~~diff
- 0072f4dc ["INT_ADD", "register:40f0:8", ["const:72f4dc:8", "const:4:8"]]
- 0072f4dc ["CALL", null, ["callee:00854db4:8"]]
- 0072f4dc bytes 5e8c0494
- 0072f4ec ["CBRANCH", null, ["local:b10:8", "register:102:1"]]
- 0072f4ec bytes 02030054
- 0072f514 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 0072f514 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 0072f514 bytes 43feff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90c801073b4b75d3a7e78b5754290548"></a>

### [`0073173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/0073173c.md) → [`00733858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733858.md) FUN_00733858

採用 · 移動量 `+0x211c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 4件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00731ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731ef8.md) [`00731f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f0c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 4件 [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00734014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734014.md) [`00734028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734028.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 42.86% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007317b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007338d4"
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
      "unmatched:007317b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073392c"
      ]
    ]
  ],
  "added": [
    [
      "007338d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073392c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007317b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/0073173c.md#insn-007317b8) · [`00731750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/0073173c.md#insn-00731750)
- 新版 [`007338d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733858.md#insn-007338d4)

~~~diff
- 007317b8 ["CBRANCH", null, ["local:b9:8", "register:102:1"]]
- 007317b8 bytes c2020054
+ 007338d4 ["CBRANCH", null, ["local:b13:8", "register:102:1"]]
+ 007338d4 bytes c2020054
- 00731750 ["COPY", "tmp:0:8", ["const:10:8"]]
- 00731750 ["INT_CARRY", "register:105:1", ["register:8:8", "tmp:0:8"]]
- 00731750 ["INT_SCARRY", "register:106:1", ["register:8:8", "tmp:0:8"]]
- 00731750 ["INT_ADD", "tmp:1:8", ["register:8:8", "tmp:0:8"]]
- 00731750 bytes fd430091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51a3503d928a01ac70b095936236f71f"></a>

### [`00731820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731820.md) → [`0073393c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/0073393c.md) FUN_0073393c

採用 · 移動量 `+0x211c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b3f44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f44c.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00abe580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abe/00abe580.md)
- 新版 呼出元 1件 [`00b42d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b42/00b42d88.md) · 呼出先 3件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00ac18bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac1/00ac18bc.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.06% / 新版 76.06%

CFGの説明率　旧版 60.71% / 新版 62.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731824"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00731820",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00731824",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00731828",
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
      "0073393c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00733940",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00733944",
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

- 旧版 [`00731820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731820.md#insn-00731820) · [`00731824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731820.md#insn-00731824) · [`00731828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731820.md#insn-00731828)

~~~diff
- 00731820 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00731820 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00731820 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00731820 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00731820 bytes fd7bbca9
- 00731824 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00731824 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00731824 bytes f70b00f9
- 00731828 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00731828 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00731828 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00731828 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00731828 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c49bf90b99bfca19f806409f5d832811"></a>

### [`00731f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f0c.md) → [`00734028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734028.md) FUN_00734028

採用 · 移動量 `+0x211c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`0072ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072ccc0.md) [`0072cd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072cd28.md) [`0072f5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f5ec.md) [`0072ff1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072ff1c.md) [`00730788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00730/00730788.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 7件 [`0072eddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072eddc.md) [`0072ee44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072ee44.md) [`00731708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731708.md) [`00732038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00732/00732038.md) [`007328a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00732/007328a4.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731f0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731f0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00734028"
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
      "unmatched:00731f0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00731f18",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00731f1c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00444ed0"
      ]
    ]
  ],
  "added": [
    [
      "00734028",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00734034",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "00734038",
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

- 旧版 [`00731f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f0c.md#insn-00731f0c) · [`00731f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f0c.md#insn-00731f1c)
- 新版 [`00734028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734028.md#insn-00734028)

~~~diff
- 00731f0c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00731f0c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00731f0c ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00731f0c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00731f0c bytes fd7bbfa9
- 00731f1c ["INT_ADD", "register:40f0:8", ["const:731f1c:8", "const:4:8"]]
- 00731f1c ["CALL", null, ["callee:00444ed0:8"]]
- 00731f1c bytes 6143f497
+ 00734028 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00734028 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00734028 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 00734028 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00734028 bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e91ad34f6c074ea0d39a3f252ddf68a3"></a>

### [`00731f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f20.md) → [`0073403c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/0073403c.md) FUN_0073403c

採用 · 移動量 `+0x211c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00730788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00730/00730788.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 1件 [`007328a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00732/007328a4.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731f20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00731f20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0073403c"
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
      "unmatched:00731f20",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00731f2c",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00731f30",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00444ed0"
      ]
    ]
  ],
  "added": [
    [
      "0073403c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00734048",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "0073404c",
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

- 旧版 [`00731f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f20.md#insn-00731f20) · [`00731f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f20.md#insn-00731f30)
- 新版 [`0073403c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/0073403c.md#insn-0073403c)

~~~diff
- 00731f20 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00731f20 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00731f20 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00731f20 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00731f20 bytes fd7bbfa9
- 00731f30 ["INT_ADD", "register:40f0:8", ["const:731f30:8", "const:4:8"]]
- 00731f30 ["CALL", null, ["callee:00444ed0:8"]]
- 00731f30 bytes 5c43f497
+ 0073403c ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 0073403c ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 0073403c ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 0073403c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 0073403c bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf582de69ca5f3dbd7b26a0fd6d6a6c7"></a>

### [`007322d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/007322d8.md) → [`007343f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/007343f4.md) FUN_007343f4

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00936a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md) · 呼出先 4件 [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`00accd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd40.md) [`00acd200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd200.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`0093a6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a6d8.md) · 呼出先 4件 [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`00ad00a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00a0.md) [`00ad0560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0560.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 62.86% / 新版 62.86%

CFGの説明率　旧版 20.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007322d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007322d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007322dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007322d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007322dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007322e0",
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
      "007343f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007343f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007343fc",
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

- 旧版 [`007322d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/007322d8.md#insn-007322d8) · [`007322dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/007322d8.md#insn-007322dc) · [`007322e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/007322d8.md#insn-007322e0)

~~~diff
- 007322d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007322d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007322d8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 007322d8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007322d8 bytes fd7bbda9
- 007322dc ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 007322dc ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007322dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 007322dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007322dc bytes f65701a9
- 007322e0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007322e0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007322e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007322e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007322e0 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a76098368f56974b380f8a10077e9589"></a>

### [`00732380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732380.md) → [`0073449c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/0073449c.md) FUN_0073449c

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00accd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd70.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00ad00d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00d0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 60.87% / 新版 60.87%

CFGの説明率　旧版 12.50% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00732380"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00732380"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00732384"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00732380",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00732384",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0073239c",
      "DATA",
      [
        "storage",
        "00c78d60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0073449c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007344a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007344b8",
      "DATA",
      [
        "storage",
        "00c7c680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00732380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732380.md#insn-00732380) · [`00732384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732380.md#insn-00732384) · [`0073239c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732380.md#insn-0073239c)

~~~diff
- 00732380 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00732380 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00732380 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00732380 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00732380 bytes fd7bbea9
- 00732384 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00732384 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00732384 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00732384 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00732384 bytes f44f01a9
- 0073239c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0073239c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0073239c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e37a5f617eaf89a808fe6bd4cdde5ae2"></a>

### [`00735490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735490.md) → [`007375a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00737/007375a8.md) FUN_007375a8

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 2件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 73.33% / 新版 73.33%

CFGの説明率　旧版 33.33% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00735490"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00735490"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00735494"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00735490",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00735494",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00735498",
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
      "007375a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007375ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007375b0",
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

- 旧版 [`00735490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735490.md#insn-00735490) · [`00735494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735490.md#insn-00735494) · [`00735498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735490.md#insn-00735498)

~~~diff
- 00735490 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00735490 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00735490 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00735490 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00735490 bytes fd7bbda9
- 00735494 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00735494 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00735494 bytes f50b00f9
- 00735498 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00735498 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00735498 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00735498 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00735498 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-162541dfb283279484cc187696b9db5a"></a>

### [`00735ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735ac4.md) → [`00737bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00737/00737bdc.md) FUN_00737bdc

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`007347dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/007347dc.md) [`00736b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736b18.md) [`00737030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737030.md) · 呼出先 5件 [`00a36f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36f48.md) [`00a38414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a38/00a38414.md) [`00a38c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a38/00a38c2c.md) [`00a39f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39f6c.md) [`00a39f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39f88.md)
- 新版 呼出元 3件 [`007368f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007368f4.md) [`00738c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00738/00738c30.md) [`00739148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00739/00739148.md) · 呼出先 5件 [`00a3a0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3a/00a3a0f4.md) [`00a3b5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3b/00a3b5c0.md) [`00a3bdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3b/00a3bdd4.md) [`00a3d114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d114.md) [`00a3d130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d130.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 36.36% / 新版 26.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00735b24"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00737c3c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00735b30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00735b24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00737c10"
      ]
    ],
    [
      "unmatched:00735b30",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a38414"
      ]
    ]
  ],
  "added": [
    [
      "00737c3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00737c10"
      ]
    ],
    [
      "00737c48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a3b5c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00735b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735ac4.md#insn-00735b24) · [`00735b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735ac4.md#insn-00735b30)
- 新版 [`00737c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00737/00737bdc.md#insn-00737c3c)

~~~diff
- 00735b24 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00735b24 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00735b24 bytes a1feff54
- 00735b30 ["INT_ADD", "register:40f0:8", ["const:735b30:8", "const:4:8"]]
- 00735b30 ["CALL", null, ["ram:a38414:8"]]
- 00735b30 bytes 390a0c94
+ 00737c3c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00737c3c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00737c3c bytes a1feff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73efcfba5360318470d160a8743fe8a1"></a>

### [`00736360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736360.md) → [`00738478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00738/00738478.md) FUN_00738478

採用 · 移動量 `+0x2118` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 4件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00733b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/00733b1c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 4件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00735c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/00735c34.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 20.00% / 新版 17.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00736380"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007363ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00738498"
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
      "unmatched:00736380",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00738530"
      ]
    ],
    [
      "unmatched:007363ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00738530"
      ]
    ],
    [
      "unmatched:007363fc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ],
  "added": [
    [
      "00738498",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00738530"
      ]
    ],
    [
      "007384c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00738530"
      ]
    ],
    [
      "00738514",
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

- 旧版 [`00736380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736360.md#insn-00736380) · [`007363ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736360.md#insn-007363ac) · [`007363fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736360.md#insn-007363fc)

~~~diff
- 00736380 ["CBRANCH", null, ["local:b9:8", "register:101:1"]]
- 00736380 bytes c0040054
- 007363ac ["CBRANCH", null, ["local:b9:8", "register:102:1"]]
- 007363ac bytes 62030054
- 007363fc ["INT_ADD", "register:40f0:8", ["const:7363fc:8", "const:4:8"]]
- 007363fc ["CALL", null, ["ram:48d068:8"]]
- 007363fc bytes 1b5bf597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79fc24b57a77b01ed50f5d327a7c3cd1"></a>

### [`00737b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737b28.md) → [`00739c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00739/00739c40.md) FUN_00739c40

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 55.00% / 新版 57.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00737b38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00737b3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00737b3c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00737b38",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00737b3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00737b40",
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
      "00739c50",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00739c54",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00739c58",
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

- 旧版 [`00737b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737b28.md#insn-00737b38) · [`00737b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737b28.md#insn-00737b3c) · [`00737b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737b28.md#insn-00737b40)

~~~diff
- 00737b38 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00737b38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00737b38 bytes f70b00f9
- 00737b3c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00737b3c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00737b3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00737b3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00737b3c bytes f65702a9
- 00737b40 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00737b40 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00737b40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00737b40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00737b40 bytes f44f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8711e7c19d945c132132b81ee9f743e6"></a>

### [`00737f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737f78.md) → [`0073a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a090.md) FUN_0073a090

採用 · 移動量 `+0x2118` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00734278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734278.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 5件 [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) [`00734484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734484.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00736390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/00736390.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 5件 [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) [`0073659c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/0073659c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 82.46% / 新版 82.46%

CFGの説明率　旧版 47.62% / 新版 47.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00737fb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00737fc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00737ff0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00737fb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a10c"
      ]
    ],
    [
      "unmatched:00737fc0",
      "READ",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00737fc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a19c"
      ]
    ]
  ],
  "added": [
    [
      "0073a0cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a10c"
      ]
    ],
    [
      "0073a0d8",
      "READ",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "0073a0e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a19c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00737fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737f78.md#insn-00737fb4) · [`00737fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737f78.md#insn-00737fc8) · [`00737ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737f78.md#insn-00737ff0)

~~~diff
- 00737fb4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00737fb4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00737fb4 bytes 01020054
- 00737fc8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00737fc8 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00737fc8 bytes e1050054
- 00737ff0 ["CBRANCH", null, ["local:b1:8", "register:101:1"]]
- 00737ff0 bytes 40feff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e7c98b7ddbb1ea5bb171d9ca316c832"></a>

### [`00738174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738174.md) → [`0073a28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a28c.md) FUN_0073a28c

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.67% / 新版 90.67%

CFGの説明率　旧版 44.44% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007381c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00738200"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00738210"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007381c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a2ec"
      ]
    ],
    [
      "unmatched:00738200",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a32c"
      ]
    ],
    [
      "unmatched:00738204",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a350"
      ]
    ]
  ],
  "added": [
    [
      "0073a2d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a2ec"
      ]
    ],
    [
      "0073a318",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a32c"
      ]
    ],
    [
      "0073a31c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a350"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007381c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738174.md#insn-007381c0) · [`00738200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738174.md#insn-00738200) · [`00738210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738174.md#insn-00738210)

~~~diff
- 007381c0 ["INT_EQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 007381c0 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 007381c0 bytes aa0000b4
- 00738200 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00738200 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00738200 bytes a90000b5
- 00738210 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00738210 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00738210 bytes 490100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a266e600b2c35d7d4ef002d6fc8db93c"></a>

### [`00738788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738788.md) → [`0073a8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a8a0.md) FUN_0073a8a0

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 2件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 2件 [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007387bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0073a8d4"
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
      "unmatched:007387bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a8f4"
      ]
    ]
  ],
  "added": [
    [
      "0073a8d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073a8f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007387bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738788.md#insn-007387bc) · [`007387ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738788.md#insn-007387ac)
- 新版 [`0073a8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a8a0.md#insn-0073a8d4) · [`0073a8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a8a0.md#insn-0073a8c4)

~~~diff
- 007387bc ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007387bc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 007387bc bytes 01010054
+ 0073a8d4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0073a8d4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 0073a8d4 bytes 01010054
- 007387ac ["INT_ADD", "register:40f0:8", ["const:7387ac:8", "const:4:8"]]
- 007387ac ["CALL", null, ["callee:004833c8:8"]]
+ 0073a8c4 ["INT_ADD", "register:40f0:8", ["const:73a8c4:8", "const:4:8"]]
+ 0073a8c4 ["CALL", null, ["callee:004833c8:8"]]
- 007387ac bytes 7b22f597
+ 0073a8c4 bytes c122f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c45c2d3109f033834038e4ae82ab21e"></a>

### [`00738828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738828.md) → [`0073a940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a940.md) FUN_0073a940

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 68.18% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0073883c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0073883c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0073a954"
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
      "unmatched:0073883c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007388b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073aa68"
      ]
    ]
  ],
  "added": [
    [
      "0073a954",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0073a9c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073aa68"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0073883c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738828.md#insn-0073883c) · [`007388b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738828.md#insn-007388b0)
- 新版 [`0073a954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a940.md#insn-0073a954)

~~~diff
- 0073883c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0073883c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0073883c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 0073883c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0073883c bytes f65705a9
- 007388b0 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
- 007388b0 bytes 00050054
+ 0073a954 ["COPY", "tmp:0:8", ["register:40b0:8"]]
+ 0073a954 ["COPY", "tmp:1:8", ["register:40a8:8"]]
+ 0073a954 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
+ 0073a954 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 0073a954 bytes f65705a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84cf134b94206c13d90ce0bbab892ff9"></a>

### [`00739784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739784.md) → [`0073b89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b89c.md) FUN_0073b89c

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00739758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739758.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`0073b870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b870.md) · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 56.52% / 新版 65.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00739784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00739784"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00739788"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00739784",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00739788",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0073978c",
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
      "0073b89c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0073b8a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0073b8a4",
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

- 旧版 [`00739784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739784.md#insn-00739784) · [`00739788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739784.md#insn-00739788) · [`0073978c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739784.md#insn-0073978c)

~~~diff
- 00739784 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00739784 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00739784 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00739784 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00739784 bytes fd7bbca9
- 00739788 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00739788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00739788 bytes f70b00f9
- 0073978c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0073978c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0073978c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0073978c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0073978c bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b705a33936a5a177d6eda348c01e210"></a>

### [`0073a298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a298.md) → [`0073c3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c3b0.md) FUN_0073c3b0

採用 · 移動量 `+0x2118` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00733b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/00733b1c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 4件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00735c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/00735c34.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 36.36% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0073a2e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0073c3fc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0073a318"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0073a2e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c450"
      ]
    ],
    [
      "unmatched:0073a318",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ],
  "added": [
    [
      "0073c3fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c450"
      ]
    ],
    [
      "0073c430",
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

- 旧版 [`0073a2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a298.md#insn-0073a2e4) · [`0073a318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a298.md#insn-0073a318)
- 新版 [`0073c3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c3b0.md#insn-0073c3fc)

~~~diff
- 0073a2e4 ["CBRANCH", null, ["local:b7:8", "register:102:1"]]
- 0073a2e4 bytes a2020054
- 0073a318 ["INT_ADD", "register:40f0:8", ["const:73a318:8", "const:4:8"]]
- 0073a318 ["CALL", null, ["ram:48d068:8"]]
- 0073a318 bytes 544bf597
+ 0073c3fc ["CBRANCH", null, ["local:b6:8", "register:102:1"]]
+ 0073c3fc bytes a2020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08827a8a910ad32c9a0d775d52b4364a"></a>

### [`0073a47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a47c.md) → [`0073c594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c594.md) FUN_0073c594

採用 · 移動量 `+0x2118` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0073a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a350.md) · 呼出先 2件 [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0073c468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c468.md) · 呼出先 2件 [`0063b904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b904.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.83% / 新版 83.83%

CFGの説明率　旧版 36.73% / 新版 34.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 9件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0073a4b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0073a6b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0073c5c8"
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
      "unmatched:0073a4b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:0073a4b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c63c"
      ]
    ],
    [
      "unmatched:0073a530",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c6b0"
      ]
    ]
  ],
  "added": [
    [
      "0073c5c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "0073c5cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c63c"
      ]
    ],
    [
      "0073c648",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0073c6b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0073a4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a47c.md#insn-0073a4b0) · [`0073a4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a47c.md#insn-0073a4b4) · [`0073a530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a47c.md#insn-0073a530)

~~~diff
- 0073a4b0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 0073a4b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4010:8"]]
- 0073a4b0 bytes e20700f9
- 0073a4b4 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 0073a4b4 bytes 80030054
- 0073a530 ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
- 0073a530 bytes 40030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d453269a82bf4abf3819da5f0d2d32e8"></a>

### [`0073f180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073f/0073f180.md) → [`00741294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00741/00741294.md) FUN_00741294

採用 · 移動量 `+0x2114` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0073dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073d/0073dbb8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`0073fccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073f/0073fccc.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 70.00% / 新版 77.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0073f21c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00741330"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0073f21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073f/0073f180.md#insn-0073f21c) · [`0073f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073f/0073f180.md#insn-0073f1a4)
- 新版 [`00741330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00741/00741294.md#insn-00741330) · [`007412b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00741/00741294.md#insn-007412b8)

~~~diff
- 0073f21c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:28:8"]]
- 0073f21c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0073f21c bytes 881600f9
+ 00741330 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:28:8"]]
+ 00741330 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00741330 bytes 881600f9
- 0073f1a4 ["INT_ADD", "register:40f0:8", ["const:73f1a4:8", "const:4:8"]]
- 0073f1a4 ["CALL", null, ["callee:00c5cc30:8"]]
+ 007412b8 ["INT_ADD", "register:40f0:8", ["const:7412b8:8", "const:4:8"]]
+ 007412b8 ["CALL", null, ["callee:00c5cc30:8"]]
- 0073f1a4 bytes 5b681494
+ 007412b8 bytes 5e6e1494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6742e85f09bac2bc06a3a3d2fb9e3a47"></a>

### [`007419c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/007419c8.md) → [`00743adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/00743adc.md) FUN_00743adc

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007419d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007419d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00743ae8"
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
      "unmatched:007419d4",
      "DATA",
      [
        "storage",
        "00c78ed0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00743ae8",
      "DATA",
      [
        "storage",
        "00c7c7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007419d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/007419c8.md#insn-007419d4) · [`007419d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/007419c8.md#insn-007419d8)
- 新版 [`00743ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/00743adc.md#insn-00743ae8)

~~~diff
- 007419d4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007419d4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 007419d4 ["COPY", "tmp:2:8", ["register:4008:8"]]
- 007419d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007419d4 bytes 292000a9
- 007419d8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 007419d8 ["RETURN", null, ["register:0:8"]]
- 007419d8 bytes c0035fd6
+ 00743ae8 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00743ae8 ["COPY", "tmp:1:8", ["register:4040:8"]]
+ 00743ae8 ["COPY", "tmp:2:8", ["register:4008:8"]]
+ 00743ae8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00743ae8 bytes 292000a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9705977897215b0ccf0bfe168c1cf8aa"></a>

### [`00744270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/00744270.md) → [`00746384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/00746384.md) FUN_00746384

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007fba8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md) [`007fcf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`007fe10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe10c.md) [`007ff584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0074431c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00746430"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0074431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/00744270.md#insn-0074431c) · [`007442c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/00744270.md#insn-007442c0)
- 新版 [`00746430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/00746384.md#insn-00746430) · [`007463d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/00746384.md#insn-007463d4)

~~~diff
- 0074431c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:500:8"]]
- 0074431c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0074431c bytes 888202f9
+ 00746430 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:500:8"]]
+ 00746430 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00746430 bytes 888202f9
- 007442c0 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 007442c0 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
+ 007463d4 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 007463d4 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 007442c0 bytes 0a030054
+ 007463d4 bytes 0a030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf18036bbceb80264e950337991857bc"></a>

### [`00747c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c78.md) → [`00749d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d8c.md) FUN_00749d8c

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00743a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00743/00743a04.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00745b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00745/00745b18.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00747c78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00747c78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00749d8c"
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
      "unmatched:00747c78",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00747c84",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00747c88",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ],
  "added": [
    [
      "00749d8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00749d98",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "00749d9c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00747c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c78.md#insn-00747c78) · [`00747c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c78.md#insn-00747c88)
- 新版 [`00749d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d8c.md#insn-00749d8c)

~~~diff
- 00747c78 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00747c78 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00747c78 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00747c78 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00747c78 bytes fd7bbfa9
- 00747c88 ["INT_ADD", "register:40f0:8", ["const:747c88:8", "const:4:8"]]
- 00747c88 ["CALL", null, ["callee:0043dd18:8"]]
- 00747c88 bytes 98cff397
+ 00749d8c ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00749d8c ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00749d8c ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 00749d8c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00749d8c bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-266c2b396f5366a42ed33113b5e48591"></a>

### [`00747c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c8c.md) → [`00749da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749da0.md) FUN_00749da0

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 57.14% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00747ca4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00749db8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00747ca8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00747ca4",
      "DATA",
      [
        "storage",
        "00c79060",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00747ca8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00749dcc"
      ]
    ]
  ],
  "added": [
    [
      "00749db8",
      "DATA",
      [
        "storage",
        "00c7c980",
        null,
        "undefined *"
      ]
    ],
    [
      "00749dbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00749dcc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00747ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c8c.md#insn-00747ca4) · [`00747ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c8c.md#insn-00747ca8)
- 新版 [`00749db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749da0.md#insn-00749db8)

~~~diff
- 00747ca4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00747ca4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00747ca4 bytes 0a0100f9
- 00747ca8 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00747ca8 bytes 80000054
+ 00749db8 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00749db8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 00749db8 bytes 0a0100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce8dee4151a85cb0d17c76745422be61"></a>

### [`00748160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748160.md) → [`0074a274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a274.md) FUN_0074a274

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 30.00% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00748184"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074a298"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00748188"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00748184",
      "DATA",
      [
        "storage",
        "00c790f0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00748188",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a2ac"
      ]
    ]
  ],
  "added": [
    [
      "0074a298",
      "DATA",
      [
        "storage",
        "00c7ca10",
        null,
        "undefined *"
      ]
    ],
    [
      "0074a29c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a2ac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00748184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748160.md#insn-00748184) · [`00748188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748160.md#insn-00748188)
- 新版 [`0074a298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a274.md#insn-0074a298)

~~~diff
- 00748184 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00748184 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00748184 bytes 680200f9
- 00748188 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00748188 bytes 80000054
+ 0074a298 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 0074a298 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0074a298 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e543fa11a999a3b62b82328c946c34e6"></a>

### [`007481bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007481bc.md) → [`0074a2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a2d0.md) FUN_0074a2d0

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.21% / 新版 86.21%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007481e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074a2fc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007481ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007481e8",
      "DATA",
      [
        "storage",
        "00c790f0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007481ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a31c"
      ]
    ]
  ],
  "added": [
    [
      "0074a2fc",
      "DATA",
      [
        "storage",
        "00c7ca10",
        null,
        "undefined *"
      ]
    ],
    [
      "0074a300",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a31c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007481e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007481bc.md#insn-007481e8) · [`007481ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007481bc.md#insn-007481ec)
- 新版 [`0074a2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a2d0.md#insn-0074a2fc)

~~~diff
- 007481e8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007481e8 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 007481e8 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 007481e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007481e8 bytes 280401f8
- 007481ec ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 007481ec ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 007481ec bytes e00000b4
+ 0074a2fc ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 0074a2fc ["COPY", "tmp:1:8", ["register:4008:8"]]
+ 0074a2fc ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
+ 0074a2fc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 0074a2fc bytes 280401f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee7666076d51cf21d614edeea7dc12af"></a>

### [`00748340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748340.md) → [`0074a454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a454.md) FUN_0074a454

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 79.31% / 新版 79.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00748388"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0074a49c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00748378"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00748380",
      "READ",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00748388",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a4c4"
      ]
    ],
    [
      "unmatched:00748378",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0074a494",
      "READ",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "0074a49c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a4c4"
      ]
    ],
    [
      "0074a48c",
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

- 旧版 [`00748378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748340.md#insn-00748378) · [`00748388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748340.md#insn-00748388)
- 新版 [`0074a48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a454.md#insn-0074a48c)

~~~diff
- 00748378 ["COPY", "register:0:8", ["register:4040:8"]]
- 00748378 ["INT_ADD", "register:40f0:8", ["const:748378:8", "const:4:8"]]
- 00748378 ["CALLIND", null, ["register:0:8"]]
- 00748378 bytes 00013fd6
- 00748388 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00748388 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00748388 bytes 41010054
+ 0074a48c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074a48c ["INT_ADD", "register:40f0:8", ["const:74a48c:8", "const:4:8"]]
+ 0074a48c ["CALLIND", null, ["register:0:8"]]
+ 0074a48c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd7c332ae2fa906d37df722a6169ecaa"></a>

### [`007483dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007483dc.md) → [`0074a4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a4f0.md) FUN_0074a4f0

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 57.14% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007483f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074a508"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007483f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007483f4",
      "DATA",
      [
        "storage",
        "00c79170",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007483f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a51c"
      ]
    ]
  ],
  "added": [
    [
      "0074a508",
      "DATA",
      [
        "storage",
        "00c7ca90",
        null,
        "undefined *"
      ]
    ],
    [
      "0074a50c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a51c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007483f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007483dc.md#insn-007483f4) · [`007483f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007483dc.md#insn-007483f8)
- 新版 [`0074a508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a4f0.md#insn-0074a508)

~~~diff
- 007483f4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007483f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 007483f4 bytes 0a0100f9
- 007483f8 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 007483f8 bytes 80000054
+ 0074a508 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 0074a508 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 0074a508 bytes 0a0100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e2e22560c86121df326fb3cdb79ce97"></a>

### [`00748420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748420.md) → [`0074a534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a534.md) FUN_0074a534

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00748444"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074a558"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00748448"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00748444",
      "DATA",
      [
        "storage",
        "00c79170",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00748448",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a56c"
      ]
    ]
  ],
  "added": [
    [
      "0074a558",
      "DATA",
      [
        "storage",
        "00c7ca90",
        null,
        "undefined *"
      ]
    ],
    [
      "0074a55c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074a56c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00748444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748420.md#insn-00748444) · [`00748448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748420.md#insn-00748448)
- 新版 [`0074a558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a534.md#insn-0074a558)

~~~diff
- 00748444 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00748444 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00748444 bytes 680200f9
- 00748448 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00748448 bytes 80000054
+ 0074a558 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 0074a558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0074a558 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f47309653d5ff17623aec75d124a4f1"></a>

### [`00749bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749bfc.md) → [`0074bd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074bd10.md) FUN_0074bd10

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 82.61% / 新版 82.61%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00749c20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074bd34"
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
      "unmatched:00749c20",
      "DATA",
      [
        "storage",
        "00c79470",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0074bd34",
      "DATA",
      [
        "storage",
        "00c7cd90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00749c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749bfc.md#insn-00749c20) · [`00749c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749bfc.md#insn-00749c10)
- 新版 [`0074bd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074bd10.md#insn-0074bd34) · [`0074bd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074bd10.md#insn-0074bd24)

~~~diff
- 00749c20 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00749c20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00749c20 bytes 680200f9
+ 0074bd34 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 0074bd34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0074bd34 bytes 680200f9
- 00749c10 ["COPY", "register:4040:8", ["const:c79000:8"]]
+ 0074bd24 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 00749c10 bytes 88290090
+ 0074bd24 bytes 882900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-175bdf9195c8a9334054589af7584f93"></a>

### [`00749d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749d98.md) → [`0074beac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074beac.md) FUN_0074beac

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00747100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747100.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00749214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749214.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 37.50% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00749db4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0074bec8"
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
      "unmatched:00749db4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074bed8"
      ]
    ]
  ],
  "added": [
    [
      "0074bec8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074bed8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00749db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749d98.md#insn-00749db4) · [`00749db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749d98.md#insn-00749db8)
- 新版 [`0074bec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074beac.md#insn-0074bec8) · [`0074becc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074beac.md#insn-0074becc)

~~~diff
- 00749db4 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00749db4 bytes 80000054
+ 0074bec8 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
+ 0074bec8 bytes 80000054
- 00749db8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00749db8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 0074becc ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 0074becc ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00749db8 bytes 000100b4
+ 0074becc bytes 000100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d15e44f65a167fb76428fb354dca9832"></a>

### [`0074a7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a7bc.md) → [`0074c8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074c8d0.md) FUN_0074c8d0

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 33.33% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0074a7d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0074c8e8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0074a7d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0074a7d4",
      "DATA",
      [
        "storage",
        "00c794f0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0074a7d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074c8fc"
      ]
    ]
  ],
  "added": [
    [
      "0074c8e8",
      "DATA",
      [
        "storage",
        "00c7ce10",
        null,
        "undefined *"
      ]
    ],
    [
      "0074c8ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074c8fc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0074a7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a7bc.md#insn-0074a7d4) · [`0074a7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a7bc.md#insn-0074a7d8)
- 新版 [`0074c8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074c8d0.md#insn-0074c8e8)

~~~diff
- 0074a7d4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0074a7d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 0074a7d4 bytes 0a0100f9
- 0074a7d8 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 0074a7d8 bytes 80000054
+ 0074c8e8 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 0074c8e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 0074c8e8 bytes 0a0100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fa3e921a9bc5e140fc22ff3d0de6944"></a>

### [`0074a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a800.md) → [`0074c914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074c914.md) FUN_0074c914

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 31.25% / 新版 31.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0074c938",
      "DATA",
      [
        "storage",
        "00c794f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0074c938",
      "DATA",
      [
        "storage",
        "00c7ce10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0074a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a800.md#insn-0074a814) · [`0074a818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a800.md#insn-0074a818) · [`0074a81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a800.md#insn-0074a81c)
- 新版 [`0074c928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074c914.md#insn-0074c928)

~~~diff
- 0074a814 ["COPY", "register:4040:8", ["const:c79000:8"]]
+ 0074c928 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 0074a814 bytes 682900f0
+ 0074c928 bytes 88290090
- 0074a818 ["COPY", "tmp:0:8", ["const:4f0:8"]]
- 0074a818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0074a818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0074a818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0074a818 bytes 08c11391
- 0074a81c ["COPY", "tmp:0:8", ["const:10:8"]]
- 0074a81c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0074a81c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0074a81c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0074a81c bytes 69420091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f5a85f8adff5b0e663a94ac27be8e8b"></a>

### [`0074b1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074b/0074b1ac.md) → [`0074d2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074d/0074d2c0.md) FUN_0074d2c0

採用 · 移動量 `+0x2114` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006f8e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8e1c.md) · 呼出先 4件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`006faee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fa/006faee4.md) · 呼出先 4件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 87.63% / 新版 87.63%

CFGの説明率　旧版 44.93% / 新版 45.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0074b1fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0074b2b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0074b2d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0074b1fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d340"
      ]
    ],
    [
      "unmatched:0074b228",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d3b8"
      ]
    ],
    [
      "unmatched:0074b2b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d698"
      ]
    ]
  ],
  "added": [
    [
      "0074d310",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d340"
      ]
    ],
    [
      "0074d33c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d3b8"
      ]
    ],
    [
      "0074d3cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0074d698"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0074b1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074b/0074b1ac.md#insn-0074b1fc) · [`0074b2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074b/0074b1ac.md#insn-0074b2b8) · [`0074b2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074b/0074b1ac.md#insn-0074b2bc)

~~~diff
- 0074b1fc ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 0074b1fc bytes 80010054
- 0074b2b8 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 0074b2b8 ["CBRANCH", null, ["local:b45:8", "tmp:0:1"]]
- 0074b2b8 bytes 6b160054
- 0074b2bc ["INT_ADD", "register:40f0:8", ["const:74b2bc:8", "const:4:8"]]
- 0074b2bc ["CALL", null, ["callee:00854db4:8"]]
- 0074b2bc bytes e61c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d89cabd472a32cc5c334b6a96049d8b4"></a>

### [`007587f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007587f8.md) → [`0075a8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075a/0075a8e4.md) FUN_0075a8e4

採用 · 移動量 `+0x20ec` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`007bcf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcf18.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`007bfdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007bf/007bfdb8.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 64.71% / 新版 68.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00758888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00758888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0075888c"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00758888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007587f8.md#insn-00758888) · [`0075888c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007587f8.md#insn-0075888c) · [`00758890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007587f8.md#insn-00758890)

~~~diff
- 00758888 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e0:8"]]
- 00758888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00758888 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00758888 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00758888 bytes 000107ad
- 0075888c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0075888c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0075888c ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 0075888c ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 0075888c bytes 000108ad
- 00758890 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:120:8"]]
- 00758890 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00758890 bytes 0049803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a17e01b9fcc8c965f3496f2e6aefd964"></a>

### [`00767250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md) → [`007692fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/007692fc.md) FUN_007692fc

採用 · 移動量 `+0x20ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0076a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a118.md) · 呼出先 8件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md) [`0055109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055109c.md) [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 3件 [`00768748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768748.md) [`00769634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/00769634.md) [`0076c1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c1c4.md) · 呼出先 8件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`005531c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c8.md) [`005532cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532cc.md) [`0059a45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a45c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 66.67% / 新版 61.54%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00767370"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0076941c"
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
      "unmatched:00767370",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00769498"
      ]
    ]
  ],
  "added": [
    [
      "0076941c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00769498"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00767370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md#insn-00767370) · [`00767274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md#insn-00767274)
- 新版 [`0076941c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/007692fc.md#insn-0076941c) · [`00769320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/007692fc.md#insn-00769320)

~~~diff
- 00767370 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00767370 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00767370 bytes e1030054
+ 0076941c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0076941c ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
+ 0076941c bytes e1030054
- 00767274 ["INT_ADD", "register:40f0:8", ["const:767274:8", "const:4:8"]]
- 00767274 ["CALL", null, ["callee:005531c8:8"]]
+ 00769320 ["INT_ADD", "register:40f0:8", ["const:769320:8", "const:4:8"]]
+ 00769320 ["CALL", null, ["callee:005531c8:8"]]
- 00767274 bytes 49a7f797
+ 00769320 bytes aaa7f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdd017cee1d59cac707b8572553df334"></a>

### [`00769b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769b60.md) → [`0076bc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076bc0c.md) FUN_0076bc0c

採用 · 移動量 `+0x20ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.85% / 新版 84.85%

CFGの説明率　旧版 57.14% / 新版 53.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00769b60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00769b60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00769b64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00769b60",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00769b64",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00769b68",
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
      "0076bc0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0076bc10",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0076bc14",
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

- 旧版 [`00769b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769b60.md#insn-00769b60) · [`00769b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769b60.md#insn-00769b64) · [`00769b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769b60.md#insn-00769b68)

~~~diff
- 00769b60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00769b60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00769b60 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00769b60 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00769b60 bytes fd7bbda9
- 00769b64 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00769b64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00769b64 bytes f50b00f9
- 00769b68 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00769b68 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00769b68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00769b68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00769b68 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd38f6e2be19218d6b642a7fd8ccb899"></a>

### [`00769be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769be4.md) → [`0076bc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076bc90.md) FUN_0076bc90

採用 · 移動量 `+0x20ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 60.00% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00769c20"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "0076bccc"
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
      "unmatched:00769c20",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0076bccc",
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

- 旧版 [`00769c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769be4.md#insn-00769c20) · [`00769c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769be4.md#insn-00769c00)
- 新版 [`0076bccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076bc90.md#insn-0076bccc) · [`0076bcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076bc90.md#insn-0076bcac)

~~~diff
- 00769c20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00769c20 ["INT_ADD", "register:40f0:8", ["const:769c20:8", "const:4:8"]]
- 00769c20 ["CALLIND", null, ["register:0:8"]]
- 00769c20 bytes 00013fd6
+ 0076bccc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0076bccc ["INT_ADD", "register:40f0:8", ["const:76bccc:8", "const:4:8"]]
+ 0076bccc ["CALLIND", null, ["register:0:8"]]
+ 0076bccc bytes 00013fd6
- 00769c00 ["INT_ADD", "register:40f0:8", ["const:769c00:8", "const:4:8"]]
- 00769c00 ["CALL", null, ["callee:00c58950:8"]]
+ 0076bcac ["INT_ADD", "register:40f0:8", ["const:76bcac:8", "const:4:8"]]
+ 0076bcac ["CALL", null, ["callee:00c58950:8"]]
- 00769c00 bytes 08ad1394
+ 0076bcac bytes 29b31394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49e53d8b9efb7e800aaff0cf57c5ca4a"></a>

### [`00773bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md) → [`00775d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775d10.md) FUN_00775d10

採用 · 移動量 `+0x2124` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.28% / 新版 98.28%

CFGの説明率　旧版 47.06% / 新版 47.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00773c3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00775d60"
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
      "unmatched:00773c3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00775de0"
      ]
    ]
  ],
  "added": [
    [
      "00775d60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00775de0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00773c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md#insn-00773c3c) · [`00773c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md#insn-00773c18)
- 新版 [`00775d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775d10.md#insn-00775d60) · [`00775d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775d10.md#insn-00775d3c)

~~~diff
- 00773c3c ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00773c3c ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00773c3c bytes 0a040054
+ 00775d60 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00775d60 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00775d60 bytes 0a040054
- 00773c18 ["BRANCH", null, ["local:b7:8"]]
+ 00775d3c ["BRANCH", null, ["local:b8:8"]]
- 00773c18 bytes 0d000014
+ 00775d3c bytes 0d000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b5b829779f2c80fa345971b7f3e4aea"></a>

### [`0077c498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c498.md) → [`0077e6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077e6ec.md) FUN_0077e6ec

採用 · 移動量 `+0x2254` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 47.37% / 新版 47.37%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0077c4b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0077c4f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0077e708"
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
      "unmatched:0077c4b4",
      "DATA",
      [
        "storage",
        "00c79660",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0077c4b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0077e738"
      ]
    ],
    [
      "unmatched:0077c4c4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ]
  ],
  "added": [
    [
      "0077e708",
      "DATA",
      [
        "storage",
        "00c7cf80",
        null,
        "pointer"
      ]
    ],
    [
      "0077e70c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0077e738"
      ]
    ],
    [
      "0077e718",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0077c4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c498.md#insn-0077c4b4) · [`0077c4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c498.md#insn-0077c4b8) · [`0077c4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c498.md#insn-0077c4c4)

~~~diff
- 0077c4b4 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0077c4b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0077c4b4 bytes 080000f9
- 0077c4b8 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 0077c4b8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 0077c4b8 bytes 740100b4
- 0077c4c4 ["INT_ADD", "register:40f0:8", ["const:77c4c4:8", "const:4:8"]]
- 0077c4c4 ["CALL", null, ["callee:00c58950:8"]]
- 0077c4c4 bytes d7621394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba495cdf30cf0e11d474189b2a5301b8"></a>

### [`0077c99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md) → [`0077ebf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ebf0.md) FUN_0077ebf0

採用 · 移動量 `+0x2254` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0077c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c5d0.md) · 呼出先 5件 [`00726674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0077e824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077e824.md) · 呼出先 5件 [`00728784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.51% / 新版 95.51%

CFGの説明率　旧版 87.50% / 新版 84.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0077ca34"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0077ca3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0077ec88"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0077ca34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md#insn-0077ca34) · [`0077ca3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md#insn-0077ca3c)
- 新版 [`0077ec88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ebf0.md#insn-0077ec88)

~~~diff
- 0077ca34 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0077ca34 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 0077ca34 ["COPY", "tmp:2:8", ["register:4050:8"]]
- 0077ca34 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 0077ca34 bytes 4a81839a
- 0077ca3c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 0077ca3c ["COPY", "tmp:1:8", ["register:4050:8"]]
- 0077ca3c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 0077ca3c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0077ca3c bytes 4831899a
+ 0077ec88 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0077ec88 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
+ 0077ec88 ["COPY", "tmp:2:8", ["register:4050:8"]]
+ 0077ec88 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
+ 0077ec88 bytes 4a81839a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac696ffbee52c526532481bc1ccd87b3"></a>

### [`0077cc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc30.md) → [`0077ee84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ee84.md) FUN_0077ee84

採用 · 移動量 `+0x2254` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0077cc48"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0077ee9c"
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
      "unmatched:0077cc48",
      "DATA",
      [
        "storage",
        "00c79680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0077ee9c",
      "DATA",
      [
        "storage",
        "00c7cfa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0077cc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc30.md#insn-0077cc48) · [`0077cc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc30.md#insn-0077cc3c)
- 新版 [`0077ee9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ee84.md#insn-0077ee9c) · [`0077ee90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ee84.md#insn-0077ee90)

~~~diff
- 0077cc48 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0077cc48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0077cc48 bytes 080000f9
+ 0077ee9c ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 0077ee9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0077ee9c bytes 080000f9
- 0077cc3c ["COPY", "register:4040:8", ["const:c79000:8"]]
+ 0077ee90 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 0077cc3c bytes e82700b0
+ 0077ee90 bytes e82700d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19c18e6cbaa4307bf132c451f4a6ef0c"></a>

### [`00782ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782ed8.md) → [`0078512c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078512c.md) FUN_0078512c

採用 · 移動量 `+0x2254` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00782ee0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00785134"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00782ee4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00782ee0",
      "DATA",
      [
        "storage",
        "00c79a20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00785134",
      "DATA",
      [
        "storage",
        "00c7d340",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00782ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782ed8.md#insn-00782ee0) · [`00782ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782ed8.md#insn-00782ee4)
- 新版 [`00785134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078512c.md#insn-00785134)

~~~diff
- 00782ee0 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00782ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00782ee0 bytes 280000f9
- 00782ee4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00782ee4 ["RETURN", null, ["register:0:8"]]
- 00782ee4 bytes c0035fd6
+ 00785134 ["COPY", "tmp:0:8", ["register:4008:8"]]
+ 00785134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00785134 bytes 280000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bee415775c60587bed4dfa74b33469d5"></a>

### [`00783254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783254.md) → [`007854ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007854ac.md) FUN_007854ac

採用 · 移動量 `+0x2258` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_count, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 57.14% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00783278"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "007832a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "007854d0"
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
      "unmatched:00783278",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:007832a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007854d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "007854f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00783278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783254.md#insn-00783278) · [`007832a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783254.md#insn-007832a0)
- 新版 [`007854d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007854ac.md#insn-007854d0)

~~~diff
- 00783278 ["INT_ADD", "register:40f0:8", ["const:783278:8", "const:4:8"]]
- 00783278 ["CALL", null, ["ram:47b064:8"]]
- 00783278 bytes 7bdff397
- 007832a0 ["INT_ADD", "register:40f0:8", ["const:7832a0:8", "const:4:8"]]
- 007832a0 ["CALL", null, ["ram:47b064:8"]]
- 007832a0 bytes 71dff397
+ 007854d0 ["INT_ADD", "register:40f0:8", ["const:7854d0:8", "const:4:8"]]
+ 007854d0 ["CALL", null, ["ram:47d294:8"]]
+ 007854d0 bytes 71dff397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ae3da3efc673e798d8ac88ac3d33bfc"></a>

### [`00783518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783518.md) → [`00785770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785770.md) FUN_00785770

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783530"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00785788"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00783538"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00783530",
      "DATA",
      [
        "storage",
        "00c79e50",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00783534",
      "DATA",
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
      "00785788",
      "DATA",
      [
        "storage",
        "00c7d770",
        null,
        "undefined *"
      ]
    ],
    [
      "0078578c",
      "DATA",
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

- 旧版 [`00783530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783518.md#insn-00783530) · [`00783538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783518.md#insn-00783538)
- 新版 [`00785788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785770.md#insn-00785788)

~~~diff
- 00783530 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00783530 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00783530 bytes 080000f9
- 00783538 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00783538 ["RETURN", null, ["register:0:8"]]
- 00783538 bytes c0035fd6
+ 00785788 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00785788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00785788 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32633c830b4384a4a99857635533fe53"></a>

### [`00783678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783678.md) → [`007858d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/007858d0.md) FUN_007858d0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783678"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783678"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783690"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00783678",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00783684",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:00783690",
      "DATA",
      [
        "storage",
        "00c79f50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007858d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007858dc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "007858e8",
      "DATA",
      [
        "storage",
        "00c7d870",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00783678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783678.md#insn-00783678) · [`00783684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783678.md#insn-00783684) · [`00783690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783678.md#insn-00783690)

~~~diff
- 00783678 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00783678 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00783678 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00783678 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00783678 bytes fd7bbfa9
- 00783684 ["INT_ADD", "register:40f0:8", ["const:783684:8", "const:4:8"]]
- 00783684 ["CALL", null, ["callee:00c5cae0:8"]]
- 00783684 bytes cf561394
- 00783690 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00783690 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00783690 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ceaa9cb61e4335d2a98e0f7c5626b005"></a>

### [`007836b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md) → [`0078590c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078590c.md) FUN_0078590c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0044c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c284.md) [`0044c39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c39c.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0044e4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e4b4.md) [`0044e5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e5cc.md) [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00490d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md) [`00491490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.18% / 新版 78.18%

CFGの説明率　旧版 40.00% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007836b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007836b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007836bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007836b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007836bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007836cc",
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
      "00785910",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00785914",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00785924",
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

- 旧版 [`007836b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md#insn-007836b8) · [`007836bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md#insn-007836bc) · [`007836cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md#insn-007836cc)

~~~diff
- 007836b8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007836b8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007836b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 007836b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007836b8 bytes fd7b04a9
- 007836bc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007836bc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007836bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 007836bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007836bc bytes f44f05a9
- 007836cc ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007836cc ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007836cc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007836cc bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0db1f56f50e4fa2e39581f2c57e46a19"></a>

### [`00783808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783808.md) → [`00785a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785a60.md) FUN_00785a60

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00785a78"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00783828"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00783820",
      "DATA",
      [
        "storage",
        "00c79fd0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00783824",
      "DATA",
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
      "00785a78",
      "DATA",
      [
        "storage",
        "00c7d8f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00785a7c",
      "DATA",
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

- 旧版 [`00783820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783808.md#insn-00783820) · [`00783828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783808.md#insn-00783828)
- 新版 [`00785a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785a60.md#insn-00785a78)

~~~diff
- 00783820 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00783820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00783820 bytes 080000f9
- 00783828 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00783828 ["RETURN", null, ["register:0:8"]]
- 00783828 bytes c0035fd6
+ 00785a78 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00785a78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00785a78 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2e0c793c5ff83403d83d639c84fae32"></a>

### [`00783b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783b68.md) → [`00785dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785dc0.md) FUN_00785dc0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783b74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783b74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00783b78"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00783b70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00785dfc"
      ]
    ],
    [
      "unmatched:00783b74",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00783b78",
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
      "00785dc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00785dfc"
      ]
    ],
    [
      "00785dcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00785dd0",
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

- 旧版 [`00783b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783b68.md#insn-00783b70) · [`00783b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783b68.md#insn-00783b74) · [`00783b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783b68.md#insn-00783b78)

~~~diff
- 00783b70 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00783b70 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00783b70 bytes a1010054
- 00783b74 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00783b74 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00783b74 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00783b74 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00783b74 bytes fd7bbea9
- 00783b78 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00783b78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00783b78 bytes f30b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2dfd621ba73bfc41c828b1a0929de0b"></a>

### [`0078482c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/0078482c.md) → [`00786a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786a84.md) FUN_00786a84

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00784854"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00784858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00786aac"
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
      "unmatched:00784854",
      "DATA",
      [
        "storage",
        "00c7a2d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00786aac",
      "DATA",
      [
        "storage",
        "00c7dbf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00784854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/0078482c.md#insn-00784854) · [`00784858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/0078482c.md#insn-00784858)
- 新版 [`00786aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786a84.md#insn-00786aac)

~~~diff
- 00784854 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00784854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00784854 bytes 080000f9
- 00784858 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 00784858 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00784858 bytes 0080803c
+ 00786aac ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00786aac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00786aac bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8418c5daeac880bb3f73707c92bdd50d"></a>

### [`0078556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/0078556c.md) → [`007877c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/007877c4.md) FUN_007877c4

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785590"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785590"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007877e8"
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
      "unmatched:00785590",
      "DATA",
      [
        "storage",
        "00c7a3c0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00785594",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00785598",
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
      "007877e8",
      "DATA",
      [
        "storage",
        "00c7dce0",
        null,
        "undefined *"
      ]
    ],
    [
      "007877ec",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007877f0",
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

- 旧版 [`00785590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/0078556c.md#insn-00785590) · [`0078559c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/0078556c.md#insn-0078559c)
- 新版 [`007877e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/007877c4.md#insn-007877e8)

~~~diff
- 00785590 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00785590 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00785590 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00785590 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00785590 bytes 082400a9
- 0078559c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078559c ["RETURN", null, ["register:0:8"]]
- 0078559c bytes c0035fd6
+ 007877e8 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 007877e8 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 007877e8 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 007877e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 007877e8 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-524890b859f6358ee75e909811735ec9"></a>

### [`007858cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/007858cc.md) → [`00787b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787b24.md) FUN_00787b24

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007858e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00787b3c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "007858ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007858e4",
      "DATA",
      [
        "storage",
        "00c7a4d0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007858e8",
      "DATA",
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
      "00787b3c",
      "DATA",
      [
        "storage",
        "00c7ddf0",
        null,
        "undefined *"
      ]
    ],
    [
      "00787b40",
      "DATA",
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

- 旧版 [`007858e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/007858cc.md#insn-007858e4) · [`007858ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/007858cc.md#insn-007858ec)
- 新版 [`00787b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787b24.md#insn-00787b3c)

~~~diff
- 007858e4 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 007858e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007858e4 bytes 080000f9
- 007858ec ["COPY", "register:0:8", ["register:40f0:8"]]
- 007858ec ["RETURN", null, ["register:0:8"]]
- 007858ec bytes c0035fd6
+ 00787b3c ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00787b3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00787b3c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1019bee89ca234b087b349e75282be59"></a>

### [`00785ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ae0.md) → [`00787d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787d38.md) FUN_00787d38

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785af8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00787d50"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00785b00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00785af8",
      "DATA",
      [
        "storage",
        "00c7a5d0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00785afc",
      "DATA",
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
      "00787d50",
      "DATA",
      [
        "storage",
        "00c7def0",
        null,
        "undefined *"
      ]
    ],
    [
      "00787d54",
      "DATA",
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

- 旧版 [`00785af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ae0.md#insn-00785af8) · [`00785b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ae0.md#insn-00785b00)
- 新版 [`00787d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787d38.md#insn-00787d50)

~~~diff
- 00785af8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00785af8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00785af8 bytes 080000f9
- 00785b00 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00785b00 ["RETURN", null, ["register:0:8"]]
- 00785b00 bytes c0035fd6
+ 00787d50 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00787d50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00787d50 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a18fa2e668b340d4cdd76cb9a533304"></a>

### [`00785ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ba4.md) → [`00787dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787dfc.md) FUN_00787dfc

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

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
      "site": "00785ba4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785ba4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785ba8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00785ba4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00785ba8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00785bc8",
      "DATA",
      [
        "storage",
        "00c7a650",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00787dfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00787e00",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00787e20",
      "DATA",
      [
        "storage",
        "00c7df70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00785ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ba4.md#insn-00785ba4) · [`00785ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ba4.md#insn-00785ba8) · [`00785bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785ba4.md#insn-00785bc8)

~~~diff
- 00785ba4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00785ba4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00785ba4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00785ba4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00785ba4 bytes fd7bbea9
- 00785ba8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00785ba8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00785ba8 bytes f30b00f9
- 00785bc8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00785bc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00785bc8 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b145b593903f1f0914fc15636caf554"></a>

### [`00785cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785cf8.md) → [`00787f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787f50.md) FUN_00787f50

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785d1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785d1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00787f74"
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
      "unmatched:00785d1c",
      "DATA",
      [
        "storage",
        "00c7a6d0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00785d20",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00785d24",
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
      "00787f74",
      "DATA",
      [
        "storage",
        "00c7dff0",
        null,
        "undefined *"
      ]
    ],
    [
      "00787f78",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00787f7c",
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

- 旧版 [`00785d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785cf8.md#insn-00785d1c) · [`00785d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785cf8.md#insn-00785d28)
- 新版 [`00787f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00787/00787f50.md#insn-00787f74)

~~~diff
- 00785d1c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00785d1c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00785d1c ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00785d1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00785d1c bytes 082400a9
- 00785d28 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00785d28 ["RETURN", null, ["register:0:8"]]
- 00785d28 bytes c0035fd6
+ 00787f74 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00787f74 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00787f74 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00787f74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00787f74 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c64c82003e0b4f45f11bb235c556b54"></a>

### [`00785dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dac.md) → [`00788004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00788/00788004.md) FUN_00788004

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785dd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00785dd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00788028"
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
      "unmatched:00785dd0",
      "DATA",
      [
        "storage",
        "00c7a750",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00785dd4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00785dd8",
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
      "00788028",
      "DATA",
      [
        "storage",
        "00c7e070",
        null,
        "undefined *"
      ]
    ],
    [
      "0078802c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00788030",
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

- 旧版 [`00785dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dac.md#insn-00785dd0) · [`00785ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dac.md#insn-00785ddc)
- 新版 [`00788028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00788/00788004.md#insn-00788028)

~~~diff
- 00785dd0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00785dd0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00785dd0 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00785dd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00785dd0 bytes 082400a9
- 00785ddc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00785ddc ["RETURN", null, ["register:0:8"]]
- 00785ddc bytes c0035fd6
+ 00788028 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00788028 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00788028 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00788028 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00788028 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55d76916d705236c8c5ae2f303a3294d"></a>

### [`00786450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/00786450.md) → [`007886a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00788/007886a8.md) FUN_007886a8

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00764f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764f0c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00766fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766fb8.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 36.36% / 新版 36.36%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00786470"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00786474"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007886c8"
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
      "unmatched:0078645c",
      "READ",
      [
        "storage",
        "002c4170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "007886b4",
      "READ",
      [
        "storage",
        "002c4e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00786470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/00786450.md#insn-00786470) · [`00786474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/00786450.md#insn-00786474) · [`00786478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/00786450.md#insn-00786478)

~~~diff
- 00786470 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:98:8"]]
- 00786470 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00786470 bytes 094c00f9
- 00786474 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:88:8"]]
- 00786474 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:8"]]
- 00786474 bytes 004400fd
- 00786478 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00786478 ["RETURN", null, ["register:0:8"]]
- 00786478 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b98ed31b1151974db05a71843c2f5d99"></a>

### [`007878c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/007878c0.md) → [`00789b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00789/00789b18.md) FUN_00789b18

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0078658c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/0078658c.md) [`00787c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/00787c3c.md) · 呼出先 4件 [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`00a47ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47ca0.md) [`00a47f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47f68.md)
- 新版 呼出元 2件 [`007887e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00788/007887e4.md) [`00789e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00789/00789e94.md) · 呼出先 4件 [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md) [`008bb514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb514.md) [`00a4ae48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae48.md) [`00a4b110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007878c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007878c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007878c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007878c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007878c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007878c8",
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
      "00789b18",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00789b1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00789b20",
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

- 旧版 [`007878c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/007878c0.md#insn-007878c0) · [`007878c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/007878c0.md#insn-007878c4) · [`007878c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/007878c0.md#insn-007878c8)

~~~diff
- 007878c0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007878c0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007878c0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 007878c0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007878c0 bytes fd7bbda9
- 007878c4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007878c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 007878c4 bytes f50b00f9
- 007878c8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007878c8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007878c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007878c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007878c8 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95978be00f5d2075293840542f9893b1"></a>

### [`007884a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007884a0.md) → [`0078a6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078a6f8.md) FUN_0078a6f8

採用 · 移動量 `+0x2258` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00764f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764f0c.md) · 呼出先 2件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00766fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766fb8.md) · 呼出先 2件 [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 52.63% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007884fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0078a754"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00788554"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007884fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00788554",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0078a7c0"
      ]
    ],
    [
      "unmatched:00788508",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0078a754",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0078a7ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0078a7c0"
      ]
    ],
    [
      "0078a760",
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

- 旧版 [`007884fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007884a0.md#insn-007884fc) · [`00788508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007884a0.md#insn-00788508) · [`00788554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007884a0.md#insn-00788554)

~~~diff
- 007884fc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 007884fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007884fc bytes e81300f9
- 00788508 ["COPY", "register:0:8", ["register:4040:8"]]
- 00788508 ["INT_ADD", "register:40f0:8", ["const:788508:8", "const:4:8"]]
- 00788508 ["CALLIND", null, ["register:0:8"]]
- 00788508 bytes 00013fd6
- 00788554 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00788554 ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00788554 bytes a1000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efbc7b2ca168b1b92fa8e9fcd7dc164f"></a>

### [`0078863c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/0078863c.md) → [`0078a894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078a894.md) FUN_0078a894

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00788660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00788660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0078a8b8"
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
      "unmatched:00788660",
      "DATA",
      [
        "storage",
        "00c7a7e0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00788664",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00788668",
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
      "0078a8b8",
      "DATA",
      [
        "storage",
        "00c7e100",
        null,
        "undefined *"
      ]
    ],
    [
      "0078a8bc",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0078a8c0",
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

- 旧版 [`00788660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/0078863c.md#insn-00788660) · [`0078866c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/0078863c.md#insn-0078866c)
- 新版 [`0078a8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078a894.md#insn-0078a8b8)

~~~diff
- 00788660 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00788660 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00788660 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00788660 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00788660 bytes 082400a9
- 0078866c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078866c ["RETURN", null, ["register:0:8"]]
- 0078866c bytes c0035fd6
+ 0078a8b8 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 0078a8b8 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 0078a8b8 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 0078a8b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 0078a8b8 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14351dc0e1569d7ac9e3d2aa76a29ef2"></a>

### [`00788bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788bf4.md) → [`0078ae4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078ae4c.md) FUN_0078ae4c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0078856c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/0078856c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0078a7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078a7c4.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 93.26% / 新版 93.26%

CFGの説明率　旧版 64.71% / 新版 68.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00788c60"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00788d18"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "0078aeb8"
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
      "unmatched:00788c60",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00788d18",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0078aeb8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "0078af70",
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

- 旧版 [`00788c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788bf4.md#insn-00788c60) · [`00788d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788bf4.md#insn-00788d18)
- 新版 [`0078aeb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078a/0078ae4c.md#insn-0078aeb8)

~~~diff
- 00788c60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00788c60 ["INT_ADD", "register:40f0:8", ["const:788c60:8", "const:4:8"]]
- 00788c60 ["CALLIND", null, ["register:0:8"]]
- 00788c60 bytes 00013fd6
- 00788d18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00788d18 ["INT_ADD", "register:40f0:8", ["const:788d18:8", "const:4:8"]]
- 00788d18 ["CALLIND", null, ["register:0:8"]]
- 00788d18 bytes 00013fd6
+ 0078aeb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0078aeb8 ["INT_ADD", "register:40f0:8", ["const:78aeb8:8", "const:4:8"]]
+ 0078aeb8 ["CALLIND", null, ["register:0:8"]]
+ 0078aeb8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f16f2d6f57ea07ca26ce64d250f779f"></a>

### [`0078e20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e20c.md) → [`00790464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790464.md) FUN_00790464

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`0078df9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078d/0078df9c.md) [`0078e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e0ec.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`007901f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/007901f4.md) [`00790344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790344.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.41% / 新版 79.41%

CFGの説明率　旧版 16.67% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e224"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e254"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0079047c"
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
      "unmatched:0078e224",
      "DATA",
      [
        "storage",
        "00c7a978",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0078e254",
      "DATA",
      [
        "storage",
        "00c75b40",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0078e258",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007904dc"
      ]
    ]
  ],
  "added": [
    [
      "0079047c",
      "DATA",
      [
        "storage",
        "00c7e298",
        null,
        "pointer"
      ]
    ],
    [
      "007904ac",
      "DATA",
      [
        "storage",
        "00c79460",
        null,
        "pointer"
      ]
    ],
    [
      "007904b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007904dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0078e224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e20c.md#insn-0078e224) · [`0078e254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e20c.md#insn-0078e254) · [`0078e258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e20c.md#insn-0078e258)

~~~diff
- 0078e224 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0078e224 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0078e224 bytes 080000f9
- 0078e254 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 0078e254 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0078e254 bytes 680200f9
- 0078e258 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 0078e258 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0078e258 bytes 740100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80b6de202a069a0ba0071bf074ec782c"></a>

### [`0078e328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e328.md) → [`00790580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790580.md) FUN_00790580

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e34c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e34c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007905a4"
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
      "unmatched:0078e34c",
      "DATA",
      [
        "storage",
        "00c7a998",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078e350",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0078e354",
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
      "007905a4",
      "DATA",
      [
        "storage",
        "00c7e2b8",
        null,
        "undefined *"
      ]
    ],
    [
      "007905a8",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007905ac",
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

- 旧版 [`0078e34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e328.md#insn-0078e34c) · [`0078e358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e328.md#insn-0078e358)
- 新版 [`007905a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790580.md#insn-007905a4)

~~~diff
- 0078e34c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0078e34c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0078e34c ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0078e34c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0078e34c bytes 082400a9
- 0078e358 ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078e358 ["RETURN", null, ["register:0:8"]]
- 0078e358 bytes c0035fd6
+ 007905a4 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 007905a4 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 007905a4 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 007905a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 007905a4 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0843337d7051bf0116af9f0dc21fa545"></a>

### [`0078e950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e950.md) → [`00790ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790ba8.md) FUN_00790ba8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 57.14% / 新版 57.14%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e974"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e978"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00790bcc"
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
      "unmatched:0078e974",
      "DATA",
      [
        "storage",
        "00c7ab18",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078e97c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0078e980",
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
      "00790bcc",
      "DATA",
      [
        "storage",
        "00c7e438",
        null,
        "undefined *"
      ]
    ],
    [
      "00790bd4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00790bd8",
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

- 旧版 [`0078e974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e950.md#insn-0078e974) · [`0078e978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e950.md#insn-0078e978) · [`0078e984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e950.md#insn-0078e984)

~~~diff
- 0078e974 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0078e974 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0078e974 bytes 080000f9
- 0078e978 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 0078e978 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0078e978 bytes 0080803c
- 0078e984 ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078e984 ["RETURN", null, ["register:0:8"]]
- 0078e984 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8273fccc2b2783dc7ea78ab7683705ce"></a>

### [`0078e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e9d8.md) → [`00790c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790c30.md) FUN_00790c30

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 comparison, comparison_count, constant, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e9fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078e9fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00790c54"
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
      "unmatched:0078e9fc",
      "DATA",
      [
        "storage",
        "00c7ab98",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078ea00",
      "READ",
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
      "00790c54",
      "DATA",
      [
        "storage",
        "00c7e4b8",
        null,
        "undefined *"
      ]
    ],
    [
      "00790c58",
      "READ",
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

- 旧版 [`0078e9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e9d8.md#insn-0078e9fc) · [`0078e9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e9d8.md#insn-0078e9ec)
- 新版 [`00790c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790c30.md#insn-00790c54) · [`00790c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790c30.md#insn-00790c44)

~~~diff
- 0078e9fc ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0078e9fc ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0078e9fc ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0078e9fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0078e9fc bytes 082400a9
+ 00790c54 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00790c54 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00790c54 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00790c54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00790c54 bytes 082400a9
- 0078e9ec ["INT_ADD", "register:40f0:8", ["const:78e9ec:8", "const:4:8"]]
- 0078e9ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00790c44 ["INT_ADD", "register:40f0:8", ["const:790c44:8", "const:4:8"]]
+ 00790c44 ["CALL", null, ["callee:00c5cae0:8"]]
- 0078e9ec bytes f5291394
+ 00790c44 bytes a72f1394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7724cc0f8b6fc8664ed9e6acf31c2b83"></a>

### [`0078ea94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea94.md) → [`00790cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790cec.md) FUN_00790cec

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078eab8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078eab8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00790d10"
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
      "unmatched:0078eab8",
      "DATA",
      [
        "storage",
        "00c7ac18",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078eabc",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0078eac0",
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
      "00790d10",
      "DATA",
      [
        "storage",
        "00c7e538",
        null,
        "undefined *"
      ]
    ],
    [
      "00790d14",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00790d18",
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

- 旧版 [`0078eab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea94.md#insn-0078eab8) · [`0078eac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea94.md#insn-0078eac4)
- 新版 [`00790d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790cec.md#insn-00790d10)

~~~diff
- 0078eab8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0078eab8 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0078eab8 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0078eab8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0078eab8 bytes 082400a9
- 0078eac4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078eac4 ["RETURN", null, ["register:0:8"]]
- 0078eac4 bytes c0035fd6
+ 00790d10 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00790d10 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00790d10 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00790d10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00790d10 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3010938ff8fea55a6969f6cb3e4dc478"></a>

### [`0078ec24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ec24.md) → [`00790e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790e7c.md) FUN_00790e7c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078ec48"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078ec48"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00790ea0"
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
      "unmatched:0078ec48",
      "DATA",
      [
        "storage",
        "00c7ac88",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078ec4c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0078ec50",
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
      "00790ea0",
      "DATA",
      [
        "storage",
        "00c7e5a8",
        null,
        "undefined *"
      ]
    ],
    [
      "00790ea4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00790ea8",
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

- 旧版 [`0078ec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ec24.md#insn-0078ec48) · [`0078ec54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ec24.md#insn-0078ec54)
- 新版 [`00790ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00790/00790e7c.md#insn-00790ea0)

~~~diff
- 0078ec48 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0078ec48 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0078ec48 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0078ec48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0078ec48 bytes 082400a9
- 0078ec54 ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078ec54 ["RETURN", null, ["register:0:8"]]
- 0078ec54 bytes c0035fd6
+ 00790ea0 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00790ea0 ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00790ea0 ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00790ea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00790ea0 bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fdca6e659a955b92ccbfd57a767cf5d"></a>

### [`0078ef18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ef18.md) → [`00791170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00791/00791170.md) FUN_00791170

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 57.14% / 新版 57.14%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078ef3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0078ef40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00791194"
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
      "unmatched:0078ef3c",
      "DATA",
      [
        "storage",
        "00c7ad98",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0078ef44",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0078ef48",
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
      "00791194",
      "DATA",
      [
        "storage",
        "00c7e6b8",
        null,
        "undefined *"
      ]
    ],
    [
      "0079119c",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007911a0",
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

- 旧版 [`0078ef3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ef18.md#insn-0078ef3c) · [`0078ef40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ef18.md#insn-0078ef40) · [`0078ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ef18.md#insn-0078ef4c)

~~~diff
- 0078ef3c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0078ef3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0078ef3c bytes 080000f9
- 0078ef40 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 0078ef40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0078ef40 bytes 0080803c
- 0078ef4c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0078ef4c ["RETURN", null, ["register:0:8"]]
- 0078ef4c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b89461cfa6dba53a73f75bb6564f26e"></a>

### [`007900b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md) → [`0079230c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/0079230c.md) FUN_0079230c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0078ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md) [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00792244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792244.md) [`00792cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/00792cf4.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 79.61% / 新版 79.61%

CFGの説明率　旧版 55.26% / 新版 55.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00790120"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007901fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079020c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00790120",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00792510"
      ]
    ],
    [
      "0079243c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007901f8"
      ]
    ],
    [
      "unmatched:007901fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00792444"
      ]
    ]
  ],
  "added": [
    [
      "00792378",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00792510"
      ]
    ],
    [
      "0079243c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00792450"
      ]
    ],
    [
      "00792454",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00792444"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00790120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md#insn-00790120) · [`007901a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md#insn-007901a8) · [`007901fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md#insn-007901fc)

~~~diff
- 00790120 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00790120 ["CBRANCH", null, ["local:b41:8", "tmp:0:1"]]
- 00790120 bytes c10c0054
- 007901a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007901a8 ["INT_ADD", "register:40f0:8", ["const:7901a8:8", "const:4:8"]]
- 007901a8 ["CALLIND", null, ["register:0:8"]]
- 007901a8 bytes 00013fd6
- 007901fc ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 007901fc ["CBRANCH", null, ["local:b24:8", "tmp:0:1"]]
- 007901fc bytes 94ffffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1710fc45f074d0ec9c5b0c244edbb997"></a>

### [`007945b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/007945b4.md) → [`0079680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079680c.md) FUN_0079680c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0072a730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072a/0072a730.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0072c85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072c/0072c85c.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 79.17% / 新版 79.17%

CFGの説明率　旧版 28.57% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00794604"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0079685c"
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
      "unmatched:00794604",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079684c"
      ]
    ],
    [
      "unmatched:00794608",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00796824"
      ]
    ]
  ],
  "added": [
    [
      "0079685c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079684c"
      ]
    ],
    [
      "00796860",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00796824"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00794604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/007945b4.md#insn-00794604) · [`007945d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/007945b4.md#insn-007945d0)
- 新版 [`0079685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079680c.md#insn-0079685c) · [`00796828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079680c.md#insn-00796828)

~~~diff
- 00794604 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00794604 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00794604 bytes 81ffff54
+ 0079685c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0079685c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 0079685c bytes 81ffff54
- 007945d0 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
+ 00796828 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 007945d0 bytes e0010054
+ 00796828 bytes e0010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f91321a58c0b0794a69d66b824ccc61a"></a>

### [`00794ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md) → [`00797128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797128.md) FUN_00797128

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00794d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00796fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 54.55% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00794f24"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00794f70"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0079717c"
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
      "unmatched:00794f24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007971e8"
      ]
    ],
    [
      "unmatched:00794f70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797188"
      ]
    ]
  ],
  "added": [
    [
      "0079717c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007971e8"
      ]
    ],
    [
      "007971c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797188"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00794f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md#insn-00794f24) · [`00794f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md#insn-00794f70)
- 新版 [`0079717c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797128.md#insn-0079717c)

~~~diff
- 00794f24 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00794f24 bytes 60030054
- 00794f70 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00794f70 bytes 00feff54
+ 0079717c ["CBRANCH", null, ["local:b18:8", "register:101:1"]]
+ 0079717c bytes 60030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad51aa1feee18365bdd36cd3bc57eb56"></a>

### [`00794fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md) → [`00797204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797204.md) FUN_00797204

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00794d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md) [`0080e95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080e95c.md) [`00b2bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bee0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`00796fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/00796fd4.md) [`00810fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00810/00810fe4.md) [`00b2f81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f81c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00794fac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00794fac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00797204"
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
      "unmatched:00794fac",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00794fb8",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00794fbc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ],
  "added": [
    [
      "00797204",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00797210",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ],
    [
      "00797214",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0043dd18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00794fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md#insn-00794fac) · [`00794fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md#insn-00794fbc)
- 新版 [`00797204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797204.md#insn-00797204)

~~~diff
- 00794fac ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00794fac ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00794fac ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
- 00794fac ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00794fac bytes fd7bbfa9
- 00794fbc ["INT_ADD", "register:40f0:8", ["const:794fbc:8", "const:4:8"]]
- 00794fbc ["CALL", null, ["callee:0043dd18:8"]]
- 00794fbc bytes cb9af297
+ 00797204 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00797204 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00797204 ["INT_ADD", "register:8:8", ["register:8:8", "const:fffffffffffffff0:8"]]
+ 00797204 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00797204 bytes fd7bbfa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35c6f6583e9569c1a7cdfa30e9bd5cd6"></a>

### [`00794fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md) → [`00797218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797218.md) FUN_00797218

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 52.63% / 新版 43.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00794fd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00794fd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00797230"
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
      "unmatched:00794fd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00795028",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797258"
      ]
    ]
  ],
  "added": [
    [
      "00797230",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00797280",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797258"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00794fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md#insn-00794fd8) · [`00795028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md#insn-00795028)
- 新版 [`00797230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797218.md#insn-00797230)

~~~diff
- 00794fd8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00794fd8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00794fd8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00794fd8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00794fd8 bytes f44f03a9
- 00795028 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00795028 bytes c0feff54
+ 00797230 ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00797230 ["COPY", "tmp:1:8", ["register:4098:8"]]
+ 00797230 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
+ 00797230 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00797230 bytes f44f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe4e1ac1c7fea946de2d4aac4a0077d8"></a>

### [`0079518c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079518c.md) → [`007973e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007973e4.md) FUN_007973e4

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00795068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795068.md) · 呼出先 0件 
- 新版 呼出元 1件 [`007972c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007972c0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.57% / 新版 90.57%

CFGの説明率　旧版 45.31% / 新版 45.31%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795194"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007951c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007951f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00795194",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797400"
      ]
    ],
    [
      "unmatched:007951c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797418"
      ]
    ],
    [
      "unmatched:007951f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797440"
      ]
    ]
  ],
  "added": [
    [
      "007973ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797400"
      ]
    ],
    [
      "00797420",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797418"
      ]
    ],
    [
      "00797448",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797440"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00795194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079518c.md#insn-00795194) · [`007951c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079518c.md#insn-007951c8) · [`007951f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079518c.md#insn-007951f0)

~~~diff
- 00795194 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00795194 bytes a0000054
- 007951c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 007951c8 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 007951c8 bytes caffffb5
- 007951f0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4060:8", "const:0:8"]]
- 007951f0 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 007951f0 bytes ccffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b67dafb1b24d1ccb436193737fad7261"></a>

### [`007953e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007953e8.md) → [`00797640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797640.md) FUN_00797640

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 28.57% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00795400"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00797658"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795404"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00795400",
      "DATA",
      [
        "storage",
        "00c7af98",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00795404",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079766c"
      ]
    ]
  ],
  "added": [
    [
      "00797658",
      "DATA",
      [
        "storage",
        "00c7e8b8",
        null,
        "undefined *"
      ]
    ],
    [
      "0079765c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079766c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00795400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007953e8.md#insn-00795400) · [`00795404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007953e8.md#insn-00795404)
- 新版 [`00797658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797640.md#insn-00797658)

~~~diff
- 00795400 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00795400 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00795400 bytes 0a0100f9
- 00795404 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00795404 bytes 80000054
+ 00797658 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00797658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 00797658 bytes 0a0100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa00a2780bd8c46a244dfe9f7d382834"></a>

### [`0079542c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079542c.md) → [`00797684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797684.md) FUN_00797684

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 47.83% / 新版 47.83%

CFGの説明率　旧版 11.11% / 新版 10.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079542c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079542c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00795430"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079542c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00795430",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00795450",
      "DATA",
      [
        "storage",
        "00c7af98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00797684",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00797688",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007976a8",
      "DATA",
      [
        "storage",
        "00c7e8b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079542c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079542c.md#insn-0079542c) · [`00795430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079542c.md#insn-00795430) · [`00795450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079542c.md#insn-00795450)

~~~diff
- 0079542c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079542c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079542c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 0079542c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0079542c bytes fd7bbea9
- 00795430 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00795430 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00795430 bytes f30b00f9
- 00795450 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00795450 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00795450 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53d9d43499a79e36831a77f730f6f826"></a>

### [`00795510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795510.md) → [`00797768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797768.md) FUN_00797768

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 28.57% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079552c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00797784"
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
      "unmatched:0079552c",
      "DATA",
      [
        "storage",
        "00c7af98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00797784",
      "DATA",
      [
        "storage",
        "00c7e8b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079552c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795510.md#insn-0079552c) · [`00795524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795510.md#insn-00795524)
- 新版 [`00797784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797768.md#insn-00797784) · [`0079777c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797768.md#insn-0079777c)

~~~diff
- 0079552c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0079552c ["COPY", "tmp:1:8", ["register:4008:8"]]
- 0079552c ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 0079552c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079552c bytes 290401f8
+ 00797784 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00797784 ["COPY", "tmp:1:8", ["register:4008:8"]]
+ 00797784 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
+ 00797784 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 00797784 bytes 290401f8
- 00795524 ["COPY", "register:4048:8", ["const:c7a000:8"]]
+ 0079777c ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 00795524 bytes 292700b0
+ 0079777c bytes 292700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a372eda07138e473292a3effc75cc53e"></a>

### [`007955bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007955bc.md) → [`00797814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797814.md) FUN_00797814

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00790644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790644.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0079289c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00792/0079289c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 50.00% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "007955f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00797850"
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
      "unmatched:007955f8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00797850",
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

- 旧版 [`007955f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007955bc.md#insn-007955f8) · [`007955dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007955bc.md#insn-007955dc)
- 新版 [`00797850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797814.md#insn-00797850) · [`00797834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797814.md#insn-00797834)

~~~diff
- 007955f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007955f8 ["INT_ADD", "register:40f0:8", ["const:7955f8:8", "const:4:8"]]
- 007955f8 ["CALLIND", null, ["register:0:8"]]
- 007955f8 bytes 00013fd6
+ 00797850 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00797850 ["INT_ADD", "register:40f0:8", ["const:797850:8", "const:4:8"]]
+ 00797850 ["CALLIND", null, ["register:0:8"]]
+ 00797850 bytes 00013fd6
- 007955dc ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 007955dc ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00797834 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00797834 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 007955dc bytes 000100b4
+ 00797834 bytes 000100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e487f136fa9801f900315a5dbb030e43"></a>

### [`00795894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795894.md) → [`00797aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797aec.md) FUN_00797aec

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00795698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007978f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007978f0.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 48.00% / 新版 52.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007958c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795924"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00797b20"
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
      "unmatched:007958c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797bdc"
      ]
    ],
    [
      "unmatched:00795924",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797bdc"
      ]
    ]
  ],
  "added": [
    [
      "00797b20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797bdc"
      ]
    ],
    [
      "00797b7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797bdc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007958c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795894.md#insn-007958c8) · [`00795924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795894.md#insn-00795924)
- 新版 [`00797b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797aec.md#insn-00797b20)

~~~diff
- 007958c8 ["CBRANCH", null, ["local:b17:8", "register:101:1"]]
- 007958c8 bytes e0050054
- 00795924 ["CBRANCH", null, ["local:b17:8", "register:101:1"]]
- 00795924 bytes 00030054
+ 00797b20 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
+ 00797b20 bytes e0050054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


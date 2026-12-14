# v16.0.4 → v16.1.0 · 命令位置の検査未完了 (15)

[一覧の目次](README.md)

<a id="compare-3929cde5b36f361c638ca6f931783720"></a>

### [`00b97910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97910.md) → [`00b9b24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9b/00b9b24c.md) _ZN11flatbuffers19StringToIntegerImplIlEEbPT_PKcib

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4e0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e480.md)
- 新版 呼出元 1件 [`00c60e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e00.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61da0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 78.57% / 新版 80.49%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b97940"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b9b27c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b97a64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b97940",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b9b298",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b9b300",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9b27c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b9b298",
      "READ",
      [
        "storage",
        "00ca0880",
        null,
        "pointer"
      ]
    ],
    [
      "00b9b300",
      "READ",
      [
        "storage",
        "00ca0880",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b97940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97910.md#insn-00b97940) · [`00b97a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97910.md#insn-00b97a64)
- 新版 [`00b9b27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9b/00b9b24c.md#insn-00b9b27c)

~~~diff
- 00b97940 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00b97940 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b97940 bytes e80700f9
- 00b97a64 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b97a64 ["RETURN", null, ["register:0:8"]]
- 00b97a64 bytes c0035fd6
+ 00b9b27c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
+ 00b9b27c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00b9b27c bytes e80700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4735866bb01007eaa1bff128195ca445"></a>

### [`00b9a254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md) → [`00b9db90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9db90.md) FUN_00b9db90

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 63.64% / 新版 63.64%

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
      "site": "00b9a274"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a294"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b9dbb0"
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
      "unmatched:00b9a268",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b9a274",
      "DATA",
      [
        "storage",
        "00c91f38",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "unmatched:00b9a288",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9dba4",
      "READ",
      [
        "storage",
        "00c9fc10",
        null,
        "pointer"
      ]
    ],
    [
      "00b9dbb0",
      "DATA",
      [
        "storage",
        "00c95c58",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00b9dbc4",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9a274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md#insn-00b9a274) · [`00b9a294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md#insn-00b9a294)
- 新版 [`00b9dbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9db90.md#insn-00b9dbb0)

~~~diff
- 00b9a274 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b9a274 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b9a274 bytes 090000f9
- 00b9a294 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b9a294 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00b9a294 ["INT_ADD", "register:4000:8", ["register:4000:8", "const:8:8"]]
- 00b9a294 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b9a294 bytes 088400f8
+ 00b9dbb0 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00b9dbb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00b9dbb0 bytes 090000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-affc73630de909eea18b92c57024300f"></a>

### [`00b9a3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md) → [`00b9dd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dd14.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsgetnEPcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 80.00% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a46c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b9dda8"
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
      "unmatched:00b9a46c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b9dda8",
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

- 旧版 [`00b9a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md#insn-00b9a46c) · [`00b9a3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md#insn-00b9a3f0)
- 新版 [`00b9dda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dd14.md#insn-00b9dda8) · [`00b9dd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dd14.md#insn-00b9dd2c)

~~~diff
- 00b9a46c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a46c ["INT_ADD", "register:40f0:8", ["const:b9a46c:8", "const:4:8"]]
- 00b9a46c ["CALLIND", null, ["register:0:8"]]
- 00b9a46c bytes 00013fd6
+ 00b9dda8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9dda8 ["INT_ADD", "register:40f0:8", ["const:b9dda8:8", "const:4:8"]]
+ 00b9dda8 ["CALLIND", null, ["register:0:8"]]
+ 00b9dda8 bytes 00013fd6
- 00b9a3f0 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b9a3f0 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
+ 00b9dd2c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00b9dd2c ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00b9a3f0 bytes ab040054
+ 00b9dd2c bytes ab040054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-076ba33945091ba9700a4ff33b106f80"></a>

### [`00b9a5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md) → [`00b9dedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dedc.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsputnEPKcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 75.00% / 新版 70.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a664"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b9dfa0"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b9a664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md#insn-00b9a664) · [`00b9a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md#insn-00b9a614)
- 新版 [`00b9dfa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dedc.md#insn-00b9dfa0) · [`00b9df50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dedc.md#insn-00b9df50)

~~~diff
- 00b9a664 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b9a664 ["RETURN", null, ["register:0:8"]]
- 00b9a664 bytes c0035fd6
+ 00b9dfa0 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b9dfa0 ["RETURN", null, ["register:0:8"]]
+ 00b9dfa0 bytes c0035fd6
- 00b9a614 ["INT_ADD", "register:40f0:8", ["const:b9a614:8", "const:4:8"]]
- 00b9a614 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b9df50 ["INT_ADD", "register:40f0:8", ["const:b9df50:8", "const:4:8"]]
+ 00b9df50 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b9a614 bytes 47fb0294
+ 00b9df50 bytes 40fb0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbbe2f4e7218414e30445fdccde4d108"></a>

### [`00b9a668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md) → [`00b9dfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dfa4.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE8overflowEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 94.89% / 新版 94.89%

CFGの説明率　旧版 73.47% / 新版 72.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a76c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b9e0a8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a85c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9a854",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9a880",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b9e190",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b9e1bc",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9a76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md#insn-00b9a76c) · [`00b9a85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md#insn-00b9a85c)
- 新版 [`00b9e0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9dfa4.md#insn-00b9e0a8)

~~~diff
- 00b9a76c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b9a76c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b9a76c ["INT_ADD", "tmp:2:8", ["register:4040:8", "const:1:8"]]
- 00b9a76c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b9a76c bytes 1f050039
- 00b9a85c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b9a85c ["RETURN", null, ["register:0:8"]]
- 00b9a85c bytes c0035fd6
+ 00b9e0a8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b9e0a8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b9e0a8 ["INT_ADD", "tmp:2:8", ["register:4040:8", "const:1:8"]]
+ 00b9e0a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b9e0a8 bytes 1f050039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5feba970f6b7dead7f71d3791e2fec43"></a>

### [`00b9a8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a8a0.md) → [`00b9e1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9e/00b9e1dc.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a8a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a8a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9a8a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9a8a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9a8a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b9e1ec",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9e1dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b9e1e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b9e1ec",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9a8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a8a0.md#insn-00b9a8a0) · [`00b9a8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a8a0.md#insn-00b9a8a4) · [`00b9a8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a8a0.md#insn-00b9a8bc)

~~~diff
- 00b9a8a0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b9a8a0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b9a8a0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b9a8a0 bytes f30f1ef8
- 00b9a8a4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b9a8a4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b9a8a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b9a8a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9a8a4 bytes fd7b01a9
- 00b9a8bc ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b9a8bc ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00b9a8bc ["INT_ADD", "register:4000:8", ["register:4000:8", "const:8:8"]]
- 00b9a8bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b9a8bc bytes 088400f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8db7d17571060f294d0c04dfdcfef938"></a>

### [`00b9a9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md) → [`00b9e330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9e/00b9e330.md) _ZNKSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c5ce00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce00.md) · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 58.78% / 新版 58.78%

CFGの説明率　旧版 32.20% / 新版 26.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9aa60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9aaa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9aad4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9aa68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e520"
      ]
    ],
    [
      "00b9e3ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b9aaec"
      ]
    ],
    [
      "00b9e3b4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b9ab88"
      ]
    ]
  ],
  "added": [
    [
      "00b9e3a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e520"
      ]
    ],
    [
      "00b9e3ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e428"
      ]
    ],
    [
      "00b9e3b4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e4c4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9aa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9aa60) · [`00b9aa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9aa68) · [`00b9aaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9aaa4)

~~~diff
- 00b9aa60 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b9aa60 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b9aa60 ["INT_ADD", "register:4098:8", ["register:4098:8", "const:1:8"]]
- 00b9aa60 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b9aa60 bytes 68160038
- 00b9aa68 ["CBRANCH", null, ["local:b35:8", "register:101:1"]]
- 00b9aa68 bytes e00b0054
- 00b9aaa4 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b9aaa4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b9aaa4 ["INT_ADD", "register:4098:8", ["register:4098:8", "const:1:8"]]
- 00b9aaa4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b9aaa4 bytes 68160038
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33f8d410a9abfee6ce0d7703e8a02bd8"></a>

### [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) → [`00b9e53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9e/00b9e53c.md) FUN_00b9e53c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`00b8b714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md) [`00b8b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md) [`00b9ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md) [`00bb1388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 4件 [`00b8f050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b8f/00b8f050.md) [`00b8f188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b8f/00b8f188.md) [`00ba034c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba034c.md) [`00bb4cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4cc4.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 61.90% / 新版 68.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9ac54"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9ac74"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b9e590"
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
      "unmatched:00b9ac54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e5bc"
      ]
    ],
    [
      "unmatched:00b9ac74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e63c"
      ]
    ]
  ],
  "added": [
    [
      "00b9e590",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e5bc"
      ]
    ],
    [
      "00b9e5b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9e63c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md#insn-00b9ac54) · [`00b9ac74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md#insn-00b9ac74)
- 新版 [`00b9e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9e/00b9e53c.md#insn-00b9e590)

~~~diff
- 00b9ac54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00b9ac54 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b9ac54 bytes 6a0100b5
- 00b9ac74 ["INT_EQUAL", "tmp:0:1", ["register:40c8:8", "const:0:8"]]
- 00b9ac74 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00b9ac74 bytes 790400b4
+ 00b9e590 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
+ 00b9e590 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b9e590 bytes 6a0100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c4366ae8d60a4e5cd2f806d58b3aa4c"></a>

### [`00b9be0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9be0c.md) → [`00b9f748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f748.md) _ZNSt6__ndk127__insertion_sort_incompleteIRZN11flexbuffers7Builder6EndMapEmEUlRKZNS2_6EndMapEmE8TwoValueS5_E_PS3_EEbT0_S9_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5e100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e100.md) · 呼出先 4件 [`00b9bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bb2c.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3c0.md) [`00c5e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e400.md)
- 新版 呼出元 1件 [`00c61a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a20.md) · 呼出先 4件 [`00b9f468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f468.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md) [`00c61ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ce0.md) [`00c61d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d20.md)

変更の種類 constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b9f790",
      "DATA",
      [
        "storage",
        "0030e252",
        "switchD_00b9be60::switchdataD_0030e252",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00b9f790",
      "DATA",
      [
        "storage",
        "0030f7aa",
        "switchD_00b9f79c::switchdataD_0030f7aa",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9be0c.md#insn-00b9be48) · [`00b9be4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9be0c.md#insn-00b9be4c) · [`00b9be50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9be0c.md#insn-00b9be50)
- 新版 [`00b9f784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f748.md#insn-00b9f784) · [`00b9f788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f748.md#insn-00b9f788)

~~~diff
- 00b9be48 ["COPY", "register:4048:8", ["const:30e000:8"]]
+ 00b9f784 ["COPY", "register:4048:8", ["const:30f000:8"]]
- 00b9be48 bytes 89bbfff0
+ 00b9f784 bytes 89bbff90
- 00b9be4c ["COPY", "tmp:0:8", ["const:252:8"]]
- 00b9be4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b9be4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b9be4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00b9f788 ["COPY", "tmp:0:8", ["const:7aa:8"]]
+ 00b9f788 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00b9f788 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00b9f788 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b9be4c bytes 29490991
+ 00b9f788 bytes 29a91e91
- 00b9be50 ["COPY", "register:4050:8", ["const:b9be64:8"]]
- 00b9be50 bytes aa000010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ebab2f942d1d168f8c31b6daec3d473"></a>

### [`00b9c03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c03c.md) → [`00b9f978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f978.md) _ZN11flexbuffers7Builder8WriteAnyERKNS0_5ValueEh

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc30.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3b0.md)
- 新版 呼出元 1件 [`00c61550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61550.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c61cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61cd0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 66.67% / 新版 70.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9c070",
      "DATA",
      [
        "storage",
        "0030e258",
        "switchD_00b9c078::switchdataD_0030e258",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00b9f9ac",
      "DATA",
      [
        "storage",
        "0030f7b0",
        "switchD_00b9f9b4::switchdataD_0030f7b0",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9c060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c03c.md#insn-00b9c060) · [`00b9c064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c03c.md#insn-00b9c064) · [`00b9c068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c03c.md#insn-00b9c068)
- 新版 [`00b9f99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f978.md#insn-00b9f99c) · [`00b9f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f978.md#insn-00b9f9a0)

~~~diff
- 00b9c060 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b9c060 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b9c060 ["CBRANCH", null, ["local:b11:8", "tmp:1:1"]]
+ 00b9f99c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00b9f99c ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
+ 00b9f99c ["CBRANCH", null, ["local:b10:8", "tmp:1:1"]]
- 00b9c060 bytes 28040054
+ 00b9f99c bytes 28040054
- 00b9c064 ["COPY", "register:4048:8", ["const:30e000:8"]]
+ 00b9f9a0 ["COPY", "register:4048:8", ["const:30f000:8"]]
- 00b9c064 bytes 89bbffd0
+ 00b9f9a0 bytes 89bbff90
- 00b9c068 ["COPY", "tmp:0:8", ["const:258:8"]]
- 00b9c068 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b9c068 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b9c068 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b9c068 bytes 29610991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1e325686e6865e5367720d6329598d6"></a>

### [`00b9c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md) → [`00b9fa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9fa5c.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6insertENS_11__wrap_iterIPKhEEmRS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3a0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c61cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61cc0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.43% / 新版 95.43%

CFGの説明率　旧版 80.00% / 新版 82.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c130"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c130"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c134"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9c130",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9c134",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9c1b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9fc08"
      ]
    ]
  ],
  "added": [
    [
      "00b9fa6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b9fa70",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b9faf4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9fc08"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c130) · [`00b9c134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c134) · [`00b9c1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c1b8)

~~~diff
- 00b9c130 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b9c130 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b9c130 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b9c130 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9c130 bytes f44f04a9
- 00b9c134 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b9c134 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b9c134 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b9c134 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9c134 bytes fd7b05a9
- 00b9c1b8 ["CBRANCH", null, ["local:b34:8", "register:102:1"]]
- 00b9c1b8 bytes a2080054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a660447d276aa1ea95003eb5304ce3c6"></a>

### [`00b9c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md) → [`00b9fdc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9fdc8.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6insertIPKhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3b0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c61cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61cd0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.22% / 新版 92.22%

CFGの説明率　旧版 78.57% / 新版 74.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c4f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c684"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c6c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9c4f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9fe98"
      ]
    ],
    [
      "unmatched:00b9c684",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0048"
      ]
    ],
    [
      "00b9ffec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b9c6c4"
      ]
    ]
  ],
  "added": [
    [
      "00b9fe34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b9fe98"
      ]
    ],
    [
      "00b9ffc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0048"
      ]
    ],
    [
      "00b9ffec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0000"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9c4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c4f8) · [`00b9c684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c684) · [`00b9c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c6c0)

~~~diff
- 00b9c4f8 ["CBRANCH", null, ["local:b10:8", "register:102:1"]]
- 00b9c4f8 bytes 22030054
- 00b9c684 ["CBRANCH", null, ["local:b40:8", "register:102:1"]]
- 00b9c684 bytes 42040054
- 00b9c6c0 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b9c6c0 ["CBRANCH", null, ["local:b39:8", "tmp:0:1"]]
- 00b9c6c0 bytes e3010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e78a58d4154a8f5002de26d8f1f1839"></a>

### [`00b9c75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md) → [`00ba0098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0098.md) _ZNSt6__ndk16vectorIN11flexbuffers7Builder5ValueENS_9allocatorIS3_EEE8__appendEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e340.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c61c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c60.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 73.08% / 新版 73.08%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9c7b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00ba00ec"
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
      "unmatched:00b9c7b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba013c"
      ]
    ]
  ],
  "added": [
    [
      "00ba00ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba013c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md#insn-00b9c7b0) · [`00b9c788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md#insn-00b9c788)
- 新版 [`00ba00ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0098.md#insn-00ba00ec) · [`00ba00c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0098.md#insn-00ba00c4)

~~~diff
- 00b9c7b0 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b9c7b0 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00b9c7b0 bytes 83020054
+ 00ba00ec ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00ba00ec ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
+ 00ba00ec bytes 83020054
- 00b9c788 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b9c788 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00b9c788 ["CBRANCH", null, ["local:b6:8", "tmp:1:1"]]
+ 00ba00c4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00ba00c4 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
+ 00ba00c4 ["CBRANCH", null, ["local:b7:8", "tmp:1:1"]]
- 00b9c788 bytes 49020054
+ 00ba00c4 bytes 49020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f09bf340b9b3135e71d284fb422d947"></a>

### [`00b9cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md) → [`00ba0468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0468.md) _ZNSt6__ndk16__treeINS_4pairImmEEN11flexbuffers7Builder19StringOffsetCompareENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS1

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2f0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c61c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c10.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 98.86% / 新版 98.86%

CFGの説明率　旧版 93.33% / 新版 90.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cc88"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00ba05c4"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b9cc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md#insn-00b9cc88) · [`00b9cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md#insn-00b9cb90)
- 新版 [`00ba05c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0468.md#insn-00ba05c4) · [`00ba04cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0468.md#insn-00ba04cc)

~~~diff
- 00b9cc88 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b9cc88 ["RETURN", null, ["register:0:8"]]
- 00b9cc88 bytes c0035fd6
+ 00ba05c4 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00ba05c4 ["RETURN", null, ["register:0:8"]]
+ 00ba05c4 bytes c0035fd6
- 00b9cb90 ["INT_ADD", "register:40f0:8", ["const:b9cb90:8", "const:4:8"]]
- 00b9cb90 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00ba04cc ["INT_ADD", "register:40f0:8", ["const:ba04cc:8", "const:4:8"]]
+ 00ba04cc ["CALL", null, ["callee:00c5cca0:8"]]
- 00b9cb90 bytes fcf10294
+ 00ba04cc bytes f5f10294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14874965b1f49bcf585e0ecc65c1c961"></a>

### [`00b9cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md) → [`00ba06f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba06f8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6StringEEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60fc0.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.53% / 新版 85.53%

CFGの説明率　旧版 25.93% / 新版 23.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cdbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cdbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cdc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9cdbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9cdc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9cdc4",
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
      "00ba06f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ba06fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00ba0700",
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

- 旧版 [`00b9cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9cdbc) · [`00b9cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9cdc0) · [`00b9cdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9cdc4)

~~~diff
- 00b9cdbc ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b9cdbc ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b9cdbc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b9cdbc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b9cdbc bytes f657bda9
- 00b9cdc0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b9cdc0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b9cdc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b9cdc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9cdc0 bytes f44f01a9
- 00b9cdc4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b9cdc4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b9cdc4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b9cdc4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9cdc4 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df67e74a63f21e579d498b928cb8319d"></a>

### [`00b9ceec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md) → [`00ba0828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0828.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection10SchemaFileEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6b0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60fd0.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.16% / 新版 88.16%

CFGの説明率　旧版 25.93% / 新版 21.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cf1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cf6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9cf7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9cf14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba085c"
      ]
    ],
    [
      "unmatched:00b9cf70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba08c8"
      ]
    ],
    [
      "00ba08c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b9cf78"
      ]
    ]
  ],
  "added": [
    [
      "00ba0850",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba085c"
      ]
    ],
    [
      "00ba08ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba08c8"
      ]
    ],
    [
      "00ba08c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba08b4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9cf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cf14) · [`00b9cf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cf1c) · [`00b9cf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cf6c)

~~~diff
- 00b9cf14 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b9cf14 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b9cf14 ["CBRANCH", null, ["local:b3:8", "tmp:1:1"]]
- 00b9cf14 bytes 68000054
- 00b9cf1c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:68:8"]]
- 00b9cf1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b9cf1c bytes 883600f9
- 00b9cf6c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b9cf6c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b9cf6c ["COPY", "tmp:2:8", ["register:4048:8"]]
- 00b9cf6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b9cf6c bytes 3f010039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67b2259f3f6ecb692578bb8d29dbc266"></a>

### [`00b9d01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md) → [`00ba0958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0958.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection7ServiceEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d710.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c61030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61030.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 57.69% / 新版 53.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d110"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d12c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00ba0a4c"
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
      "unmatched:00b9d070",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba09c4"
      ]
    ]
  ],
  "added": [
    [
      "00ba09ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba09c4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9d070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d070) · [`00b9d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d110) · [`00b9d12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d12c)

~~~diff
- 00b9d070 ["CBRANCH", null, ["local:b6:8", "register:102:1"]]
- 00b9d070 bytes c2000054
- 00b9d110 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b9d110 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00b9d110 bytes 0a0100f9
- 00b9d12c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:48:8"]]
- 00b9d12c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b9d12c bytes 882600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4938185e9c617292e2bce521be0e5bcb"></a>

### [`00b9d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md) → [`00ba0a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0a88.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIN10reflection6ObjectEEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d690.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60fb0.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 61.54% / 新版 59.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d18c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d1d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00ba0ac8"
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
      "unmatched:00b9d18c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0b28"
      ]
    ],
    [
      "unmatched:00b9d1d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0b28"
      ]
    ]
  ],
  "added": [
    [
      "00ba0ac8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0b28"
      ]
    ],
    [
      "00ba0b0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0b28"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9d18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md#insn-00b9d18c) · [`00b9d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md#insn-00b9d1d0)
- 新版 [`00ba0ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0a88.md#insn-00ba0ac8)

~~~diff
- 00b9d18c ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
- 00b9d18c bytes 00030054
- 00b9d1d0 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
- 00b9d1d0 bytes e0000054
+ 00ba0ac8 ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
+ 00ba0ac8 bytes 00030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60060c3a9ca43187fb729829d9683b22"></a>

### [`00b9d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md) → [`00ba0ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0ce8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection6ObjectEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6e0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c61000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61000.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.16% / 新版 88.16%

CFGの説明率　旧版 44.83% / 新版 52.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d424"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d428"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d42c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9d3ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0d88"
      ]
    ],
    [
      "unmatched:00b9d430",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0d88"
      ]
    ]
  ],
  "added": [
    [
      "00ba0d28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0d88"
      ]
    ],
    [
      "00ba0d6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0d88"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9d3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d3ec) · [`00b9d424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d424) · [`00b9d428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d428)

~~~diff
- 00b9d3ec ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00b9d3ec bytes 00030054
- 00b9d424 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00b9d424 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b9d424 bytes 892200f9
- 00b9d428 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
- 00b9d428 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b9d428 bytes 883200b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-006ad97e1007562e43a3c167437faecc"></a>

### [`00b9d60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md) → [`00ba0f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0f48.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection5FieldEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6d0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ff0.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 55.56% / 新版 57.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d71c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00ba1058"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9d6a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9d6a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0fd4"
      ]
    ]
  ],
  "added": [
    [
      "00ba0fe4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba0fd4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9d6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md#insn-00b9d6a8) · [`00b9d71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md#insn-00b9d71c)
- 新版 [`00ba0fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba0/00ba0f48.md#insn-00ba0fe4)

~~~diff
- 00b9d6a8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b9d6a8 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b9d6a8 bytes 81ffff54
- 00b9d71c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:48:8"]]
- 00b9d71c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b9d71c bytes 882600f9
+ 00ba0fe4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00ba0fe4 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
+ 00ba0fe4 bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe4bcff5f5a762c0cdaa764d35adc4fa"></a>

### [`00b9dacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dacc.md) → [`00ba1408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba1408.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE26CreateVectorOfSortedTablesIN10reflection8KeyValueENSt6__ndk19allocatorINS_6OffsetIS4_EEEEEENS

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d650.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb80.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60f70.md) · 呼出先 7件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4a0.md) [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 97.46% / 新版 97.46%

CFGの説明率　旧版 96.67% / 新版 93.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9dc9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00ba15d8"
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
      "00ba1440",
      "READ",
      [
        "storage",
        "00c9cbb8",
        null,
        "pointer"
      ]
    ],
    [
      "00ba1468",
      "READ",
      [
        "storage",
        "00c9c850",
        null,
        "pointer"
      ]
    ],
    [
      "00ba147c",
      "PARAM",
      [
        "storage",
        "00310521",
        "_ZSt7nothrow",
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00ba1440",
      "READ",
      [
        "storage",
        "00ca08d8",
        null,
        "pointer"
      ]
    ],
    [
      "00ba1468",
      "READ",
      [
        "storage",
        "00ca0570",
        null,
        "pointer"
      ]
    ],
    [
      "00ba147c",
      "PARAM",
      [
        "storage",
        "00311a79",
        "_ZSt7nothrow",
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9dc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dacc.md#insn-00b9dc9c) · [`00b9daf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dacc.md#insn-00b9daf4)
- 新版 [`00ba15d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba1408.md#insn-00ba15d8) · [`00ba1430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba1408.md#insn-00ba1430)

~~~diff
- 00b9dc9c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b9dc9c ["RETURN", null, ["register:0:8"]]
- 00b9dc9c bytes c0035fd6
+ 00ba15d8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00ba15d8 ["RETURN", null, ["register:0:8"]]
+ 00ba15d8 bytes c0035fd6
- 00b9daf4 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00ba1430 ["COPY", "register:4050:8", ["const:ca0000:8"]]
- 00b9daf4 bytes ea0700f0
+ 00ba1430 bytes ea0700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1eb8f16ca185cae8a2e2608dc4058752"></a>

### [`00b9ddb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md) → [`00ba16f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba16f4.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EEEEvT

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) [`00c5df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df00.md) [`00c5dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfa0.md)
- 新版 呼出元 1件 [`00c61790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61790.md) · 呼出先 4件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61790.md) [`00c61820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61820.md) [`00c618c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c618c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.97% / 新版 86.97%

CFGの説明率　旧版 83.78% / 新版 78.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9df68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00ba18a4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9df6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9df6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba1834"
      ]
    ]
  ],
  "added": [
    [
      "00ba18a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba1834"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9df68) · [`00b9df6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9df6c) · [`00b9e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9e0ec)

~~~diff
- 00b9df68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4:8"]]
- 00b9df68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:4"]]
- 00b9df68 bytes 1c0500b9
- 00b9df6c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b9df6c ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00b9df6c bytes 61fcff54
- 00b9e0ec ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b9e0ec ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b9e0ec ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00b9e0ec ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00b9e0ec bytes 0801891a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af6ffa0757e63f1b9929e5d0273a6019"></a>

### [`00b9e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md) → [`00ba1bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba1bc0.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfa0.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) [`00c5e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e060.md)
- 新版 呼出元 1件 [`00c618c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c618c0.md) · 呼出先 3件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61790.md) [`00c61980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61980.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.83% / 新版 83.83%

CFGの説明率　旧版 52.94% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9e288"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9e288"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9e28c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9e288",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9e28c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9e290",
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
      "00ba1bc4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00ba1bc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00ba1bcc",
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

- 旧版 [`00b9e288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e288) · [`00b9e28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e28c) · [`00b9e290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e290)

~~~diff
- 00b9e288 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b9e288 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b9e288 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b9e288 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9e288 bytes fc6f01a9
- 00b9e28c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b9e28c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b9e28c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b9e28c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9e28c bytes fa6702a9
- 00b9e290 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b9e290 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b9e290 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b9e290 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9e290 bytes f85f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6ba88b408ba07a08a5427e59685e3b0"></a>

### [`00b9ec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md) → [`00ba254c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba2/00ba254c.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6Offse

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0c0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5e000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e000.md)
- 新版 呼出元 1件 [`00c619e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c619e0.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61920.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 95.63% / 新版 95.63%

CFGの説明率　旧版 94.34% / 新版 96.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9ec20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9ec20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9ec24"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9ec20",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9ec24",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b9ec28",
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
      "00ba255c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ba2560",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00ba2564",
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

- 旧版 [`00b9ec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9ec20) · [`00b9ec24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9ec24) · [`00b9ec28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9ec28)

~~~diff
- 00b9ec20 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b9ec20 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b9ec20 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b9ec20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9ec20 bytes f65706a9
- 00b9ec24 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b9ec24 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b9ec24 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00b9ec24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9ec24 bytes f44f07a9
- 00b9ec28 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b9ec28 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b9ec28 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b9ec28 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b9ec28 bytes fd7b08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7a240dd5fc4e3a1776a47735175dc51"></a>

### [`00b9f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md) → [`00ba2960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba2/00ba2960.md) FUN_00ba2960

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b9e630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00ba1f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba1f6c.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.09% / 新版 85.09%

CFGの説明率　旧版 68.18% / 新版 57.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9f174"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9f1d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b9f1d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b9f100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a50"
      ]
    ],
    [
      "unmatched:00b9f138",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a64"
      ]
    ],
    [
      "unmatched:00b9f17c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a8c"
      ]
    ]
  ],
  "added": [
    [
      "00ba2a3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a50"
      ]
    ],
    [
      "00ba2a74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a64"
      ]
    ],
    [
      "00ba2ab8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba2a8c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9f100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md#insn-00b9f100) · [`00b9f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md#insn-00b9f130) · [`00b9f138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md#insn-00b9f138)

~~~diff
- 00b9f100 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00b9f100 bytes a0000054
- 00b9f130 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00b9f130 ["INT_EQUAL", "tmp:1:1", ["register:4058:8", "const:0:8"]]
- 00b9f130 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 00b9f130 ["INT_SDIV", "tmp:0:8", ["register:4060:8", "register:4058:8"]]
- 00b9f130 bytes 8b0dcb9a
- 00b9f138 ["INT_NOTEQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 00b9f138 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00b9f138 bytes 8bffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4f97b258eecf0e7ccace3b907700a14"></a>

### [`00ba0228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md) → [`00ba3b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba3/00ba3b64.md) _ZNK10reflection5Field6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc80.md) · 呼出先 2件 [`00c5dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc70.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)
- 新版 呼出元 1件 [`00c615a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c615a0.md) · 呼出先 2件 [`00c61590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61590.md) [`00c61600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61600.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 75.65% / 新版 75.65%

CFGの説明率　旧版 39.62% / 新版 38.39%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 39件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba03c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba0410"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba041c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00ba4004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3b94"
      ]
    ],
    [
      "00ba3cec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3d00"
      ]
    ],
    [
      "unmatched:00ba03c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3d74"
      ]
    ]
  ],
  "added": [
    [
      "00ba3b88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3b94"
      ]
    ],
    [
      "00ba3cec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3d6c"
      ]
    ],
    [
      "00ba3d04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba3d74"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba03c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md#insn-00ba03c8) · [`00ba0410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md#insn-00ba0410) · [`00ba041c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md#insn-00ba041c)

~~~diff
- 00ba03c8 ["CBRANCH", null, ["local:b50:8", "register:102:1"]]
- 00ba03c8 bytes 82030054
- 00ba0410 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba0410 ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
- 00ba0410 bytes e3f9ff54
- 00ba041c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba041c ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
- 00ba041c bytes 83f9ff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-766788ceaffec9965f1f2df203d22e23"></a>

### [`00ba2cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md) → [`00ba65ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba65ec.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9NamespaceEEENS_19__map_value

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e290.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61bb0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 86.67% / 新版 83.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba2d0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00ba6648"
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
      "unmatched:00ba2d0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba66d4"
      ]
    ]
  ],
  "added": [
    [
      "00ba6648",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba66d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md#insn-00ba2d0c) · [`00ba2cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md#insn-00ba2cd8)
- 新版 [`00ba6648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba65ec.md#insn-00ba6648) · [`00ba6614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba65ec.md#insn-00ba6614)

~~~diff
- 00ba2d0c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00ba2d0c ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00ba2d0c bytes 680400b4
+ 00ba6648 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00ba6648 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
+ 00ba6648 bytes 680400b4
- 00ba2cd8 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00ba2cd8 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
+ 00ba6614 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
+ 00ba6614 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00ba2cd8 bytes 570600b4
+ 00ba6614 bytes 570600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0a5a8352ccc8ec2bedd45c46f36f4b3"></a>

### [`00ba34c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md) → [`00ba6dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba6dfc.md) _ZN11flatbuffers15vector_downwardIjE10reallocateEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)
- 新版 呼出元 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c60aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60aa0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 94.67% / 新版 94.67%

CFGの説明率　旧版 81.25% / 新版 86.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba3550"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00ba6e8c"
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
      "unmatched:00ba3550",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00ba6e8c",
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

- 旧版 [`00ba3550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md#insn-00ba3550) · [`00ba3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md#insn-00ba3528)
- 新版 [`00ba6e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba6dfc.md#insn-00ba6e8c) · [`00ba6e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba6dfc.md#insn-00ba6e64)

~~~diff
- 00ba3550 ["COPY", "register:0:8", ["register:4040:8"]]
- 00ba3550 ["INT_ADD", "register:40f0:8", ["const:ba3550:8", "const:4:8"]]
- 00ba3550 ["CALLIND", null, ["register:0:8"]]
- 00ba3550 bytes 00013fd6
+ 00ba6e8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00ba6e8c ["INT_ADD", "register:40f0:8", ["const:ba6e8c:8", "const:4:8"]]
+ 00ba6e8c ["CALLIND", null, ["register:0:8"]]
+ 00ba6e8c bytes 00013fd6
- 00ba3528 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00ba3528 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00ba6e64 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
+ 00ba6e64 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00ba3528 bytes 950100b4
+ 00ba6e64 bytes 950100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a2a9432807cb2be5b6e4b62baa5e10b"></a>

### [`00ba35ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md) → [`00ba6f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba6/00ba6f28.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EEEEvT0_S

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5de40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de40.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de40.md) [`00c5ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ded0.md) [`00c5df70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df70.md)
- 新版 呼出元 1件 [`00c61760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61760.md) · 呼出先 4件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61760.md) [`00c617f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c617f0.md) [`00c61890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61890.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 82.08% / 新版 82.08%

CFGの説明率　旧版 50.60% / 新版 49.41%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba3684"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba369c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba3960"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba382c",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba3960",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba730c"
      ]
    ],
    [
      "unmatched:00ba39a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba7338"
      ]
    ]
  ],
  "added": [
    [
      "00ba7168",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ba729c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba730c"
      ]
    ],
    [
      "00ba72e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba7338"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba3684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba3684) · [`00ba369c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba369c) · [`00ba3960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba3960)

~~~diff
- 00ba3684 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba3684 ["COPY", "tmp:1:4", ["register:40c0:4"]]
- 00ba3684 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00ba3684 ["COPY", "tmp:1:4", ["register:40b8:4"]]
- 00ba3684 bytes 0233971a
- 00ba369c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00ba369c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba369c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00ba369c ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00ba369c bytes 0801891a
- 00ba3960 ["CBRANCH", null, ["local:b42:8", "register:102:1"]]
- 00ba3960 bytes 82030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbb1a69d6499627963b9715c5f18aa74"></a>

### [`00ba428c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md) → [`00ba7bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba7/00ba7bc8.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e030.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61950.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.55% / 新版 64.55%

CFGの説明率　旧版 15.00% / 新版 9.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba4290"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba4290"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba4294"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba4290",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba4294",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba4298",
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
      "00ba7bcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00ba7bd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00ba7bd4",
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

- 旧版 [`00ba4290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md#insn-00ba4290) · [`00ba4294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md#insn-00ba4294) · [`00ba4298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md#insn-00ba4298)

~~~diff
- 00ba4290 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00ba4290 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00ba4290 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00ba4290 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba4290 bytes fc6f01a9
- 00ba4294 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00ba4294 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00ba4294 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00ba4294 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba4294 bytes fa6702a9
- 00ba4298 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00ba4298 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00ba4298 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00ba4298 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba4298 bytes f85f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc8555300d5493e3930c22b9109a3cd0"></a>

### [`00ba4720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md) → [`00ba805c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba8/00ba805c.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EES

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfd0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c618f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c618f0.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 18.18% / 新版 17.39%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba4740"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba4778"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba47e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba4740",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba8178"
      ]
    ],
    [
      "unmatched:00ba4778",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba8178"
      ]
    ]
  ],
  "added": [
    [
      "00ba807c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba8178"
      ]
    ],
    [
      "00ba80b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ba8178"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba4740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md#insn-00ba4740) · [`00ba4778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md#insn-00ba4778) · [`00ba47e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md#insn-00ba47e0)

~~~diff
- 00ba4740 ["CBRANCH", null, ["local:b16:8", "register:101:1"]]
- 00ba4740 bytes e0070054
- 00ba4778 ["CBRANCH", null, ["local:b16:8", "register:101:1"]]
- 00ba4778 bytes 20060054
- 00ba47e0 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba47e0 ["COPY", "tmp:1:4", ["register:40e0:4"]]
- 00ba47e0 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00ba47e0 ["COPY", "tmp:1:4", ["register:40d8:4"]]
- 00ba47e0 bytes 82339b1a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bbae641d8778091a5c7f820eb4c6d37"></a>

### [`00ba56c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md) → [`00ba8ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba8/00ba8ffc.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e040.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61960.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.55% / 新版 64.55%

CFGの説明率　旧版 6.25% / 新版 7.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba56c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba56c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba56c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba56c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba56c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba56cc",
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
      "00ba9000",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00ba9004",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00ba9008",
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

- 旧版 [`00ba56c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md#insn-00ba56c4) · [`00ba56c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md#insn-00ba56c8) · [`00ba56cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md#insn-00ba56cc)

~~~diff
- 00ba56c4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00ba56c4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00ba56c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00ba56c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba56c4 bytes fc6f01a9
- 00ba56c8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00ba56c8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00ba56c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00ba56c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba56c8 bytes fa6702a9
- 00ba56cc ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00ba56cc ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00ba56cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00ba56cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba56cc bytes f85f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e47e2533311228392e02ae8bdd6ebee"></a>

### [`00ba5b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5b54.md) → [`00ba9490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba9/00ba9490.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfe0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61900.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 80.77% / 新版 80.77%

CFGの説明率　旧版 31.58% / 新版 30.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba5c2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00ba9568"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba5c88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba5c7c",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba5c80",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ba95b8",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ba95bc",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba5c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5b54.md#insn-00ba5c2c) · [`00ba5c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5b54.md#insn-00ba5c88)
- 新版 [`00ba9568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba9/00ba9490.md#insn-00ba9568)

~~~diff
- 00ba5c2c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00ba5c2c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba5c2c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00ba5c2c ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00ba5c2c bytes 0801891a
- 00ba5c88 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00ba5c88 ["RETURN", null, ["register:0:8"]]
- 00ba5c88 bytes c0035fd6
+ 00ba9568 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00ba9568 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00ba9568 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00ba9568 ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
+ 00ba9568 bytes 0801891a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc27eadeadfa533690791dbe8dbb54ec"></a>

### [`00ba6af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md) → [`00baa430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baa/00baa430.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e020.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61940.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 55.45% / 新版 55.45%

CFGの説明率　旧版 2.78% / 新版 4.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba6af8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba6af8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba6afc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba6af8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba6afc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba6b00",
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
      "00baa434",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00baa438",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00baa43c",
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

- 旧版 [`00ba6af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md#insn-00ba6af8) · [`00ba6afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md#insn-00ba6afc) · [`00ba6b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md#insn-00ba6b00)

~~~diff
- 00ba6af8 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00ba6af8 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00ba6af8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00ba6af8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba6af8 bytes fc6f01a9
- 00ba6afc ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00ba6afc ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00ba6afc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00ba6afc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba6afc bytes fa6702a9
- 00ba6b00 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00ba6b00 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00ba6b00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00ba6b00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba6b00 bytes f85f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f067914a0bcc136206a2815b8a315c90"></a>

### [`00ba6f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6f88.md) → [`00baa8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baa/00baa8c4.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EESA

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfc0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c618e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c618e0.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 88.46% / 新版 88.46%

CFGの説明率　旧版 47.06% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba70bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00baa9f8"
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
      "unmatched:00ba70b0",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba70b4",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00baa9ec",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00baa9f0",
      "READ",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba70bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6f88.md#insn-00ba70bc) · [`00ba7030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6f88.md#insn-00ba7030)
- 新版 [`00baa9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baa/00baa8c4.md#insn-00baa9f8)

~~~diff
- 00ba70bc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00ba70bc ["RETURN", null, ["register:0:8"]]
- 00ba70bc bytes c0035fd6
+ 00baa9f8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00baa9f8 ["RETURN", null, ["register:0:8"]]
+ 00baa9f8 bytes c0035fd6
- 00ba7030 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00ba7030 ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
- 00ba7030 ["INT_ZEXT", "register:4058:8", ["tmp:1:4"]]
- 00ba7030 bytes 0b0140b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dac8c36f6d8cc70752e3214c03d04e19"></a>

### [`00ba70c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md) → [`00baa9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baa/00baa9fc.md) FUN_00baa9fc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00ba66cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00baa008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baa/00baa008.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.58% / 新版 81.58%

CFGの説明率　旧版 59.57% / 新版 59.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba70c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba70c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba70c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba70c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba70c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba70c8",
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
      "00baa9fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00baaa00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00baaa04",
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

- 旧版 [`00ba70c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md#insn-00ba70c0) · [`00ba70c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md#insn-00ba70c4) · [`00ba70c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md#insn-00ba70c8)

~~~diff
- 00ba70c0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00ba70c0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00ba70c0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00ba70c0 bytes f50f1df8
- 00ba70c4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ba70c4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ba70c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00ba70c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba70c4 bytes f44f01a9
- 00ba70c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ba70c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ba70c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00ba70c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba70c8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bd96be5351fb15c919d4cf8d3333368"></a>

### [`00ba83bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md) → [`00babcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bab/00babcf8.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dff0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61910.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 44.44% / 新版 47.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba83cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba83cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba83d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba83cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ba83d0",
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
      "00babd08",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00babd0c",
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

- 旧版 [`00ba83cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md#insn-00ba83cc) · [`00ba83d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md#insn-00ba83d0)
- 新版 [`00babd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bab/00babcf8.md#insn-00babd08)

~~~diff
- 00ba83cc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ba83cc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ba83cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00ba83cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba83cc bytes f44f04a9
- 00ba83d0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ba83d0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ba83d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00ba83d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ba83d0 bytes fd7b05a9
+ 00babd08 ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00babd08 ["COPY", "tmp:1:8", ["register:4098:8"]]
+ 00babd08 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
+ 00babd08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00babd08 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed62ad730180bf8c6efdade4160c4469"></a>

### [`00ba935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md) → [`00bacc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bac/00bacc98.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6Offse

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e010.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61930.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.82% / 新版 61.82%

CFGの説明率　旧版 5.56% / 新版 7.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba94b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bacdf0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9438"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba9438",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bace00"
      ]
    ],
    [
      "unmatched:00ba94b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bace00"
      ]
    ],
    [
      "unmatched:00ba94bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00ba9440"
      ]
    ]
  ],
  "added": [
    [
      "00bacd74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bace00"
      ]
    ],
    [
      "00bacdec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bace00"
      ]
    ],
    [
      "00bacdf8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bacd7c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba9438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md#insn-00ba9438) · [`00ba94a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md#insn-00ba94a8) · [`00ba94b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md#insn-00ba94b0)

~~~diff
- 00ba9438 ["CBRANCH", null, ["local:b23:8", "register:101:1"]]
- 00ba9438 bytes 60040054
- 00ba94a8 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00ba94a8 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba94a8 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00ba94a8 ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00ba94a8 bytes 0801891a
- 00ba94b0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00ba94b0 ["CBRANCH", null, ["local:b23:8", "tmp:0:1"]]
- 00ba94b0 bytes a1000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9f1a6c1a4bc32a179eb5f164ea9912e"></a>

### [`00ba9514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md) → [`00bace50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bac/00bace50.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6Of

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e070.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfb0.md)
- 新版 呼出元 1件 [`00c61990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61990.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c618d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c618d0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 72.68% / 新版 72.68%

CFGの説明率　旧版 35.38% / 新版 36.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9750"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9750"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba976c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00baced4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad064"
      ]
    ],
    [
      "unmatched:00ba96fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00ba9764"
      ]
    ],
    [
      "unmatched:00ba9710",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00ba9728"
      ]
    ]
  ],
  "added": [
    [
      "00baced4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00baceec"
      ]
    ],
    [
      "00bacf1c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bacf08"
      ]
    ],
    [
      "00bad038",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad0a0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba96b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba96b4) · [`00ba96fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba96fc) · [`00ba9710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba9710)

~~~diff
- 00ba96b4 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00ba96b4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba96b4 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00ba96b4 ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 00ba96b4 bytes 0801891a
- 00ba96fc ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba96fc ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00ba96fc ["CBRANCH", null, ["local:b36:8", "tmp:1:1"]]
- 00ba96fc bytes 49030054
- 00ba9710 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba9710 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00ba9710 ["CBRANCH", null, ["local:b28:8", "tmp:1:1"]]
- 00ba9710 bytes c9000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ccdbc5509864940028953211bb1c250"></a>

### [`00ba9cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md) → [`00bad5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bad/00bad5fc.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_co

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dda0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c616c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c616c0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 75.36% / 新版 75.36%

CFGの説明率　旧版 26.92% / 新版 24.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9cf4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9d38"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ba9d40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ba9d44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad63c"
      ]
    ],
    [
      "unmatched:00ba9db4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad6f8"
      ]
    ]
  ],
  "added": [
    [
      "00bad680",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad63c"
      ]
    ],
    [
      "00bad6f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bad6f8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ba9cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md#insn-00ba9cf4) · [`00ba9d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md#insn-00ba9d38) · [`00ba9d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md#insn-00ba9d40)

~~~diff
- 00ba9cf4 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00ba9cf4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba9cf4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00ba9cf4 ["COPY", "register:40b0:8", ["tmp:0:8"]]
- 00ba9cf4 bytes 7601899a
- 00ba9d38 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00ba9d38 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00ba9d38 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00ba9d38 ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00ba9d38 bytes 78018a9a
- 00ba9d40 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00ba9d40 ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00ba9d40 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00ba9d40 ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 00ba9d40 bytes c232989a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c4b156b9c1e23e394db94fa40bcd0b5"></a>

### [`00baa184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md) → [`00badac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bad/00badac0.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_valu

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dde0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61700.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 56.52% / 新版 56.52%

CFGの説明率　旧版 12.82% / 新版 20.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa184"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa184"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa188"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baa184",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baa188",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baa18c",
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
      "00badac0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00badac4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00badac8",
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

- 旧版 [`00baa184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md#insn-00baa184) · [`00baa188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md#insn-00baa188) · [`00baa18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md#insn-00baa18c)

~~~diff
- 00baa184 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00baa184 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00baa184 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00baa184 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00baa184 bytes f85fbca9
- 00baa188 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00baa188 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00baa188 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00baa188 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baa188 bytes f65701a9
- 00baa18c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00baa18c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00baa18c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00baa18c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baa18c bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-488654b12695df70528194176faeaba6"></a>

### [`00baa298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md) → [`00badbd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bad/00badbd4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e280.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ba0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 72.46% / 新版 72.46%

CFGの説明率　旧版 26.67% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa310"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa318"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa31c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baa31c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00badc14"
      ]
    ],
    [
      "unmatched:00baa38c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00badcd0"
      ]
    ]
  ],
  "added": [
    [
      "00badc58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00badc14"
      ]
    ],
    [
      "00badcc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00badcd0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00baa310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md#insn-00baa310) · [`00baa318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md#insn-00baa318) · [`00baa31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md#insn-00baa31c)

~~~diff
- 00baa310 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00baa310 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baa310 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00baa310 ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00baa310 bytes 78018a9a
- 00baa318 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00baa318 ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00baa318 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00baa318 ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 00baa318 bytes c232989a
- 00baa31c ["INT_EQUAL", "tmp:0:1", ["register:4010:8", "const:0:8"]]
- 00baa31c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00baa31c bytes e2fdffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8cc95bceceeca3de932156844b1e8a3"></a>

### [`00baa3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md) → [`00badce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bad/00badce8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e270.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b90.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 84.72% / 新版 84.72%

CFGの説明率　旧版 61.11% / 新版 70.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa3ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa3f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa424"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baa45c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00baddac"
      ]
    ]
  ],
  "added": [
    [
      "00badd98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00baddac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00baa3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md#insn-00baa3ec) · [`00baa3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md#insn-00baa3f0) · [`00baa424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md#insn-00baa424)

~~~diff
- 00baa3ec ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00baa3ec ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baa3ec ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00baa3ec ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00baa3ec bytes 7801899a
- 00baa3f0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00baa3f0 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00baa3f0 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00baa3f0 ["INT_ADD", "tmp:1:8", ["register:4010:8", "const:1:8"]]
- 00baa3f0 bytes 5515829a
- 00baa424 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00baa424 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baa424 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00baa424 ["COPY", "register:40c8:8", ["tmp:0:8"]]
- 00baa424 bytes 3901889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d7a4e7dc29258eac5c2a73114571672"></a>

### [`00baa6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md) → [`00bae02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bae/00bae02c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_com

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1e0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b00.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.20% / 新版 94.20%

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
      "site": "00baa724"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baa728"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bae060"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00baa724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md#insn-00baa724) · [`00baa728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md#insn-00baa728)
- 新版 [`00bae060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bae/00bae02c.md#insn-00bae060)

~~~diff
- 00baa724 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00baa724 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baa724 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00baa724 ["COPY", "register:40b0:8", ["tmp:0:8"]]
- 00baa724 bytes 7601899a
- 00baa728 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00baa728 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00baa728 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00baa728 ["INT_ADD", "tmp:1:8", ["register:4008:8", "const:1:8"]]
- 00baa728 bytes 5515819a
+ 00bae060 ["COPY", "tmp:0:8", ["register:4058:8"]]
+ 00bae060 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bae060 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00bae060 ["COPY", "register:40b0:8", ["tmp:0:8"]]
+ 00bae060 bytes 7601899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3ef66a5ff95e4a9a38c84f0cfda96e6"></a>

### [`00baac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md) → [`00bae54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bae/00bae54c.md) _ZNSt6__ndk16__treeIN11flatbuffers6OffsetINS1_6StringEEENS1_21FlatBufferBuilderImplILb0EE19StringOffsetCompareENS_9allocatorIS4_EEE25__empla

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e170.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c61a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a90.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 19.23% / 新版 16.13%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baac20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baac20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baac24"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baac20",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baac24",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baacdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae634"
      ]
    ]
  ],
  "added": [
    [
      "00bae55c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bae560",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bae618",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae634"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00baac20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baac20) · [`00baac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baac24) · [`00baacdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baacdc)

~~~diff
- 00baac20 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00baac20 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00baac20 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00baac20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baac20 bytes f44f04a9
- 00baac24 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00baac24 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00baac24 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00baac24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baac24 bytes fd7b05a9
- 00baacdc ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00baacdc ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00baacdc bytes e1000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c578c37d2e4e0efdb32d68d35ef0b601"></a>

### [`00baaf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md) → [`00bae878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bae/00bae878.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ddd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddd0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c616f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c616f0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 72.46% / 新版 72.46%

CFGの説明率　旧版 24.00% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 7件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baaf58"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baafb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baafbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baaf58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae970"
      ]
    ],
    [
      "unmatched:00baafc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae8b8"
      ]
    ]
  ],
  "added": [
    [
      "00bae894",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae970"
      ]
    ],
    [
      "00bae8fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bae8b8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00baaf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md#insn-00baaf58) · [`00baafb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md#insn-00baafb4) · [`00baafbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md#insn-00baafbc)

~~~diff
- 00baaf58 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00baaf58 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00baaf58 bytes f70600b4
- 00baafb4 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00baafb4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baafb4 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00baafb4 ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00baafb4 bytes 78018a9a
- 00baafbc ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00baafbc ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00baafbc ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00baafbc ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 00baafbc bytes c232989a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afd6819bd45ad7409ec2d39297f1ecb9"></a>

### [`00bac220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md) → [`00bafb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baf/00bafb5c.md) FUN_00bafb5c

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b81150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81150.md) [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md) [`00c5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4e0.md) [`00c5d4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4f0.md)
- 新版 呼出元 2件 [`00b84a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84a8c.md) [`00b84e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d200.md) [`00c5d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d210.md) [`00c60e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e00.md) [`00c60e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e10.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.17% / 新版 47.17%

CFGの説明率　旧版 16.94% / 新版 14.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 65件, `unresolved_call_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bac23c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bac678"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bac7f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bac23c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bac258",
      "DATA",
      [
        "storage",
        "0030e273",
        "switchD_00bac268::switchdataD_0030e273",
        "byte"
      ]
    ],
    [
      "00bafba4",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00bac4e0"
      ]
    ]
  ],
  "added": [
    [
      "00bafb78",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00bafb94",
      "DATA",
      [
        "storage",
        "0030f7cb",
        "switchD_00bafba4::switchdataD_0030f7cb",
        "byte"
      ]
    ],
    [
      "00bafba4",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00bafe1c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bac23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md#insn-00bac23c) · [`00bac284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md#insn-00bac284) · [`00bac28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md#insn-00bac28c)

~~~diff
- 00bac23c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00bac23c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bac23c bytes e80700f9
- 00bac284 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bac284 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bac284 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bac284 ["COPY", "register:40a8:8", ["tmp:0:8"]]
- 00bac284 bytes 5501899a
- 00bac28c ["INT_EQUAL", "tmp:0:1", ["register:4048:4", "const:0:4"]]
- 00bac28c ["CBRANCH", null, ["local:b119:8", "tmp:0:1"]]
- 00bac28c bytes a91f0034
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4513cf391e2f576ab24df1dc2b602e8a"></a>

### [`00baf0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md) → [`00bb2a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2a14.md) FUN_00bb2a14

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`00bb2048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2048.md) [`00bb2cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2cc0.md) [`00bb31a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb31a8.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 87.13% / 新版 87.13%

CFGの説明率　旧版 64.29% / 新版 73.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf114"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf158"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf1b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baf114",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2ac0"
      ]
    ],
    [
      "unmatched:00baf1c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2bcc"
      ]
    ],
    [
      "unmatched:00baf248",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2c74"
      ]
    ]
  ],
  "added": [
    [
      "00bb2a50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2ac0"
      ]
    ],
    [
      "00bb2b04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2bcc"
      ]
    ],
    [
      "00bb2b84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb2c74"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00baf114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf114) · [`00baf158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf158) · [`00baf1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf1b4)

~~~diff
- 00baf114 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00baf114 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00baf114 bytes 81030054
- 00baf158 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00baf158 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00baf158 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00baf158 ["INT_ADD", "tmp:1:8", ["register:40b8:8", "const:1:8"]]
- 00baf158 bytes 4015979a
- 00baf1b4 ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00baf1b4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00baf1b4 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00baf1b4 ["COPY", "register:40d8:8", ["tmp:0:8"]]
- 00baf1b4 bytes 9b018a9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac1a26e696af5b6c7e5adcc6d1966e98"></a>

### [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) → [`00bb2cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2cc0.md) FUN_00bb2cc0

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00baf58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md) [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) · 呼出先 2件 [`00baf0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`00bb2048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2048.md) [`00bb2ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2ec8.md) [`00bb31a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb31a8.md) · 呼出先 2件 [`00bb2a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2a14.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.69% / 新版 97.69%

CFGの説明率　旧版 86.36% / 新版 86.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf394"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf394"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf398"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baf394",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baf398",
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
      "00bb2cd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bb2cd4",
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

- 旧版 [`00baf394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md#insn-00baf394) · [`00baf398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md#insn-00baf398)
- 新版 [`00bb2cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2cc0.md#insn-00bb2cd0)

~~~diff
- 00baf394 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00baf394 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00baf394 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00baf394 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baf394 bytes f44f04a9
- 00baf398 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00baf398 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00baf398 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00baf398 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baf398 bytes fd7b05a9
+ 00bb2cd0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00bb2cd0 ["COPY", "tmp:1:8", ["register:4098:8"]]
+ 00bb2cd0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
+ 00bb2cd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00bb2cd0 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-084cb0f2f8e696d23758311b647c0b68"></a>

### [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) → [`00bb31a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb31a8.md) FUN_00bb31a8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) · 呼出先 4件 [`00baf0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md) [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) [`00baf58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00bb2048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2048.md) · 呼出先 4件 [`00bb2a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2a14.md) [`00bb2cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2cc0.md) [`00bb2ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb2/00bb2ec8.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 93.40% / 新版 93.40%

CFGの説明率　旧版 81.94% / 新版 81.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf870"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf870"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00baf874"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00baf870",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baf874",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00baf878",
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
      "00bb31ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bb31b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bb31b4",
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

- 旧版 [`00baf870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md#insn-00baf870) · [`00baf874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md#insn-00baf874) · [`00baf878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md#insn-00baf878)

~~~diff
- 00baf870 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00baf870 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00baf870 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00baf870 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baf870 bytes fc6f02a9
- 00baf874 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00baf874 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00baf874 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00baf874 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baf874 bytes fa6703a9
- 00baf878 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00baf878 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00baf878 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00baf878 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00baf878 bytes f85f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-187f110d9b612d5d77555d9aa1474b78"></a>

### [`00bafdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md) → [`00bb3730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3730.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ae0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.20% / 新版 94.20%

CFGの説明率　旧版 79.17% / 新版 82.61%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bafe6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bafe74"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bafe78"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bafe78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb3770"
      ]
    ]
  ],
  "added": [
    [
      "00bb37b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb3770"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bafe6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md#insn-00bafe6c) · [`00bafe74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md#insn-00bafe74) · [`00bafe78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md#insn-00bafe78)

~~~diff
- 00bafe6c ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bafe6c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bafe6c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bafe6c ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00bafe6c bytes 78018a9a
- 00bafe74 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bafe74 ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00bafe74 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bafe74 ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 00bafe74 bytes c232989a
- 00bafe78 ["INT_EQUAL", "tmp:0:1", ["register:4010:8", "const:0:8"]]
- 00bafe78 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bafe78 bytes e2fdffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f5d4aaca1b39ced5b48247ce1a92a13"></a>

### [`00bb013c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb013c.md) → [`00bb3a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3a78.md) _ZNSt6__ndk16__sortIRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e120.md) · 呼出先 5件 [`00bb07d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md) [`00c5df20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df20.md) [`00c5e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0e0.md) [`00c5e120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e120.md) [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md)
- 新版 呼出元 1件 [`00c61a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a40.md) · 呼出先 5件 [`00bb4114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4114.md) [`00c61840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61840.md) [`00c61a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a00.md) [`00c61a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a40.md) [`00c61d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 98.47% / 新版 98.47%

CFGの説明率　旧版 94.55% / 新版 92.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb044c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb3d88"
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
      "unmatched:00bb04d8",
      "DATA",
      [
        "storage",
        "0030e298",
        "switchD_00bb04e0::switchdataD_0030e298",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00bb3e14",
      "DATA",
      [
        "storage",
        "0030f7f0",
        "switchD_00bb3e1c::switchdataD_0030f7f0",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb044c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb013c.md#insn-00bb044c) · [`00bb018c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb013c.md#insn-00bb018c)
- 新版 [`00bb3d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3a78.md#insn-00bb3d88) · [`00bb3ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3a78.md#insn-00bb3ac8)

~~~diff
- 00bb044c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb044c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bb044c bytes c90200f9
+ 00bb3d88 ["COPY", "tmp:0:8", ["register:40b0:8"]]
+ 00bb3d88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00bb3d88 bytes c90200f9
- 00bb018c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bb018c ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bb018c ["CBRANCH", null, ["local:b58:8", "tmp:1:1"]]
+ 00bb3ac8 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bb3ac8 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
+ 00bb3ac8 ["CBRANCH", null, ["local:b59:8", "tmp:1:1"]]
- 00bb018c bytes 091a0054
+ 00bb3ac8 bytes 091a0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bbd09b60c34e173cde8cb7978109330"></a>

### [`00bb0654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md) → [`00bb3f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3f90.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d00.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 68.00% / 新版 60.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb06f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0724"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0728"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb06f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb06f8) · [`00bb0724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb0724) · [`00bb0728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb0728)

~~~diff
- 00bb06f8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb06f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bb06f8 bytes 690200f9
- 00bb0724 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb0724 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb0724 bytes 680200f9
- 00bb0728 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb0728 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bb0728 bytes c90200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ff0e2c93d944744d8c7e8f984f2851e"></a>

### [`00bb07d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md) → [`00bb4114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4114.md) FUN_00bb4114

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bb013c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb013c.md) [`00bb0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md) · 呼出先 1件 [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md)
- 新版 呼出元 2件 [`00bb3a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3a78.md) [`00bb4378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4378.md) · 呼出先 1件 [`00c61d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 66.67% / 新版 53.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0834"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0838"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb4170"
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
      "unmatched:00bb0848",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb4184",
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

- 旧版 [`00bb0834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb0834) · [`00bb0838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb0838) · [`00bb0848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb0848)

~~~diff
- 00bb0834 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb0834 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb0834 bytes 080300f9
- 00bb0838 ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 00bb0838 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bb0838 bytes 290300f9
- 00bb0848 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb0848 ["INT_ADD", "register:40f0:8", ["const:bb0848:8", "const:4:8"]]
- 00bb0848 ["CALLIND", null, ["register:0:8"]]
- 00bb0848 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a4ddbe7149c1c18b393965599936388"></a>

### [`00bb0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md) → [`00bb4378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4378.md) _ZNSt6__ndk127__insertion_sort_incompleteIRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEbT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0e0.md) · 呼出先 2件 [`00bb07d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md) [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md)
- 新版 呼出元 1件 [`00c61a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a00.md) · 呼出先 2件 [`00bb4114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4114.md) [`00c61d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 91.86% / 新版 91.86%

CFGの説明率　旧版 81.67% / 新版 81.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0a3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0a3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0a40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb0a3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb0a40",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb0a44",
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
      "00bb4378",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bb437c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bb4380",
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

- 旧版 [`00bb0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md#insn-00bb0a3c) · [`00bb0a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md#insn-00bb0a40) · [`00bb0a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md#insn-00bb0a44)

~~~diff
- 00bb0a3c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bb0a3c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bb0a3c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00bb0a3c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb0a3c bytes fa67bba9
- 00bb0a40 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb0a40 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bb0a40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb0a40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb0a40 bytes f85f01a9
- 00bb0a44 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb0a44 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb0a44 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb0a44 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb0a44 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44b66971182043df19f3065dd27c73f3"></a>

### [`00bb0cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md) → [`00bb4628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4628.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_val

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1a0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ac0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 65.38% / 新版 56.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0cec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0cec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb0cf0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb0cec",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb0cf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb0cf4",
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
      "00bb4628",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bb462c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb4630",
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

- 旧版 [`00bb0cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md#insn-00bb0cec) · [`00bb0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md#insn-00bb0cf0) · [`00bb0cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md#insn-00bb0cf4)

~~~diff
- 00bb0cec ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb0cec ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bb0cec ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00bb0cec ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb0cec bytes f85fbca9
- 00bb0cf0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb0cf0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb0cf0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb0cf0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb0cf0 bytes f65701a9
- 00bb0cf4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb0cf4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb0cf4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb0cf4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb0cf4 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9551cb6e481505c4b063dd410366ad8d"></a>

### [`00bb1034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md) → [`00bb4970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4970.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e250.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b70.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 87.10% / 新版 90.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1150"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bb4a8c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb1150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md#insn-00bb1150) · [`00bb10d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md#insn-00bb10d0)
- 新版 [`00bb4a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4970.md#insn-00bb4a8c) · [`00bb4a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4970.md#insn-00bb4a0c)

~~~diff
- 00bb1150 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb1150 ["RETURN", null, ["register:0:8"]]
- 00bb1150 bytes c0035fd6
+ 00bb4a8c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bb4a8c ["RETURN", null, ["register:0:8"]]
+ 00bb4a8c bytes c0035fd6
- 00bb10d0 ["INT_ADD", "register:40f0:8", ["const:bb10d0:8", "const:4:8"]]
- 00bb10d0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb4a0c ["INT_ADD", "register:40f0:8", ["const:bb4a0c:8", "const:4:8"]]
+ 00bb4a0c ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb10d0 bytes aca00294
+ 00bb4a0c bytes a5a00294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-126683411d28b9e94b15f40dd74d92d5"></a>

### [`00bb14d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md) → [`00bb4e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4e14.md) _ZNSt6__ndk16__treeImN11flexbuffers7Builder16KeyOffsetCompareENS_9allocatorImEEE25__emplace_unique_key_argsImJRKmEEENS_4pairINS_15__tree_ite

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e310.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 1件 [`00c61c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c30.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 70.83% / 新版 65.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb15d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb4f14"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb15d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md#insn-00bb15d8) · [`00bb1528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md#insn-00bb1528)
- 新版 [`00bb4f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4e14.md#insn-00bb4f14) · [`00bb4e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4e14.md#insn-00bb4e64)

~~~diff
- 00bb15d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00bb15d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb15d8 bytes 680a00f9
+ 00bb4f14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
+ 00bb4f14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00bb4f14 bytes 680a00f9
- 00bb1528 ["INT_ADD", "register:40f0:8", ["const:bb1528:8", "const:4:8"]]
- 00bb1528 ["CALL", null, ["callee:00c604a0:8"]]
+ 00bb4e64 ["INT_ADD", "register:40f0:8", ["const:bb4e64:8", "const:4:8"]]
+ 00bb4e64 ["CALL", null, ["callee:00c604a0:8"]]
- 00bb1528 bytes 96ad0294
+ 00bb4e64 bytes 8fad0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f6bc201f748d15e6c8edbc47451e03b"></a>

### [`00bb15f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md) → [`00bb4f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4f34.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61be0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 78.26% / 新版 69.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb15f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb15f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb15fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb15f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb15fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb1600",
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
      "00bb4f34",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bb4f38",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb4f3c",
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

- 旧版 [`00bb15f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md#insn-00bb15f8) · [`00bb15fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md#insn-00bb15fc) · [`00bb1600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md#insn-00bb1600)

~~~diff
- 00bb15f8 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb15f8 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bb15f8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00bb15f8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb15f8 bytes f85fbca9
- 00bb15fc ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb15fc ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb15fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb15fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb15fc bytes f65701a9
- 00bb1600 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb1600 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb1600 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb1600 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb1600 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76cfacd9c10c47646b16a9ddc4954589"></a>

### [`00bb170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md) → [`00bb5048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5048.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4les

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e180.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61aa0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 76.67% / 新版 71.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1828"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bb5164"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb1828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md#insn-00bb1828) · [`00bb1734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md#insn-00bb1734)
- 新版 [`00bb5164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5048.md#insn-00bb5164) · [`00bb5070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5048.md#insn-00bb5070)

~~~diff
- 00bb1828 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb1828 ["RETURN", null, ["register:0:8"]]
- 00bb1828 bytes c0035fd6
+ 00bb5164 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bb5164 ["RETURN", null, ["register:0:8"]]
+ 00bb5164 bytes c0035fd6
- 00bb1734 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00bb1734 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
+ 00bb5070 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
+ 00bb5070 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00bb1734 bytes 570600b4
+ 00bb5070 bytes 570600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97075f7872aba64fa97191814fd91bce"></a>

### [`00bb1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md) → [`00bb54c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb54c0.md) _ZNSt6__ndk16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2d0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 1件 [`00c61bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61bf0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.05% / 新版 83.05%

CFGの説明率　旧版 46.67% / 新版 53.85%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1b84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1b88"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1b88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb1b84",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb1b88",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb1bc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb5514"
      ]
    ]
  ],
  "added": [
    [
      "00bb54c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bb54c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bb5504",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb5514"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1b84) · [`00bb1b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1b88) · [`00bb1bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1bc8)

~~~diff
- 00bb1b84 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb1b84 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bb1b84 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb1b84 bytes f30f1ef8
- 00bb1b88 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb1b88 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb1b88 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb1b88 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb1b88 bytes fd7b01a9
- 00bb1bc8 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00bb1bc8 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22002cee2dc7c47bfea425c495861963"></a>

### [`00bb1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md) → [`00bb55ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb55ac.md) FUN_00bb55ac

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b8f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd70.md)
- 新版 呼出元 1件 [`00b92d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b92/00b92d2c.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61690.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 89.61% / 新版 89.61%

CFGの説明率　旧版 66.67% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1cec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1cf4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1cfc"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb1cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1cec) · [`00bb1cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1cf4) · [`00bb1cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1cfc)

~~~diff
- 00bb1cec ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bb1cec ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb1cec ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb1cec ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00bb1cec bytes 7801889a
- 00bb1cf4 ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00bb1cf4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb1cf4 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bb1cf4 ["COPY", "register:40c8:8", ["tmp:0:8"]]
- 00bb1cf4 bytes 99018a9a
- 00bb1cfc ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bb1cfc ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 00bb1cfc ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb1cfc ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bb1cfc bytes 0233999a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c9d35b9ba47b9e8d10d3899f1bf0648"></a>

### [`00bb1da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md) → [`00bb56e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb56e0.md) _ZNSt6__ndk16__sortIRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e130.md) · 呼出先 5件 [`00bb2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md) [`00c5df30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df30.md) [`00c5e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0f0.md) [`00c5e130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e130.md) [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md)
- 新版 呼出元 1件 [`00c61a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a50.md) · 呼出先 5件 [`00bb5d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md) [`00c61850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61850.md) [`00c61a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a10.md) [`00c61a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a50.md) [`00c61d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d10.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 69.67% / 新版 77.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1ea8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb57e4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb1df4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb1df4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb5a70"
      ]
    ],
    [
      "unmatched:00bb1e18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb57a8"
      ]
    ],
    [
      "unmatched:00bb207c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb59dc"
      ]
    ]
  ],
  "added": [
    [
      "00bb5730",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb5a70"
      ]
    ],
    [
      "00bb5754",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb57a8"
      ]
    ],
    [
      "00bb59b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb59dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb1df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md#insn-00bb1df4) · [`00bb1e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md#insn-00bb1e18) · [`00bb1e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md#insn-00bb1e78)

~~~diff
- 00bb1df4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bb1df4 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bb1df4 ["CBRANCH", null, ["local:b70:8", "tmp:1:1"]]
- 00bb1df4 bytes 091a0054
- 00bb1e18 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bb1e18 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00bb1e18 bytes ab020054
- 00bb1e78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb1e78 ["INT_ADD", "register:40f0:8", ["const:bb1e78:8", "const:4:8"]]
- 00bb1e78 ["CALLIND", null, ["register:0:8"]]
- 00bb1e78 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3975aebaa3d087bd72bc1c9bf7c66b5d"></a>

### [`00bb26a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md) → [`00bb5fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5fe0.md) _ZNSt6__ndk127__insertion_sort_incompleteIRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEbT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0f0.md) · 呼出先 2件 [`00bb2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md) [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md)
- 新版 呼出元 1件 [`00c61a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61a10.md) · 呼出先 2件 [`00bb5d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md) [`00c61d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d10.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 95.93% / 新版 95.93%

CFGの説明率　旧版 82.76% / 新版 76.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb2750"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb27e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb27ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bb6020",
      "DATA",
      [
        "storage",
        "0030e2aa",
        "switchD_00bb26f0::switchdataD_0030e2aa",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00bb6020",
      "DATA",
      [
        "storage",
        "0030f802",
        "switchD_00bb602c::switchdataD_0030f802",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb2750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md#insn-00bb2750) · [`00bb27e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md#insn-00bb27e8) · [`00bb27ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md#insn-00bb27ec)

~~~diff
- 00bb2750 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb2750 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb2750 bytes 680200f9
- 00bb27e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8:8"]]
- 00bb27e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb27e8 bytes 680600f9
- 00bb27ec ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb27ec ["INT_ADD", "tmp:1:8", ["register:40a0:8", "const:fffffffffffffff8:8"]]
- 00bb27ec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bb27ec bytes 89821ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a0ba541203c913857a4789932688e2f"></a>

### [`00bb2954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md) → [`00bb6290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6290.md) FUN_00bb6290

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b8f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd70.md)
- 新版 呼出元 1件 [`00b92d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b92/00b92d2c.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c61690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61690.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.61% / 新版 89.61%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb2968"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb2968"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb2984"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb2968",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb2984",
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
      "00bb62a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bb62c0",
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

- 旧版 [`00bb2968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb2968) · [`00bb2984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb2984) · [`00bb2a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb2a00)

~~~diff
- 00bb2968 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb2968 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb2968 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00bb2968 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb2968 bytes fd7b08a9
- 00bb2984 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00bb2984 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb2984 bytes e81f00f9
- 00bb2a00 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb2a00 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb2a00 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb2a00 ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00bb2a00 bytes 0001899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d0ff4caa37367918352934a2ce3d7c7"></a>

### [`00bb2fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md) → [`00bb68dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb68dc.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers7EnumDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3d0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61cf0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.63% / 新版 87.63%

CFGの説明率　旧版 55.56% / 新版 53.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb30a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb30cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb30d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bb6a20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb69bc"
      ]
    ],
    [
      "unmatched:00bb30e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6a44"
      ]
    ],
    [
      "unmatched:00bb2fec",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb6970",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb69bc"
      ]
    ],
    [
      "00bb6a20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6a44"
      ]
    ],
    [
      "00bb6928",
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

- 旧版 [`00bb2fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb2fec) · [`00bb30a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb30a8) · [`00bb30cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb30cc)

~~~diff
- 00bb2fec ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2fec ["INT_ADD", "register:40f0:8", ["const:bb2fec:8", "const:4:8"]]
- 00bb2fec ["CALLIND", null, ["register:0:8"]]
- 00bb2fec bytes 20013fd6
- 00bb30a8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb30a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb30a8 bytes c80200f9
- 00bb30cc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb30cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb30cc bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff0b812ae426a3a814d14b0610631882"></a>

### [`00bb3124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md) → [`00bb6a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6a60.md) FUN_00bb6a60

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00bb2a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2a88.md) [`00bb3388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3388.md) · 呼出先 1件 [`00c5e3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3d0.md)
- 新版 呼出元 2件 [`00bb63c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb63c4.md) [`00bb6cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6cc4.md) · 呼出先 1件 [`00c61cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61cf0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 66.67% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb3184"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb6ac0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb3170"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb3170",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb6aac",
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

- 旧版 [`00bb3170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md#insn-00bb3170) · [`00bb3184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md#insn-00bb3184)
- 新版 [`00bb6aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6a60.md#insn-00bb6aac)

~~~diff
- 00bb3170 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb3170 ["INT_ADD", "register:40f0:8", ["const:bb3170:8", "const:4:8"]]
- 00bb3170 ["CALLIND", null, ["register:0:8"]]
- 00bb3170 bytes 20013fd6
- 00bb3184 ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 00bb3184 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bb3184 bytes 290300f9
+ 00bb6aac ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb6aac ["INT_ADD", "register:40f0:8", ["const:bb6aac:8", "const:4:8"]]
+ 00bb6aac ["CALLIND", null, ["register:0:8"]]
+ 00bb6aac bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff154b506ce28040b78c3d66543afe1b"></a>

### [`00bb322c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md) → [`00bb6b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6b68.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers7EnumDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df10.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61830.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 94.25% / 新版 94.25%

CFGの説明率　旧版 56.67% / 新版 56.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb32a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb6be4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb32f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb32f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6cac"
      ]
    ]
  ],
  "added": [
    [
      "00bb6c30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6cac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb32a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb32a8) · [`00bb32f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb32f4) · [`00bb3384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb3384)

~~~diff
- 00bb32a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8:8"]]
- 00bb32a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00bb32a8 bytes 8182803c
- 00bb32f4 ["CBRANCH", null, ["local:b19:8", "register:101:1"]]
- 00bb32f4 bytes e0030054
- 00bb3384 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb3384 ["RETURN", null, ["register:0:8"]]
- 00bb3384 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a55dc57bd58211e639790b1f5e136a36"></a>

### [`00bb3638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md) → [`00bb6f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb6/00bb6f74.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE21CreateVectorOfStringsINSt6__ndk111__wrap_iterIPKNS3_12basic_stringIcNS3_11char_traitsIcEENS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5f0.md) · 呼出先 4件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md) [`00c5d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5b0.md) [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md)
- 新版 呼出元 1件 [`00c60f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60f10.md) · 呼出先 4件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md) [`00c60ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ed0.md) [`00c60ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ef0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.52% / 新版 90.52%

CFGの説明率　旧版 56.25% / 新版 48.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb36ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb6fe8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb3684"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb3684",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6fd0"
      ]
    ],
    [
      "unmatched:00bb36b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb7040"
      ]
    ],
    [
      "unmatched:00bb37cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb70f8"
      ]
    ]
  ],
  "added": [
    [
      "00bb6fc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb6fd0"
      ]
    ],
    [
      "00bb6fec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb7040"
      ]
    ],
    [
      "00bb7108",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb70f8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb3684) · [`00bb36ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb36ac) · [`00bb36b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb36b0)

~~~diff
- 00bb3684 ["CBRANCH", null, ["local:b2:8", "register:102:1"]]
- 00bb3684 bytes 82000054
- 00bb36ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:48:8"]]
- 00bb36ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb36ac bytes 682600f9
- 00bb36b0 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 00bb36b0 bytes a0020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c142c1ee8544e554aed73488a874d5ce"></a>

### [`00bb3858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md) → [`00bb7194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7194.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ddb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddb0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c616d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c616d0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.55% / 新版 98.55%

CFGの説明率　旧版 79.17% / 新版 82.61%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb38b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bb71ec"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb38b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md#insn-00bb38b0) · [`00bb3874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md#insn-00bb3874)
- 新版 [`00bb71ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7194.md#insn-00bb71ec) · [`00bb71b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7194.md#insn-00bb71b0)

~~~diff
- 00bb38b0 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bb38b0 ["COPY", "tmp:1:8", ["register:40a0:8"]]
- 00bb38b0 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb38b0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bb38b0 bytes 94b2979a
+ 00bb71ec ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00bb71ec ["COPY", "tmp:1:8", ["register:40a0:8"]]
+ 00bb71ec ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
+ 00bb71ec ["COPY", "tmp:1:8", ["register:40b8:8"]]
+ 00bb71ec bytes 94b2979a
- 00bb3874 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00bb3874 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
+ 00bb71b0 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
+ 00bb71b0 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00bb3874 bytes f70600b4
+ 00bb71b0 bytes f70600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e63ad9b157d1c9501455d114fcfca53"></a>

### [`00bb3e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md) → [`00bb7760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7760.md) _ZN11flatbuffers21SetFileExistsFunctionEPFbPKcE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bb3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bb7784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7784.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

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
      "site": "00bb3e40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb777c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb3e44"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bb7764",
      "READ",
      [
        "storage",
        "00ca59e0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7778",
      "DATA",
      [
        "storage",
        "00bb3e48",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb3e40",
      "WRITE",
      [
        "storage",
        "00ca59e0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb7764",
      "READ",
      [
        "storage",
        "00ca9700",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7778",
      "DATA",
      [
        "storage",
        "00bb7784",
        null,
        null
      ]
    ],
    [
      "00bb777c",
      "WRITE",
      [
        "storage",
        "00ca9700",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md#insn-00bb3e40) · [`00bb3e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md#insn-00bb3e44)
- 新版 [`00bb777c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7760.md#insn-00bb777c)

~~~diff
- 00bb3e40 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9e0:8"]]
- 00bb3e40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00bb3e40 bytes 2af104f9
- 00bb3e44 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb3e44 ["RETURN", null, ["register:0:8"]]
- 00bb3e44 bytes c0035fd6
+ 00bb777c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:700:8"]]
+ 00bb777c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 00bb777c bytes 2a8103f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8d809e7a78b331925f734b2def2fab9"></a>

### [`00bb41fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb41fc.md) → [`00bb7b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7b38.md) FUN_00bb7b38

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md) [`00c5e4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md) [`00c61e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e00.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 73.33% / 新版 73.33%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb421c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4220"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bb7b58"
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
      "00bb7b48",
      "READ",
      [
        "storage",
        "00c9c1f0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bb421c",
      "DATA",
      [
        "storage",
        "00c923f8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bb4220",
      "DATA",
      [
        "storage",
        "00c92420",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb7b48",
      "READ",
      [
        "storage",
        "00c9ff10",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7b58",
      "DATA",
      [
        "storage",
        "00c96118",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7b5c",
      "DATA",
      [
        "storage",
        "00c96140",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb421c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb41fc.md#insn-00bb421c) · [`00bb4220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb41fc.md#insn-00bb4220)
- 新版 [`00bb7b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7b38.md#insn-00bb7b58)

~~~diff
- 00bb421c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb421c ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00bb421c ["INT_ADD", "register:4000:8", ["register:4000:8", "const:8:8"]]
- 00bb421c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00bb421c bytes 098400f8
- 00bb4220 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb4220 ["INT_ADD", "register:4098:8", ["register:4098:8", "const:b0:8"]]
- 00bb4220 ["STORE", null, ["const:1b1:8", "register:4098:8", "tmp:0:8"]]
- 00bb4220 bytes 680e0bf8
+ 00bb7b58 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00bb7b58 ["COPY", "tmp:1:8", ["register:4000:8"]]
+ 00bb7b58 ["INT_ADD", "register:4000:8", ["register:4000:8", "const:8:8"]]
+ 00bb7b58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 00bb7b58 bytes 098400f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38091c97e8fde9f954d49fb25063b868"></a>

### [`00bb4238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4238.md) → [`00bb7b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7b74.md) _ZN11flatbuffers14StripExtensionERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) [`00c60440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60440.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 57.14% / 新版 57.14%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4250"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4254"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4258"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb4258",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb7bc4"
      ]
    ]
  ],
  "added": [
    [
      "00bb7b94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb7bc4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4238.md#insn-00bb4250) · [`00bb4254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4238.md#insn-00bb4254) · [`00bb4258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4238.md#insn-00bb4258)

~~~diff
- 00bb4250 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bb4250 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb4250 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb4250 ["COPY", "register:4018:8", ["tmp:0:8"]]
- 00bb4250 bytes 6301899a
- 00bb4254 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bb4254 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00bb4254 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb4254 ["INT_ADD", "tmp:1:8", ["register:4008:8", "const:1:8"]]
- 00bb4254 bytes 4815819a
- 00bb4258 ["INT_EQUAL", "tmp:0:1", ["register:4018:8", "const:0:8"]]
- 00bb4258 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bb4258 bytes 830100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bc91671c06208c2366ff18260861667"></a>

### [`00bb4440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md) → [`00bb7d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7d7c.md) _ZN11flatbuffers11StripPrefixERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) [`00c60440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60440.md) [`00c61d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d80.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4440"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4444"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb4444"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb4440",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb4444",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb4448",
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
      "00bb7d7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb7d80",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bb7d84",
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

- 旧版 [`00bb4440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md#insn-00bb4440) · [`00bb4444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md#insn-00bb4444) · [`00bb4448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md#insn-00bb4448)

~~~diff
- 00bb4440 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bb4440 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bb4440 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb4440 bytes f50f1df8
- 00bb4444 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb4444 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb4444 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb4444 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb4444 bytes f44f01a9
- 00bb4448 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb4448 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb4448 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb4448 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb4448 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eed20f495c064f92f33e11614eae6539"></a>

### [`00bb4658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md) → [`00bb7f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7f94.md) _ZN11flatbuffers9PosixPathEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5dba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dba0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c614c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c614c0.md) · 呼出先 1件 [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 91.76% / 新版 91.76%

CFGの説明率　旧版 37.50% / 新版 32.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb46c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb46d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb46e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb46c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb80a8"
      ]
    ],
    [
      "unmatched:00bb46d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8058"
      ]
    ],
    [
      "unmatched:00bb46e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8070"
      ]
    ]
  ],
  "added": [
    [
      "00bb7ffc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb80a8"
      ]
    ],
    [
      "00bb8014",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8058"
      ]
    ],
    [
      "00bb8024",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8070"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb46c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md#insn-00bb46c0) · [`00bb46d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md#insn-00bb46d8) · [`00bb46e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md#insn-00bb46e8)

~~~diff
- 00bb46c0 ["CBRANCH", null, ["local:b21:8", "register:101:1"]]
- 00bb46c0 bytes 60050054
- 00bb46d8 ["INT_RIGHT", "tmp:0:4", ["register:4078:4", "const:0:4"]]
- 00bb46d8 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00bb46d8 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00bb46d8 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00bb46d8 bytes 2f020037
- 00bb46e8 ["INT_RIGHT", "tmp:0:4", ["register:4078:4", "const:0:4"]]
- 00bb46e8 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00bb46e8 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00bb46e8 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00bb46e8 bytes 6f020037
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2faf81e855722f24a4a907f66ea66d88"></a>

### [`00bb47ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md) → [`00bb80e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb80e8.md) _ZN11flatbuffers9PosixPathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 70.59% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb47c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb47e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb47e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb47ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb823c"
      ]
    ],
    [
      "unmatched:00bb4840",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb81c4"
      ]
    ]
  ],
  "added": [
    [
      "00bb8128",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb823c"
      ]
    ],
    [
      "00bb817c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb81c4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md#insn-00bb47c8) · [`00bb47e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md#insn-00bb47e4) · [`00bb47e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md#insn-00bb47e8)

~~~diff
- 00bb47c8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bb47c8 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00bb47c8 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb47c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:1:8"]]
- 00bb47c8 bytes 2115809a
- 00bb47e4 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bb47e4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb47e4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb47e4 ["COPY", "register:4048:8", ["tmp:0:8"]]
- 00bb47e4 bytes 6901899a
- 00bb47e8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bb47e8 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00bb47e8 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb47e8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "const:1:8"]]
- 00bb47e8 bytes 4a15939a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55ddd30fdd311de2d0a535e129f436cf"></a>

### [`00bb50d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb50d0.md) → [`00bb8a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb8a0c.md) _ZN11flatbuffers18RemoveStringQuotesERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) [`00c60440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60440.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 52.17% / 新版 52.17%

CFGの説明率　旧版 18.18% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb50e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb50e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb50f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb50f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8a64"
      ]
    ],
    [
      "unmatched:00bb5118",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8a64"
      ]
    ]
  ],
  "added": [
    [
      "00bb8a30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8a64"
      ]
    ],
    [
      "00bb8a54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bb8a64"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb50e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb50d0.md#insn-00bb50e4) · [`00bb50e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb50d0.md#insn-00bb50e8) · [`00bb50f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb50d0.md#insn-00bb50f4)

~~~diff
- 00bb50e4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bb50e4 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00bb50e4 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bb50e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:1:8"]]
- 00bb50e4 bytes 4915809a
- 00bb50e8 ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00bb50e8 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb50e8 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bb50e8 ["COPY", "register:4050:8", ["tmp:0:8"]]
- 00bb50e8 bytes 8a018b9a
- 00bb50f4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bb50f4 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bb50f4 bytes a3010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b84ffc09f296a3b412026190e058f9f7"></a>

### [`00bb512c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md) → [`00bb8a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb8a68.md) _ZN11flatbuffers19SetGlobalTestLocaleEPKcPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 78.12% / 新版 78.12%

CFGの説明率　旧版 33.33% / 新版 47.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5130"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5134"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5134"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb5130",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb5134",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb5138",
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
      "00bb8a6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bb8a70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb8a74",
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

- 旧版 [`00bb5130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb5130) · [`00bb5134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb5134) · [`00bb5138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb5138)

~~~diff
- 00bb5130 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00bb5130 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00bb5130 bytes f71300f9
- 00bb5134 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb5134 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb5134 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bb5134 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb5134 bytes f65703a9
- 00bb5138 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb5138 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb5138 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bb5138 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb5138 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d798a77be78c1dc7096224449f159f1"></a>

### [`00bb522c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md) → [`00bb8b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb8b68.md) _ZN11flatbuffers23ReadEnvironmentVariableEPKcPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5abd0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5e4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4f0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 87.10% / 新版 87.10%

CFGの説明率　旧版 25.93% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5230"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5234"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb5234"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb5230",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb5234",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb5238",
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
      "00bb8b6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bb8b70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb8b74",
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

- 旧版 [`00bb5230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb5230) · [`00bb5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb5234) · [`00bb5238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb5238)

~~~diff
- 00bb5230 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00bb5230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00bb5230 bytes f71300f9
- 00bb5234 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb5234 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb5234 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bb5234 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb5234 bytes f65703a9
- 00bb5238 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb5238 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb5238 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bb5238 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb5238 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53b4d0ae31178c607918ed1729deee4c"></a>

### [`00bb6098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md) → [`00bb99d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb9/00bb99d4.md) FUN_00bb99d4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) · 呼出先 3件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5e580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e580.md) [`00c5e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e590.md)
- 新版 呼出元 1件 [`00bb8c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb8c60.md) · 呼出先 3件 [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) [`00c61ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ea0.md) [`00c61eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61eb0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.79% / 新版 56.79%

CFGの説明率　旧版 19.42% / 新版 21.98%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 15件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6098"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb609c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb609c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb6098",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb609c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb60a0",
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
      "00bb99d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bb99d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bb99dc",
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

- 旧版 [`00bb6098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb6098) · [`00bb609c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb609c) · [`00bb60a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb60a0)

~~~diff
- 00bb6098 ["COPY", "tmp:0:8", ["register:40d8:8"]]
- 00bb6098 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00bb6098 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb6098 bytes fb0f1af8
- 00bb609c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bb609c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bb609c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb609c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb609c bytes fa6701a9
- 00bb60a0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb60a0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bb60a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb60a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb60a0 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daf53a245575135c8964410c3c72059e"></a>

### [`00bb6464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md) → [`00bb9da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb9/00bb9da0.md) _ZN11flatbuffers11CharToUpperEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) · 呼出先 1件 [`00c5e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e590.md)
- 新版 呼出元 1件 [`00bb8c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb8/00bb8c60.md) · 呼出先 1件 [`00c61eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61eb0.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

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
      "site": "00bb6478"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bb9db4"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb6478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md#insn-00bb6478) · [`00bb6470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md#insn-00bb6470)
- 新版 [`00bb9db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb9/00bb9da0.md#insn-00bb9db4) · [`00bb9dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb9/00bb9da0.md#insn-00bb9dac)

~~~diff
- 00bb6478 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb6478 ["RETURN", null, ["register:0:8"]]
- 00bb6478 bytes c0035fd6
+ 00bb9db4 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bb9db4 ["RETURN", null, ["register:0:8"]]
+ 00bb9db4 bytes c0035fd6
- 00bb6470 ["INT_ADD", "register:40f0:8", ["const:bb6470:8", "const:4:8"]]
- 00bb6470 ["CALL", null, ["callee:00c61eb0:8"]]
+ 00bb9dac ["INT_ADD", "register:40f0:8", ["const:bb9dac:8", "const:4:8"]]
+ 00bb9dac ["CALL", null, ["callee:00c61eb0:8"]]
- 00bb6470 bytes 48a00294
+ 00bb9dac bytes 41a00294
~~~


<a id="compare-d068930a126c10bccc80b8ff90493f89"></a>

### [`00bb6494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md) → [`00bb9dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb9/00bb9dd0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab20.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)
- 新版 呼出元 1件 [`00c5e440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e440.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5db40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db40.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 13.33% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6494"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6494"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6498"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb6494",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb6498",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb649c",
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
      "00bb9dd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bb9dd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bb9dd8",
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

- 旧版 [`00bb6494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb6494) · [`00bb6498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb6498) · [`00bb649c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb649c)

~~~diff
- 00bb6494 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb6494 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb6494 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bb6494 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb6494 bytes f657bda9
- 00bb6498 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb6498 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb6498 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb6498 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb6498 bytes f44f01a9
- 00bb649c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb649c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb649c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb649c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb649c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f166ba1c833303597a3a1144bc8a506a"></a>

### [`00bb6918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6918.md) → [`00bba254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba254.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4openEPKcj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md) · 呼出先 3件 [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 1件 [`00c5db60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db60.md) · 呼出先 3件 [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c5ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecb0.md) [`00c5ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ece0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 47.30% / 新版 47.30%

CFGの説明率　旧版 21.05% / 新版 19.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6938"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bba274"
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
      "unmatched:00bb6964",
      "DATA",
      [
        "storage",
        "0030e5d6",
        "switchD_00bb6974::switchdataD_0030e5d6",
        "byte"
      ]
    ],
    [
      "00bba2b0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00bb6978"
      ]
    ],
    [
      "00bba2b0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00bb6984"
      ]
    ]
  ],
  "added": [
    [
      "00bba2a0",
      "DATA",
      [
        "storage",
        "0030fb2e",
        "switchD_00bba2b0::switchdataD_0030fb2e",
        "byte"
      ]
    ],
    [
      "00bba2b0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00bba2b4"
      ]
    ],
    [
      "00bba2b0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00bba2c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb6938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6918.md#insn-00bb6938) · [`00bb6928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6918.md#insn-00bb6928)
- 新版 [`00bba274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba254.md#insn-00bba274) · [`00bba264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba254.md#insn-00bba264)

~~~diff
- 00bb6938 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb6938 ["RETURN", null, ["register:0:8"]]
- 00bb6938 bytes c0035fd6
+ 00bba274 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bba274 ["RETURN", null, ["register:0:8"]]
+ 00bba274 bytes c0035fd6
- 00bb6928 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bb6928 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bba264 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bba264 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bb6928 bytes a80000b4
+ 00bba264 bytes a80000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdddc5e51e06b5477d4582197e744e73"></a>

### [`00bb6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md) → [`00bba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba708.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE7seekoffExNS_8ios_base7seekdirEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) [`00c5e510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e510.md) [`00c5e520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e520.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bbaf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf3c.md) [`00c61e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e30.md) [`00c61e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e40.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 42.86% / 新版 52.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6de4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bba720"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb6e20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb6de4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bba7c4"
      ]
    ],
    [
      "unmatched:00bb6e20",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba720",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bba7c4"
      ]
    ],
    [
      "00bba75c",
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

- 旧版 [`00bb6de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md#insn-00bb6de4) · [`00bb6e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md#insn-00bb6e20)
- 新版 [`00bba720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba708.md#insn-00bba720)

~~~diff
- 00bb6de4 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bb6de4 ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00bb6de4 bytes 200500b4
- 00bb6e20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6e20 ["INT_ADD", "register:40f0:8", ["const:bb6e20:8", "const:4:8"]]
- 00bb6e20 ["CALLIND", null, ["register:0:8"]]
- 00bb6e20 bytes 00013fd6
+ 00bba720 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bba720 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00bba720 bytes 200500b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-add19048e6aa54037d654fcd64fe30d6"></a>

### [`00bb7368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7368.md) → [`00bbaca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaca4.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE9pbackfailEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 80.00% / 新版 72.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb736c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbaca8"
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
      "unmatched:00bb736c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbacec"
      ]
    ]
  ],
  "added": [
    [
      "00bbaca8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbacec"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7368.md#insn-00bb736c) · [`00bb7368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7368.md#insn-00bb7368)
- 新版 [`00bbaca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaca4.md#insn-00bbaca8)

~~~diff
- 00bb736c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bb736c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00bb736c bytes 290200b4
+ 00bbaca8 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00bbaca8 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00bbaca8 bytes 290200b4
- 00bb7368 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:78:8"]]
- 00bb7368 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7368 bytes 093c40f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06f0262808e519f33ed3c247a128f933"></a>

### [`00bb78dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb78dc.md) → [`00bbb218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb218.md) _ZNKSt6__ndk110__function6__funcIPFccENS_9allocatorIS3_EES2_E7__cloneEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb7904"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb790c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbb240"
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
      "00bbb234",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bb7904",
      "DATA",
      [
        "storage",
        "00c924a8",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "00bbb234",
      "READ",
      [
        "storage",
        "00ca0938",
        null,
        "pointer"
      ]
    ],
    [
      "00bbb240",
      "DATA",
      [
        "storage",
        "00c961c8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb78dc.md#insn-00bb7904) · [`00bb790c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb78dc.md#insn-00bb790c) · [`00bb7914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb78dc.md#insn-00bb7914)

~~~diff
- 00bb7904 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00bb7904 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb7904 bytes 080000f9
- 00bb790c ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 00bb790c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bb790c bytes 080400f9
- 00bb7914 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb7914 ["RETURN", null, ["register:0:8"]]
- 00bb7914 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3125e063f963e27a4bcb5a4c07635319"></a>

### [`00bb7948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7948.md) → [`00bbb284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb284.md) _ZNKSt6__ndk110__function6__funcIPFccENS_9allocatorIS3_EES2_E6targetERKSt9type_info

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb795c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbb298"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb7960"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb7950",
      "READ",
      [
        "storage",
        "00c9cc10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bbb28c",
      "READ",
      [
        "storage",
        "00ca0930",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb795c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7948.md#insn-00bb795c) · [`00bb7960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7948.md#insn-00bb7960)
- 新版 [`00bbb298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb284.md#insn-00bbb298)

~~~diff
- 00bb795c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bb795c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb795c ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bb795c ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00bb795c bytes 40019f9a
- 00bb7960 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb7960 ["RETURN", null, ["register:0:8"]]
- 00bb7960 bytes c0035fd6
+ 00bbb298 ["COPY", "tmp:0:8", ["register:4050:8"]]
+ 00bbb298 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bbb298 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 00bbb298 ["COPY", "register:4000:8", ["tmp:0:8"]]
+ 00bbb298 bytes 40019f9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-628dcf5f1941074a737500d9ebd44f6b"></a>

### [`00bb7964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7964.md) → [`00bbb2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb2a0.md) _ZNKSt6__ndk110__function6__funcIPFccENS_9allocatorIS3_EES2_E11target_typeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "site": "00bb796c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bbb2a8"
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
      "unmatched:00bb7968",
      "READ",
      [
        "storage",
        "00c9cc08",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bb7968",
      "DATA",
      [
        "storage",
        "00c92528",
        "_ZTIPFccE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00bbb2a4",
      "READ",
      [
        "storage",
        "00ca0928",
        null,
        "pointer"
      ]
    ],
    [
      "00bbb2a4",
      "DATA",
      [
        "storage",
        "00c96248",
        "_ZTIPFccE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7964.md#insn-00bb796c) · [`00bb7964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7964.md#insn-00bb7964)
- 新版 [`00bbb2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb2a0.md#insn-00bbb2a8)

~~~diff
- 00bb796c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb796c ["RETURN", null, ["register:0:8"]]
- 00bb796c bytes c0035fd6
+ 00bbb2a8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bbb2a8 ["RETURN", null, ["register:0:8"]]
+ 00bbb2a8 bytes c0035fd6
- 00bb7964 ["COPY", "register:4000:8", ["const:c9c000:8"]]
- 00bb7964 bytes 200700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-548022775990fe00ef9198989130bcdc"></a>

### [`00bb7cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7cb8.md) → [`00bbb5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb5f4.md) _ZN8firebase9messaging20SetListenerIfNotNullEPNS0_8ListenerE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6c0.md) · 呼出先 1件 [`00c5e5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5e0.md)
- 新版 呼出元 1件 [`00c61fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61fe0.md) · 呼出先 1件 [`00c61f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f00.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb7cc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbb600"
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
      "unmatched:00bb7cbc",
      "READ",
      [
        "storage",
        "01127570",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bb7cc8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c61f00"
      ]
    ]
  ],
  "added": [
    [
      "00bbb5f8",
      "READ",
      [
        "storage",
        "011563e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbb604",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c61f00"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7cb8.md#insn-00bb7cc4) · [`00bb7cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7cb8.md#insn-00bb7cb8)
- 新版 [`00bbb600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb5f4.md#insn-00bbb600)

~~~diff
- 00bb7cc4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb7cc4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb7cc4 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00bb7cc4 ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00bb7cc4 bytes 0001809a
+ 00bbb600 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00bbb600 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bbb600 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00bbb600 ["COPY", "register:4000:8", ["tmp:0:8"]]
+ 00bbb600 bytes 0001809a
- 00bb7cb8 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00bb7cb8 bytes 882b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58d2fa5a6b7b5bca98b0f999e3168487"></a>

### [`00bb88c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb88c4.md) → [`00bbc200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc200.md) _ZN8firebase9messaging10FutureData6CreateEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5b0.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf70.md)
- 新版 呼出元 1件 [`00c61ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ed0.md) · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f890.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb88f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbc230"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb88fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbc224",
      "READ",
      [
        "storage",
        "00c9cc28",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bb88f4",
      "WRITE",
      [
        "storage",
        "01127590",
        "_ZN8firebase9messaging10FutureData14s_future_data_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbc224",
      "READ",
      [
        "storage",
        "00ca0948",
        null,
        "pointer"
      ]
    ],
    [
      "00bbc230",
      "WRITE",
      [
        "storage",
        "01156400",
        "_ZN8firebase9messaging10FutureData14s_future_data_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb88f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb88c4.md#insn-00bb88f4) · [`00bb88fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb88c4.md#insn-00bb88fc)
- 新版 [`00bbc230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc200.md#insn-00bbc230)

~~~diff
- 00bb88f4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb88f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00bb88f4 bytes 130100f9
- 00bb88fc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bb88fc ["RETURN", null, ["register:0:8"]]
- 00bb88fc bytes c0035fd6
+ 00bbc230 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00bbc230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00bbc230 bytes 130100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44553b1ab55a414daa761a582be0ce18"></a>

### [`00bb8dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md) → [`00bbc6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc6fc.md) _ZN8firebase9messaging7MessageC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e710.md) · 呼出先 1件 [`00c5e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e730.md)
- 新版 呼出元 1件 [`00c62030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62030.md) · 呼出先 1件 [`00c62050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62050.md)

変更の種類 cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "site": "00bb8e28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb8e28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb8e2c"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb8e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md#insn-00bb8e28) · [`00bb8e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md#insn-00bb8e2c)
- 新版 [`00bbc764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc6fc.md#insn-00bbc764)

~~~diff
- 00bb8e28 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:10:8"]]
- 00bb8e28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bb8e28 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00bb8e28 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00bb8e28 bytes 008300ad
- 00bb8e2c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bb8e2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00bb8e2c bytes 0003803d
+ 00bbc764 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:10:8"]]
+ 00bbc764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00bbc764 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
+ 00bbc764 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
+ 00bbc764 bytes 008300ad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efb56774f0b56611e104a01ef92a8b0b"></a>

### [`00bb8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md) → [`00bbc8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc8a0.md) _ZN8firebase9messaging7MessageaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e730.md) · 呼出先 7件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5f0.md)
- 新版 呼出元 1件 [`00c62050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62050.md) · 呼出先 7件 [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c61f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f10.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.04% / 新版 97.04%

CFGの説明率　旧版 87.50% / 新版 77.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb8fbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb8fc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bbc8f8"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bb8fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md#insn-00bb8fbc) · [`00bb8fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md#insn-00bb8fc0)
- 新版 [`00bbc8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc8a0.md#insn-00bbc8f8)

~~~diff
- 00bb8fbc ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00bb8fbc ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb8fbc ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00bb8fbc ["COPY", "register:4008:8", ["tmp:0:8"]]
- 00bb8fbc bytes 61018a9a
- 00bb8fc0 ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00bb8fc0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00bb8fc0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00bb8fc0 ["COPY", "register:4010:8", ["tmp:0:8"]]
- 00bb8fc0 bytes 8201899a
+ 00bbc8f8 ["COPY", "tmp:0:8", ["register:4058:8"]]
+ 00bbc8f8 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00bbc8f8 ["COPY", "tmp:0:8", ["register:4050:8"]]
+ 00bbc8f8 ["COPY", "register:4008:8", ["tmp:0:8"]]
+ 00bbc8f8 bytes 61018a9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdd81d189f565c86f702749310c753a3"></a>

### [`00bb9194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md) → [`00bbcad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbcad0.md) _ZN8firebase9messaging12NotificationC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5f0.md) · 呼出先 1件 [`00c5e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e610.md)
- 新版 呼出元 1件 [`00c61f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f10.md) · 呼出先 1件 [`00c61f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f30.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 80.95% / 新版 80.95%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9194"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9194"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9198"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb9194",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb9198",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb919c",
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
      "00bbcad0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bbcad4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bbcad8",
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

- 旧版 [`00bb9194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md#insn-00bb9194) · [`00bb9198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md#insn-00bb9198) · [`00bb919c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md#insn-00bb919c)

~~~diff
- 00bb9194 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bb9194 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bb9194 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bb9194 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb9194 bytes f657bda9
- 00bb9198 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb9198 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb9198 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb9198 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb9198 bytes f44f01a9
- 00bb919c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb919c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb919c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb919c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb919c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ce921cc5388455b79fc52abccc34f2f"></a>

### [`00bb94b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md) → [`00bbcdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbcdf0.md) _ZN8firebase9messaging12NotificationaSERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e610.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)
- 新版 呼出元 1件 [`00c61f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f30.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md) [`00c61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c80.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.03% / 新版 88.03%

CFGの説明率　旧版 66.67% / 新版 58.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb94b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb94b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb94b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb94b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb94b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb94bc",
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
      "00bbcdf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bbcdf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bbcdf8",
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

- 旧版 [`00bb94b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb94b4) · [`00bb94b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb94b8) · [`00bb94bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb94bc)

~~~diff
- 00bb94b4 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bb94b4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bb94b4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb94b4 bytes f50f1df8
- 00bb94b8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bb94b8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bb94b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb94b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb94b8 bytes f44f01a9
- 00bb94bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb94bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb94bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bb94bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb94bc bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3b793b54cbc0f4bb46779599904dca9"></a>

### [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md) → [`00bbd82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbd82c.md) _INIT_285

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00bb79b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md) [`00bb79f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79f8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00b6a160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a160.md) [`00bbb2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb2f4.md) [`00bbb334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb334.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f810.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 35.71% / 新版 35.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9ef0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9ef4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bb9ef4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bb9ef0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb9ef4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bb9f0c",
      "PARAM",
      [
        "storage",
        "01127528",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbd82c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bbd830",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bbd848",
      "PARAM",
      [
        "storage",
        "01156398",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9ef0) · [`00bb9ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9ef4) · [`00bb9f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9f1c)

~~~diff
- 00bb9ef0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bb9ef0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bb9ef0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bb9ef0 bytes f30f1ef8
- 00bb9ef4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bb9ef4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bb9ef4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bb9ef4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb9ef4 bytes fd7b01a9
- 00bb9f1c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00bb9f1c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00bb9f1c ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00bb9f1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bb9f1c bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52df944282c9e481c1a56d8bc412d74b"></a>

### [`00bba088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md) → [`00bbd9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbd9c4.md) _ZN8firebase9messaging18firebase_messaging15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba0e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bbda1c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba0c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbd9d8",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00bba0bc",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bba0e0",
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
      "00bbd9d8",
      "READ",
      [
        "storage",
        "01156460",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbd9f8",
      "READ",
      [
        "storage",
        "01156458",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbda1c",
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

- 旧版 [`00bba0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md#insn-00bba0c8) · [`00bba0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md#insn-00bba0e0)
- 新版 [`00bbda04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbd9c4.md#insn-00bbda04)

~~~diff
- 00bba0c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba0c8 ["INT_ADD", "register:40f0:8", ["const:bba0c8:8", "const:4:8"]]
- 00bba0c8 ["CALLIND", null, ["register:0:8"]]
- 00bba0c8 bytes 00013fd6
- 00bba0e0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bba0e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:5f0:8"]]
- 00bba0e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bba0e0 bytes a0c21739
+ 00bbda04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bbda04 ["INT_ADD", "register:40f0:8", ["const:bbda04:8", "const:4:8"]]
+ 00bbda04 ["CALLIND", null, ["register:0:8"]]
+ 00bbda04 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a3aafee62b16473d9dd10293d036631"></a>

### [`00bba51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md) → [`00bbde58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde58.md) _ZN8firebase9messaging27registration_intent_service11GetMethodIdENS1_6MethodE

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
      "site": "00bba53c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00bbde78"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba554"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbde6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bba540"
      ]
    ],
    [
      "unmatched:00bba538",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bba53c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00bbde6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bbde7c"
      ]
    ],
    [
      "00bbde74",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bbde78",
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

- 旧版 [`00bba53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md#insn-00bba53c) · [`00bba554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md#insn-00bba554)
- 新版 [`00bbde78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbde58.md#insn-00bbde78)

~~~diff
- 00bba53c ["INT_ADD", "register:40f0:8", ["const:bba53c:8", "const:4:8"]]
- 00bba53c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bba53c bytes 7d870294
- 00bba554 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bba554 ["RETURN", null, ["register:0:8"]]
- 00bba554 bytes c0035fd6
+ 00bbde78 ["INT_ADD", "register:40f0:8", ["const:bbde78:8", "const:4:8"]]
+ 00bbde78 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bbde78 bytes 76870294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-046555330731dfd04871184d351723a0"></a>

### [`00bba70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba70c.md) → [`00bbe048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe048.md) _ZN8firebase9messaging26illegal_argument_exception8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bba714"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bbe050"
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
      "unmatched:00bba710",
      "READ",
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
      "00bbe04c",
      "READ",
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

- 旧版 [`00bba714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba70c.md#insn-00bba714) · [`00bba70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba70c.md#insn-00bba70c)
- 新版 [`00bbe050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe048.md#insn-00bbe050)

~~~diff
- 00bba714 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bba714 ["RETURN", null, ["register:0:8"]]
- 00bba714 bytes c0035fd6
+ 00bbe050 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bbe050 ["RETURN", null, ["register:0:8"]]
+ 00bbe050 bytes c0035fd6
- 00bba70c ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00bba70c bytes 682b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3c966c120296ebeb9f132a685f59cac"></a>

### [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) → [`00bc20b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc20b0.md) FUN_00bc20b0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 2件 [`00bc02ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc02ec.md) [`00bc0890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc0/00bc0890.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9f0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 call_argument_candidate, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbe7a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc20e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc2104",
      "incomplete_value": true,
      "site": "00bc2110",
      "value": [
        "live",
        "register:40b0:8"
      ]
    },
    "old": null,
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
      "unmatched:00bbe7a4",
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
      "00bc20e0",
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

- 旧版 [`00bbe7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md#insn-00bbe7a4) · [`00bbe7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md#insn-00bbe7d4)
- 新版 [`00bc2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc20b0.md#insn-00bc2110) · [`00bc20e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc20b0.md#insn-00bc20e0)

~~~diff
- 00bbe7a4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00bbe7a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bbe7a4 bytes e80f00f9
- 00bbe7d4 ["INT_ADD", "register:40f0:8", ["const:bbe7d4:8", "const:4:8"]]
- 00bbe7d4 ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bc2110 ["INT_ADD", "register:40f0:8", ["const:bc2110:8", "const:4:8"]]
+ 00bc2110 ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bbe7d4 bytes 3f760294
+ 00bc2110 bytes 38760294
+ 00bc20e0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
+ 00bc20e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00bc20e0 bytes e80f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5efa59e47cb6b5d10c096f153db19a52"></a>

### [`00bbea48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbea48.md) → [`00bc2384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc2/00bc2384.md) _ZNK8firebase9messaging8internal13MessageReader14ReadFromBufferERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5e880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e880.md) · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5e800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e800.md) [`00c5e870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e870.md)
- 新版 呼出元 1件 [`00c621a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621a0.md) · 呼出先 4件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c62120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62120.md) [`00c62190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62190.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 73.23% / 新版 73.23%

CFGの説明率　旧版 47.19% / 新版 41.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 8件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbea4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbea50"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bbea50"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bbea4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbea50",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bbea54",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc2388",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00bc238c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bc2390",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbea4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbea48.md#insn-00bbea4c) · [`00bbea50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbea48.md#insn-00bbea50) · [`00bbea54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbea48.md#insn-00bbea54)

~~~diff
- 00bbea4c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:50:8"]]
- 00bbea4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5100:8"]]
- 00bbea4c bytes e82b00fd
- 00bbea50 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bbea50 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bbea50 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00bbea50 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbea50 bytes fc6f06a9
- 00bbea54 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bbea54 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bbea54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00bbea54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bbea54 bytes fa6707a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


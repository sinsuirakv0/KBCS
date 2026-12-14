# v16.0.4 → v16.1.0 · 最優先の変更候補 (79)

[一覧の目次](README.md)

<a id="compare-2f1852899bf06cfd3c0414cf3f73b40f"></a>

### [`00bf1b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1b80.md) → [`00bf54bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54bc.md) _ZNSt11logic_errorC2ERKS_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c59670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59670.md) · 呼出先 1件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md)
- 新版 呼出元 1件 [`00c5cf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf90.md) · 呼出先 1件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies, store_value

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf54dc",
      "incomplete_value": true,
      "site": "00bf54dc",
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
      "definition_site": "00bf1ba0",
      "incomplete_value": true,
      "site": "00bf1ba0",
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
      "00bf54cc",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf54dc",
      "DATA",
      [
        "storage",
        "00c97a08",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bf54cc",
      "READ",
      [
        "storage",
        "00ca0ae0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf54dc",
      "DATA",
      [
        "storage",
        "00c9b728",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1b80.md#insn-00bf1b8c) · [`00bf1b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1b80.md#insn-00bf1b90) · [`00bf1ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1b80.md#insn-00bf1ba8)
- 新版 [`00bf54c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54bc.md#insn-00bf54c8) · [`00bf54cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54bc.md#insn-00bf54cc) · [`00bf54e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf54bc.md#insn-00bf54e4)

~~~diff
- 00bf1b8c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bf54c8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bf1b8c bytes 480500f0
+ 00bf54c8 bytes 480500f0
- 00bf1b90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 00bf1b90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf54cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
+ 00bf54cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1b90 bytes 08e146f9
+ 00bf54cc bytes 087145f9
- 00bf1ba8 ["INT_ADD", "register:40f0:8", ["const:bf1ba8:8", "const:4:8"]]
- 00bf1ba8 ["CALL", null, ["callee:00c588f0:8"]]
+ 00bf54e4 ["INT_ADD", "register:40f0:8", ["const:bf54e4:8", "const:4:8"]]
+ 00bf54e4 ["CALL", null, ["callee:00c588f0:8"]]
- 00bf1ba8 bytes 068d0194
+ 00bf54e4 bytes 038d0194
~~~


<a id="compare-6ded604e3e547cd255203a7f51a3197b"></a>

### [`00bf1c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md) → [`00bf5550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5550.md) _ZNSt13runtime_errorC1ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2d0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c62bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bf0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1c38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bf5574"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1c48"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf1c30",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bf1c38",
      "DATA",
      [
        "storage",
        "00c97a30",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bf556c",
      "READ",
      [
        "storage",
        "00ca0ae8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf5574",
      "DATA",
      [
        "storage",
        "00c9b750",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c38) · [`00bf1c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c48) · [`00bf1c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c78)
- 新版 [`00bf55b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5550.md#insn-00bf55b4)

~~~diff
- 00bf1c38 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00bf1c38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bf1c38 bytes 080000f9
- 00bf1c48 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf1c48 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00bf1c48 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00bf1c48 ["INT_ADD", "tmp:1:8", ["register:4008:8", "const:1:8"]]
- 00bf1c48 bytes 3415819a
- 00bf1c78 ["INT_ADD", "register:40f0:8", ["const:bf1c78:8", "const:4:8"]]
- 00bf1c78 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bf55b4 ["INT_ADD", "register:40f0:8", ["const:bf55b4:8", "const:4:8"]]
+ 00bf55b4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bf1c78 bytes ae9d0194
+ 00bf55b4 bytes a79d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d9777da854c0218cbaa0f21b3a62813"></a>

### [`00bf1ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md) → [`00bf55e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf55e4.md) _ZNSt13runtime_errorC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc00.md) [`00c5f2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2f0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00c5f520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f520.md) [`00c62c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c10.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf5608",
      "incomplete_value": true,
      "site": "00bf560c",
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
      "definition_site": "00bf1ccc",
      "incomplete_value": true,
      "site": "00bf1cd0",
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
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf5604",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf560c",
      "DATA",
      [
        "storage",
        "00c97a30",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bf5604",
      "READ",
      [
        "storage",
        "00ca0ae8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf560c",
      "DATA",
      [
        "storage",
        "00c9b750",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1cbc) · [`00bf1cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1cc8) · [`00bf1cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1cd8)
- 新版 [`00bf55f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf55e4.md#insn-00bf55f8) · [`00bf5604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf55e4.md#insn-00bf5604) · [`00bf5614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf55e4.md#insn-00bf5614)

~~~diff
- 00bf1cbc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bf55f8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bf1cbc bytes 480500f0
+ 00bf55f8 bytes 480500f0
- 00bf1cc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc8:8"]]
- 00bf1cc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf5604 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae8:8"]]
+ 00bf5604 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1cc8 bytes 08e546f9
+ 00bf5604 bytes 087545f9
- 00bf1cd8 ["INT_ADD", "register:40f0:8", ["const:bf1cd8:8", "const:4:8"]]
- 00bf1cd8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf5614 ["INT_ADD", "register:40f0:8", ["const:bf5614:8", "const:4:8"]]
+ 00bf5614 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf1cd8 bytes 8e9d0194
+ 00bf5614 bytes 879d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d32efe0f2528921962c88344f40db29b"></a>

### [`00bf1d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md) → [`00bf56a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf56a4.md) _ZNSt13runtime_erroraSERKS_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1d90) · [`00bf1d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1d9c) · [`00bf1da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1da4)
- 新版 [`00bf56cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf56a4.md#insn-00bf56cc) · [`00bf56d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf56a4.md#insn-00bf56d8) · [`00bf56e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf56a4.md#insn-00bf56e0)

~~~diff
- 00bf1d90 ["INT_ADD", "register:40f0:8", ["const:bf1d90:8", "const:4:8"]]
- 00bf1d90 ["CALL", null, ["callee:00c588f0:8"]]
+ 00bf56cc ["INT_ADD", "register:40f0:8", ["const:bf56cc:8", "const:4:8"]]
+ 00bf56cc ["CALL", null, ["callee:00c588f0:8"]]
- 00bf1d90 bytes 8c8c0194
+ 00bf56cc bytes 898c0194
- 00bf1d9c ["INT_ADD", "register:40f0:8", ["const:bf1d9c:8", "const:4:8"]]
- 00bf1d9c ["CALL", null, ["callee:00c588f0:8"]]
+ 00bf56d8 ["INT_ADD", "register:40f0:8", ["const:bf56d8:8", "const:4:8"]]
+ 00bf56d8 ["CALL", null, ["callee:00c588f0:8"]]
- 00bf1d9c bytes 898c0194
+ 00bf56d8 bytes 868c0194
- 00bf1da4 ["BOOL_NEGATE", "tmp:0:1", ["register:100:1"]]
- 00bf1da4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bf56e0 ["BOOL_NEGATE", "tmp:0:1", ["register:100:1"]]
+ 00bf56e0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bf1da4 bytes 65000054
+ 00bf56e0 bytes 65000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c64211717207eb982dc7ee35285534c5"></a>

### [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) → [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) FUN_00bf6be8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 8件 [`00bf32a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32a4.md) [`00c2d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md) [`00c2d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md) [`00c31d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md) [`00c33d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md) · 呼出先 2件 [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 8件 [`00bf6be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be0.md) [`00c30e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e78.md) [`00c31274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md) [`00c356c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c356c0.md) [`00c376d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c376d4.md) · 呼出先 2件 [`00bf6050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6050.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md#insn-00bf32c8)
- 新版 [`00bf6c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md#insn-00bf6c04)

~~~diff
- 00bf32c8 ["INT_ADD", "register:40f0:8", ["const:bf32c8:8", "const:4:8"]]
- 00bf32c8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf6c04 ["INT_ADD", "register:40f0:8", ["const:bf6c04:8", "const:4:8"]]
+ 00bf6c04 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf32c8 bytes 12980194
+ 00bf6c04 bytes 0b980194
~~~


<a id="compare-5cdcdc0239306f9d2abc83d38748c9ac"></a>

### [`00bf32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md) → [`00bf6c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6c24.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEPKcmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 84.21% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": null,
    "old": {
      "definition_site": "00bf3354",
      "incomplete_value": true,
      "site": "00bf336c",
      "value": [
        "live",
        "register:4010:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md#insn-00bf3340) · [`00bf3388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md#insn-00bf3388) · [`00bf339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md#insn-00bf339c)
- 新版 [`00bf6c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6c24.md#insn-00bf6c7c) · [`00bf6cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6c24.md#insn-00bf6cc4) · [`00bf6cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6c24.md#insn-00bf6cd8)

~~~diff
- 00bf3340 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bf3340 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00bf6c7c ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00bf6c7c ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bf3340 bytes 8a010054
+ 00bf6c7c bytes 8a010054
- 00bf3388 ["INT_ADD", "register:40f0:8", ["const:bf3388:8", "const:4:8"]]
- 00bf3388 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00bf6cc4 ["INT_ADD", "register:40f0:8", ["const:bf6cc4:8", "const:4:8"]]
+ 00bf6cc4 ["CALL", null, ["callee:00c5cc20:8"]]
- 00bf3388 bytes de970194
+ 00bf6cc4 bytes d7970194
- 00bf339c ["INT_ADD", "register:40f0:8", ["const:bf339c:8", "const:4:8"]]
- 00bf339c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bf6cd8 ["INT_ADD", "register:40f0:8", ["const:bf6cd8:8", "const:4:8"]]
+ 00bf6cd8 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bf339c bytes f9970194
+ 00bf6cd8 bytes f2970194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9d5024f0f86b46f6c57144e062eaa6b"></a>

### [`00bf34bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md) → [`00bf6df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6df8.md) FUN_00bf6df8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 2件 [`00bf3468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3468.md) [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00bf6da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6da4.md) [`00c09dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 55.56% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf6e84",
      "incomplete_value": true,
      "site": "00bf6ea0",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf34fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf34fc) · [`00bf350c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf350c) · [`00bf3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf3528)
- 新版 [`00bf6e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6df8.md#insn-00bf6e38) · [`00bf6e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6df8.md#insn-00bf6e48) · [`00bf6e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6df8.md#insn-00bf6e64)

~~~diff
- 00bf34fc ["INT_ADD", "register:40f0:8", ["const:bf34fc:8", "const:4:8"]]
- 00bf34fc ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bf6e38 ["INT_ADD", "register:40f0:8", ["const:bf6e38:8", "const:4:8"]]
+ 00bf6e38 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bf34fc bytes 5d970194
+ 00bf6e38 bytes 56970194
- 00bf350c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf350c ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00bf350c ["CBRANCH", null, ["local:b7:8", "tmp:1:1"]]
+ 00bf6e48 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf6e48 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
+ 00bf6e48 ["CBRANCH", null, ["local:b6:8", "tmp:1:1"]]
- 00bf350c bytes e9020054
+ 00bf6e48 bytes e9020054
- 00bf3528 ["INT_ADD", "register:40f0:8", ["const:bf3528:8", "const:4:8"]]
- 00bf3528 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bf6e64 ["INT_ADD", "register:40f0:8", ["const:bf6e64:8", "const:4:8"]]
+ 00bf6e64 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf3528 bytes 26970194
+ 00bf6e64 bytes 1f970194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dd5bddac2d7bd6f2ec7746506888c0e"></a>

### [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) → [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) FUN_00bf7528

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 17件 [`00bf3a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md) [`00bf40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md) [`00bf4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md) [`00bf4378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md) [`00bf4524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 17件 [`00bf7350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7350.md) [`00bf7a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7a2c.md) [`00bf7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7c6c.md) [`00bf7cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7cb4.md) [`00bf7e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7e60.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf7538",
      "incomplete_value": false,
      "site": "00bf753c",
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
            "const:c3e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf3bfc",
      "incomplete_value": false,
      "site": "00bf3c00",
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
            "const:f0a:8"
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
      "00bf7538",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf7538",
      "PARAM",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf3c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md#insn-00bf3c00) · [`00bf3bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md#insn-00bf3bf8) · [`00bf3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md#insn-00bf3bfc)
- 新版 [`00bf753c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md#insn-00bf753c) · [`00bf7534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md#insn-00bf7534) · [`00bf7538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md#insn-00bf7538)

~~~diff
- 00bf3c00 ["INT_ADD", "register:40f0:8", ["const:bf3c00:8", "const:4:8"]]
- 00bf3c00 ["CALL", null, ["callee:00444ed0:8"]]
+ 00bf753c ["INT_ADD", "register:40f0:8", ["const:bf753c:8", "const:4:8"]]
+ 00bf753c ["CALL", null, ["callee:00444ed0:8"]]
- 00bf3c00 bytes 283ce197
+ 00bf753c bytes 6536e197
- 00bf3bf8 ["COPY", "register:4000:8", ["const:2b9000:8"]]
+ 00bf7534 ["COPY", "register:4000:8", ["const:2ba000:8"]]
- 00bf3bf8 bytes 20b6ffd0
+ 00bf7534 bytes 00b6fff0
- 00bf3bfc ["COPY", "tmp:0:8", ["const:f0a:8"]]
- 00bf3bfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf3bfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf3bfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf7538 ["COPY", "tmp:0:8", ["const:c3e:8"]]
+ 00bf7538 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf7538 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf7538 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf3bfc bytes 00283c91
+ 00bf7538 bytes 00f83091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ed9a90e7f4a38ae2d14f96f9f3be65d"></a>

### [`00bf495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md) → [`00bf8298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8298.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEPKwm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbe0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)
- 新版 呼出元 1件 [`00c5f500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f500.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c62c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c40.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 72.73% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf82f0",
      "incomplete_value": true,
      "site": "00bf830c",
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
      "definition_site": "00bf82f4",
      "incomplete_value": true,
      "site": "00bf830c",
      "value": [
        "live",
        "register:4040:8"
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
      "definition_site": "00bf82f8",
      "incomplete_value": true,
      "site": "00bf830c",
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
                "register:40a0:8"
              ],
              [
                "live",
                "register:4040:8"
              ]
            ]
          ],
          [
            "live",
            "register:40a8:8"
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


#### 変更候補の命令位置

- 旧版 [`00bf49d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md#insn-00bf49d0) · [`00bf49ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md#insn-00bf49ac) · [`00bf49d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md#insn-00bf49d4)
- 新版 [`00bf830c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8298.md#insn-00bf830c) · [`00bf82e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8298.md#insn-00bf82e8) · [`00bf8310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8298.md#insn-00bf8310)

~~~diff
- 00bf49d0 ["INT_ADD", "register:40f0:8", ["const:bf49d0:8", "const:4:8"]]
- 00bf49d0 ["CALL", null, ["callee:00c62c40:8"]]
+ 00bf830c ["INT_ADD", "register:40f0:8", ["const:bf830c:8", "const:4:8"]]
+ 00bf830c ["CALL", null, ["callee:00c62c40:8"]]
- 00bf49d0 bytes 54aa0194
+ 00bf830c bytes 4daa0194
- 00bf49ac ["CBRANCH", null, ["local:b3:8", "register:102:1"]]
+ 00bf82e8 ["CBRANCH", null, ["local:b2:8", "register:102:1"]]
- 00bf49ac bytes 62010054
+ 00bf82e8 bytes 62010054
- 00bf49d4 ["BRANCH", null, ["local:b8:8"]]
+ 00bf8310 ["BRANCH", null, ["local:b7:8"]]
- 00bf49d4 bytes 12000014
+ 00bf8310 bytes 12000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-979c39356dec7a36b09910c184ba647b"></a>

### [`00bf4a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md) → [`00bf8370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8370.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6assignERKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf7528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7528.md) [`00bf7ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7ff0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf4a50"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf838c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "CONDITIONAL_JUMP",
        "00bf4a50"
      ],
      [
        "CONDITIONAL_JUMP",
        "00bf838c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bf838c",
      "incomplete_value": true,
      "site": "00bf83b8",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_LESSEQUAL",
            "1",
            [
              [
                "live",
                "register:4010:8"
              ],
              [
                "live",
                "register:4040:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf4a50",
      "incomplete_value": true,
      "site": "00bf4a7c",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "live",
            "register:102:1"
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
      "unmatched:00bf4a50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf83b4"
      ]
    ]
  ],
  "added": [
    [
      "00bf838c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf83b4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf4a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md#insn-00bf4a50) · [`00bf4a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md#insn-00bf4a84)
- 新版 [`00bf838c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8370.md#insn-00bf838c) · [`00bf83c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf8/00bf8370.md#insn-00bf83c0)

~~~diff
- 00bf4a50 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf4a50 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bf4a50 bytes 43010054
+ 00bf838c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00bf838c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bf838c bytes 43010054
- 00bf4a84 ["INT_ADD", "register:40f0:8", ["const:bf4a84:8", "const:4:8"]]
- 00bf4a84 ["CALL", null, ["callee:00bf7528:8"]]
+ 00bf83c0 ["INT_ADD", "register:40f0:8", ["const:bf83c0:8", "const:4:8"]]
+ 00bf83c0 ["CALL", null, ["callee:00bf7528:8"]]
- 00bf4a84 bytes 5afcff97
+ 00bf83c0 bytes 5afcff97
~~~


<a id="compare-75a33e33f0c488da67524bae702b870b"></a>

### [`00bf5824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md) → [`00bf9160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9160.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmRKS5_mm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00c62c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9210",
      "incomplete_value": false,
      "site": "00bf9214",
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
            "const:3bb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf58d4",
      "incomplete_value": false,
      "site": "00bf58d8",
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
            "const:704:8"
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
      "00bf9210",
      "PARAM",
      [
        "storage",
        "002af704",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9210",
      "PARAM",
      [
        "storage",
        "002b03bb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf58d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58d8) · [`00bf58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58a8) · [`00bf58d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58d0)
- 新版 [`00bf9214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9160.md#insn-00bf9214) · [`00bf91e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9160.md#insn-00bf91e4) · [`00bf920c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9160.md#insn-00bf920c)

~~~diff
- 00bf58d8 ["INT_ADD", "register:40f0:8", ["const:bf58d8:8", "const:4:8"]]
- 00bf58d8 ["CALL", null, ["callee:00444ed0:8"]]
+ 00bf9214 ["INT_ADD", "register:40f0:8", ["const:bf9214:8", "const:4:8"]]
+ 00bf9214 ["CALL", null, ["callee:00444ed0:8"]]
- 00bf58d8 bytes f234e197
+ 00bf9214 bytes 2f2fe197
- 00bf58a8 ["INT_ADD", "register:40f0:8", ["const:bf58a8:8", "const:4:8"]]
- 00bf58a8 ["CALL", null, ["callee:00c62c90:8"]]
+ 00bf91e4 ["INT_ADD", "register:40f0:8", ["const:bf91e4:8", "const:4:8"]]
+ 00bf91e4 ["CALL", null, ["callee:00c62c90:8"]]
- 00bf58a8 bytes b2a60194
+ 00bf91e4 bytes aba60194
- 00bf58d0 ["COPY", "register:4000:8", ["const:2af000:8"]]
+ 00bf920c ["COPY", "register:4000:8", ["const:2b0000:8"]]
- 00bf58d0 bytes c0b5ffd0
+ 00bf920c bytes a0b5fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d53a6eda0b7d7400284ff9f35929ec4"></a>

### [`00bf5e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md) → [`00bf97c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97c0.md) _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_length_errorEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3c0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00c5fce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fce0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf97d0",
      "incomplete_value": false,
      "site": "00bf97d4",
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
            "const:c3e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5e94",
      "incomplete_value": false,
      "site": "00bf5e98",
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
            "const:f0a:8"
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
      "00bf97d0",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf97d0",
      "PARAM",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md#insn-00bf5e98) · [`00bf5e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md#insn-00bf5e90) · [`00bf5e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md#insn-00bf5e94)
- 新版 [`00bf97d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97c0.md#insn-00bf97d4) · [`00bf97cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97c0.md#insn-00bf97cc) · [`00bf97d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97c0.md#insn-00bf97d0)

~~~diff
- 00bf5e98 ["INT_ADD", "register:40f0:8", ["const:bf5e98:8", "const:4:8"]]
- 00bf5e98 ["CALL", null, ["callee:0043dd18:8"]]
+ 00bf97d4 ["INT_ADD", "register:40f0:8", ["const:bf97d4:8", "const:4:8"]]
+ 00bf97d4 ["CALL", null, ["callee:0043dd18:8"]]
- 00bf5e98 bytes 1417e197
+ 00bf97d4 bytes 5111e197
- 00bf5e90 ["COPY", "register:4000:8", ["const:2b9000:8"]]
+ 00bf97cc ["COPY", "register:4000:8", ["const:2ba000:8"]]
- 00bf5e90 bytes 20b6ff90
+ 00bf97cc bytes 00b6ffb0
- 00bf5e94 ["COPY", "tmp:0:8", ["const:f0a:8"]]
- 00bf5e94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5e94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5e94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf97d0 ["COPY", "tmp:0:8", ["const:c3e:8"]]
+ 00bf97d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf97d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf97d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf5e94 bytes 00283c91
+ 00bf97d0 bytes 00f83091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b948a07302c3e5129534dccb1c41e28"></a>

### [`00bf5e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md) → [`00bf97d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97d8.md) _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_out_of_rangeEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e780.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 1件 [`00c620a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c620a0.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf97e8",
      "incomplete_value": false,
      "site": "00bf97ec",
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
            "const:c3e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5eac",
      "incomplete_value": false,
      "site": "00bf5eb0",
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
            "const:f0a:8"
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
      "00bf97e8",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf97e8",
      "PARAM",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md#insn-00bf5eb0) · [`00bf5ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md#insn-00bf5ea8) · [`00bf5eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md#insn-00bf5eac)
- 新版 [`00bf97ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97d8.md#insn-00bf97ec) · [`00bf97e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97d8.md#insn-00bf97e4) · [`00bf97e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97d8.md#insn-00bf97e8)

~~~diff
- 00bf5eb0 ["INT_ADD", "register:40f0:8", ["const:bf5eb0:8", "const:4:8"]]
- 00bf5eb0 ["CALL", null, ["callee:00444ed0:8"]]
+ 00bf97ec ["INT_ADD", "register:40f0:8", ["const:bf97ec:8", "const:4:8"]]
+ 00bf97ec ["CALL", null, ["callee:00444ed0:8"]]
- 00bf5eb0 bytes 7c33e197
+ 00bf97ec bytes b92de197
- 00bf5ea8 ["COPY", "register:4000:8", ["const:2b9000:8"]]
+ 00bf97e4 ["COPY", "register:4000:8", ["const:2ba000:8"]]
- 00bf5ea8 bytes 20b6ff90
+ 00bf97e4 bytes 00b6ffb0
- 00bf5eac ["COPY", "tmp:0:8", ["const:f0a:8"]]
- 00bf5eac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5eac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5eac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf97e8 ["COPY", "tmp:0:8", ["const:c3e:8"]]
+ 00bf97e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf97e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf97e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf5eac bytes 00283c91
+ 00bf97e8 bytes 00f83091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85801279cfa813fe4d7dc31be36300f6"></a>

### [`00bf5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md) → [`00bf97f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97f0.md) _ZNSt6__ndk14stoiERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598c0.md)
- 新版 呼出元 1件 [`00c5ccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccb0.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`00bfcdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.21% / 新版 92.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9910",
      "incomplete_value": true,
      "site": "00bf9910",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5fd4",
      "incomplete_value": true,
      "site": "00bf5fd4",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9918",
      "incomplete_value": true,
      "site": "00bf9918",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5fdc",
      "incomplete_value": true,
      "site": "00bf5fdc",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf98bc",
      "incomplete_value": false,
      "site": "00bf98cc",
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
            "const:ae1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5f80",
      "incomplete_value": false,
      "site": "00bf5f90",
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
            "const:dad:8"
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
      "00bf98bc",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9900",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9904",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf98bc",
      "PARAM",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9900",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9904",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f90) · [`00bf5f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f04) · [`00bf5f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f20)
- 新版 [`00bf98cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97f0.md#insn-00bf98cc) · [`00bf9840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97f0.md#insn-00bf9840) · [`00bf985c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97f0.md#insn-00bf985c)

~~~diff
- 00bf5f90 ["INT_ADD", "register:40f0:8", ["const:bf5f90:8", "const:4:8"]]
- 00bf5f90 ["CALL", null, ["callee:00484420:8"]]
+ 00bf98cc ["INT_ADD", "register:40f0:8", ["const:bf98cc:8", "const:4:8"]]
+ 00bf98cc ["CALL", null, ["callee:00484420:8"]]
- 00bf5f90 bytes 9830e297
+ 00bf98cc bytes d52ae297
- 00bf5f04 ["INT_ADD", "register:40f0:8", ["const:bf5f04:8", "const:4:8"]]
- 00bf5f04 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf9840 ["INT_ADD", "register:40f0:8", ["const:bf9840:8", "const:4:8"]]
+ 00bf9840 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf5f04 bytes 3b8d0194
+ 00bf9840 bytes 348d0194
- 00bf5f20 ["INT_ADD", "register:40f0:8", ["const:bf5f20:8", "const:4:8"]]
- 00bf5f20 ["CALL", null, ["callee:00c5d1e0:8"]]
+ 00bf985c ["INT_ADD", "register:40f0:8", ["const:bf985c:8", "const:4:8"]]
+ 00bf985c ["CALL", null, ["callee:00c5d1e0:8"]]
- 00bf5f20 bytes 688e0194
+ 00bf985c bytes 618e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58395cfa4d3072e9b87b7a25693aea8f"></a>

### [`00bf6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md) → [`00bf994c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf994c.md) _ZNSt6__ndk14stolERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`00bfcdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.55% / 新版 98.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9a10",
      "incomplete_value": false,
      "site": "00bf9a20",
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
            "const:ae1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf60d4",
      "incomplete_value": false,
      "site": "00bf60e4",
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
            "const:dad:8"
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
      "00bf9a10",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9a10",
      "PARAM",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf60e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf60e4) · [`00bf6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf6060) · [`00bf607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf607c)
- 新版 [`00bf9a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf994c.md#insn-00bf9a20) · [`00bf999c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf994c.md#insn-00bf999c) · [`00bf99b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf994c.md#insn-00bf99b8)

~~~diff
- 00bf60e4 ["INT_ADD", "register:40f0:8", ["const:bf60e4:8", "const:4:8"]]
- 00bf60e4 ["CALL", null, ["callee:00484420:8"]]
+ 00bf9a20 ["INT_ADD", "register:40f0:8", ["const:bf9a20:8", "const:4:8"]]
+ 00bf9a20 ["CALL", null, ["callee:00484420:8"]]
- 00bf60e4 bytes 4330e297
+ 00bf9a20 bytes 802ae297
- 00bf6060 ["INT_ADD", "register:40f0:8", ["const:bf6060:8", "const:4:8"]]
- 00bf6060 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf999c ["INT_ADD", "register:40f0:8", ["const:bf999c:8", "const:4:8"]]
+ 00bf999c ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6060 bytes e48c0194
+ 00bf999c bytes dd8c0194
- 00bf607c ["INT_ADD", "register:40f0:8", ["const:bf607c:8", "const:4:8"]]
- 00bf607c ["CALL", null, ["callee:00c5d1e0:8"]]
+ 00bf99b8 ["INT_ADD", "register:40f0:8", ["const:bf99b8:8", "const:4:8"]]
+ 00bf99b8 ["CALL", null, ["callee:00c5d1e0:8"]]
- 00bf607c bytes 118e0194
+ 00bf99b8 bytes 0a8e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-144250652d17b47c4197d8316bd5fff2"></a>

### [`00bf6128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md) → [`00bf9a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9a64.md) _ZNSt6__ndk15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d20.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c5d640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d640.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9b60",
      "incomplete_value": true,
      "site": "00bf9b60",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6224",
      "incomplete_value": true,
      "site": "00bf6224",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9b64",
      "incomplete_value": true,
      "site": "00bf9b64",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6228",
      "incomplete_value": true,
      "site": "00bf6228",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9ba0",
      "incomplete_value": true,
      "site": "00bf9ba0",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6264",
      "incomplete_value": true,
      "site": "00bf6264",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf9b48",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9b4c",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf9b88",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9b48",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9b4c",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bf9b88",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf6184) · [`00bf61a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf61a0) · [`00bf61d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf61d0)
- 新版 [`00bf9ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9a64.md#insn-00bf9ac0) · [`00bf9adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9a64.md#insn-00bf9adc) · [`00bf9b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9a64.md#insn-00bf9b0c)

~~~diff
- 00bf6184 ["INT_ADD", "register:40f0:8", ["const:bf6184:8", "const:4:8"]]
- 00bf6184 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf9ac0 ["INT_ADD", "register:40f0:8", ["const:bf9ac0:8", "const:4:8"]]
+ 00bf9ac0 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6184 bytes 9b8c0194
+ 00bf9ac0 bytes 948c0194
- 00bf61a0 ["INT_ADD", "register:40f0:8", ["const:bf61a0:8", "const:4:8"]]
- 00bf61a0 ["CALL", null, ["callee:00c62cb0:8"]]
+ 00bf9adc ["INT_ADD", "register:40f0:8", ["const:bf9adc:8", "const:4:8"]]
+ 00bf9adc ["CALL", null, ["callee:00c62cb0:8"]]
- 00bf61a0 bytes 7ca40194
+ 00bf9adc bytes 75a40194
- 00bf61d0 ["INT_ADD", "register:40f0:8", ["const:bf61d0:8", "const:4:8"]]
- 00bf61d0 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bf9b0c ["INT_ADD", "register:40f0:8", ["const:bf9b0c:8", "const:4:8"]]
+ 00bf9b0c ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf61d0 bytes 6ca40194
+ 00bf9b0c bytes 65a40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47559f7015ba2d9cce176e294b114222"></a>

### [`00bf6294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md) → [`00bf9bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9bd0.md) _ZNSt6__ndk15stollERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59560.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598d0.md)
- 新版 呼出元 1件 [`00c5ce80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce80.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9ccc",
      "incomplete_value": true,
      "site": "00bf9ccc",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6390",
      "incomplete_value": true,
      "site": "00bf6390",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9cd0",
      "incomplete_value": true,
      "site": "00bf9cd0",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6394",
      "incomplete_value": true,
      "site": "00bf6394",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9d0c",
      "incomplete_value": true,
      "site": "00bf9d0c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf63d0",
      "incomplete_value": true,
      "site": "00bf63d0",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf9cb4",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9cb8",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf9cf4",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9cb4",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9cb8",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bf9cf4",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf62f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf62f0) · [`00bf630c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf630c) · [`00bf633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf633c)
- 新版 [`00bf9c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9bd0.md#insn-00bf9c2c) · [`00bf9c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9bd0.md#insn-00bf9c48) · [`00bf9c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9bd0.md#insn-00bf9c78)

~~~diff
- 00bf62f0 ["INT_ADD", "register:40f0:8", ["const:bf62f0:8", "const:4:8"]]
- 00bf62f0 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf9c2c ["INT_ADD", "register:40f0:8", ["const:bf9c2c:8", "const:4:8"]]
+ 00bf9c2c ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf62f0 bytes 408c0194
+ 00bf9c2c bytes 398c0194
- 00bf630c ["INT_ADD", "register:40f0:8", ["const:bf630c:8", "const:4:8"]]
- 00bf630c ["CALL", null, ["callee:00c5d1f0:8"]]
+ 00bf9c48 ["INT_ADD", "register:40f0:8", ["const:bf9c48:8", "const:4:8"]]
+ 00bf9c48 ["CALL", null, ["callee:00c5d1f0:8"]]
- 00bf630c bytes 718d0194
+ 00bf9c48 bytes 6a8d0194
- 00bf633c ["INT_ADD", "register:40f0:8", ["const:bf633c:8", "const:4:8"]]
- 00bf633c ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bf9c78 ["INT_ADD", "register:40f0:8", ["const:bf9c78:8", "const:4:8"]]
+ 00bf9c78 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf633c bytes 11a40194
+ 00bf9c78 bytes 0aa40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62ee750423ce665d96581ed41a41135c"></a>

### [`00bf6400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md) → [`00bf9d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9d3c.md) _ZNSt6__ndk16stoullERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59570.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c5ce90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce90.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.13% / 新版 89.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9e3c",
      "incomplete_value": true,
      "site": "00bf9e3c",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6500",
      "incomplete_value": true,
      "site": "00bf6500",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9e40",
      "incomplete_value": true,
      "site": "00bf9e40",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6504",
      "incomplete_value": true,
      "site": "00bf6504",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9e7c",
      "incomplete_value": true,
      "site": "00bf9e7c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6540",
      "incomplete_value": true,
      "site": "00bf6540",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf9e24",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9e28",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf9e64",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9e24",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9e28",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bf9e64",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf6460) · [`00bf647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf647c) · [`00bf64ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf64ac)
- 新版 [`00bf9d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9d3c.md#insn-00bf9d9c) · [`00bf9db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9d3c.md#insn-00bf9db8) · [`00bf9de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9d3c.md#insn-00bf9de8)

~~~diff
- 00bf6460 ["INT_ADD", "register:40f0:8", ["const:bf6460:8", "const:4:8"]]
- 00bf6460 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf9d9c ["INT_ADD", "register:40f0:8", ["const:bf9d9c:8", "const:4:8"]]
+ 00bf9d9c ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6460 bytes e48b0194
+ 00bf9d9c bytes dd8b0194
- 00bf647c ["INT_ADD", "register:40f0:8", ["const:bf647c:8", "const:4:8"]]
- 00bf647c ["CALL", null, ["callee:00c62cc0:8"]]
+ 00bf9db8 ["INT_ADD", "register:40f0:8", ["const:bf9db8:8", "const:4:8"]]
+ 00bf9db8 ["CALL", null, ["callee:00c62cc0:8"]]
- 00bf647c bytes c9a30194
+ 00bf9db8 bytes c2a30194
- 00bf64ac ["INT_ADD", "register:40f0:8", ["const:bf64ac:8", "const:4:8"]]
- 00bf64ac ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bf9de8 ["INT_ADD", "register:40f0:8", ["const:bf9de8:8", "const:4:8"]]
+ 00bf9de8 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf64ac bytes b5a30194
+ 00bf9de8 bytes aea30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9442096c131f9fe92a0916c09d1dc129"></a>

### [`00bf6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md) → [`00bf9eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9eac.md) _ZNSt6__ndk14stofERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59910.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md)
- 新版 呼出元 1件 [`00c5d230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d230.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d200.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9f88",
      "incomplete_value": true,
      "site": "00bf9f88",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf664c",
      "incomplete_value": true,
      "site": "00bf664c",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9f90",
      "incomplete_value": true,
      "site": "00bf9f90",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6654",
      "incomplete_value": true,
      "site": "00bf6654",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9fc0",
      "incomplete_value": true,
      "site": "00bf9fc0",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6684",
      "incomplete_value": true,
      "site": "00bf6684",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf9f78",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf9f7c",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf9fb0",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9f78",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bf9f7c",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bf9fb0",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf65bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf65bc) · [`00bf65d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf65d4) · [`00bf6604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf6604)
- 新版 [`00bf9ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9eac.md#insn-00bf9ef8) · [`00bf9f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9eac.md#insn-00bf9f10) · [`00bf9f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9eac.md#insn-00bf9f40)

~~~diff
- 00bf65bc ["INT_ADD", "register:40f0:8", ["const:bf65bc:8", "const:4:8"]]
- 00bf65bc ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf9ef8 ["INT_ADD", "register:40f0:8", ["const:bf9ef8:8", "const:4:8"]]
+ 00bf9ef8 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf65bc bytes 8d8b0194
+ 00bf9ef8 bytes 868b0194
- 00bf65d4 ["INT_ADD", "register:40f0:8", ["const:bf65d4:8", "const:4:8"]]
- 00bf65d4 ["CALL", null, ["callee:00c5d200:8"]]
+ 00bf9f10 ["INT_ADD", "register:40f0:8", ["const:bf9f10:8", "const:4:8"]]
+ 00bf9f10 ["CALL", null, ["callee:00c5d200:8"]]
- 00bf65d4 bytes c38c0194
+ 00bf9f10 bytes bc8c0194
- 00bf6604 ["INT_ADD", "register:40f0:8", ["const:bf6604:8", "const:4:8"]]
- 00bf6604 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bf9f40 ["INT_ADD", "register:40f0:8", ["const:bf9f40:8", "const:4:8"]]
+ 00bf9f40 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf6604 bytes 5fa30194
+ 00bf9f40 bytes 58a30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d0ff82fa8eee7f28c7b91dede5a9f5d"></a>

### [`00bf66b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md) → [`00bf9ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9ff4.md) _ZNSt6__ndk14stodERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59580.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md)
- 新版 呼出元 1件 [`00c5cea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cea0.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa0d0",
      "incomplete_value": true,
      "site": "00bfa0d0",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6794",
      "incomplete_value": true,
      "site": "00bf6794",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa0d8",
      "incomplete_value": true,
      "site": "00bfa0d8",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf679c",
      "incomplete_value": true,
      "site": "00bf679c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa108",
      "incomplete_value": true,
      "site": "00bfa108",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf67cc",
      "incomplete_value": true,
      "site": "00bf67cc",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfa0c0",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa0c4",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfa0f8",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa0c0",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa0c4",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfa0f8",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf6704) · [`00bf671c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf671c) · [`00bf674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf674c)
- 新版 [`00bfa040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9ff4.md#insn-00bfa040) · [`00bfa058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9ff4.md#insn-00bfa058) · [`00bfa088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9ff4.md#insn-00bfa088)

~~~diff
- 00bf6704 ["INT_ADD", "register:40f0:8", ["const:bf6704:8", "const:4:8"]]
- 00bf6704 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa040 ["INT_ADD", "register:40f0:8", ["const:bfa040:8", "const:4:8"]]
+ 00bfa040 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6704 bytes 3b8b0194
+ 00bfa040 bytes 348b0194
- 00bf671c ["INT_ADD", "register:40f0:8", ["const:bf671c:8", "const:4:8"]]
- 00bf671c ["CALL", null, ["callee:00c5d210:8"]]
+ 00bfa058 ["INT_ADD", "register:40f0:8", ["const:bfa058:8", "const:4:8"]]
+ 00bfa058 ["CALL", null, ["callee:00c5d210:8"]]
- 00bf671c bytes 758c0194
+ 00bfa058 bytes 6e8c0194
- 00bf674c ["INT_ADD", "register:40f0:8", ["const:bf674c:8", "const:4:8"]]
- 00bf674c ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfa088 ["INT_ADD", "register:40f0:8", ["const:bfa088:8", "const:4:8"]]
+ 00bfa088 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf674c bytes 0da30194
+ 00bfa088 bytes 06a30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a50e873bddd150ab46323024cb265e99"></a>

### [`00bf6800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md) → [`00bfa13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa13c.md) _ZNSt6__ndk15stoldERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.76% / 新版 88.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa230",
      "incomplete_value": true,
      "site": "00bfa230",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf68f4",
      "incomplete_value": true,
      "site": "00bf68f4",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa234",
      "incomplete_value": true,
      "site": "00bfa234",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf68f8",
      "incomplete_value": true,
      "site": "00bf68f8",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa270",
      "incomplete_value": true,
      "site": "00bfa270",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6934",
      "incomplete_value": true,
      "site": "00bf6934",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfa218",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa21c",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfa258",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa218",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa21c",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfa258",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf6858) · [`00bf6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf6870) · [`00bf68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf68a0)
- 新版 [`00bfa194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa13c.md#insn-00bfa194) · [`00bfa1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa13c.md#insn-00bfa1ac) · [`00bfa1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa13c.md#insn-00bfa1dc)

~~~diff
- 00bf6858 ["INT_ADD", "register:40f0:8", ["const:bf6858:8", "const:4:8"]]
- 00bf6858 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa194 ["INT_ADD", "register:40f0:8", ["const:bfa194:8", "const:4:8"]]
+ 00bfa194 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6858 bytes e68a0194
+ 00bfa194 bytes df8a0194
- 00bf6870 ["INT_ADD", "register:40f0:8", ["const:bf6870:8", "const:4:8"]]
- 00bf6870 ["CALL", null, ["callee:00c62cd0:8"]]
+ 00bfa1ac ["INT_ADD", "register:40f0:8", ["const:bfa1ac:8", "const:4:8"]]
+ 00bfa1ac ["CALL", null, ["callee:00c62cd0:8"]]
- 00bf6870 bytes d0a20194
+ 00bfa1ac bytes c9a20194
- 00bf68a0 ["INT_ADD", "register:40f0:8", ["const:bf68a0:8", "const:4:8"]]
- 00bf68a0 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfa1dc ["INT_ADD", "register:40f0:8", ["const:bfa1dc:8", "const:4:8"]]
+ 00bfa1dc ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf68a0 bytes b8a20194
+ 00bfa1dc bytes b1a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0934a8a6ff97844117dacfb2d18a47ff"></a>

### [`00bf6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md) → [`00bfa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa2a0.md) _ZNSt6__ndk14stoiERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`00bfcdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.41% / 新版 92.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa3c8",
      "incomplete_value": true,
      "site": "00bfa3c8",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6a8c",
      "incomplete_value": true,
      "site": "00bf6a8c",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa3d0",
      "incomplete_value": true,
      "site": "00bfa3d0",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6a94",
      "incomplete_value": true,
      "site": "00bf6a94",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfa374",
      "incomplete_value": false,
      "site": "00bfa384",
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
            "const:ae1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6a38",
      "incomplete_value": false,
      "site": "00bf6a48",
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
            "const:dad:8"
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
      "00bfa374",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa3b8",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa3bc",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa374",
      "PARAM",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa3b8",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa3bc",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf6a48) · [`00bf69b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf69b8) · [`00bf69d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf69d4)
- 新版 [`00bfa384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa2a0.md#insn-00bfa384) · [`00bfa2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa2a0.md#insn-00bfa2f4) · [`00bfa310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa2a0.md#insn-00bfa310)

~~~diff
- 00bf6a48 ["INT_ADD", "register:40f0:8", ["const:bf6a48:8", "const:4:8"]]
- 00bf6a48 ["CALL", null, ["callee:00484420:8"]]
+ 00bfa384 ["INT_ADD", "register:40f0:8", ["const:bfa384:8", "const:4:8"]]
+ 00bfa384 ["CALL", null, ["callee:00484420:8"]]
- 00bf6a48 bytes ea2de297
+ 00bfa384 bytes 2728e297
- 00bf69b8 ["INT_ADD", "register:40f0:8", ["const:bf69b8:8", "const:4:8"]]
- 00bf69b8 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa2f4 ["INT_ADD", "register:40f0:8", ["const:bfa2f4:8", "const:4:8"]]
+ 00bfa2f4 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf69b8 bytes 8e8a0194
+ 00bfa2f4 bytes 878a0194
- 00bf69d4 ["INT_ADD", "register:40f0:8", ["const:bf69d4:8", "const:4:8"]]
- 00bf69d4 ["CALL", null, ["callee:00c62ce0:8"]]
+ 00bfa310 ["INT_ADD", "register:40f0:8", ["const:bfa310:8", "const:4:8"]]
+ 00bfa310 ["CALL", null, ["callee:00c62ce0:8"]]
- 00bf69d4 bytes 7ba20194
+ 00bfa310 bytes 74a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4336c46090942f3f34e7af967201a596"></a>

### [`00bf6ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md) → [`00bfa404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa404.md) _ZNSt6__ndk14stolERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`00bfcdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.59% / 新版 98.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfa4d0",
      "incomplete_value": false,
      "site": "00bfa4e0",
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
            "const:ae1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6b94",
      "incomplete_value": false,
      "site": "00bf6ba4",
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
            "const:dad:8"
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
      "00bfa4d0",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa4d0",
      "PARAM",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6ba4) · [`00bf6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6b1c) · [`00bf6b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6b38)
- 新版 [`00bfa4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa404.md#insn-00bfa4e0) · [`00bfa458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa404.md#insn-00bfa458) · [`00bfa474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa404.md#insn-00bfa474)

~~~diff
- 00bf6ba4 ["INT_ADD", "register:40f0:8", ["const:bf6ba4:8", "const:4:8"]]
- 00bf6ba4 ["CALL", null, ["callee:00484420:8"]]
+ 00bfa4e0 ["INT_ADD", "register:40f0:8", ["const:bfa4e0:8", "const:4:8"]]
+ 00bfa4e0 ["CALL", null, ["callee:00484420:8"]]
- 00bf6ba4 bytes 932de297
+ 00bfa4e0 bytes d027e297
- 00bf6b1c ["INT_ADD", "register:40f0:8", ["const:bf6b1c:8", "const:4:8"]]
- 00bf6b1c ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa458 ["INT_ADD", "register:40f0:8", ["const:bfa458:8", "const:4:8"]]
+ 00bfa458 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6b1c bytes 358a0194
+ 00bfa458 bytes 2e8a0194
- 00bf6b38 ["INT_ADD", "register:40f0:8", ["const:bf6b38:8", "const:4:8"]]
- 00bf6b38 ["CALL", null, ["callee:00c62ce0:8"]]
+ 00bfa474 ["INT_ADD", "register:40f0:8", ["const:bfa474:8", "const:4:8"]]
+ 00bfa474 ["CALL", null, ["callee:00c62ce0:8"]]
- 00bf6b38 bytes 22a20194
+ 00bfa474 bytes 1ba20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d95c27a4efc0febcb5c9dfcc44d1001"></a>

### [`00bf6be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md) → [`00bfa524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa524.md) _ZNSt6__ndk15stoulERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa628",
      "incomplete_value": true,
      "site": "00bfa628",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6cec",
      "incomplete_value": true,
      "site": "00bf6cec",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa62c",
      "incomplete_value": true,
      "site": "00bfa62c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6cf0",
      "incomplete_value": true,
      "site": "00bf6cf0",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa668",
      "incomplete_value": true,
      "site": "00bfa668",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6d2c",
      "incomplete_value": true,
      "site": "00bf6d2c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfa610",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa618",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfa650",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa610",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa618",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfa650",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c40) · [`00bf6c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c5c) · [`00bf6c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c98)
- 新版 [`00bfa57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa524.md#insn-00bfa57c) · [`00bfa598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa524.md#insn-00bfa598) · [`00bfa5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa524.md#insn-00bfa5d4)

~~~diff
- 00bf6c40 ["INT_ADD", "register:40f0:8", ["const:bf6c40:8", "const:4:8"]]
- 00bf6c40 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa57c ["INT_ADD", "register:40f0:8", ["const:bfa57c:8", "const:4:8"]]
+ 00bfa57c ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6c40 bytes ec890194
+ 00bfa57c bytes e5890194
- 00bf6c5c ["INT_ADD", "register:40f0:8", ["const:bf6c5c:8", "const:4:8"]]
- 00bf6c5c ["CALL", null, ["callee:00c62cf0:8"]]
+ 00bfa598 ["INT_ADD", "register:40f0:8", ["const:bfa598:8", "const:4:8"]]
+ 00bfa598 ["CALL", null, ["callee:00c62cf0:8"]]
- 00bf6c5c bytes dda10194
+ 00bfa598 bytes d6a10194
- 00bf6c98 ["INT_ADD", "register:40f0:8", ["const:bf6c98:8", "const:4:8"]]
- 00bf6c98 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfa5d4 ["INT_ADD", "register:40f0:8", ["const:bfa5d4:8", "const:4:8"]]
+ 00bfa5d4 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf6c98 bytes baa10194
+ 00bfa5d4 bytes b3a10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cba2ce6d4a435e6294bf7f88bb8e055"></a>

### [`00bf6d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md) → [`00bfa6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa6a0.md) _ZNSt6__ndk15stollERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa7a4",
      "incomplete_value": true,
      "site": "00bfa7a4",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6e68",
      "incomplete_value": true,
      "site": "00bf6e68",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa7a8",
      "incomplete_value": true,
      "site": "00bfa7a8",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6e6c",
      "incomplete_value": true,
      "site": "00bf6e6c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa7e4",
      "incomplete_value": true,
      "site": "00bfa7e4",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6ea8",
      "incomplete_value": true,
      "site": "00bf6ea8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfa78c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa794",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfa7cc",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa78c",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa794",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfa7cc",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6dbc) · [`00bf6dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6dd8) · [`00bf6e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6e14)
- 新版 [`00bfa6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa6a0.md#insn-00bfa6f8) · [`00bfa714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa6a0.md#insn-00bfa714) · [`00bfa750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa6a0.md#insn-00bfa750)

~~~diff
- 00bf6dbc ["INT_ADD", "register:40f0:8", ["const:bf6dbc:8", "const:4:8"]]
- 00bf6dbc ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa6f8 ["INT_ADD", "register:40f0:8", ["const:bfa6f8:8", "const:4:8"]]
+ 00bfa6f8 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6dbc bytes 8d890194
+ 00bfa6f8 bytes 86890194
- 00bf6dd8 ["INT_ADD", "register:40f0:8", ["const:bf6dd8:8", "const:4:8"]]
- 00bf6dd8 ["CALL", null, ["callee:00c62d00:8"]]
+ 00bfa714 ["INT_ADD", "register:40f0:8", ["const:bfa714:8", "const:4:8"]]
+ 00bfa714 ["CALL", null, ["callee:00c62d00:8"]]
- 00bf6dd8 bytes 82a10194
+ 00bfa714 bytes 7ba10194
- 00bf6e14 ["INT_ADD", "register:40f0:8", ["const:bf6e14:8", "const:4:8"]]
- 00bf6e14 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfa750 ["INT_ADD", "register:40f0:8", ["const:bfa750:8", "const:4:8"]]
+ 00bfa750 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf6e14 bytes 5ba10194
+ 00bfa750 bytes 54a10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cead6208b239c2f5626da22f588248f"></a>

### [`00bf6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md) → [`00bfa81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa81c.md) _ZNSt6__ndk16stoullERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa924",
      "incomplete_value": true,
      "site": "00bfa924",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6fe8",
      "incomplete_value": true,
      "site": "00bf6fe8",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa928",
      "incomplete_value": true,
      "site": "00bfa928",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6fec",
      "incomplete_value": true,
      "site": "00bf6fec",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa964",
      "incomplete_value": true,
      "site": "00bfa964",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7028",
      "incomplete_value": true,
      "site": "00bf7028",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfa90c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfa914",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfa94c",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa90c",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfa914",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfa94c",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f3c) · [`00bf6f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f58) · [`00bf6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f94)
- 新版 [`00bfa878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa81c.md#insn-00bfa878) · [`00bfa894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa81c.md#insn-00bfa894) · [`00bfa8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa81c.md#insn-00bfa8d0)

~~~diff
- 00bf6f3c ["INT_ADD", "register:40f0:8", ["const:bf6f3c:8", "const:4:8"]]
- 00bf6f3c ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa878 ["INT_ADD", "register:40f0:8", ["const:bfa878:8", "const:4:8"]]
+ 00bfa878 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf6f3c bytes 2d890194
+ 00bfa878 bytes 26890194
- 00bf6f58 ["INT_ADD", "register:40f0:8", ["const:bf6f58:8", "const:4:8"]]
- 00bf6f58 ["CALL", null, ["callee:00c62d10:8"]]
+ 00bfa894 ["INT_ADD", "register:40f0:8", ["const:bfa894:8", "const:4:8"]]
+ 00bfa894 ["CALL", null, ["callee:00c62d10:8"]]
- 00bf6f58 bytes 26a10194
+ 00bfa894 bytes 1fa10194
- 00bf6f94 ["INT_ADD", "register:40f0:8", ["const:bf6f94:8", "const:4:8"]]
- 00bf6f94 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfa8d0 ["INT_ADD", "register:40f0:8", ["const:bfa8d0:8", "const:4:8"]]
+ 00bfa8d0 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf6f94 bytes fba00194
+ 00bfa8d0 bytes f4a00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4206675cd6d22ccf71c315e7737d0664"></a>

### [`00bf7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md) → [`00bfa99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa99c.md) _ZNSt6__ndk14stofERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfaa80",
      "incomplete_value": true,
      "site": "00bfaa80",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7144",
      "incomplete_value": true,
      "site": "00bf7144",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfaa88",
      "incomplete_value": true,
      "site": "00bfaa88",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf714c",
      "incomplete_value": true,
      "site": "00bf714c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfaab8",
      "incomplete_value": true,
      "site": "00bfaab8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf717c",
      "incomplete_value": true,
      "site": "00bf717c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfaa70",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfaa74",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfaaa8",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfaa70",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfaa74",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfaaa8",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf70b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70b0) · [`00bf70c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70c8) · [`00bf70fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70fc)
- 新版 [`00bfa9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa99c.md#insn-00bfa9ec) · [`00bfaa04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa99c.md#insn-00bfaa04) · [`00bfaa38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa99c.md#insn-00bfaa38)

~~~diff
- 00bf70b0 ["INT_ADD", "register:40f0:8", ["const:bf70b0:8", "const:4:8"]]
- 00bf70b0 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfa9ec ["INT_ADD", "register:40f0:8", ["const:bfa9ec:8", "const:4:8"]]
+ 00bfa9ec ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf70b0 bytes d0880194
+ 00bfa9ec bytes c9880194
- 00bf70c8 ["INT_ADD", "register:40f0:8", ["const:bf70c8:8", "const:4:8"]]
- 00bf70c8 ["CALL", null, ["callee:00c62d20:8"]]
+ 00bfaa04 ["INT_ADD", "register:40f0:8", ["const:bfaa04:8", "const:4:8"]]
+ 00bfaa04 ["CALL", null, ["callee:00c62d20:8"]]
- 00bf70c8 bytes cea00194
+ 00bfaa04 bytes c7a00194
- 00bf70fc ["INT_ADD", "register:40f0:8", ["const:bf70fc:8", "const:4:8"]]
- 00bf70fc ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfaa38 ["INT_ADD", "register:40f0:8", ["const:bfaa38:8", "const:4:8"]]
+ 00bfaa38 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf70fc bytes a1a00194
+ 00bfaa38 bytes 9aa00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-383d263cb40a2ebcb916225b545ef8c8"></a>

### [`00bf71b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md) → [`00bfaaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfaaf4.md) _ZNSt6__ndk14stodERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfabd8",
      "incomplete_value": true,
      "site": "00bfabd8",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf729c",
      "incomplete_value": true,
      "site": "00bf729c",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfabe0",
      "incomplete_value": true,
      "site": "00bfabe0",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf72a4",
      "incomplete_value": true,
      "site": "00bf72a4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfac10",
      "incomplete_value": true,
      "site": "00bfac10",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf72d4",
      "incomplete_value": true,
      "site": "00bf72d4",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfabc8",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfabcc",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfac00",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfabc8",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfabcc",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfac00",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf7208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7208) · [`00bf7220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7220) · [`00bf7254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7254)
- 新版 [`00bfab44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfaaf4.md#insn-00bfab44) · [`00bfab5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfaaf4.md#insn-00bfab5c) · [`00bfab90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfaaf4.md#insn-00bfab90)

~~~diff
- 00bf7208 ["INT_ADD", "register:40f0:8", ["const:bf7208:8", "const:4:8"]]
- 00bf7208 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfab44 ["INT_ADD", "register:40f0:8", ["const:bfab44:8", "const:4:8"]]
+ 00bfab44 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf7208 bytes 7a880194
+ 00bfab44 bytes 73880194
- 00bf7220 ["INT_ADD", "register:40f0:8", ["const:bf7220:8", "const:4:8"]]
- 00bf7220 ["CALL", null, ["callee:00c62d30:8"]]
+ 00bfab5c ["INT_ADD", "register:40f0:8", ["const:bfab5c:8", "const:4:8"]]
+ 00bfab5c ["CALL", null, ["callee:00c62d30:8"]]
- 00bf7220 bytes 7ca00194
+ 00bfab5c bytes 75a00194
- 00bf7254 ["INT_ADD", "register:40f0:8", ["const:bf7254:8", "const:4:8"]]
- 00bf7254 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfab90 ["INT_ADD", "register:40f0:8", ["const:bfab90:8", "const:4:8"]]
+ 00bfab90 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf7254 bytes 4ba00194
+ 00bfab90 bytes 44a00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5c74bbbae967be7c22b0cc6ca9fd1bf"></a>

### [`00bf7310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md) → [`00bfac4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfac4c.md) _ZNSt6__ndk15stoldERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfad40",
      "incomplete_value": true,
      "site": "00bfad40",
      "value": [
        "LOAD",
        "8",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:ae1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7404",
      "incomplete_value": true,
      "site": "00bf7404",
      "value": [
        "LOAD",
        "8",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfad44",
      "incomplete_value": true,
      "site": "00bfad44",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7408",
      "incomplete_value": true,
      "site": "00bf7408",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfad80",
      "incomplete_value": true,
      "site": "00bfad80",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:1b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7444",
      "incomplete_value": true,
      "site": "00bf7444",
      "value": [
        "LOAD",
        "8",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfad28",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bfad30",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bfad68",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfad28",
      "READ",
      [
        "storage",
        "002baae1",
        null,
        "string"
      ]
    ],
    [
      "00bfad30",
      "READ",
      [
        "storage",
        "002baae7",
        null,
        "string"
      ]
    ],
    [
      "00bfad68",
      "READ",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf7360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf7360) · [`00bf7378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf7378) · [`00bf73b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf73b4)
- 新版 [`00bfac9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfac4c.md#insn-00bfac9c) · [`00bfacb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfac4c.md#insn-00bfacb4) · [`00bfacf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfac4c.md#insn-00bfacf0)

~~~diff
- 00bf7360 ["INT_ADD", "register:40f0:8", ["const:bf7360:8", "const:4:8"]]
- 00bf7360 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfac9c ["INT_ADD", "register:40f0:8", ["const:bfac9c:8", "const:4:8"]]
+ 00bfac9c ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf7360 bytes 24880194
+ 00bfac9c bytes 1d880194
- 00bf7378 ["INT_ADD", "register:40f0:8", ["const:bf7378:8", "const:4:8"]]
- 00bf7378 ["CALL", null, ["callee:00c62d40:8"]]
+ 00bfacb4 ["INT_ADD", "register:40f0:8", ["const:bfacb4:8", "const:4:8"]]
+ 00bfacb4 ["CALL", null, ["callee:00c62d40:8"]]
- 00bf7378 bytes 2aa00194
+ 00bfacb4 bytes 23a00194
- 00bf73b4 ["INT_ADD", "register:40f0:8", ["const:bf73b4:8", "const:4:8"]]
- 00bf73b4 ["CALL", null, ["callee:00c62ca0:8"]]
+ 00bfacf0 ["INT_ADD", "register:40f0:8", ["const:bfacf0:8", "const:4:8"]]
+ 00bfacf0 ["CALL", null, ["callee:00c62ca0:8"]]
- 00bf73b4 bytes f39f0194
+ 00bfacf0 bytes ec9f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b60fcfb95da5323d6edabf18091944c3"></a>

### [`00bf90c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md) → [`00bfca04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfca04.md) _ZNSt6__ndk110to_wstringEf

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4e0.md) [`00c62d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d60.md) [`00c62d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfca40",
      "incomplete_value": true,
      "site": "00bfca48",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:fc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9104",
      "incomplete_value": true,
      "site": "00bf910c",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:310:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfca40",
      "READ",
      [
        "storage",
        "002c3310",
        null,
        null
      ]
    ],
    [
      "00bfcaa8",
      "PARAM",
      [
        "storage",
        "00310574",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bfca40",
      "READ",
      [
        "storage",
        "002c3fc0",
        null,
        null
      ]
    ],
    [
      "00bfcaa8",
      "PARAM",
      [
        "storage",
        "00311acc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf90f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf90f4) · [`00bf9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf9104) · [`00bf912c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf912c)
- 新版 [`00bfca30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfca04.md#insn-00bfca30) · [`00bfca40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfca04.md#insn-00bfca40) · [`00bfca68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfca04.md#insn-00bfca68)

~~~diff
- 00bf90f4 ["INT_ADD", "register:40f0:8", ["const:bf90f4:8", "const:4:8"]]
- 00bf90f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfca30 ["INT_ADD", "register:40f0:8", ["const:bfca30:8", "const:4:8"]]
+ 00bfca30 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf90f4 bytes 33800194
+ 00bfca30 bytes 2c800194
- 00bf9104 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
- 00bf9104 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 00bf9104 ["COPY", "register:5030:8", ["const:0:8"]]
- 00bf9104 ["COPY", "register:5038:8", ["const:0:8"]]
+ 00bfca40 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fc0:8"]]
+ 00bfca40 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 00bfca40 ["COPY", "register:5030:8", ["const:0:8"]]
+ 00bfca40 ["COPY", "register:5038:8", ["const:0:8"]]
- 00bf9104 bytes 01c5c03d
+ 00bfca40 bytes 01f1c33d
- 00bf912c ["INT_ADD", "register:40f0:8", ["const:bf912c:8", "const:4:8"]]
- 00bf912c ["CALL", null, ["callee:00c5f4e0:8"]]
+ 00bfca68 ["INT_ADD", "register:40f0:8", ["const:bfca68:8", "const:4:8"]]
+ 00bfca68 ["CALL", null, ["callee:00c5f4e0:8"]]
- 00bf912c bytes a58a0194
+ 00bfca68 bytes 9e8a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64329cbb5d476d9ff732663ce2c0b570"></a>

### [`00bf9210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md) → [`00bfcb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcb4c.md) _ZNSt6__ndk110to_wstringEd

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4e0.md) [`00c62d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d60.md) [`00c62d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.95% / 新版 95.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfcb88",
      "incomplete_value": true,
      "site": "00bfcb90",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:fc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf924c",
      "incomplete_value": true,
      "site": "00bf9254",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:310:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfcb88",
      "READ",
      [
        "storage",
        "002c3310",
        null,
        null
      ]
    ],
    [
      "00bfcbec",
      "PARAM",
      [
        "storage",
        "00310574",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bfcb88",
      "READ",
      [
        "storage",
        "002c3fc0",
        null,
        null
      ]
    ],
    [
      "00bfcbec",
      "PARAM",
      [
        "storage",
        "00311acc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf923c) · [`00bf924c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf924c) · [`00bf9274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf9274)
- 新版 [`00bfcb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcb4c.md#insn-00bfcb78) · [`00bfcb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcb4c.md#insn-00bfcb88) · [`00bfcbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcb4c.md#insn-00bfcbb0)

~~~diff
- 00bf923c ["INT_ADD", "register:40f0:8", ["const:bf923c:8", "const:4:8"]]
- 00bf923c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfcb78 ["INT_ADD", "register:40f0:8", ["const:bfcb78:8", "const:4:8"]]
+ 00bfcb78 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf923c bytes e17f0194
+ 00bfcb78 bytes da7f0194
- 00bf924c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
- 00bf924c ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 00bf924c ["COPY", "register:5030:8", ["const:0:8"]]
- 00bf924c ["COPY", "register:5038:8", ["const:0:8"]]
+ 00bfcb88 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fc0:8"]]
+ 00bfcb88 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 00bfcb88 ["COPY", "register:5030:8", ["const:0:8"]]
+ 00bfcb88 ["COPY", "register:5038:8", ["const:0:8"]]
- 00bf924c bytes 01c5c03d
+ 00bfcb88 bytes 01f1c33d
- 00bf9274 ["INT_ADD", "register:40f0:8", ["const:bf9274:8", "const:4:8"]]
- 00bf9274 ["CALL", null, ["callee:00c5f4e0:8"]]
+ 00bfcbb0 ["INT_ADD", "register:40f0:8", ["const:bfcbb0:8", "const:4:8"]]
+ 00bfcbb0 ["CALL", null, ["callee:00c5f4e0:8"]]
- 00bf9274 bytes 538a0194
+ 00bfcbb0 bytes 4c8a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbe845b1d1ce10716f9011d5cccc8eeb"></a>

### [`00bf9354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md) → [`00bfcc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcc90.md) _ZNSt6__ndk110to_wstringEe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4e0.md) [`00c62d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d60.md) [`00c62d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfccc8",
      "incomplete_value": true,
      "site": "00bfccd0",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:fc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf938c",
      "incomplete_value": true,
      "site": "00bf9394",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:310:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfccc8",
      "READ",
      [
        "storage",
        "002c3310",
        null,
        null
      ]
    ],
    [
      "00bfcd2c",
      "PARAM",
      [
        "storage",
        "003105e4",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bfccc8",
      "READ",
      [
        "storage",
        "002c3fc0",
        null,
        null
      ]
    ],
    [
      "00bfcd2c",
      "PARAM",
      [
        "storage",
        "00311b3c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf937c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf937c) · [`00bf938c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf938c) · [`00bf93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf93b4)
- 新版 [`00bfccb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcc90.md#insn-00bfccb8) · [`00bfccc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcc90.md#insn-00bfccc8) · [`00bfccf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcc90.md#insn-00bfccf0)

~~~diff
- 00bf937c ["INT_ADD", "register:40f0:8", ["const:bf937c:8", "const:4:8"]]
- 00bf937c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfccb8 ["INT_ADD", "register:40f0:8", ["const:bfccb8:8", "const:4:8"]]
+ 00bfccb8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bf937c bytes 917f0194
+ 00bfccb8 bytes 8a7f0194
- 00bf938c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
- 00bf938c ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 00bf938c ["COPY", "register:5030:8", ["const:0:8"]]
- 00bf938c ["COPY", "register:5038:8", ["const:0:8"]]
+ 00bfccc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fc0:8"]]
+ 00bfccc8 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 00bfccc8 ["COPY", "register:5030:8", ["const:0:8"]]
+ 00bfccc8 ["COPY", "register:5038:8", ["const:0:8"]]
- 00bf938c bytes 01c5c03d
+ 00bfccc8 bytes 01f1c33d
- 00bf93b4 ["INT_ADD", "register:40f0:8", ["const:bf93b4:8", "const:4:8"]]
- 00bf93b4 ["CALL", null, ["callee:00c5f4e0:8"]]
+ 00bfccf0 ["INT_ADD", "register:40f0:8", ["const:bfccf0:8", "const:4:8"]]
+ 00bfccf0 ["CALL", null, ["callee:00c5f4e0:8"]]
- 00bf93b4 bytes 038a0194
+ 00bfccf0 bytes fc890194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6be66a3b80d8094ccf006e765ba9b158"></a>

### [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) → [`00bfcdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md) FUN_00bfcdcc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00bf5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md) [`00bf6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md) [`00bf6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md) [`00bf6ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md) · 呼出先 4件 [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)
- 新版 呼出元 4件 [`00bf97f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf97f0.md) [`00bf994c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf994c.md) [`00bfa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa2a0.md) [`00bfa404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfa/00bfa404.md) · 呼出先 4件 [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c62ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ca0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfcde4",
      "incomplete_value": false,
      "site": "00bfcdf0",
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
            "const:1b9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf94a8",
      "incomplete_value": false,
      "site": "00bf94b4",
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
            "const:4ee:8"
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
      "00bfcde4",
      "PARAM",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfcde4",
      "PARAM",
      [
        "storage",
        "002a81b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf94b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94b4) · [`00bf94a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94a4) · [`00bf94a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94a8)
- 新版 [`00bfcdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md#insn-00bfcdf0) · [`00bfcde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md#insn-00bfcde0) · [`00bfcde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfcdcc.md#insn-00bfcde4)

~~~diff
- 00bf94b4 ["INT_ADD", "register:40f0:8", ["const:bf94b4:8", "const:4:8"]]
- 00bf94b4 ["CALL", null, ["callee:00484420:8"]]
+ 00bfcdf0 ["INT_ADD", "register:40f0:8", ["const:bfcdf0:8", "const:4:8"]]
+ 00bfcdf0 ["CALL", null, ["callee:00484420:8"]]
- 00bf94b4 bytes 4f23e297
+ 00bfcdf0 bytes 8c1de297
- 00bf94a4 ["COPY", "register:4008:8", ["const:2a7000:8"]]
+ 00bfcde0 ["COPY", "register:4008:8", ["const:2a8000:8"]]
- 00bf94a4 bytes 61b5ffd0
+ 00bfcde0 bytes 61b5ff90
- 00bf94a8 ["COPY", "tmp:0:8", ["const:4ee:8"]]
- 00bf94a8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bf94a8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bf94a8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfcde4 ["COPY", "tmp:0:8", ["const:1b9:8"]]
+ 00bfcde4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfcde4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfcde4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bf94a8 bytes 21b81391
+ 00bfcde4 bytes 21e40691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2ebead2673d35eb1277236848579752"></a>

### [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) → [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) FUN_00bfce1c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 13件 [`00bf6128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md) [`00bf6294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md) [`00bf6400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md) [`00bf6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md) [`00bf66b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md) · 呼出先 4件 [`00bf9534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9534.md) [`00c38fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 13件 [`00bf9a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9a64.md) [`00bf9bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9bd0.md) [`00bf9d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9d3c.md) [`00bf9eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9eac.md) [`00bf9ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf9/00bf9ff4.md) · 呼出先 4件 [`00bfce70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce70.md) [`00c3c91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c91c.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfce50",
      "incomplete_value": true,
      "site": "00bfce58",
      "value": [
        "LOAD",
        "8",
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
                "const:b08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9514",
      "incomplete_value": true,
      "site": "00bf951c",
      "value": [
        "LOAD",
        "8",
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
                "const:de8:8"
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
      "definition_site": "00bfce54",
      "incomplete_value": true,
      "site": "00bfce58",
      "value": [
        "LOAD",
        "8",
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
                "const:b10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9518",
      "incomplete_value": true,
      "site": "00bf951c",
      "value": [
        "LOAD",
        "8",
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
                "const:df0:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00bfce50",
      "READ",
      [
        "storage",
        "00c9cde8",
        null,
        "pointer"
      ]
    ],
    [
      "00bfce50",
      "PARAM",
      [
        "storage",
        "00c97ac8",
        "_ZTISt16invalid_argument",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfce54",
      "READ",
      [
        "storage",
        "00c9cdf0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfce50",
      "READ",
      [
        "storage",
        "00ca0b08",
        null,
        "pointer"
      ]
    ],
    [
      "00bfce50",
      "PARAM",
      [
        "storage",
        "00c9b7e8",
        "_ZTISt16invalid_argument",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfce54",
      "READ",
      [
        "storage",
        "00ca0b10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf951c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf951c) · [`00bf94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf94f8) · [`00bf9504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf9504)
- 新版 [`00bfce58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md#insn-00bfce58) · [`00bfce34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md#insn-00bfce34) · [`00bfce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md#insn-00bfce40)

~~~diff
- 00bf951c ["INT_ADD", "register:40f0:8", ["const:bf951c:8", "const:4:8"]]
- 00bf951c ["CALL", null, ["callee:00c5cb60:8"]]
+ 00bfce58 ["INT_ADD", "register:40f0:8", ["const:bfce58:8", "const:4:8"]]
+ 00bfce58 ["CALL", null, ["callee:00c5cb60:8"]]
- 00bf951c bytes 497f0194
+ 00bfce58 bytes 427f0194
- 00bf94f8 ["INT_ADD", "register:40f0:8", ["const:bf94f8:8", "const:4:8"]]
- 00bf94f8 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00bfce34 ["INT_ADD", "register:40f0:8", ["const:bfce34:8", "const:4:8"]]
+ 00bfce34 ["CALL", null, ["callee:00c5cb40:8"]]
- 00bf94f8 bytes 4a7f0194
+ 00bfce34 bytes 437f0194
- 00bf9504 ["INT_ADD", "register:40f0:8", ["const:bf9504:8", "const:4:8"]]
- 00bf9504 ["CALL", null, ["callee:00bfce70:8"]]
+ 00bfce40 ["INT_ADD", "register:40f0:8", ["const:bfce40:8", "const:4:8"]]
+ 00bfce40 ["CALL", null, ["callee:00bfce70:8"]]
- 00bf9504 bytes 0c000094
+ 00bfce40 bytes 0c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-346764fcda4102b48ebce6286435f9eb"></a>

### [`00bf9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md) → [`00bfd260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd260.md) FUN_00bfd260

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00bf9a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9a58.md) [`00bf9b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9b20.md) [`00bfc18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc18c.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)
- 新版 呼出元 3件 [`00bfd394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd394.md) [`00bfd45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd45c.md) [`00bffac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffac8.md) · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.26% / 新版 97.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfd2d0",
      "incomplete_value": false,
      "site": "00bfd2e4",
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
            "const:c2b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9994",
      "incomplete_value": false,
      "site": "00bf99a8",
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
            "const:ed6:8"
          ]
        ]
      ]
    },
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
      "00bfd2c4",
      "READ",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd2d0",
      "PARAM",
      [
        "storage",
        "002b7ed6",
        null,
        "string"
      ]
    ],
    [
      "00bfd2e8",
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
      "00bfd2c4",
      "READ",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd2d0",
      "PARAM",
      [
        "storage",
        "002b8c2b",
        null,
        "string"
      ]
    ],
    [
      "00bfd2e8",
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

- 旧版 [`00bf99a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf99a8) · [`00bf9948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf9948) · [`00bf9964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf9964)
- 新版 [`00bfd2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd260.md#insn-00bfd2e4) · [`00bfd284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd260.md#insn-00bfd284) · [`00bfd2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd260.md#insn-00bfd2a0)

~~~diff
- 00bf99a8 ["INT_ADD", "register:40f0:8", ["const:bf99a8:8", "const:4:8"]]
- 00bf99a8 ["CALL", null, ["callee:00c62d50:8"]]
+ 00bfd2e4 ["INT_ADD", "register:40f0:8", ["const:bfd2e4:8", "const:4:8"]]
+ 00bfd2e4 ["CALL", null, ["callee:00c62d50:8"]]
- 00bf99a8 bytes a2960194
+ 00bfd2e4 bytes 9b960194
- 00bf9948 ["INT_ADD", "register:40f0:8", ["const:bf9948:8", "const:4:8"]]
- 00bf9948 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bfd284 ["INT_ADD", "register:40f0:8", ["const:bfd284:8", "const:4:8"]]
+ 00bfd284 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf9948 bytes aa7e0194
+ 00bfd284 bytes a37e0194
- 00bf9964 ["INT_ADD", "register:40f0:8", ["const:bf9964:8", "const:4:8"]]
- 00bf9964 ["CALL", null, ["callee:00c62de0:8"]]
+ 00bfd2a0 ["INT_ADD", "register:40f0:8", ["const:bfd2a0:8", "const:4:8"]]
+ 00bfd2a0 ["CALL", null, ["callee:00c62de0:8"]]
- 00bf9964 bytes d7960194
+ 00bfd2a0 bytes d0960194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67c737b2f5ddd04fbe7fdfc6032b2416"></a>

### [`00bf9ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md) → [`00bfd3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd3fc.md) _ZNSt6__ndk116generic_categoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfd430",
      "incomplete_value": false,
      "site": "00bfd434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9af4",
      "incomplete_value": false,
      "site": "00bf9af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "definition_site": "00bfd440",
      "incomplete_value": false,
      "site": "00bfd444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9b04",
      "incomplete_value": false,
      "site": "00bf9b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bfd41c",
      "incomplete_value": false,
      "site": "00bfd428",
      "value": [
        "leaf",
        "const:ca9838:8"
      ]
    },
    "old": {
      "definition_site": "00bf9ae0",
      "incomplete_value": false,
      "site": "00bf9aec",
      "value": [
        "leaf",
        "const:ca5b18:8"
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
      "00bfd410",
      "READ",
      [
        "storage",
        "011286a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd41c",
      "DATA",
      [
        "storage",
        "00ca5b18",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd430",
      "PARAM",
      [
        "storage",
        "011286a0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bfd410",
      "READ",
      [
        "storage",
        "01157510",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd41c",
      "DATA",
      [
        "storage",
        "00ca9838",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd430",
      "PARAM",
      [
        "storage",
        "01157510",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9af8) · [`00bf9b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9b08) · [`00bf9acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9acc)
- 新版 [`00bfd434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd3fc.md#insn-00bfd434) · [`00bfd444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd3fc.md#insn-00bfd444) · [`00bfd408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd3fc.md#insn-00bfd408)

~~~diff
- 00bf9af8 ["INT_ADD", "register:40f0:8", ["const:bf9af8:8", "const:4:8"]]
- 00bf9af8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bfd434 ["INT_ADD", "register:40f0:8", ["const:bfd434:8", "const:4:8"]]
+ 00bfd434 ["CALL", null, ["callee:00c5caa0:8"]]
- 00bf9af8 bytes a27d0194
+ 00bfd434 bytes 9b7d0194
- 00bf9b08 ["INT_ADD", "register:40f0:8", ["const:bf9b08:8", "const:4:8"]]
- 00bf9b08 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bfd444 ["INT_ADD", "register:40f0:8", ["const:bfd444:8", "const:4:8"]]
+ 00bfd444 ["CALL", null, ["callee:00c5cac0:8"]]
- 00bf9b08 bytes a67d0194
+ 00bfd444 bytes 9f7d0194
- 00bf9acc ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00bfd408 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00bf9acc bytes 682900f0
+ 00bfd408 bytes c82a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c2be843a287f4529128bf1fcd9f2cfe"></a>

### [`00bf9ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md) → [`00bfd4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd4e4.md) _ZNSt6__ndk115system_categoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfd518",
      "incomplete_value": false,
      "site": "00bfd51c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:518:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9bdc",
      "incomplete_value": false,
      "site": "00bf9be0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6a8:8"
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
      "definition_site": "00bfd528",
      "incomplete_value": false,
      "site": "00bfd52c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:518:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9bec",
      "incomplete_value": false,
      "site": "00bf9bf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6a8:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bfd504",
      "incomplete_value": false,
      "site": "00bfd510",
      "value": [
        "leaf",
        "const:ca9840:8"
      ]
    },
    "old": {
      "definition_site": "00bf9bc8",
      "incomplete_value": false,
      "site": "00bf9bd4",
      "value": [
        "leaf",
        "const:ca5b20:8"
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
      "00bfd4f8",
      "READ",
      [
        "storage",
        "011286a8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd504",
      "DATA",
      [
        "storage",
        "00ca5b20",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd518",
      "PARAM",
      [
        "storage",
        "011286a8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bfd4f8",
      "READ",
      [
        "storage",
        "01157518",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfd504",
      "DATA",
      [
        "storage",
        "00ca9840",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd518",
      "PARAM",
      [
        "storage",
        "01157518",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9be0) · [`00bf9bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9bf0) · [`00bf9bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9bb4)
- 新版 [`00bfd51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd4e4.md#insn-00bfd51c) · [`00bfd52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd4e4.md#insn-00bfd52c) · [`00bfd4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd4e4.md#insn-00bfd4f0)

~~~diff
- 00bf9be0 ["INT_ADD", "register:40f0:8", ["const:bf9be0:8", "const:4:8"]]
- 00bf9be0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bfd51c ["INT_ADD", "register:40f0:8", ["const:bfd51c:8", "const:4:8"]]
+ 00bfd51c ["CALL", null, ["callee:00c5caa0:8"]]
- 00bf9be0 bytes 687d0194
+ 00bfd51c bytes 617d0194
- 00bf9bf0 ["INT_ADD", "register:40f0:8", ["const:bf9bf0:8", "const:4:8"]]
- 00bf9bf0 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bfd52c ["INT_ADD", "register:40f0:8", ["const:bfd52c:8", "const:4:8"]]
+ 00bfd52c ["CALL", null, ["callee:00c5cac0:8"]]
- 00bf9bf0 bytes 6c7d0194
+ 00bfd52c bytes 657d0194
- 00bf9bb4 ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00bfd4f0 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00bf9bb4 bytes 682900f0
+ 00bfd4f0 bytes c82a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5bf8fb73f4bf039f2d3a37391ae291b"></a>

### [`00bf9d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md) → [`00bfd664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd664.md) FUN_00bfd664

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00bf9c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9c30.md) [`00bf9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9dfc.md) [`00bfa010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa010.md) [`00bfa11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md) · 呼出先 3件 [`007de018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de018.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 4件 [`00bfd56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd56c.md) [`00bfd738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd738.md) [`00bfd94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd94c.md) [`00bfda58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfda58.md) · 呼出先 3件 [`007e067c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e067c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfd6ac",
      "incomplete_value": false,
      "site": "00bfd6b4",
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
            "const:506:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9d70",
      "incomplete_value": false,
      "site": "00bf9d78",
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
            "const:764:8"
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
      "00bfd6ac",
      "PARAM",
      [
        "storage",
        "002bd764",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bfd6ac",
      "PARAM",
      [
        "storage",
        "002be506",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d78) · [`00bf9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d6c) · [`00bf9d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d70)
- 新版 [`00bfd6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd664.md#insn-00bfd6b4) · [`00bfd6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd664.md#insn-00bfd6a8) · [`00bfd6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd664.md#insn-00bfd6ac)

~~~diff
- 00bf9d78 ["INT_ADD", "register:40f0:8", ["const:bf9d78:8", "const:4:8"]]
- 00bf9d78 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00bfd6b4 ["INT_ADD", "register:40f0:8", ["const:bfd6b4:8", "const:4:8"]]
+ 00bfd6b4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00bf9d78 bytes 4a7d0194
+ 00bfd6b4 bytes 437d0194
- 00bf9d6c ["COPY", "register:4008:8", ["const:2bd000:8"]]
+ 00bfd6a8 ["COPY", "register:4008:8", ["const:2be000:8"]]
- 00bf9d6c bytes 21b6ff90
+ 00bfd6a8 bytes 01b6ffb0
- 00bf9d70 ["COPY", "tmp:0:8", ["const:764:8"]]
- 00bf9d70 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9d70 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9d70 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfd6ac ["COPY", "tmp:0:8", ["const:506:8"]]
+ 00bfd6ac ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfd6ac ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfd6ac ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bf9d70 bytes 21901d91
+ 00bfd6ac bytes 21181491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b46bb372928533d8c4d45a6fbad03ef"></a>

### [`00bf9f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9f60.md) → [`00bfd89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd89c.md) _ZNSt6__ndk112system_errorC1ENS_10error_codeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bf0.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `store_value` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfd90c",
      "incomplete_value": true,
      "site": "00bfd910",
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
      "definition_site": "00bf9fd0",
      "incomplete_value": true,
      "site": "00bf9fd4",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf9ff0"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bfd92c"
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
      "00bfd908",
      "READ",
      [
        "storage",
        "00c9ce00",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd910",
      "DATA",
      [
        "storage",
        "00c93ea0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bfd908",
      "READ",
      [
        "storage",
        "00ca0b20",
        null,
        "pointer"
      ]
    ],
    [
      "00bfd910",
      "DATA",
      [
        "storage",
        "00c97bc0",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9f60.md#insn-00bf9ff0) · [`00bf9f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9f60.md#insn-00bf9f9c)
- 新版 [`00bfd92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd89c.md#insn-00bfd92c) · [`00bfd8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd89c.md#insn-00bfd8d8)

~~~diff
- 00bf9ff0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bf9ff0 ["RETURN", null, ["register:0:8"]]
- 00bf9ff0 bytes c0035fd6
+ 00bfd92c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bfd92c ["RETURN", null, ["register:0:8"]]
+ 00bfd92c bytes c0035fd6
- 00bf9f9c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bf9f9c ["INT_ADD", "register:40f0:8", ["const:bf9f9c:8", "const:4:8"]]
- 00bf9f9c ["CALLIND", null, ["register:0:8"]]
+ 00bfd8d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bfd8d8 ["INT_ADD", "register:40f0:8", ["const:bfd8d8:8", "const:4:8"]]
+ 00bfd8d8 ["CALLIND", null, ["register:0:8"]]
- 00bf9f9c bytes 20013fd6
+ 00bfd8d8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-520a51cddb7552c1c15c101160503820"></a>

### [`00bfa11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md) → [`00bfda58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfda58.md) _ZNSt6__ndk112system_errorC1EiRKNS_14error_categoryEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf9d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00bfd664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfd664.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 46.67% / 新版 38.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa150"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa218"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bfa150",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bfa154",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00bfdb48",
      "READ",
      [
        "storage",
        "00c9ce00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfda8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00bfda90",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00bfdb48",
      "READ",
      [
        "storage",
        "00ca0b20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md#insn-00bfa150) · [`00bfa154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md#insn-00bfa154) · [`00bfa158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md#insn-00bfa158)
- 新版 [`00bfda94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfda58.md#insn-00bfda94)

~~~diff
- 00bfa150 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00bfa150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
- 00bfa150 bytes e11b00b9
- 00bfa154 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00bfa154 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4010:8"]]
- 00bfa154 bytes e21300f9
- 00bfa158 ["INT_ADD", "register:40f0:8", ["const:bfa158:8", "const:4:8"]]
- 00bfa158 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bfda94 ["INT_ADD", "register:40f0:8", ["const:bfda94:8", "const:4:8"]]
+ 00bfda94 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bfa158 bytes 6e7c0194
+ 00bfda94 bytes 677c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad48cf8d0c93dd91a2b7c31d90c4250b"></a>

### [`00bfa39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md) → [`00bfdcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdcd8.md) FUN_00bfdcd8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfa37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa37c.md) · 呼出先 4件 [`00bfa348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa348.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4e0.md)
- 新版 呼出元 1件 [`00bfdcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdcb8.md) · 呼出先 4件 [`00bfdc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdc84.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c62e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfdd20",
      "incomplete_value": true,
      "site": "00bfdd28",
      "value": [
        "LOAD",
        "8",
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
                "const:b30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa3e4",
      "incomplete_value": true,
      "site": "00bfa3ec",
      "value": [
        "LOAD",
        "8",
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
                "const:e10:8"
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
      "definition_site": "00bfdd24",
      "incomplete_value": true,
      "site": "00bfdd28",
      "value": [
        "LOAD",
        "8",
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
                "const:b28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa3e8",
      "incomplete_value": true,
      "site": "00bfa3ec",
      "value": [
        "LOAD",
        "8",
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
                "const:e08:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00bfdd20",
      "READ",
      [
        "storage",
        "00c9ce10",
        null,
        "pointer"
      ]
    ],
    [
      "00bfdd20",
      "PARAM",
      [
        "storage",
        "00c93ed0",
        "_ZTINSt6__ndk112system_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfdd24",
      "READ",
      [
        "storage",
        "00c9ce08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfdd20",
      "READ",
      [
        "storage",
        "00ca0b30",
        null,
        "pointer"
      ]
    ],
    [
      "00bfdd20",
      "PARAM",
      [
        "storage",
        "00c97bf0",
        "_ZTINSt6__ndk112system_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfdd24",
      "READ",
      [
        "storage",
        "00ca0b28",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3ec) · [`00bfa3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3c0) · [`00bfa3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3d4)
- 新版 [`00bfdd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdcd8.md#insn-00bfdd28) · [`00bfdcfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdcd8.md#insn-00bfdcfc) · [`00bfdd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfd/00bfdcd8.md#insn-00bfdd10)

~~~diff
- 00bfa3ec ["INT_ADD", "register:40f0:8", ["const:bfa3ec:8", "const:4:8"]]
- 00bfa3ec ["CALL", null, ["callee:00c5cb60:8"]]
+ 00bfdd28 ["INT_ADD", "register:40f0:8", ["const:bfdd28:8", "const:4:8"]]
+ 00bfdd28 ["CALL", null, ["callee:00c5cb60:8"]]
- 00bfa3ec bytes 957b0194
+ 00bfdd28 bytes 8e7b0194
- 00bfa3c0 ["INT_ADD", "register:40f0:8", ["const:bfa3c0:8", "const:4:8"]]
- 00bfa3c0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00bfdcfc ["INT_ADD", "register:40f0:8", ["const:bfdcfc:8", "const:4:8"]]
+ 00bfdcfc ["CALL", null, ["callee:00c5cb40:8"]]
- 00bfa3c0 bytes 987b0194
+ 00bfdcfc bytes 917b0194
- 00bfa3d4 ["INT_ADD", "register:40f0:8", ["const:bfa3d4:8", "const:4:8"]]
- 00bfa3d4 ["CALL", null, ["callee:00c62e00:8"]]
+ 00bfdd10 ["INT_ADD", "register:40f0:8", ["const:bfdd10:8", "const:4:8"]]
+ 00bfdd10 ["CALL", null, ["callee:00c62e00:8"]]
- 00bfa3d4 bytes 43940194
+ 00bfdd10 bytes 3c940194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b71d73163a1e9dfda1b9ac793bf3095"></a>

### [`00bfa870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md) → [`00bfe1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe1ac.md) _ZNSt6__ndk115future_categoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59640.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c5cf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf60.md) · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfe1e0",
      "incomplete_value": false,
      "site": "00bfe1e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:520:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa8a4",
      "incomplete_value": false,
      "site": "00bfa8a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6b0:8"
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
      "definition_site": "00bfe1f0",
      "incomplete_value": false,
      "site": "00bfe1f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:520:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa8b4",
      "incomplete_value": false,
      "site": "00bfa8b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6b0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bfe1cc",
      "incomplete_value": false,
      "site": "00bfe1d8",
      "value": [
        "leaf",
        "const:ca9848:8"
      ]
    },
    "old": {
      "definition_site": "00bfa890",
      "incomplete_value": false,
      "site": "00bfa89c",
      "value": [
        "leaf",
        "const:ca5b28:8"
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
      "00bfe1c0",
      "READ",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfe1cc",
      "DATA",
      [
        "storage",
        "00ca5b28",
        null,
        null
      ]
    ],
    [
      "00bfe1e0",
      "PARAM",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bfe1c0",
      "READ",
      [
        "storage",
        "01157520",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfe1cc",
      "DATA",
      [
        "storage",
        "00ca9848",
        null,
        null
      ]
    ],
    [
      "00bfe1e0",
      "PARAM",
      [
        "storage",
        "01157520",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa8a8) · [`00bfa8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa8b8) · [`00bfa87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa87c)
- 新版 [`00bfe1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe1ac.md#insn-00bfe1e4) · [`00bfe1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe1ac.md#insn-00bfe1f4) · [`00bfe1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe1ac.md#insn-00bfe1b8)

~~~diff
- 00bfa8a8 ["INT_ADD", "register:40f0:8", ["const:bfa8a8:8", "const:4:8"]]
- 00bfa8a8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bfe1e4 ["INT_ADD", "register:40f0:8", ["const:bfe1e4:8", "const:4:8"]]
+ 00bfe1e4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00bfa8a8 bytes 367a0194
+ 00bfe1e4 bytes 2f7a0194
- 00bfa8b8 ["INT_ADD", "register:40f0:8", ["const:bfa8b8:8", "const:4:8"]]
- 00bfa8b8 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bfe1f4 ["INT_ADD", "register:40f0:8", ["const:bfe1f4:8", "const:4:8"]]
+ 00bfe1f4 ["CALL", null, ["callee:00c5cac0:8"]]
- 00bfa8b8 bytes 3a7a0194
+ 00bfe1f4 bytes 337a0194
- 00bfa87c ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00bfe1b8 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00bfa87c bytes 682900d0
+ 00bfe1b8 bytes c82a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b6474070136d205454320cdd4f58e6b"></a>

### [`00bfa8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa8c0.md) → [`00bfe1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe1fc.md) _ZNSt6__ndk112future_errorC2ENS_10error_codeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c59650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59650.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2c0.md) [`00c5f470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f470.md)
- 新版 呼出元 1件 [`00c5cf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf70.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62be0.md) [`00c62d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa8c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa8c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bfa8cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bfa8c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bfa8cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bfa8e0",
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
      "00bfe204",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bfe208",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bfe21c",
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

- 旧版 [`00bfa8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa8c0.md#insn-00bfa8c8) · [`00bfa8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa8c0.md#insn-00bfa8cc) · [`00bfa8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa8c0.md#insn-00bfa8e0)

~~~diff
- 00bfa8c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bfa8c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bfa8c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bfa8c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bfa8c8 bytes fd7b03a9
- 00bfa8cc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 00bfa8cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00bfa8cc bytes f32300f9
- 00bfa8e0 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00bfa8e0 ["COPY", "tmp:1:8", ["register:4010:8"]]
- 00bfa8e0 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00bfa8e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bfa8e0 bytes a10b3fa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-821845b3a96646e57469be534fbdb22e"></a>

### [`00bfad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md) → [`00bfe660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe660.md) _ZNSt6__ndk117__assoc_sub_state10__sub_waitERNS_11unique_lockINS_5mutexEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c597d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597d0.md) · 呼出先 3件 [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)
- 新版 呼出元 1件 [`00c5d0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0f0.md) · 呼出先 3件 [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md)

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
      "definition_site": "00bfe6e4",
      "incomplete_value": false,
      "site": "00bfe6ec",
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
            "const:7b3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfada8",
      "incomplete_value": false,
      "site": "00bfadb0",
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
            "const:aa5:8"
          ]
        ]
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
      "00bfe6e4",
      "PARAM",
      [
        "storage",
        "002beaa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfe6e4",
      "PARAM",
      [
        "storage",
        "002bf7b3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfadb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfadb0) · [`00bfad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfad50) · [`00bfad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfad80)
- 新版 [`00bfe6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe660.md#insn-00bfe6ec) · [`00bfe68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe660.md#insn-00bfe68c) · [`00bfe6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe660.md#insn-00bfe6bc)

~~~diff
- 00bfadb0 ["INT_ADD", "register:40f0:8", ["const:bfadb0:8", "const:4:8"]]
- 00bfadb0 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bfe6ec ["INT_ADD", "register:40f0:8", ["const:bfe6ec:8", "const:4:8"]]
+ 00bfe6ec ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfadb0 bytes a8790194
+ 00bfe6ec bytes a1790194
- 00bfad50 ["INT_ADD", "register:40f0:8", ["const:bfad50:8", "const:4:8"]]
- 00bfad50 ["CALL", null, ["callee:00c5d0d0:8"]]
+ 00bfe68c ["INT_ADD", "register:40f0:8", ["const:bfe68c:8", "const:4:8"]]
+ 00bfe68c ["CALL", null, ["callee:00c5d0d0:8"]]
- 00bfad50 bytes 987a0194
+ 00bfe68c bytes 917a0194
- 00bfad80 ["INT_ADD", "register:40f0:8", ["const:bfad80:8", "const:4:8"]]
- 00bfad80 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00bfe6bc ["INT_ADD", "register:40f0:8", ["const:bfe6bc:8", "const:4:8"]]
+ 00bfe6bc ["CALL", null, ["callee:00c5cd40:8"]]
- 00bfad80 bytes a8790194
+ 00bfe6bc bytes a1790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9b94d2cb923083b150071a99fe1c298"></a>

### [`00bfafb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md) → [`00bfe8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe8f4.md) _ZNSt6__ndk17promiseIvEC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfe924",
      "incomplete_value": true,
      "site": "00bfe924",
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
      "definition_site": "00bfafe8",
      "incomplete_value": true,
      "site": "00bfafe8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfe918",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00bfe924",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00bfe918",
      "READ",
      [
        "storage",
        "00c9fca0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfe924",
      "DATA",
      [
        "storage",
        "00c97d28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfafd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md#insn-00bfafd0) · [`00bfafd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md#insn-00bfafd4) · [`00bfafdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md#insn-00bfafdc)
- 新版 [`00bfe90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe8f4.md#insn-00bfe90c) · [`00bfe910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe8f4.md#insn-00bfe910) · [`00bfe918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe8f4.md#insn-00bfe918)

~~~diff
- 00bfafd0 ["INT_ADD", "register:40f0:8", ["const:bfafd0:8", "const:4:8"]]
- 00bfafd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bfe90c ["INT_ADD", "register:40f0:8", ["const:bfe90c:8", "const:4:8"]]
+ 00bfe90c ["CALL", null, ["callee:00c5cae0:8"]]
- 00bfafd0 bytes 7c780194
+ 00bfe90c bytes 75780194
- 00bfafd4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00bfe910 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00bfafd4 bytes 080500b0
+ 00bfe910 bytes 080500b0
- 00bfafdc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
- 00bfafdc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfe918 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
+ 00bfe918 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfafdc bytes 08c147f9
+ 00bfe918 bytes 085146f9
~~~


<a id="compare-26dffacc02fcf0a901af8fa8b739732d"></a>

### [`00bfb00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md) → [`00bfe948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe948.md) _ZNSt6__ndk17promiseIvED1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0045cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc68.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.11% / 新版 90.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfe9b4",
      "incomplete_value": false,
      "site": "00bfe9b4",
      "value": [
        "leaf",
        "const:ca9848:8"
      ]
    },
    "old": {
      "definition_site": "00bfb078",
      "incomplete_value": false,
      "site": "00bfb078",
      "value": [
        "leaf",
        "const:ca5b28:8"
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfe9f0",
      "incomplete_value": true,
      "site": "00bfe9f8",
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
      "definition_site": "00bfb0b4",
      "incomplete_value": true,
      "site": "00bfb0bc",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfea0c",
      "incomplete_value": true,
      "site": "00bfea14",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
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
      "definition_site": "00bfb0d0",
      "incomplete_value": true,
      "site": "00bfb0d8",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f88:8"
              ]
            ]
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
      "00bfe9a0",
      "READ",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfe9b4",
      "DATA",
      [
        "storage",
        "00ca5b28",
        null,
        null
      ]
    ],
    [
      "00bfe9e8",
      "READ",
      [
        "storage",
        "00c9bf90",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfe9a0",
      "READ",
      [
        "storage",
        "01157520",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfe9b4",
      "DATA",
      [
        "storage",
        "00ca9848",
        null,
        null
      ]
    ],
    [
      "00bfe9e8",
      "READ",
      [
        "storage",
        "00c9fcb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb0d8) · [`00bfb160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb160) · [`00bfb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb170)
- 新版 [`00bfea14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe948.md#insn-00bfea14) · [`00bfea9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe948.md#insn-00bfea9c) · [`00bfeaac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe948.md#insn-00bfeaac)

~~~diff
- 00bfb0d8 ["INT_ADD", "register:40f0:8", ["const:bfb0d8:8", "const:4:8"]]
- 00bfb0d8 ["CALL", null, ["callee:00c5cf80:8"]]
+ 00bfea14 ["INT_ADD", "register:40f0:8", ["const:bfea14:8", "const:4:8"]]
+ 00bfea14 ["CALL", null, ["callee:00c5cf80:8"]]
- 00bfb0d8 bytes 62790194
+ 00bfea14 bytes 5b790194
- 00bfb160 ["INT_ADD", "register:40f0:8", ["const:bfb160:8", "const:4:8"]]
- 00bfb160 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bfea9c ["INT_ADD", "register:40f0:8", ["const:bfea9c:8", "const:4:8"]]
+ 00bfea9c ["CALL", null, ["callee:00c5caa0:8"]]
- 00bfb160 bytes 08780194
+ 00bfea9c bytes 01780194
- 00bfb170 ["INT_ADD", "register:40f0:8", ["const:bfb170:8", "const:4:8"]]
- 00bfb170 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bfeaac ["INT_ADD", "register:40f0:8", ["const:bfeaac:8", "const:4:8"]]
+ 00bfeaac ["CALL", null, ["callee:00c5cac0:8"]]
- 00bfb170 bytes 0c780194
+ 00bfeaac bytes 05780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c647ff263cd696b5c724ee4db6f1ef81"></a>

### [`00bfb39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md) → [`00bfecd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfecd8.md) FUN_00bfecd8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfed00",
      "incomplete_value": true,
      "site": "00bfed00",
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
      "definition_site": "00bfb3c4",
      "incomplete_value": true,
      "site": "00bfb3c4",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfecf4",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00bfed00",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00bfecf4",
      "READ",
      [
        "storage",
        "00c9fca0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfed00",
      "DATA",
      [
        "storage",
        "00c97d28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3ac) · [`00bfb3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3b8) · [`00bfb3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3c8)
- 新版 [`00bfece8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfecd8.md#insn-00bfece8) · [`00bfecf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfecd8.md#insn-00bfecf4) · [`00bfed04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfecd8.md#insn-00bfed04)

~~~diff
- 00bfb3ac ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00bfece8 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00bfb3ac bytes 08050090
+ 00bfece8 bytes 080500b0
- 00bfb3b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
- 00bfb3b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfecf4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
+ 00bfecf4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfb3b8 bytes 08c147f9
+ 00bfecf4 bytes 085146f9
- 00bfb3c8 ["INT_ADD", "register:40f0:8", ["const:bfb3c8:8", "const:4:8"]]
- 00bfb3c8 ["CALL", null, ["callee:00c5cd20:8"]]
+ 00bfed04 ["INT_ADD", "register:40f0:8", ["const:bfed04:8", "const:4:8"]]
+ 00bfed04 ["CALL", null, ["callee:00c5cd20:8"]]
- 00bfb3c8 bytes 0e780194
+ 00bfed04 bytes 07780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71d44a18c3d9b1629416ef89586c2db2"></a>

### [`00bfb444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md) → [`00bfed80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed80.md) _ZNSt6__ndk15mutex4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)
- 新版 呼出元 1件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) · 呼出先 2件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfeda4",
      "incomplete_value": false,
      "site": "00bfeda8",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb468",
      "incomplete_value": false,
      "site": "00bfb46c",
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
            "const:78e:8"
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
      "00bfeda4",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfeda4",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb46c) · [`00bfb450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb450) · [`00bfb464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb464)
- 新版 [`00bfeda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed80.md#insn-00bfeda8) · [`00bfed8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed80.md#insn-00bfed8c) · [`00bfeda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed80.md#insn-00bfeda0)

~~~diff
- 00bfb46c ["INT_ADD", "register:40f0:8", ["const:bfb46c:8", "const:4:8"]]
- 00bfb46c ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bfeda8 ["INT_ADD", "register:40f0:8", ["const:bfeda8:8", "const:4:8"]]
+ 00bfeda8 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb46c bytes f9770194
+ 00bfeda8 bytes f2770194
- 00bfb450 ["INT_ADD", "register:40f0:8", ["const:bfb450:8", "const:4:8"]]
- 00bfb450 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bfed8c ["INT_ADD", "register:40f0:8", ["const:bfed8c:8", "const:4:8"]]
+ 00bfed8c ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb450 bytes 60850194
+ 00bfed8c bytes 59850194
- 00bfb464 ["COPY", "register:4008:8", ["const:2b1000:8"]]
+ 00bfeda0 ["COPY", "register:4008:8", ["const:2b2000:8"]]
- 00bfb464 bytes a1b5ffd0
+ 00bfeda0 bytes a1b5ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e31deae094fd1096e8712989e5bdeba8"></a>

### [`00bfb4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md) → [`00bfedf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedf4.md) _ZNSt6__ndk115recursive_mutexC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3f0.md) · 呼出先 6件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md) [`00c5d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1b0.md) [`00c5d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1c0.md) [`00c5d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1d0.md)
- 新版 呼出元 1件 [`00c5ed10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed10.md) · 呼出先 6件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c602e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602e0.md) [`00c60ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ad0.md) [`00c60ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ae0.md) [`00c60af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60af0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfee90",
      "incomplete_value": false,
      "site": "00bfee94",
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
            "const:593:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb554",
      "incomplete_value": false,
      "site": "00bfb558",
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
            "const:934:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bfee90",
      "PARAM",
      [
        "storage",
        "002a8934",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfee90",
      "PARAM",
      [
        "storage",
        "002a9593",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb558) · [`00bfb4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb4d4) · [`00bfb4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb4e4)
- 新版 [`00bfee94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedf4.md#insn-00bfee94) · [`00bfee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedf4.md#insn-00bfee10) · [`00bfee20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfedf4.md#insn-00bfee20)

~~~diff
- 00bfb558 ["INT_ADD", "register:40f0:8", ["const:bfb558:8", "const:4:8"]]
- 00bfb558 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bfee94 ["INT_ADD", "register:40f0:8", ["const:bfee94:8", "const:4:8"]]
+ 00bfee94 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb558 bytes be770194
+ 00bfee94 bytes b7770194
- 00bfb4d4 ["INT_ADD", "register:40f0:8", ["const:bfb4d4:8", "const:4:8"]]
- 00bfb4d4 ["CALL", null, ["callee:00c60af0:8"]]
+ 00bfee10 ["INT_ADD", "register:40f0:8", ["const:bfee10:8", "const:4:8"]]
+ 00bfee10 ["CALL", null, ["callee:00c60af0:8"]]
- 00bfb4d4 bytes 3f870194
+ 00bfee10 bytes 38870194
- 00bfb4e4 ["INT_ADD", "register:40f0:8", ["const:bfb4e4:8", "const:4:8"]]
- 00bfb4e4 ["CALL", null, ["callee:00c60b00:8"]]
+ 00bfee20 ["INT_ADD", "register:40f0:8", ["const:bfee20:8", "const:4:8"]]
+ 00bfee20 ["CALL", null, ["callee:00c60b00:8"]]
- 00bfb4e4 bytes 3f870194
+ 00bfee20 bytes 38870194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75eaf5433d09e62e506336bee8b03a70"></a>

### [`00bfb57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md) → [`00bfeeb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeeb8.md) _ZNSt6__ndk115recursive_mutex4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)
- 新版 呼出元 1件 [`00c5ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed30.md) · 呼出先 2件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfeedc",
      "incomplete_value": false,
      "site": "00bfeee0",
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
            "const:1c9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb5a0",
      "incomplete_value": false,
      "site": "00bfb5a4",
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
            "const:4fe:8"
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
      "00bfeedc",
      "PARAM",
      [
        "storage",
        "002a74fe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfeedc",
      "PARAM",
      [
        "storage",
        "002a81c9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb5a4) · [`00bfb588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb588) · [`00bfb59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb59c)
- 新版 [`00bfeee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeeb8.md#insn-00bfeee0) · [`00bfeec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeeb8.md#insn-00bfeec4) · [`00bfeed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfeeb8.md#insn-00bfeed8)

~~~diff
- 00bfb5a4 ["INT_ADD", "register:40f0:8", ["const:bfb5a4:8", "const:4:8"]]
- 00bfb5a4 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bfeee0 ["INT_ADD", "register:40f0:8", ["const:bfeee0:8", "const:4:8"]]
+ 00bfeee0 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb5a4 bytes ab770194
+ 00bfeee0 bytes a4770194
- 00bfb588 ["INT_ADD", "register:40f0:8", ["const:bfb588:8", "const:4:8"]]
- 00bfb588 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bfeec4 ["INT_ADD", "register:40f0:8", ["const:bfeec4:8", "const:4:8"]]
+ 00bfeec4 ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb588 bytes 12850194
+ 00bfeec4 bytes 0b850194
- 00bfb59c ["COPY", "register:4008:8", ["const:2a7000:8"]]
+ 00bfeed8 ["COPY", "register:4008:8", ["const:2a8000:8"]]
- 00bfb59c bytes 61b5ff90
+ 00bfeed8 bytes 41b5ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d81c787519108456cc4cc2c0005cca88"></a>

### [`00bfb60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md) → [`00bfef48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef48.md) _ZNSt6__ndk111timed_mutexD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfef8c",
      "incomplete_value": false,
      "site": "00bfef90",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb650",
      "incomplete_value": false,
      "site": "00bfb654",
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
            "const:78e:8"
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
      "00bfef8c",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfef8c",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb654) · [`00bfb620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb620) · [`00bfb62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb62c)
- 新版 [`00bfef90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef48.md#insn-00bfef90) · [`00bfef5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef48.md#insn-00bfef5c) · [`00bfef68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef48.md#insn-00bfef68)

~~~diff
- 00bfb654 ["INT_ADD", "register:40f0:8", ["const:bfb654:8", "const:4:8"]]
- 00bfb654 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bfef90 ["INT_ADD", "register:40f0:8", ["const:bfef90:8", "const:4:8"]]
+ 00bfef90 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb654 bytes 7f770194
+ 00bfef90 bytes 78770194
- 00bfb620 ["INT_ADD", "register:40f0:8", ["const:bfb620:8", "const:4:8"]]
- 00bfb620 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bfef5c ["INT_ADD", "register:40f0:8", ["const:bfef5c:8", "const:4:8"]]
+ 00bfef5c ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb620 bytes ec840194
+ 00bfef5c bytes e5840194
- 00bfb62c ["INT_ADD", "register:40f0:8", ["const:bfb62c:8", "const:4:8"]]
- 00bfb62c ["CALL", null, ["callee:00c60300:8"]]
+ 00bfef68 ["INT_ADD", "register:40f0:8", ["const:bfef68:8", "const:4:8"]]
+ 00bfef68 ["CALL", null, ["callee:00c60300:8"]]
- 00bfb62c bytes ed840194
+ 00bfef68 bytes e6840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dbe4729ff91e3c291f5eedcb70a0e5e"></a>

### [`00bfb660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md) → [`00bfef9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef9c.md) _ZNSt6__ndk111timed_mutex4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff020",
      "incomplete_value": false,
      "site": "00bff024",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb6e4",
      "incomplete_value": false,
      "site": "00bfb6e8",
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
            "const:78e:8"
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
      "00bff020",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff020",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb6e8) · [`00bfb684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb684) · [`00bfb69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb69c)
- 新版 [`00bff024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef9c.md#insn-00bff024) · [`00bfefc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef9c.md#insn-00bfefc0) · [`00bfefd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfef9c.md#insn-00bfefd8)

~~~diff
- 00bfb6e8 ["INT_ADD", "register:40f0:8", ["const:bfb6e8:8", "const:4:8"]]
- 00bfb6e8 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff024 ["INT_ADD", "register:40f0:8", ["const:bff024:8", "const:4:8"]]
+ 00bff024 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb6e8 bytes 5a770194
+ 00bff024 bytes 53770194
- 00bfb684 ["INT_ADD", "register:40f0:8", ["const:bfb684:8", "const:4:8"]]
- 00bfb684 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bfefc0 ["INT_ADD", "register:40f0:8", ["const:bfefc0:8", "const:4:8"]]
+ 00bfefc0 ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb684 bytes d3840194
+ 00bfefc0 bytes cc840194
- 00bfb69c ["INT_ADD", "register:40f0:8", ["const:bfb69c:8", "const:4:8"]]
- 00bfb69c ["CALL", null, ["callee:00c5d0d0:8"]]
+ 00bfefd8 ["INT_ADD", "register:40f0:8", ["const:bfefd8:8", "const:4:8"]]
+ 00bfefd8 ["CALL", null, ["callee:00c5d0d0:8"]]
- 00bfb69c bytes 45780194
+ 00bfefd8 bytes 3e780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95987e7798ec5d3b86cf383507d7ef29"></a>

### [`00bfb750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md) → [`00bff08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff08c.md) _ZNSt6__ndk111timed_mutex6unlockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5dd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd60.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff0d0",
      "incomplete_value": false,
      "site": "00bff0d4",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb794",
      "incomplete_value": false,
      "site": "00bfb798",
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
            "const:78e:8"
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
      "00bff0d0",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff0d0",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb798) · [`00bfb764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb764) · [`00bfb774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb774)
- 新版 [`00bff0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff08c.md#insn-00bff0d4) · [`00bff0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff08c.md#insn-00bff0a0) · [`00bff0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff08c.md#insn-00bff0b0)

~~~diff
- 00bfb798 ["INT_ADD", "register:40f0:8", ["const:bfb798:8", "const:4:8"]]
- 00bfb798 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff0d4 ["INT_ADD", "register:40f0:8", ["const:bff0d4:8", "const:4:8"]]
+ 00bff0d4 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb798 bytes 2e770194
+ 00bff0d4 bytes 27770194
- 00bfb764 ["INT_ADD", "register:40f0:8", ["const:bfb764:8", "const:4:8"]]
- 00bfb764 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bff0a0 ["INT_ADD", "register:40f0:8", ["const:bff0a0:8", "const:4:8"]]
+ 00bff0a0 ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb764 bytes 9b840194
+ 00bff0a0 bytes 94840194
- 00bfb774 ["INT_ADD", "register:40f0:8", ["const:bfb774:8", "const:4:8"]]
- 00bfb774 ["CALL", null, ["callee:00c5dd60:8"]]
+ 00bff0b0 ["INT_ADD", "register:40f0:8", ["const:bff0b0:8", "const:4:8"]]
+ 00bff0b0 ["CALL", null, ["callee:00c5dd60:8"]]
- 00bfb774 bytes 337b0194
+ 00bff0b0 bytes 2c7b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9186e051d89dcfa9ff3329de779d52c1"></a>

### [`00bfb7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md) → [`00bff0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff0fc.md) _ZNSt6__ndk121recursive_timed_mutexD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff140",
      "incomplete_value": false,
      "site": "00bff144",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb804",
      "incomplete_value": false,
      "site": "00bfb808",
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
            "const:78e:8"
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
      "00bff140",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff140",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb808) · [`00bfb7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb7d4) · [`00bfb7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb7e0)
- 新版 [`00bff144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff0fc.md#insn-00bff144) · [`00bff110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff0fc.md#insn-00bff110) · [`00bff11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff0fc.md#insn-00bff11c)

~~~diff
- 00bfb808 ["INT_ADD", "register:40f0:8", ["const:bfb808:8", "const:4:8"]]
- 00bfb808 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff144 ["INT_ADD", "register:40f0:8", ["const:bff144:8", "const:4:8"]]
+ 00bff144 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb808 bytes 12770194
+ 00bff144 bytes 0b770194
- 00bfb7d4 ["INT_ADD", "register:40f0:8", ["const:bfb7d4:8", "const:4:8"]]
- 00bfb7d4 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bff110 ["INT_ADD", "register:40f0:8", ["const:bff110:8", "const:4:8"]]
+ 00bff110 ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb7d4 bytes 7f840194
+ 00bff110 bytes 78840194
- 00bfb7e0 ["INT_ADD", "register:40f0:8", ["const:bfb7e0:8", "const:4:8"]]
- 00bfb7e0 ["CALL", null, ["callee:00c60300:8"]]
+ 00bff11c ["INT_ADD", "register:40f0:8", ["const:bff11c:8", "const:4:8"]]
+ 00bff11c ["CALL", null, ["callee:00c60300:8"]]
- 00bfb7e0 bytes 80840194
+ 00bff11c bytes 79840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c58e4a5f6483961a83cab1b55ab1b1d2"></a>

### [`00bfb814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md) → [`00bff150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff150.md) _ZNSt6__ndk121recursive_timed_mutex4lockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md) [`00c5d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d270.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff1fc",
      "incomplete_value": false,
      "site": "00bff200",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb8c0",
      "incomplete_value": false,
      "site": "00bfb8c4",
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
            "const:78e:8"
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
      "definition_site": "00bff208",
      "incomplete_value": false,
      "site": "00bff210",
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
            "const:a85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb8cc",
      "incomplete_value": false,
      "site": "00bfb8d4",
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
            "const:dba:8"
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
      "00bff1fc",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ],
    [
      "00bff208",
      "PARAM",
      [
        "storage",
        "002a3dba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff1fc",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ],
    [
      "00bff208",
      "PARAM",
      [
        "storage",
        "002a4a85",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb8c4) · [`00bfb8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb8d4) · [`00bfb82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb82c)
- 新版 [`00bff200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff150.md#insn-00bff200) · [`00bff210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff150.md#insn-00bff210) · [`00bff168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff150.md#insn-00bff168)

~~~diff
- 00bfb8c4 ["INT_ADD", "register:40f0:8", ["const:bfb8c4:8", "const:4:8"]]
- 00bfb8c4 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff200 ["INT_ADD", "register:40f0:8", ["const:bff200:8", "const:4:8"]]
+ 00bff200 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb8c4 bytes e3760194
+ 00bff200 bytes dc760194
- 00bfb8d4 ["INT_ADD", "register:40f0:8", ["const:bfb8d4:8", "const:4:8"]]
- 00bfb8d4 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff210 ["INT_ADD", "register:40f0:8", ["const:bff210:8", "const:4:8"]]
+ 00bff210 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb8d4 bytes df760194
+ 00bff210 bytes d8760194
- 00bfb82c ["INT_ADD", "register:40f0:8", ["const:bfb82c:8", "const:4:8"]]
- 00bfb82c ["CALL", null, ["callee:00c5d270:8"]]
+ 00bff168 ["INT_ADD", "register:40f0:8", ["const:bff168:8", "const:4:8"]]
+ 00bff168 ["CALL", null, ["callee:00c5d270:8"]]
- 00bfb82c bytes 49780194
+ 00bff168 bytes 42780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7382e5f83846d9ceb0597ce4ffededd4"></a>

### [`00bfb97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md) → [`00bff2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff2b8.md) _ZNSt6__ndk121recursive_timed_mutex6unlockEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5dd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd60.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff320",
      "incomplete_value": false,
      "site": "00bff324",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb9e4",
      "incomplete_value": false,
      "site": "00bfb9e8",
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
            "const:78e:8"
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
      "00bff320",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff320",
      "PARAM",
      [
        "storage",
        "002b2450",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb9e8) · [`00bfb990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb990) · [`00bfb9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb9ac)
- 新版 [`00bff324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff2b8.md#insn-00bff324) · [`00bff2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff2b8.md#insn-00bff2cc) · [`00bff2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff2b8.md#insn-00bff2e8)

~~~diff
- 00bfb9e8 ["INT_ADD", "register:40f0:8", ["const:bfb9e8:8", "const:4:8"]]
- 00bfb9e8 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff324 ["INT_ADD", "register:40f0:8", ["const:bff324:8", "const:4:8"]]
+ 00bff324 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfb9e8 bytes 9a760194
+ 00bff324 bytes 93760194
- 00bfb990 ["INT_ADD", "register:40f0:8", ["const:bfb990:8", "const:4:8"]]
- 00bfb990 ["CALL", null, ["callee:00c602f0:8"]]
+ 00bff2cc ["INT_ADD", "register:40f0:8", ["const:bff2cc:8", "const:4:8"]]
+ 00bff2cc ["CALL", null, ["callee:00c602f0:8"]]
- 00bfb990 bytes 10840194
+ 00bff2cc bytes 09840194
- 00bfb9ac ["INT_ADD", "register:40f0:8", ["const:bfb9ac:8", "const:4:8"]]
- 00bfb9ac ["CALL", null, ["callee:00c60300:8"]]
+ 00bff2e8 ["INT_ADD", "register:40f0:8", ["const:bff2e8:8", "const:4:8"]]
+ 00bff2e8 ["CALL", null, ["callee:00c60300:8"]]
- 00bfb9ac bytes 0d840194
+ 00bff2e8 bytes 06840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aac7bc175f47f68385c530d332b614d0"></a>

### [`00bfba18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md) → [`00bff354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff354.md) _ZNSt6__ndk16thread4joinEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c594a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594a0.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e970.md)
- 新版 呼出元 1件 [`00c5cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdc0.md) · 呼出先 2件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c62290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff398",
      "incomplete_value": false,
      "site": "00bff39c",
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
            "const:f96:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfba5c",
      "incomplete_value": false,
      "site": "00bfba60",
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
            "const:2cb:8"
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
      "00bff398",
      "PARAM",
      [
        "storage",
        "002a62cb",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff398",
      "PARAM",
      [
        "storage",
        "002a6f96",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfba60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba60) · [`00bfba38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba38) · [`00bfba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba5c)
- 新版 [`00bff39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff354.md#insn-00bff39c) · [`00bff374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff354.md#insn-00bff374) · [`00bff398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff354.md#insn-00bff398)

~~~diff
- 00bfba60 ["INT_ADD", "register:40f0:8", ["const:bfba60:8", "const:4:8"]]
- 00bfba60 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff39c ["INT_ADD", "register:40f0:8", ["const:bff39c:8", "const:4:8"]]
+ 00bff39c ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfba60 bytes 7c760194
+ 00bff39c bytes 75760194
- 00bfba38 ["INT_ADD", "register:40f0:8", ["const:bfba38:8", "const:4:8"]]
- 00bfba38 ["CALL", null, ["callee:00c62290:8"]]
+ 00bff374 ["INT_ADD", "register:40f0:8", ["const:bff374:8", "const:4:8"]]
+ 00bff374 ["CALL", null, ["callee:00c62290:8"]]
- 00bfba38 bytes ce8b0194
+ 00bff374 bytes c78b0194
- 00bfba5c ["COPY", "tmp:0:8", ["const:2cb:8"]]
- 00bfba5c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bfba5c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bfba5c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bff398 ["COPY", "tmp:0:8", ["const:f96:8"]]
+ 00bff398 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bff398 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bff398 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bfba5c bytes 212c0b91
+ 00bff398 bytes 21583e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83eb2e99fd61b9dfa333a4c10997a850"></a>

### [`00bfba64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md) → [`00bff3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3a0.md) _ZNSt6__ndk16thread6detachEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59840.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5f5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5b0.md)
- 新版 呼出元 1件 [`00c5d160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d160.md) · 呼出先 2件 [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c62ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ed0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff3e0",
      "incomplete_value": false,
      "site": "00bff3e4",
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
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbaa4",
      "incomplete_value": false,
      "site": "00bfbaa8",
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
            "const:531:8"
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
      "00bff3e0",
      "PARAM",
      [
        "storage",
        "002ae531",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff3e0",
      "PARAM",
      [
        "storage",
        "002af1e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfbaa8) · [`00bfba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfba80) · [`00bfbaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfbaa0)
- 新版 [`00bff3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3a0.md#insn-00bff3e4) · [`00bff3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3a0.md#insn-00bff3bc) · [`00bff3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff3a0.md#insn-00bff3dc)

~~~diff
- 00bfbaa8 ["INT_ADD", "register:40f0:8", ["const:bfbaa8:8", "const:4:8"]]
- 00bfbaa8 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff3e4 ["INT_ADD", "register:40f0:8", ["const:bff3e4:8", "const:4:8"]]
+ 00bff3e4 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfbaa8 bytes 6a760194
+ 00bff3e4 bytes 63760194
- 00bfba80 ["INT_ADD", "register:40f0:8", ["const:bfba80:8", "const:4:8"]]
- 00bfba80 ["CALL", null, ["callee:00c62ed0:8"]]
+ 00bff3bc ["INT_ADD", "register:40f0:8", ["const:bff3bc:8", "const:4:8"]]
+ 00bff3bc ["CALL", null, ["callee:00c62ed0:8"]]
- 00bfba80 bytes cc8e0194
+ 00bff3bc bytes c58e0194
- 00bfbaa0 ["COPY", "register:4008:8", ["const:2ae000:8"]]
+ 00bff3dc ["COPY", "register:4008:8", ["const:2af000:8"]]
- 00bfbaa0 bytes 81b5fff0
+ 00bff3dc bytes 81b5ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d61ecda1c63c8d812eacfbf1d20f24e"></a>

### [`00bfbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md) → [`00bff494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff494.md) _ZNSt6__ndk119__thread_local_dataEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) · 呼出先 3件 [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) · 呼出先 3件 [`00bff518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bff4f4",
      "incomplete_value": true,
      "site": "00bff4f4",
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
            "const:530:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbbb8",
      "incomplete_value": true,
      "site": "00bfbbb8",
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
            "const:6c0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff4d0",
      "incomplete_value": false,
      "site": "00bff4d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:538:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbb94",
      "incomplete_value": false,
      "site": "00bfbb98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "definition_site": "00bff4e4",
      "incomplete_value": false,
      "site": "00bff4e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:528:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbba8",
      "incomplete_value": false,
      "site": "00bfbbac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6b8:8"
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
      "00bff4b0",
      "READ",
      [
        "storage",
        "011286c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bff4b8",
      "READ",
      [
        "storage",
        "011286c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bff4b8",
      "DATA",
      [
        "storage",
        "011286b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bff4b0",
      "READ",
      [
        "storage",
        "01157538",
        null,
        "undefined1"
      ]
    ],
    [
      "00bff4b8",
      "READ",
      [
        "storage",
        "01157530",
        null,
        "undefined8"
      ]
    ],
    [
      "00bff4b8",
      "DATA",
      [
        "storage",
        "01157528",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbb98) · [`00bfbbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbbac) · [`00bfbbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbbb8)
- 新版 [`00bff4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff494.md#insn-00bff4d4) · [`00bff4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff494.md#insn-00bff4e8) · [`00bff4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff494.md#insn-00bff4f4)

~~~diff
- 00bfbb98 ["INT_ADD", "register:40f0:8", ["const:bfbb98:8", "const:4:8"]]
- 00bfbb98 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bff4d4 ["INT_ADD", "register:40f0:8", ["const:bff4d4:8", "const:4:8"]]
+ 00bff4d4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00bfbb98 bytes 7a750194
+ 00bff4d4 bytes 73750194
- 00bfbbac ["INT_ADD", "register:40f0:8", ["const:bfbbac:8", "const:4:8"]]
- 00bfbbac ["CALL", null, ["callee:00bff518:8"]]
+ 00bff4e8 ["INT_ADD", "register:40f0:8", ["const:bff4e8:8", "const:4:8"]]
+ 00bff4e8 ["CALL", null, ["callee:00bff518:8"]]
- 00bfbbac bytes 0c000094
+ 00bff4e8 bytes 0c000094
- 00bfbbb8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6c0:8"]]
- 00bfbbb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00bff4f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:530:8"]]
+ 00bff4f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00bfbbb8 bytes 936203f9
+ 00bff4f4 bytes 939a02f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f794824c64a381bc8fa3412e3454070a"></a>

### [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) → [`00bff518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md) FUN_00bff518

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md) · 呼出先 3件 [`00bfbf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md)
- 新版 呼出元 1件 [`00bff494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff494.md) · 呼出先 3件 [`00bff8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8cc.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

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
      "definition_site": "00bff528",
      "incomplete_value": false,
      "site": "00bff52c",
      "value": [
        "leaf",
        "const:bff8cc:8"
      ]
    },
    "old": {
      "definition_site": "00bfbbec",
      "incomplete_value": false,
      "site": "00bfbbf0",
      "value": [
        "leaf",
        "const:bfbf90:8"
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff544",
      "incomplete_value": false,
      "site": "00bff548",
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
            "const:aae:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbc08",
      "incomplete_value": false,
      "site": "00bfbc0c",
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
            "const:de3:8"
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
      "00bff528",
      "PARAM",
      [
        "storage",
        "00bfbf90",
        null,
        null
      ]
    ],
    [
      "00bff544",
      "PARAM",
      [
        "storage",
        "002a3de3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff528",
      "PARAM",
      [
        "storage",
        "00bff8cc",
        null,
        null
      ]
    ],
    [
      "00bff544",
      "PARAM",
      [
        "storage",
        "002a4aae",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbbf0) · [`00bfbc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbc0c) · [`00bfbbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbbec)
- 新版 [`00bff52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md#insn-00bff52c) · [`00bff548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md#insn-00bff548) · [`00bff528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff518.md#insn-00bff528)

~~~diff
- 00bfbbf0 ["INT_ADD", "register:40f0:8", ["const:bfbbf0:8", "const:4:8"]]
- 00bfbbf0 ["CALL", null, ["callee:00c5ef50:8"]]
+ 00bff52c ["INT_ADD", "register:40f0:8", ["const:bff52c:8", "const:4:8"]]
+ 00bff52c ["CALL", null, ["callee:00c5ef50:8"]]
- 00bfbbf0 bytes 907e0194
+ 00bff52c bytes 897e0194
- 00bfbc0c ["INT_ADD", "register:40f0:8", ["const:bfbc0c:8", "const:4:8"]]
- 00bfbc0c ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bff548 ["INT_ADD", "register:40f0:8", ["const:bff548:8", "const:4:8"]]
+ 00bff548 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfbc0c bytes 11760194
+ 00bff548 bytes 0a760194
- 00bfbbec ["COPY", "register:4008:8", ["const:bfbf90:8"]]
+ 00bff528 ["COPY", "register:4008:8", ["const:bff8cc:8"]]
- 00bfbbec bytes 211d0010
+ 00bff528 bytes 211d0010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35a42d5b423ab22d67de33b97fc866bb"></a>

### [`00bfbf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md) → [`00bff89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff89c.md) FUN_00bff89c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfbcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00bff618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff618.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff8ac",
      "incomplete_value": false,
      "site": "00bff8b0",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbf70",
      "incomplete_value": false,
      "site": "00bfbf74",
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
            "const:fc7:8"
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
      "00bff8ac",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff8ac",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf74) · [`00bfbf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf6c) · [`00bfbf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf70)
- 新版 [`00bff8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff89c.md#insn-00bff8b0) · [`00bff8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff89c.md#insn-00bff8a8) · [`00bff8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff89c.md#insn-00bff8ac)

~~~diff
- 00bfbf74 ["INT_ADD", "register:40f0:8", ["const:bfbf74:8", "const:4:8"]]
- 00bfbf74 ["CALL", null, ["callee:0043dd18:8"]]
+ 00bff8b0 ["INT_ADD", "register:40f0:8", ["const:bff8b0:8", "const:4:8"]]
+ 00bff8b0 ["CALL", null, ["callee:0043dd18:8"]]
- 00bfbf74 bytes ddfee097
+ 00bff8b0 bytes 1af9e097
- 00bfbf6c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00bff8a8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00bfbf6c bytes e0b5ff90
+ 00bff8a8 bytes c0b5ffb0
- 00bfbf70 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00bfbf70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbf70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbf70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bff8ac ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00bff8ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bff8ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bff8ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfbf70 bytes 001c3f91
+ 00bff8ac bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39d5c6dc857faeaee4ef4bd48a3df070"></a>

### [`00bfbf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md) → [`00bff8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8b4.md) FUN_00bff8b4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfbdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00bff714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff714.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff8c4",
      "incomplete_value": false,
      "site": "00bff8c8",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbf88",
      "incomplete_value": false,
      "site": "00bfbf8c",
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
            "const:fc7:8"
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
      "00bff8c4",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff8c4",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf8c) · [`00bfbf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf84) · [`00bfbf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf88)
- 新版 [`00bff8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8b4.md#insn-00bff8c8) · [`00bff8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8b4.md#insn-00bff8c0) · [`00bff8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff8b4.md#insn-00bff8c4)

~~~diff
- 00bfbf8c ["INT_ADD", "register:40f0:8", ["const:bfbf8c:8", "const:4:8"]]
- 00bfbf8c ["CALL", null, ["callee:0043dd18:8"]]
+ 00bff8c8 ["INT_ADD", "register:40f0:8", ["const:bff8c8:8", "const:4:8"]]
+ 00bff8c8 ["CALL", null, ["callee:0043dd18:8"]]
- 00bfbf8c bytes d7fee097
+ 00bff8c8 bytes 14f9e097
- 00bfbf84 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00bff8c0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00bfbf84 bytes e0b5ff90
+ 00bff8c0 bytes c0b5ffb0
- 00bfbf88 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00bfbf88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbf88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbf88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bff8c4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00bff8c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bff8c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bff8c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfbf88 bytes 001c3f91
+ 00bff8c4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd46a8605ae44806b4c63446324e4b04"></a>

### [`00bfbfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md) → [`00bff904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff904.md) _ZNSt6__ndk113random_deviceC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c596d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596d0.md) · 呼出先 4件 [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e940.md)
- 新版 呼出元 1件 [`00c5cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cff0.md) · 呼出先 4件 [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c62260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bff960",
      "incomplete_value": false,
      "site": "00bff970",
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
            "const:7b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc024",
      "incomplete_value": false,
      "site": "00bfc034",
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
            "const:9f2:8"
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
      "00bff960",
      "PARAM",
      [
        "storage",
        "002b49f2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bff960",
      "PARAM",
      [
        "storage",
        "002b57b1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfc034) · [`00bfbff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfbff8) · [`00bfc018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfc018)
- 新版 [`00bff970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff904.md#insn-00bff970) · [`00bff934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff904.md#insn-00bff934) · [`00bff954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff904.md#insn-00bff954)

~~~diff
- 00bfc034 ["INT_ADD", "register:40f0:8", ["const:bfc034:8", "const:4:8"]]
- 00bfc034 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00bff970 ["INT_ADD", "register:40f0:8", ["const:bff970:8", "const:4:8"]]
+ 00bff970 ["CALL", null, ["callee:00c5cd00:8"]]
- 00bfc034 bytes eb740194
+ 00bff970 bytes e4740194
- 00bfbff8 ["INT_ADD", "register:40f0:8", ["const:bfbff8:8", "const:4:8"]]
- 00bfbff8 ["CALL", null, ["callee:00c62260:8"]]
+ 00bff934 ["INT_ADD", "register:40f0:8", ["const:bff934:8", "const:4:8"]]
+ 00bff934 ["CALL", null, ["callee:00c62260:8"]]
- 00bfbff8 bytes 528a0194
+ 00bff934 bytes 4b8a0194
- 00bfc018 ["INT_ADD", "register:40f0:8", ["const:bfc018:8", "const:4:8"]]
- 00bfc018 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bff954 ["INT_ADD", "register:40f0:8", ["const:bff954:8", "const:4:8"]]
+ 00bff954 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bfc018 bytes f6740194
+ 00bff954 bytes ef740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bd9b3b03faf3520ccf8aa5fef7b4957"></a>

### [`00bfc090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md) → [`00bff9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9cc.md) _ZNSt6__ndk113random_deviceclEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c596e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596e0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e980.md)
- 新版 呼出元 1件 [`00c5d000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d000.md) · 呼出先 3件 [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c622a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bffa48",
      "incomplete_value": false,
      "site": "00bffa4c",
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
            "const:a3c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc10c",
      "incomplete_value": false,
      "site": "00bfc110",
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
            "const:d29:8"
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
      "definition_site": "00bffa54",
      "incomplete_value": false,
      "site": "00bffa5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:111:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc118",
      "incomplete_value": false,
      "site": "00bfc120",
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
            "const:491:8"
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
      "00bffa48",
      "PARAM",
      [
        "storage",
        "002b8d29",
        null,
        "string"
      ]
    ],
    [
      "00bffa54",
      "PARAM",
      [
        "storage",
        "002ac491",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bffa48",
      "PARAM",
      [
        "storage",
        "002b9a3c",
        null,
        "string"
      ]
    ],
    [
      "00bffa54",
      "PARAM",
      [
        "storage",
        "002ad111",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc110) · [`00bfc120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc120) · [`00bfc0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc0b4)
- 新版 [`00bffa4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9cc.md#insn-00bffa4c) · [`00bffa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9cc.md#insn-00bffa5c) · [`00bff9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9cc.md#insn-00bff9f0)

~~~diff
- 00bfc110 ["INT_ADD", "register:40f0:8", ["const:bfc110:8", "const:4:8"]]
- 00bfc110 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bffa4c ["INT_ADD", "register:40f0:8", ["const:bffa4c:8", "const:4:8"]]
+ 00bffa4c ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfc110 bytes d0740194
+ 00bffa4c bytes c9740194
- 00bfc120 ["INT_ADD", "register:40f0:8", ["const:bfc120:8", "const:4:8"]]
- 00bfc120 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bffa5c ["INT_ADD", "register:40f0:8", ["const:bffa5c:8", "const:4:8"]]
+ 00bffa5c ["CALL", null, ["callee:00c5cd70:8"]]
- 00bfc120 bytes cc740194
+ 00bffa5c bytes c5740194
- 00bfc0b4 ["INT_ADD", "register:40f0:8", ["const:bfc0b4:8", "const:4:8"]]
- 00bfc0b4 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bff9f0 ["INT_ADD", "register:40f0:8", ["const:bff9f0:8", "const:4:8"]]
+ 00bff9f0 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bfc0b4 bytes cf740194
+ 00bff9f0 bytes c8740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2105f2f598fefbf520e07458f746a7f6"></a>

### [`00bfc200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md) → [`00bffb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffb3c.md) _ZNSt6__ndk117iostream_categoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bffb70",
      "incomplete_value": false,
      "site": "00bffb74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc234",
      "incomplete_value": false,
      "site": "00bfc238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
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
      "definition_site": "00bffb80",
      "incomplete_value": false,
      "site": "00bffb84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc244",
      "incomplete_value": false,
      "site": "00bfc248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bffb5c",
      "incomplete_value": false,
      "site": "00bffb68",
      "value": [
        "leaf",
        "const:ca9850:8"
      ]
    },
    "old": {
      "definition_site": "00bfc220",
      "incomplete_value": false,
      "site": "00bfc22c",
      "value": [
        "leaf",
        "const:ca5b30:8"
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
      "00bffb50",
      "READ",
      [
        "storage",
        "011286d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bffb5c",
      "DATA",
      [
        "storage",
        "00ca5b30",
        null,
        "pointer"
      ]
    ],
    [
      "00bffb70",
      "PARAM",
      [
        "storage",
        "011286d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bffb50",
      "READ",
      [
        "storage",
        "01157540",
        null,
        "undefined1"
      ]
    ],
    [
      "00bffb5c",
      "DATA",
      [
        "storage",
        "00ca9850",
        null,
        "pointer"
      ]
    ],
    [
      "00bffb70",
      "PARAM",
      [
        "storage",
        "01157540",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc238) · [`00bfc248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc248) · [`00bfc20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc20c)
- 新版 [`00bffb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffb3c.md#insn-00bffb74) · [`00bffb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffb3c.md#insn-00bffb84) · [`00bffb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffb3c.md#insn-00bffb48)

~~~diff
- 00bfc238 ["INT_ADD", "register:40f0:8", ["const:bfc238:8", "const:4:8"]]
- 00bfc238 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00bffb74 ["INT_ADD", "register:40f0:8", ["const:bffb74:8", "const:4:8"]]
+ 00bffb74 ["CALL", null, ["callee:00c5caa0:8"]]
- 00bfc238 bytes d2730194
+ 00bffb74 bytes cb730194
- 00bfc248 ["INT_ADD", "register:40f0:8", ["const:bfc248:8", "const:4:8"]]
- 00bfc248 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bffb84 ["INT_ADD", "register:40f0:8", ["const:bffb84:8", "const:4:8"]]
+ 00bffb84 ["CALL", null, ["callee:00c5cac0:8"]]
- 00bfc248 bytes d6730194
+ 00bffb84 bytes cf730194
- 00bfc20c ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00bffb48 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00bfc20c bytes 68290090
+ 00bffb48 bytes c82a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0859771353b0cede39da0edbf45eba49"></a>

### [`00bfc408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md) → [`00bffd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd44.md) _ZNSt6__ndk18ios_base6xallocEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md)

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
      "definition_site": "00bffd58",
      "incomplete_value": true,
      "site": "00bffd5c",
      "value": [
        "LOAD",
        "8",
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
                "const:b48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc41c",
      "incomplete_value": true,
      "site": "00bfc420",
      "value": [
        "LOAD",
        "8",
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
                "const:e28:8"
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
      "00bffd58",
      "READ",
      [
        "storage",
        "00c9ce28",
        null,
        "pointer"
      ]
    ],
    [
      "00bffd58",
      "PARAM",
      [
        "storage",
        "011286d8",
        "_ZNSt6__ndk18ios_base9__xindex_E",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00bffd58",
      "READ",
      [
        "storage",
        "00ca0b48",
        null,
        "pointer"
      ]
    ],
    [
      "00bffd58",
      "PARAM",
      [
        "storage",
        "01157548",
        "_ZNSt6__ndk18ios_base9__xindex_E",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md#insn-00bfc420) · [`00bfc414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md#insn-00bfc414) · [`00bfc41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md#insn-00bfc41c)
- 新版 [`00bffd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd44.md#insn-00bffd5c) · [`00bffd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd44.md#insn-00bffd50) · [`00bffd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd44.md#insn-00bffd58)

~~~diff
- 00bfc420 ["INT_ADD", "register:40f0:8", ["const:bfc420:8", "const:4:8"]]
- 00bfc420 ["CALL", null, ["callee:00c588f0:8"]]
+ 00bffd5c ["INT_ADD", "register:40f0:8", ["const:bffd5c:8", "const:4:8"]]
+ 00bffd5c ["CALL", null, ["callee:00c588f0:8"]]
- 00bfc420 bytes e8620194
+ 00bffd5c bytes e5620194
- 00bfc414 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00bffd50 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00bfc414 bytes 01050090
+ 00bffd50 bytes 010500b0
- 00bfc41c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:e28:8"]]
- 00bfc41c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bffd58 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:b48:8"]]
+ 00bffd58 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfc41c bytes 211447f9
+ 00bffd58 bytes 21a445f9
~~~


<a id="compare-ec4b0c14411402efc01ff64234218ac0"></a>

### [`00bfc430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md) → [`00bffd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd6c.md) _ZNSt6__ndk18ios_base5iwordEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c00194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bffe6c",
      "incomplete_value": false,
      "site": "00bffe6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc530",
      "incomplete_value": false,
      "site": "00bfc530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "definition_site": "00bffe78",
      "incomplete_value": false,
      "site": "00bffe7c",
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
            "const:1e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc53c",
      "incomplete_value": false,
      "site": "00bfc540",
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
            "const:51a:8"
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
      "00bffe68",
      "DATA",
      [
        "storage",
        "011286e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bffe6c",
      "WRITE",
      [
        "storage",
        "011286e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bffe78",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bffe68",
      "DATA",
      [
        "storage",
        "01157550",
        null,
        "undefined8"
      ]
    ],
    [
      "00bffe6c",
      "WRITE",
      [
        "storage",
        "01157550",
        null,
        "undefined8"
      ]
    ],
    [
      "00bffe78",
      "PARAM",
      [
        "storage",
        "002a81e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc540) · [`00bfc488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc488) · [`00bfc4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc4d8)
- 新版 [`00bffe7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd6c.md#insn-00bffe7c) · [`00bffdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd6c.md#insn-00bffdc4) · [`00bffe14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd6c.md#insn-00bffe14)

~~~diff
- 00bfc540 ["INT_ADD", "register:40f0:8", ["const:bfc540:8", "const:4:8"]]
- 00bfc540 ["CALL", null, ["callee:00c00194:8"]]
+ 00bffe7c ["INT_ADD", "register:40f0:8", ["const:bffe7c:8", "const:4:8"]]
+ 00bffe7c ["CALL", null, ["callee:00c00194:8"]]
- 00bfc540 bytes c6000094
+ 00bffe7c bytes c6000094
- 00bfc488 ["INT_ADD", "register:40f0:8", ["const:bfc488:8", "const:4:8"]]
- 00bfc488 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00bffdc4 ["INT_ADD", "register:40f0:8", ["const:bffdc4:8", "const:4:8"]]
+ 00bffdc4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00bfc488 bytes d27b0194
+ 00bffdc4 bytes cb7b0194
- 00bfc4d8 ["INT_ADD", "register:40f0:8", ["const:bfc4d8:8", "const:4:8"]]
- 00bfc4d8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00bffe14 ["INT_ADD", "register:40f0:8", ["const:bffe14:8", "const:4:8"]]
+ 00bffe14 ["CALL", null, ["callee:00c5cce0:8"]]
- 00bfc4d8 bytes ba730194
+ 00bffe14 bytes b3730194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02d838acf58883f92e1a5cda38a28258"></a>

### [`00bfc544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md) → [`00bffe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffe80.md) _ZNSt6__ndk18ios_base5pwordEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c00194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bfff80",
      "incomplete_value": false,
      "site": "00bfff80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc644",
      "incomplete_value": false,
      "site": "00bfc644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:6e8:8"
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
      "definition_site": "00bfff8c",
      "incomplete_value": false,
      "site": "00bfff90",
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
            "const:1e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc650",
      "incomplete_value": false,
      "site": "00bfc654",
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
            "const:51a:8"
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
      "00bfff7c",
      "DATA",
      [
        "storage",
        "011286e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfff80",
      "WRITE",
      [
        "storage",
        "011286e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfff8c",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfff7c",
      "DATA",
      [
        "storage",
        "01157558",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfff80",
      "WRITE",
      [
        "storage",
        "01157558",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfff8c",
      "PARAM",
      [
        "storage",
        "002a81e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc654) · [`00bfc59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc59c) · [`00bfc5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc5ec)
- 新版 [`00bfff90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffe80.md#insn-00bfff90) · [`00bffed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffe80.md#insn-00bffed8) · [`00bfff28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffe80.md#insn-00bfff28)

~~~diff
- 00bfc654 ["INT_ADD", "register:40f0:8", ["const:bfc654:8", "const:4:8"]]
- 00bfc654 ["CALL", null, ["callee:00c00194:8"]]
+ 00bfff90 ["INT_ADD", "register:40f0:8", ["const:bfff90:8", "const:4:8"]]
+ 00bfff90 ["CALL", null, ["callee:00c00194:8"]]
- 00bfc654 bytes 81000094
+ 00bfff90 bytes 81000094
- 00bfc59c ["INT_ADD", "register:40f0:8", ["const:bfc59c:8", "const:4:8"]]
- 00bfc59c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00bffed8 ["INT_ADD", "register:40f0:8", ["const:bffed8:8", "const:4:8"]]
+ 00bffed8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00bfc59c bytes 8d7b0194
+ 00bffed8 bytes 867b0194
- 00bfc5ec ["INT_ADD", "register:40f0:8", ["const:bfc5ec:8", "const:4:8"]]
- 00bfc5ec ["CALL", null, ["callee:00c5cce0:8"]]
+ 00bfff28 ["INT_ADD", "register:40f0:8", ["const:bfff28:8", "const:4:8"]]
+ 00bfff28 ["CALL", null, ["callee:00c5cce0:8"]]
- 00bfc5ec bytes 75730194
+ 00bfff28 bytes 6e730194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc90ff5f59fa45eff3ad4544edc5cf39"></a>

### [`00bfc658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md) → [`00bfff94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bfff94.md) _ZNSt6__ndk18ios_base17register_callbackEPFvNS0_5eventERS0_iEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c00194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.21% / 新版 98.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0006c",
      "incomplete_value": false,
      "site": "00c00070",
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
            "const:1e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc730",
      "incomplete_value": false,
      "site": "00bfc734",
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
            "const:51a:8"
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
      "00c0006c",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c0006c",
      "PARAM",
      [
        "storage",
        "002a81e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc734) · [`00bfc6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc6ac) · [`00bfc6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc6d8)
- 新版 [`00c00070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bfff94.md#insn-00c00070) · [`00bfffe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bfff94.md#insn-00bfffe8) · [`00c00014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bfff94.md#insn-00c00014)

~~~diff
- 00bfc734 ["INT_ADD", "register:40f0:8", ["const:bfc734:8", "const:4:8"]]
- 00bfc734 ["CALL", null, ["callee:00c00194:8"]]
+ 00c00070 ["INT_ADD", "register:40f0:8", ["const:c00070:8", "const:4:8"]]
+ 00c00070 ["CALL", null, ["callee:00c00194:8"]]
- 00bfc734 bytes 49000094
+ 00c00070 bytes 49000094
- 00bfc6ac ["INT_ADD", "register:40f0:8", ["const:bfc6ac:8", "const:4:8"]]
- 00bfc6ac ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00bfffe8 ["INT_ADD", "register:40f0:8", ["const:bfffe8:8", "const:4:8"]]
+ 00bfffe8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00bfc6ac bytes 497b0194
+ 00bfffe8 bytes 427b0194
- 00bfc6d8 ["INT_ADD", "register:40f0:8", ["const:bfc6d8:8", "const:4:8"]]
- 00bfc6d8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c00014 ["INT_ADD", "register:40f0:8", ["const:c00014:8", "const:4:8"]]
+ 00c00014 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00bfc6d8 bytes 3e7b0194
+ 00c00014 bytes 377b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b71d346b229bf4f91c3febd6384931d2"></a>

### [`00bfc738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md) → [`00c00074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00074.md) _ZNSt6__ndk18ios_baseD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md) [`00c5f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f620.md) · 呼出先 2件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 2件 [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md) [`00c62f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f40.md) · 呼出先 2件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00098",
      "incomplete_value": true,
      "site": "00c0009c",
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
      "definition_site": "00bfc75c",
      "incomplete_value": true,
      "site": "00bfc760",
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
      "00c00090",
      "READ",
      [
        "storage",
        "00c9ce30",
        null,
        "pointer"
      ]
    ],
    [
      "00c0009c",
      "DATA",
      [
        "storage",
        "00c940d8",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00c00090",
      "READ",
      [
        "storage",
        "00ca0b50",
        null,
        "pointer"
      ]
    ],
    [
      "00c0009c",
      "DATA",
      [
        "storage",
        "00c97df8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc74c) · [`00bfc754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc754) · [`00bfc78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc78c)
- 新版 [`00c00088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00074.md#insn-00c00088) · [`00c00090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00074.md#insn-00c00090) · [`00c000c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00074.md#insn-00c000c8)

~~~diff
- 00bfc74c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c00088 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bfc74c bytes 08050090
+ 00c00088 bytes 08050090
- 00bfc754 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e30:8"]]
- 00bfc754 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c00090 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b50:8"]]
+ 00c00090 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfc754 bytes 081947f9
+ 00c00090 bytes 08a945f9
- 00bfc78c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc78c ["INT_ADD", "register:40f0:8", ["const:bfc78c:8", "const:4:8"]]
- 00bfc78c ["CALLIND", null, ["register:0:8"]]
+ 00c000c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c000c8 ["INT_ADD", "register:40f0:8", ["const:c000c8:8", "const:4:8"]]
+ 00c000c8 ["CALLIND", null, ["register:0:8"]]
- 00bfc78c bytes 00013fd6
+ 00c000c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-785dfba67adcf8d551b884c98b631ab9"></a>

### [`00bfc818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md) → [`00c00154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00154.md) _ZNSt6__ndk18ios_base5clearEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) · 呼出先 1件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md)
- 新版 呼出元 1件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) · 呼出先 1件 [`00c00194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0018c",
      "incomplete_value": false,
      "site": "00c00190",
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
            "const:1e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc850",
      "incomplete_value": false,
      "site": "00bfc854",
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
            "const:51a:8"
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
      "00c0018c",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c0018c",
      "PARAM",
      [
        "storage",
        "002a81e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md#insn-00bfc854) · [`00bfc84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md#insn-00bfc84c) · [`00bfc850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md#insn-00bfc850)
- 新版 [`00c00190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00154.md#insn-00c00190) · [`00c00188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00154.md#insn-00c00188) · [`00c0018c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00154.md#insn-00c0018c)

~~~diff
- 00bfc854 ["INT_ADD", "register:40f0:8", ["const:bfc854:8", "const:4:8"]]
- 00bfc854 ["CALL", null, ["callee:00c00194:8"]]
+ 00c00190 ["INT_ADD", "register:40f0:8", ["const:c00190:8", "const:4:8"]]
+ 00c00190 ["CALL", null, ["callee:00c00194:8"]]
- 00bfc854 bytes 01000094
+ 00c00190 bytes 01000094
- 00bfc84c ["COPY", "register:4000:8", ["const:2a7000:8"]]
+ 00c00188 ["COPY", "register:4000:8", ["const:2a8000:8"]]
- 00bfc84c bytes 40b5fff0
+ 00c00188 bytes 40b5ff90
- 00bfc850 ["COPY", "tmp:0:8", ["const:51a:8"]]
- 00bfc850 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfc850 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfc850 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c0018c ["COPY", "tmp:0:8", ["const:1e5:8"]]
+ 00c0018c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c0018c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c0018c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfc850 bytes 00681491
+ 00c0018c bytes 00940791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb38fe3d0c8f002fe7901e55a3b78c71"></a>

### [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) → [`00c00194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md) FUN_00c00194

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00bfc430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md) [`00bfc544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md) [`00bfc658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md) [`00bfc818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md) · 呼出先 6件 [`00bfc2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 4件 [`00bffd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffd6c.md) [`00bffe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffe80.md) [`00bfff94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bfff94.md) [`00c00154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00154.md) · 呼出先 6件 [`00bffc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bffc0c.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c001d4",
      "incomplete_value": false,
      "site": "00c001d4",
      "value": [
        "leaf",
        "const:ca9850:8"
      ]
    },
    "old": {
      "definition_site": "00bfc898",
      "incomplete_value": false,
      "site": "00bfc898",
      "value": [
        "leaf",
        "const:ca5b30:8"
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c001f4",
      "incomplete_value": true,
      "site": "00c001fc",
      "value": [
        "LOAD",
        "8",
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
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc8b8",
      "incomplete_value": true,
      "site": "00bfc8c0",
      "value": [
        "LOAD",
        "8",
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
                "const:e38:8"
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
      "definition_site": "00c001f8",
      "incomplete_value": true,
      "site": "00c001fc",
      "value": [
        "LOAD",
        "8",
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
                "const:b40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc8bc",
      "incomplete_value": true,
      "site": "00bfc8c0",
      "value": [
        "LOAD",
        "8",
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
                "const:e20:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00c001c0",
      "READ",
      [
        "storage",
        "011286d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c001d4",
      "DATA",
      [
        "storage",
        "00ca5b30",
        null,
        "pointer"
      ]
    ],
    [
      "00c001f4",
      "READ",
      [
        "storage",
        "00c9ce38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c001c0",
      "READ",
      [
        "storage",
        "01157540",
        null,
        "undefined1"
      ]
    ],
    [
      "00c001d4",
      "DATA",
      [
        "storage",
        "00ca9850",
        null,
        "pointer"
      ]
    ],
    [
      "00c001f4",
      "READ",
      [
        "storage",
        "00ca0b58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md#insn-00bfc8c0) · [`00bfc8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md#insn-00bfc8cc) · [`00bfc8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md#insn-00bfc8dc)
- 新版 [`00c001fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md#insn-00c001fc) · [`00c00208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md#insn-00c00208) · [`00c00218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00194.md#insn-00c00218)

~~~diff
- 00bfc8c0 ["INT_ADD", "register:40f0:8", ["const:bfc8c0:8", "const:4:8"]]
- 00bfc8c0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c001fc ["INT_ADD", "register:40f0:8", ["const:c001fc:8", "const:4:8"]]
+ 00c001fc ["CALL", null, ["callee:00c5cb60:8"]]
- 00bfc8c0 bytes 60720194
+ 00c001fc bytes 59720194
- 00bfc8cc ["INT_ADD", "register:40f0:8", ["const:bfc8cc:8", "const:4:8"]]
- 00bfc8cc ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c00208 ["INT_ADD", "register:40f0:8", ["const:c00208:8", "const:4:8"]]
+ 00c00208 ["CALL", null, ["callee:00c5caa0:8"]]
- 00bfc8cc bytes 2d720194
+ 00c00208 bytes 26720194
- 00bfc8dc ["INT_ADD", "register:40f0:8", ["const:bfc8dc:8", "const:4:8"]]
- 00bfc8dc ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c00218 ["INT_ADD", "register:40f0:8", ["const:c00218:8", "const:4:8"]]
+ 00c00218 ["CALL", null, ["callee:00c5cac0:8"]]
- 00bfc8dc bytes 31720194
+ 00c00218 bytes 2a720194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c03df91978c0b2350da6fe27c2ce5872"></a>

### [`00bfc8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc8f8.md) → [`00c00234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00234.md) _ZNSt6__ndk18ios_base4initEPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) · 呼出先 1件 [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md)
- 新版 呼出元 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) · 呼出先 1件 [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00244",
      "incomplete_value": true,
      "site": "00c00258",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:d70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc908",
      "incomplete_value": true,
      "site": "00bfc91c",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:c0:8"
              ]
            ]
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
      "00c00244",
      "READ",
      [
        "storage",
        "002c30c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c00244",
      "READ",
      [
        "storage",
        "002c3d70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc8f8.md#insn-00bfc908)
- 新版 [`00c00244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00234.md#insn-00c00244)

~~~diff
- 00bfc908 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c0:8"]]
- 00bfc908 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 00bfc908 ["COPY", "register:5010:8", ["const:0:8"]]
- 00bfc908 ["COPY", "register:5018:8", ["const:0:8"]]
+ 00c00244 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d70:8"]]
+ 00c00244 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 00c00244 ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c00244 ["COPY", "register:5018:8", ["const:0:8"]]
- 00bfc908 bytes 2031c03d
+ 00c00244 bytes 205dc33d
~~~


<a id="compare-92219199d65ab416775ba0604b547e2d"></a>

### [`00bfce14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce14.md) → [`00c00750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00750.md) _ZNSt6__ndk18ios_base15sync_with_stdioEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c00760",
      "incomplete_value": false,
      "site": "00c00760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:858:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfce24",
      "incomplete_value": false,
      "site": "00bfce24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:b38:8"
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
      "00c0075c",
      "READ",
      [
        "storage",
        "00ca5b38",
        null,
        "undefined1"
      ]
    ],
    [
      "00c00760",
      "WRITE",
      [
        "storage",
        "00ca5b38",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c0075c",
      "READ",
      [
        "storage",
        "00ca9858",
        null,
        "undefined1"
      ]
    ],
    [
      "00c00760",
      "WRITE",
      [
        "storage",
        "00ca9858",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfce24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce14.md#insn-00bfce24) · [`00bfce18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce14.md#insn-00bfce18) · [`00bfce20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce14.md#insn-00bfce20)
- 新版 [`00c00760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00750.md#insn-00c00760) · [`00c00754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00750.md#insn-00c00754) · [`00c0075c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00750.md#insn-00c0075c)

~~~diff
- 00bfce24 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bfce24 ["INT_ADD", "tmp:1:8", ["register:4050:8", "const:b38:8"]]
- 00bfce24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00c00760 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00c00760 ["INT_ADD", "tmp:1:8", ["register:4050:8", "const:858:8"]]
+ 00c00760 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bfce24 bytes 49e12c39
+ 00c00760 bytes 49612139
- 00bfce18 ["COPY", "register:4050:8", ["const:ca5000:8"]]
+ 00c00754 ["COPY", "register:4050:8", ["const:ca9000:8"]]
- 00bfce18 bytes 4a0500b0
+ 00c00754 bytes 4a0500b0
- 00bfce20 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:b38:8"]]
- 00bfce20 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bfce20 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00c0075c ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:858:8"]]
+ 00c0075c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00c0075c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bfce20 bytes 48e16c39
+ 00c0075c bytes 48616139
~~~


<a id="compare-f0d878a238d58b7a1e1ec3acd0b6209b"></a>

### [`00bfd1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1b0.md) → [`00c00aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00aec.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59520.md) · 呼出先 1件 [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md)
- 新版 呼出元 1件 [`00c5ce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce40.md) · 呼出先 1件 [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00b0c",
      "incomplete_value": true,
      "site": "00c00b0c",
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
      "definition_site": "00bfd1d0",
      "incomplete_value": true,
      "site": "00bfd1d0",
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
      "00c00b04",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "00c00b0c",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c00b04",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ],
    [
      "00c00b0c",
      "DATA",
      [
        "storage",
        "00c95d00",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfd1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1b0.md#insn-00bfd1c0) · [`00bfd1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1b0.md#insn-00bfd1c8) · [`00bfd1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1b0.md#insn-00bfd1d4)
- 新版 [`00c00afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00aec.md#insn-00c00afc) · [`00c00b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00aec.md#insn-00c00b04) · [`00c00b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00aec.md#insn-00c00b10)

~~~diff
- 00bfd1c0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c00afc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bfd1c0 bytes e80400f0
+ 00c00afc bytes 08050090
- 00bfd1c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b78:8"]]
- 00bfd1c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c00b04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:898:8"]]
+ 00c00b04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfd1c8 bytes 08bd45f9
+ 00c00b04 bytes 084d44f9
- 00bfd1d4 ["INT_ADD", "register:40f0:8", ["const:bfd1d4:8", "const:4:8"]]
- 00bfd1d4 ["CALL", null, ["callee:00c5f3f0:8"]]
+ 00c00b10 ["INT_ADD", "register:40f0:8", ["const:c00b10:8", "const:4:8"]]
+ 00c00b10 ["CALL", null, ["callee:00c5f3f0:8"]]
- 00bfd1d4 bytes 3f7a0194
+ 00c00b10 bytes 387a0194
~~~


<a id="compare-90fb79d4acf4be59c3f1f0bc280f62f6"></a>

### [`00bfd1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1f4.md) → [`00c00b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b30.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEC1ERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00b58",
      "incomplete_value": true,
      "site": "00c00b58",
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
      "definition_site": "00bfd21c",
      "incomplete_value": true,
      "site": "00bfd21c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c00b4c",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "00c00b58",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c00b4c",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ],
    [
      "00c00b58",
      "DATA",
      [
        "storage",
        "00c95d00",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfd204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1f4.md#insn-00bfd204) · [`00bfd210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1f4.md#insn-00bfd210) · [`00bfd220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd1f4.md#insn-00bfd220)
- 新版 [`00c00b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b30.md#insn-00c00b40) · [`00c00b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b30.md#insn-00c00b4c) · [`00c00b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00b30.md#insn-00c00b5c)

~~~diff
- 00bfd204 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c00b40 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bfd204 bytes e80400f0
+ 00c00b40 bytes 08050090
- 00bfd210 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b78:8"]]
- 00bfd210 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c00b4c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:898:8"]]
+ 00c00b4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfd210 bytes 08bd45f9
+ 00c00b4c bytes 084d44f9
- 00bfd220 ["INT_ADD", "register:40f0:8", ["const:bfd220:8", "const:4:8"]]
- 00bfd220 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c00b5c ["INT_ADD", "register:40f0:8", ["const:c00b5c:8", "const:4:8"]]
+ 00c00b5c ["CALL", null, ["callee:00c5f420:8"]]
- 00bfd220 bytes 387a0194
+ 00c00b5c bytes 317a0194
~~~


<a id="compare-13efb09d07c382ba4fbf06ccc68461ef"></a>

### [`00bfd3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3fc.md) → [`00c00d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00d38.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.27% / 新版 77.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00d64",
      "incomplete_value": true,
      "site": "00c00d64",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfd428",
      "incomplete_value": true,
      "site": "00bfd428",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c00d68",
      "incomplete_value": true,
      "site": "00c00d68",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfd42c",
      "incomplete_value": true,
      "site": "00bfd42c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c00d54",
      "READ",
      [
        "storage",
        "00c9c560",
        null,
        "pointer"
      ]
    ],
    [
      "00c00d64",
      "DATA",
      [
        "storage",
        "00c94168",
        null,
        "pointer"
      ]
    ],
    [
      "00c00d68",
      "DATA",
      [
        "storage",
        "00c94140",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c00d54",
      "READ",
      [
        "storage",
        "00ca0280",
        null,
        "pointer"
      ]
    ],
    [
      "00c00d64",
      "DATA",
      [
        "storage",
        "00c97e88",
        null,
        "pointer"
      ]
    ],
    [
      "00c00d68",
      "DATA",
      [
        "storage",
        "00c97e60",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfd40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3fc.md#insn-00bfd40c) · [`00bfd418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3fc.md#insn-00bfd418) · [`00bfd434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3fc.md#insn-00bfd434)
- 新版 [`00c00d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00d38.md#insn-00c00d48) · [`00c00d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00d38.md#insn-00c00d54) · [`00c00d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00d38.md#insn-00c00d70)

~~~diff
- 00bfd40c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c00d48 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bfd40c bytes e80400f0
+ 00c00d48 bytes 08050090
- 00bfd418 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:560:8"]]
- 00bfd418 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c00d54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:280:8"]]
+ 00c00d54 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfd418 bytes 08b142f9
+ 00c00d54 bytes 084141f9
- 00bfd434 ["INT_ADD", "register:40f0:8", ["const:bfd434:8", "const:4:8"]]
- 00bfd434 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c00d70 ["INT_ADD", "register:40f0:8", ["const:c00d70:8", "const:4:8"]]
+ 00c00d70 ["CALL", null, ["callee:00c5ce30:8"]]
- 00bfd434 bytes 37700194
+ 00c00d70 bytes 30700194
~~~


<a id="compare-5218d3373a894b2b64fa34ba6b1fce77"></a>

### [`00bfd4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd4dc.md) → [`00c00e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00e18.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)
- 新版 呼出元 1件 [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5db40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.12% / 新版 99.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c00ea8",
      "incomplete_value": true,
      "site": "00c00eac",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfd56c",
      "incomplete_value": true,
      "site": "00bfd570",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
          ]
        ]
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
      "00c00ea8",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c00ea8",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c00ea8",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c00ea8",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfd570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd4dc.md#insn-00bfd570) · [`00bfd53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd4dc.md#insn-00bfd53c) · [`00bfd560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd4dc.md#insn-00bfd560)
- 新版 [`00c00eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00e18.md#insn-00c00eac) · [`00c00e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00e18.md#insn-00c00e78) · [`00c00e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c00/00c00e18.md#insn-00c00e9c)

~~~diff
- 00bfd570 ["INT_ADD", "register:40f0:8", ["const:bfd570:8", "const:4:8"]]
- 00bfd570 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c00eac ["INT_ADD", "register:40f0:8", ["const:c00eac:8", "const:4:8"]]
+ 00c00eac ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfd570 bytes 10700194
+ 00c00eac bytes 09700194
- 00bfd53c ["INT_ADD", "register:40f0:8", ["const:bfd53c:8", "const:4:8"]]
- 00bfd53c ["CALL", null, ["callee:00c5db40:8"]]
+ 00c00e78 ["INT_ADD", "register:40f0:8", ["const:c00e78:8", "const:4:8"]]
+ 00c00e78 ["CALL", null, ["callee:00c5db40:8"]]
- 00bfd53c bytes 39730194
+ 00c00e78 bytes 32730194
- 00bfd560 ["INT_ADD", "register:40f0:8", ["const:bfd560:8", "const:4:8"]]
- 00bfd560 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c00e9c ["INT_ADD", "register:40f0:8", ["const:c00e9c:8", "const:4:8"]]
+ 00c00e9c ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfd560 bytes 10700194
+ 00c00e9c bytes 09700194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1084e84bd53574a00fd52d8c0e8f0a4d"></a>

### [`00bfd8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd8ec.md) → [`00c01228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01228.md) FUN_00c01228

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfd8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd8e4.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01220.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0127c",
      "incomplete_value": true,
      "site": "00c01280",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfd940",
      "incomplete_value": true,
      "site": "00bfd944",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c0127c",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c0127c",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0127c",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c0127c",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfd944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd8ec.md#insn-00bfd944) · [`00bfd918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd8ec.md#insn-00bfd918) · [`00bfd934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd8ec.md#insn-00bfd934)
- 新版 [`00c01280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01228.md#insn-00c01280) · [`00c01254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01228.md#insn-00c01254) · [`00c01270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01228.md#insn-00c01270)

~~~diff
- 00bfd944 ["INT_ADD", "register:40f0:8", ["const:bfd944:8", "const:4:8"]]
- 00bfd944 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01280 ["INT_ADD", "register:40f0:8", ["const:c01280:8", "const:4:8"]]
+ 00c01280 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfd944 bytes 1b6f0194
+ 00c01280 bytes 146f0194
- 00bfd918 ["INT_ADD", "register:40f0:8", ["const:bfd918:8", "const:4:8"]]
- 00bfd918 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01254 ["INT_ADD", "register:40f0:8", ["const:c01254:8", "const:4:8"]]
+ 00c01254 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfd918 bytes fa750194
+ 00c01254 bytes f3750194
- 00bfd934 ["INT_ADD", "register:40f0:8", ["const:bfd934:8", "const:4:8"]]
- 00bfd934 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01270 ["INT_ADD", "register:40f0:8", ["const:c01270:8", "const:4:8"]]
+ 00c01270 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfd934 bytes 1b6f0194
+ 00c01270 bytes 146f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b904bf6f6f154e2268aae2af2f2644da"></a>

### [`00bfda24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfda24.md) → [`00c01360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01360.md) FUN_00c01360

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfda1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfda1c.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01358.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.44% / 新版 98.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c013b4",
      "incomplete_value": true,
      "site": "00c013b8",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfda78",
      "incomplete_value": true,
      "site": "00bfda7c",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c013b4",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c013b4",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c013b4",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c013b4",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfda7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfda24.md#insn-00bfda7c) · [`00bfda50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfda24.md#insn-00bfda50) · [`00bfda6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfda24.md#insn-00bfda6c)
- 新版 [`00c013b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01360.md#insn-00c013b8) · [`00c0138c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01360.md#insn-00c0138c) · [`00c013a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01360.md#insn-00c013a8)

~~~diff
- 00bfda7c ["INT_ADD", "register:40f0:8", ["const:bfda7c:8", "const:4:8"]]
- 00bfda7c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c013b8 ["INT_ADD", "register:40f0:8", ["const:c013b8:8", "const:4:8"]]
+ 00c013b8 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfda7c bytes cd6e0194
+ 00c013b8 bytes c66e0194
- 00bfda50 ["INT_ADD", "register:40f0:8", ["const:bfda50:8", "const:4:8"]]
- 00bfda50 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c0138c ["INT_ADD", "register:40f0:8", ["const:c0138c:8", "const:4:8"]]
+ 00c0138c ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfda50 bytes ac750194
+ 00c0138c bytes a5750194
- 00bfda6c ["INT_ADD", "register:40f0:8", ["const:bfda6c:8", "const:4:8"]]
- 00bfda6c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c013a8 ["INT_ADD", "register:40f0:8", ["const:c013a8:8", "const:4:8"]]
+ 00c013a8 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfda6c bytes cd6e0194
+ 00c013a8 bytes c66e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d4d5a2fb3ef41e5e5b249b245db7d68"></a>

### [`00bfdb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdb9c.md) → [`00c014d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c014d8.md) FUN_00c014d8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfdb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdb94.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c014d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c014d0.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0152c",
      "incomplete_value": true,
      "site": "00c01530",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfdbf0",
      "incomplete_value": true,
      "site": "00bfdbf4",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c0152c",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c0152c",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0152c",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c0152c",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfdbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdb9c.md#insn-00bfdbf4) · [`00bfdbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdb9c.md#insn-00bfdbc8) · [`00bfdbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdb9c.md#insn-00bfdbe4)
- 新版 [`00c01530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c014d8.md#insn-00c01530) · [`00c01504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c014d8.md#insn-00c01504) · [`00c01520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c014d8.md#insn-00c01520)

~~~diff
- 00bfdbf4 ["INT_ADD", "register:40f0:8", ["const:bfdbf4:8", "const:4:8"]]
- 00bfdbf4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01530 ["INT_ADD", "register:40f0:8", ["const:c01530:8", "const:4:8"]]
+ 00c01530 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfdbf4 bytes 6f6e0194
+ 00c01530 bytes 686e0194
- 00bfdbc8 ["INT_ADD", "register:40f0:8", ["const:bfdbc8:8", "const:4:8"]]
- 00bfdbc8 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01504 ["INT_ADD", "register:40f0:8", ["const:c01504:8", "const:4:8"]]
+ 00c01504 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfdbc8 bytes 4e750194
+ 00c01504 bytes 47750194
- 00bfdbe4 ["INT_ADD", "register:40f0:8", ["const:bfdbe4:8", "const:4:8"]]
- 00bfdbe4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01520 ["INT_ADD", "register:40f0:8", ["const:c01520:8", "const:4:8"]]
+ 00c01520 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfdbe4 bytes 6f6e0194
+ 00c01520 bytes 686e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b77fa82c52279926f11a1a720e07f92"></a>

### [`00bfdcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdcd4.md) → [`00c01610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01610.md) FUN_00c01610

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfdccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdccc.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01608.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01664",
      "incomplete_value": true,
      "site": "00c01668",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfdd28",
      "incomplete_value": true,
      "site": "00bfdd2c",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01664",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01664",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01664",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01664",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfdd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdcd4.md#insn-00bfdd2c) · [`00bfdd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdcd4.md#insn-00bfdd00) · [`00bfdd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdcd4.md#insn-00bfdd1c)
- 新版 [`00c01668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01610.md#insn-00c01668) · [`00c0163c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01610.md#insn-00c0163c) · [`00c01658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01610.md#insn-00c01658)

~~~diff
- 00bfdd2c ["INT_ADD", "register:40f0:8", ["const:bfdd2c:8", "const:4:8"]]
- 00bfdd2c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01668 ["INT_ADD", "register:40f0:8", ["const:c01668:8", "const:4:8"]]
+ 00c01668 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfdd2c bytes 216e0194
+ 00c01668 bytes 1a6e0194
- 00bfdd00 ["INT_ADD", "register:40f0:8", ["const:bfdd00:8", "const:4:8"]]
- 00bfdd00 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c0163c ["INT_ADD", "register:40f0:8", ["const:c0163c:8", "const:4:8"]]
+ 00c0163c ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfdd00 bytes 00750194
+ 00c0163c bytes f9740194
- 00bfdd1c ["INT_ADD", "register:40f0:8", ["const:bfdd1c:8", "const:4:8"]]
- 00bfdd1c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01658 ["INT_ADD", "register:40f0:8", ["const:c01658:8", "const:4:8"]]
+ 00c01658 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfdd1c bytes 216e0194
+ 00c01658 bytes 1a6e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bbc0936510a92d9aeb3e53c9d31ce7a"></a>

### [`00bfde50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfde50.md) → [`00c0178c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0178c.md) FUN_00c0178c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfde48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfde48.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01784.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c017e0",
      "incomplete_value": true,
      "site": "00c017e4",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfdea4",
      "incomplete_value": true,
      "site": "00bfdea8",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c017e0",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c017e0",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c017e0",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c017e0",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfdea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfde50.md#insn-00bfdea8) · [`00bfde7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfde50.md#insn-00bfde7c) · [`00bfde98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfde50.md#insn-00bfde98)
- 新版 [`00c017e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0178c.md#insn-00c017e4) · [`00c017b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0178c.md#insn-00c017b8) · [`00c017d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c0178c.md#insn-00c017d4)

~~~diff
- 00bfdea8 ["INT_ADD", "register:40f0:8", ["const:bfdea8:8", "const:4:8"]]
- 00bfdea8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c017e4 ["INT_ADD", "register:40f0:8", ["const:c017e4:8", "const:4:8"]]
+ 00c017e4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfdea8 bytes c26d0194
+ 00c017e4 bytes bb6d0194
- 00bfde7c ["INT_ADD", "register:40f0:8", ["const:bfde7c:8", "const:4:8"]]
- 00bfde7c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c017b8 ["INT_ADD", "register:40f0:8", ["const:c017b8:8", "const:4:8"]]
+ 00c017b8 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfde7c bytes a1740194
+ 00c017b8 bytes 9a740194
- 00bfde98 ["INT_ADD", "register:40f0:8", ["const:bfde98:8", "const:4:8"]]
- 00bfde98 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c017d4 ["INT_ADD", "register:40f0:8", ["const:c017d4:8", "const:4:8"]]
+ 00c017d4 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfde98 bytes c26d0194
+ 00c017d4 bytes bb6d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2a3d071c2c7aef1be8982f4cef9fd0d"></a>

### [`00bfdf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdf88.md) → [`00c018c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c018c4.md) FUN_00c018c4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfdf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdf80.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c018bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c018bc.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01918",
      "incomplete_value": true,
      "site": "00c0191c",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfdfdc",
      "incomplete_value": true,
      "site": "00bfdfe0",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01918",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01918",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01918",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01918",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfdfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdf88.md#insn-00bfdfe0) · [`00bfdfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdf88.md#insn-00bfdfb4) · [`00bfdfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfdf88.md#insn-00bfdfd0)
- 新版 [`00c0191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c018c4.md#insn-00c0191c) · [`00c018f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c018c4.md#insn-00c018f0) · [`00c0190c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c018c4.md#insn-00c0190c)

~~~diff
- 00bfdfe0 ["INT_ADD", "register:40f0:8", ["const:bfdfe0:8", "const:4:8"]]
- 00bfdfe0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0191c ["INT_ADD", "register:40f0:8", ["const:c0191c:8", "const:4:8"]]
+ 00c0191c ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfdfe0 bytes 746d0194
+ 00c0191c bytes 6d6d0194
- 00bfdfb4 ["INT_ADD", "register:40f0:8", ["const:bfdfb4:8", "const:4:8"]]
- 00bfdfb4 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c018f0 ["INT_ADD", "register:40f0:8", ["const:c018f0:8", "const:4:8"]]
+ 00c018f0 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfdfb4 bytes 53740194
+ 00c018f0 bytes 4c740194
- 00bfdfd0 ["INT_ADD", "register:40f0:8", ["const:bfdfd0:8", "const:4:8"]]
- 00bfdfd0 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c0190c ["INT_ADD", "register:40f0:8", ["const:c0190c:8", "const:4:8"]]
+ 00c0190c ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfdfd0 bytes 746d0194
+ 00c0190c bytes 6d6d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9456706e1a2939ac46433c1abd34f5f3"></a>

### [`00bfe0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0c0.md) → [`00c019fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c019fc.md) FUN_00c019fc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0b8.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c019f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c019f4.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01a50",
      "incomplete_value": true,
      "site": "00c01a54",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe114",
      "incomplete_value": true,
      "site": "00bfe118",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01a50",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01a50",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01a50",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01a50",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0c0.md#insn-00bfe118) · [`00bfe0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0c0.md#insn-00bfe0ec) · [`00bfe108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0c0.md#insn-00bfe108)
- 新版 [`00c01a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c019fc.md#insn-00c01a54) · [`00c01a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c019fc.md#insn-00c01a28) · [`00c01a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c019fc.md#insn-00c01a44)

~~~diff
- 00bfe118 ["INT_ADD", "register:40f0:8", ["const:bfe118:8", "const:4:8"]]
- 00bfe118 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01a54 ["INT_ADD", "register:40f0:8", ["const:c01a54:8", "const:4:8"]]
+ 00c01a54 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe118 bytes 266d0194
+ 00c01a54 bytes 1f6d0194
- 00bfe0ec ["INT_ADD", "register:40f0:8", ["const:bfe0ec:8", "const:4:8"]]
- 00bfe0ec ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01a28 ["INT_ADD", "register:40f0:8", ["const:c01a28:8", "const:4:8"]]
+ 00c01a28 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe0ec bytes 05740194
+ 00c01a28 bytes fe730194
- 00bfe108 ["INT_ADD", "register:40f0:8", ["const:bfe108:8", "const:4:8"]]
- 00bfe108 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01a44 ["INT_ADD", "register:40f0:8", ["const:c01a44:8", "const:4:8"]]
+ 00c01a44 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe108 bytes 266d0194
+ 00c01a44 bytes 1f6d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83fa97827c8147450027c530b9e41f6f"></a>

### [`00bfe1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe1f8.md) → [`00c01b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01b34.md) FUN_00c01b34

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe1f0.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01b2c.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01b88",
      "incomplete_value": true,
      "site": "00c01b8c",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe24c",
      "incomplete_value": true,
      "site": "00bfe250",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01b88",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01b88",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01b88",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01b88",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe1f8.md#insn-00bfe250) · [`00bfe224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe1f8.md#insn-00bfe224) · [`00bfe240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe1f8.md#insn-00bfe240)
- 新版 [`00c01b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01b34.md#insn-00c01b8c) · [`00c01b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01b34.md#insn-00c01b60) · [`00c01b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01b34.md#insn-00c01b7c)

~~~diff
- 00bfe250 ["INT_ADD", "register:40f0:8", ["const:bfe250:8", "const:4:8"]]
- 00bfe250 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01b8c ["INT_ADD", "register:40f0:8", ["const:c01b8c:8", "const:4:8"]]
+ 00c01b8c ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe250 bytes d86c0194
+ 00c01b8c bytes d16c0194
- 00bfe224 ["INT_ADD", "register:40f0:8", ["const:bfe224:8", "const:4:8"]]
- 00bfe224 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01b60 ["INT_ADD", "register:40f0:8", ["const:c01b60:8", "const:4:8"]]
+ 00c01b60 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe224 bytes b7730194
+ 00c01b60 bytes b0730194
- 00bfe240 ["INT_ADD", "register:40f0:8", ["const:bfe240:8", "const:4:8"]]
- 00bfe240 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01b7c ["INT_ADD", "register:40f0:8", ["const:c01b7c:8", "const:4:8"]]
+ 00c01b7c ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe240 bytes d86c0194
+ 00c01b7c bytes d16c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e38211eb0ccea3bcb9b5d711573e6116"></a>

### [`00bfe330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe330.md) → [`00c01c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01c6c.md) FUN_00c01c6c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe328.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01c64.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01cc0",
      "incomplete_value": true,
      "site": "00c01cc4",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe384",
      "incomplete_value": true,
      "site": "00bfe388",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01cc0",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01cc0",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01cc0",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01cc0",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe330.md#insn-00bfe388) · [`00bfe35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe330.md#insn-00bfe35c) · [`00bfe378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe330.md#insn-00bfe378)
- 新版 [`00c01cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01c6c.md#insn-00c01cc4) · [`00c01c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01c6c.md#insn-00c01c98) · [`00c01cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01c6c.md#insn-00c01cb4)

~~~diff
- 00bfe388 ["INT_ADD", "register:40f0:8", ["const:bfe388:8", "const:4:8"]]
- 00bfe388 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01cc4 ["INT_ADD", "register:40f0:8", ["const:c01cc4:8", "const:4:8"]]
+ 00c01cc4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe388 bytes 8a6c0194
+ 00c01cc4 bytes 836c0194
- 00bfe35c ["INT_ADD", "register:40f0:8", ["const:bfe35c:8", "const:4:8"]]
- 00bfe35c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01c98 ["INT_ADD", "register:40f0:8", ["const:c01c98:8", "const:4:8"]]
+ 00c01c98 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe35c bytes 69730194
+ 00c01c98 bytes 62730194
- 00bfe378 ["INT_ADD", "register:40f0:8", ["const:bfe378:8", "const:4:8"]]
- 00bfe378 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01cb4 ["INT_ADD", "register:40f0:8", ["const:c01cb4:8", "const:4:8"]]
+ 00c01cb4 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe378 bytes 8a6c0194
+ 00c01cb4 bytes 836c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-641c42a2ead9cc8ff42e02e1f9954364"></a>

### [`00bfe468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe468.md) → [`00c01da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01da4.md) FUN_00c01da4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe460.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01d9c.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01df8",
      "incomplete_value": true,
      "site": "00c01dfc",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe4bc",
      "incomplete_value": true,
      "site": "00bfe4c0",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01df8",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01df8",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01df8",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01df8",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe468.md#insn-00bfe4c0) · [`00bfe494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe468.md#insn-00bfe494) · [`00bfe4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe468.md#insn-00bfe4b0)
- 新版 [`00c01dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01da4.md#insn-00c01dfc) · [`00c01dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01da4.md#insn-00c01dd0) · [`00c01dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01da4.md#insn-00c01dec)

~~~diff
- 00bfe4c0 ["INT_ADD", "register:40f0:8", ["const:bfe4c0:8", "const:4:8"]]
- 00bfe4c0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01dfc ["INT_ADD", "register:40f0:8", ["const:c01dfc:8", "const:4:8"]]
+ 00c01dfc ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe4c0 bytes 3c6c0194
+ 00c01dfc bytes 356c0194
- 00bfe494 ["INT_ADD", "register:40f0:8", ["const:bfe494:8", "const:4:8"]]
- 00bfe494 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01dd0 ["INT_ADD", "register:40f0:8", ["const:c01dd0:8", "const:4:8"]]
+ 00c01dd0 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe494 bytes 1b730194
+ 00c01dd0 bytes 14730194
- 00bfe4b0 ["INT_ADD", "register:40f0:8", ["const:bfe4b0:8", "const:4:8"]]
- 00bfe4b0 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01dec ["INT_ADD", "register:40f0:8", ["const:c01dec:8", "const:4:8"]]
+ 00c01dec ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe4b0 bytes 3c6c0194
+ 00c01dec bytes 356c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8e6ed17b4a13d50c330a422aa5fd689"></a>

### [`00bfe5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe5a0.md) → [`00c01edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01edc.md) FUN_00c01edc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe598.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c01ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01ed4.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c01f30",
      "incomplete_value": true,
      "site": "00c01f34",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe5f4",
      "incomplete_value": true,
      "site": "00bfe5f8",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c01f30",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c01f30",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c01f30",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c01f30",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe5a0.md#insn-00bfe5f8) · [`00bfe5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe5a0.md#insn-00bfe5cc) · [`00bfe5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe5a0.md#insn-00bfe5e8)
- 新版 [`00c01f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01edc.md#insn-00c01f34) · [`00c01f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01edc.md#insn-00c01f08) · [`00c01f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c01/00c01edc.md#insn-00c01f24)

~~~diff
- 00bfe5f8 ["INT_ADD", "register:40f0:8", ["const:bfe5f8:8", "const:4:8"]]
- 00bfe5f8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c01f34 ["INT_ADD", "register:40f0:8", ["const:c01f34:8", "const:4:8"]]
+ 00c01f34 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe5f8 bytes ee6b0194
+ 00c01f34 bytes e76b0194
- 00bfe5cc ["INT_ADD", "register:40f0:8", ["const:bfe5cc:8", "const:4:8"]]
- 00bfe5cc ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c01f08 ["INT_ADD", "register:40f0:8", ["const:c01f08:8", "const:4:8"]]
+ 00c01f08 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe5cc bytes cd720194
+ 00c01f08 bytes c6720194
- 00bfe5e8 ["INT_ADD", "register:40f0:8", ["const:bfe5e8:8", "const:4:8"]]
- 00bfe5e8 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c01f24 ["INT_ADD", "register:40f0:8", ["const:c01f24:8", "const:4:8"]]
+ 00c01f24 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe5e8 bytes ee6b0194
+ 00c01f24 bytes e76b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f4ee870bba38c29eda36112eb02d7bf"></a>

### [`00bfe6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe6d8.md) → [`00c02014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02014.md) FUN_00c02014

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe6d0.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c0200c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0200c.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c02068",
      "incomplete_value": true,
      "site": "00c0206c",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe72c",
      "incomplete_value": true,
      "site": "00bfe730",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c02068",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c02068",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c02068",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c02068",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe6d8.md#insn-00bfe730) · [`00bfe704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe6d8.md#insn-00bfe704) · [`00bfe720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe6d8.md#insn-00bfe720)
- 新版 [`00c0206c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02014.md#insn-00c0206c) · [`00c02040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02014.md#insn-00c02040) · [`00c0205c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02014.md#insn-00c0205c)

~~~diff
- 00bfe730 ["INT_ADD", "register:40f0:8", ["const:bfe730:8", "const:4:8"]]
- 00bfe730 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0206c ["INT_ADD", "register:40f0:8", ["const:c0206c:8", "const:4:8"]]
+ 00c0206c ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe730 bytes a06b0194
+ 00c0206c bytes 996b0194
- 00bfe704 ["INT_ADD", "register:40f0:8", ["const:bfe704:8", "const:4:8"]]
- 00bfe704 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02040 ["INT_ADD", "register:40f0:8", ["const:c02040:8", "const:4:8"]]
+ 00c02040 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe704 bytes 7f720194
+ 00c02040 bytes 78720194
- 00bfe720 ["INT_ADD", "register:40f0:8", ["const:bfe720:8", "const:4:8"]]
- 00bfe720 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c0205c ["INT_ADD", "register:40f0:8", ["const:c0205c:8", "const:4:8"]]
+ 00c0205c ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe720 bytes a06b0194
+ 00c0205c bytes 996b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0fd0970d0f7447fd3fc629bafeb7d69"></a>

### [`00bfe810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe810.md) → [`00c0214c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0214c.md) FUN_00c0214c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfe808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe808.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c02144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02144.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c021a0",
      "incomplete_value": true,
      "site": "00c021a4",
      "value": [
        "LOAD",
        "8",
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfe864",
      "incomplete_value": true,
      "site": "00bfe868",
      "value": [
        "LOAD",
        "8",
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
                "const:e40:8"
              ]
            ]
          ]
        ]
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
      "00c021a0",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c021a0",
      "PARAM",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c021a0",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c021a0",
      "PARAM",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe810.md#insn-00bfe868) · [`00bfe83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe810.md#insn-00bfe83c) · [`00bfe858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe810.md#insn-00bfe858)
- 新版 [`00c021a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0214c.md#insn-00c021a4) · [`00c02178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0214c.md#insn-00c02178) · [`00c02194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0214c.md#insn-00c02194)

~~~diff
- 00bfe868 ["INT_ADD", "register:40f0:8", ["const:bfe868:8", "const:4:8"]]
- 00bfe868 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c021a4 ["INT_ADD", "register:40f0:8", ["const:c021a4:8", "const:4:8"]]
+ 00c021a4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfe868 bytes 526b0194
+ 00c021a4 bytes 4b6b0194
- 00bfe83c ["INT_ADD", "register:40f0:8", ["const:bfe83c:8", "const:4:8"]]
- 00bfe83c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02178 ["INT_ADD", "register:40f0:8", ["const:c02178:8", "const:4:8"]]
+ 00c02178 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bfe83c bytes 31720194
+ 00c02178 bytes 2a720194
- 00bfe858 ["INT_ADD", "register:40f0:8", ["const:bfe858:8", "const:4:8"]]
- 00bfe858 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c02194 ["INT_ADD", "register:40f0:8", ["const:c02194:8", "const:4:8"]]
+ 00c02194 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfe858 bytes 526b0194
+ 00c02194 bytes 4b6b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-798452250d99a7451f8599a1d73e5112"></a>

### [`00bfea94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea94.md) → [`00c023d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c023d0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getEPcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fc0.md)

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
      "definition_site": "00c02410",
      "incomplete_value": true,
      "site": "00c02414",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfead4",
      "incomplete_value": true,
      "site": "00bfead8",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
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
      "00c02410",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c02410",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c02410",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c02410",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfead8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea94.md#insn-00bfead8) · [`00bfeac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea94.md#insn-00bfeac8) · [`00bfeacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea94.md#insn-00bfeacc)
- 新版 [`00c02414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c023d0.md#insn-00c02414) · [`00c02404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c023d0.md#insn-00c02404) · [`00c02408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c023d0.md#insn-00c02408)

~~~diff
- 00bfead8 ["INT_ADD", "register:40f0:8", ["const:bfead8:8", "const:4:8"]]
- 00bfead8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c02414 ["INT_ADD", "register:40f0:8", ["const:c02414:8", "const:4:8"]]
+ 00c02414 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfead8 bytes b66a0194
+ 00c02414 bytes af6a0194
- 00bfeac8 ["INT_ADD", "register:40f0:8", ["const:bfeac8:8", "const:4:8"]]
- 00bfeac8 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c02404 ["INT_ADD", "register:40f0:8", ["const:c02404:8", "const:4:8"]]
+ 00c02404 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfeac8 bytes b66a0194
+ 00c02404 bytes af6a0194
- 00bfeacc ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 00c02408 ["COPY", "register:4008:8", ["const:c9f000:8"]]
- 00bfeacc bytes e10400b0
+ 00c02408 bytes e10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8637fa1305c2a288cba35e0a383c0076"></a>

### [`00bfed0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfed0c.md) → [`00c02648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02648.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c02680",
      "incomplete_value": true,
      "site": "00c02684",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfed44",
      "incomplete_value": true,
      "site": "00bfed48",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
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
      "00c02680",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c02680",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c02680",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c02680",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfed0c.md#insn-00bfed48) · [`00bfed38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfed0c.md#insn-00bfed38) · [`00bfed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfed0c.md#insn-00bfed3c)
- 新版 [`00c02684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02648.md#insn-00c02684) · [`00c02674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02648.md#insn-00c02674) · [`00c02678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02648.md#insn-00c02678)

~~~diff
- 00bfed48 ["INT_ADD", "register:40f0:8", ["const:bfed48:8", "const:4:8"]]
- 00bfed48 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c02684 ["INT_ADD", "register:40f0:8", ["const:c02684:8", "const:4:8"]]
+ 00c02684 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfed48 bytes 1a6a0194
+ 00c02684 bytes 136a0194
- 00bfed38 ["INT_ADD", "register:40f0:8", ["const:bfed38:8", "const:4:8"]]
- 00bfed38 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c02674 ["INT_ADD", "register:40f0:8", ["const:c02674:8", "const:4:8"]]
+ 00c02674 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfed38 bytes 1a6a0194
+ 00c02674 bytes 136a0194
- 00bfed3c ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 00c02678 ["COPY", "register:4008:8", ["const:c9f000:8"]]
- 00bfed3c bytes e10400b0
+ 00c02678 bytes e10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efbc0c7ea42754bdc61d602a6c3f7c39"></a>

### [`00bfef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfef10.md) → [`00c0284c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0284c.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7getlineEPcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62fe0.md)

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
      "definition_site": "00c0288c",
      "incomplete_value": true,
      "site": "00c02890",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfef50",
      "incomplete_value": true,
      "site": "00bfef54",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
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
      "00c0288c",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c0288c",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0288c",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c0288c",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfef54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfef10.md#insn-00bfef54) · [`00bfef44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfef10.md#insn-00bfef44) · [`00bfef48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfef10.md#insn-00bfef48)
- 新版 [`00c02890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0284c.md#insn-00c02890) · [`00c02880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0284c.md#insn-00c02880) · [`00c02884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c0284c.md#insn-00c02884)

~~~diff
- 00bfef54 ["INT_ADD", "register:40f0:8", ["const:bfef54:8", "const:4:8"]]
- 00bfef54 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c02890 ["INT_ADD", "register:40f0:8", ["const:c02890:8", "const:4:8"]]
+ 00c02890 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bfef54 bytes 97690194
+ 00c02890 bytes 90690194
- 00bfef44 ["INT_ADD", "register:40f0:8", ["const:bfef44:8", "const:4:8"]]
- 00bfef44 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c02880 ["INT_ADD", "register:40f0:8", ["const:c02880:8", "const:4:8"]]
+ 00c02880 ["CALL", null, ["callee:00c5cec0:8"]]
- 00bfef44 bytes 97690194
+ 00c02880 bytes 90690194
- 00bfef48 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 00c02884 ["COPY", "register:4008:8", ["const:c9f000:8"]]
- 00bfef48 bytes e10400b0
+ 00c02884 bytes e10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab6e7300affed38354e63920cc17c025"></a>

### [`00bff1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md) → [`00c02b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02b34.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 93.75% / 新版 90.91%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff22c) · [`00bff234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff234) · [`00bff240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff240)
- 新版 [`00c02b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02b34.md#insn-00c02b68) · [`00c02b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02b34.md#insn-00c02b70) · [`00c02b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02b34.md#insn-00c02b7c)

~~~diff
- 00bff22c ["INT_ADD", "register:40f0:8", ["const:bff22c:8", "const:4:8"]]
- 00bff22c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02b68 ["INT_ADD", "register:40f0:8", ["const:c02b68:8", "const:4:8"]]
+ 00c02b68 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff22c bytes b56f0194
+ 00c02b68 bytes ae6f0194
- 00bff234 ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 00bff234 ["CBRANCH", null, ["local:b21:8", "tmp:0:1"]]
+ 00c02b70 ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 00c02b70 ["CBRANCH", null, ["local:b22:8", "tmp:0:1"]]
- 00bff234 bytes 88080034
+ 00c02b70 bytes 88080034
- 00bff240 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bff240 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
+ 00c02b7c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00c02b7c ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00bff240 bytes 41030054
+ 00c02b7c bytes 41030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae8e18afb6aeb0206771fb6ac3ebe1b0"></a>

### [`00bff3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md) → [`00c02cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02cf0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4peekEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff3dc) · [`00bff400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff400) · [`00bff408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff408)
- 新版 [`00c02d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02cf0.md#insn-00c02d18) · [`00c02d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02cf0.md#insn-00c02d3c) · [`00c02d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02cf0.md#insn-00c02d44)

~~~diff
- 00bff3dc ["INT_ADD", "register:40f0:8", ["const:bff3dc:8", "const:4:8"]]
- 00bff3dc ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02d18 ["INT_ADD", "register:40f0:8", ["const:c02d18:8", "const:4:8"]]
+ 00c02d18 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff3dc bytes 496f0194
+ 00c02d18 bytes 426f0194
- 00bff400 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
+ 00c02d3c ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00bff400 bytes a0000054
+ 00c02d3c bytes a0000054
- 00bff408 ["BRANCH", null, ["local:b5:8"]]
+ 00c02d44 ["BRANCH", null, ["local:b6:8"]]
- 00bff408 bytes 07000014
+ 00c02d44 bytes 07000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f21e0a3f4103e83f450996006435e5e"></a>

### [`00bff4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md) → [`00c02df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02df0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4readEPcl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00c5a400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a400.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00c5dd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd20.md) · 呼出先 2件 [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c02e14",
      "incomplete_value": true,
      "site": "00c02e20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:8:8"
              ],
              [
                "leaf",
                "const:ffffffffffffffd0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:1c:8"
          ]
        ]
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
      "definition_site": "00c02e18",
      "incomplete_value": true,
      "site": "00c02e20",
      "value": [
        "live",
        "register:4000:8"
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
      "definition_site": "00c02e1c",
      "incomplete_value": false,
      "site": "00c02e20",
      "value": [
        "leaf",
        "const:1:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 3
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bff4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff4e4) · [`00bff4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff4ec) · [`00bff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff510)
- 新版 [`00c02e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02df0.md#insn-00c02e20) · [`00c02e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02df0.md#insn-00c02e28) · [`00c02e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c02/00c02df0.md#insn-00c02e4c)

~~~diff
- 00bff4e4 ["INT_ADD", "register:40f0:8", ["const:bff4e4:8", "const:4:8"]]
- 00bff4e4 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00c02e20 ["INT_ADD", "register:40f0:8", ["const:c02e20:8", "const:4:8"]]
+ 00c02e20 ["CALL", null, ["callee:00c5ea20:8"]]
- 00bff4e4 bytes 076f0194
+ 00c02e20 bytes 006f0194
- 00bff4ec ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 00bff4ec ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00c02e28 ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 00c02e28 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bff4ec bytes e8010034
+ 00c02e28 bytes e8010034
- 00bff510 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff510 ["INT_ADD", "register:40f0:8", ["const:bff510:8", "const:4:8"]]
- 00bff510 ["CALLIND", null, ["register:0:8"]]
+ 00c02e4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c02e4c ["INT_ADD", "register:40f0:8", ["const:c02e4c:8", "const:4:8"]]
+ 00c02e4c ["CALLIND", null, ["register:0:8"]]
- 00bff510 bytes 00013fd6
+ 00c02e4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d8885dd0d4e7ed76dff999e2e7aabaa"></a>

### [`00bffbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffbb0.md) → [`00c034ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c034ec.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.27% / 新版 77.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c03518",
      "incomplete_value": true,
      "site": "00c03518",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bffbdc",
      "incomplete_value": true,
      "site": "00bffbdc",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c03514",
      "incomplete_value": true,
      "site": "00c0351c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bffbd8",
      "incomplete_value": true,
      "site": "00bffbe0",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c03508",
      "READ",
      [
        "storage",
        "00c9ce48",
        null,
        "pointer"
      ]
    ],
    [
      "00c03518",
      "DATA",
      [
        "storage",
        "00c941c8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0351c",
      "DATA",
      [
        "storage",
        "00c941a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c03508",
      "READ",
      [
        "storage",
        "00ca0b68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03518",
      "DATA",
      [
        "storage",
        "00c97ee8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0351c",
      "DATA",
      [
        "storage",
        "00c97ec0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bffbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffbb0.md#insn-00bffbc0) · [`00bffbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffbb0.md#insn-00bffbcc) · [`00bffbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffbb0.md#insn-00bffbe8)
- 新版 [`00c034fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c034ec.md#insn-00c034fc) · [`00c03508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c034ec.md#insn-00c03508) · [`00c03524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c034ec.md#insn-00c03524)

~~~diff
- 00bffbc0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c034fc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bffbc0 bytes e80400b0
+ 00c034fc bytes e80400b0
- 00bffbcc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
- 00bffbcc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c03508 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b68:8"]]
+ 00c03508 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bffbcc bytes 082547f9
+ 00c03508 bytes 08b545f9
- 00bffbe8 ["INT_ADD", "register:40f0:8", ["const:bffbe8:8", "const:4:8"]]
- 00bffbe8 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c03524 ["INT_ADD", "register:40f0:8", ["const:c03524:8", "const:4:8"]]
+ 00c03524 ["CALL", null, ["callee:00c5ce30:8"]]
- 00bffbe8 bytes 4a660194
+ 00c03524 bytes 43660194
~~~


<a id="compare-4e0ec0f6c1e7c7f5b78f31f024a5cbf0"></a>

### [`00bffe10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffe10.md) → [`00c0374c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0374c.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c037a0",
      "incomplete_value": true,
      "site": "00c037a4",
      "value": [
        "LOAD",
        "8",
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bffe64",
      "incomplete_value": true,
      "site": "00bffe68",
      "value": [
        "LOAD",
        "8",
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
                "const:b68:8"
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
      "definition_site": "00c037e8",
      "incomplete_value": true,
      "site": "00c037ec",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bffeac",
      "incomplete_value": true,
      "site": "00bffeb0",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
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
      "00c037a0",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c037a0",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c037e8",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c037a0",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c037a0",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c037e8",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bffe68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffe10.md#insn-00bffe68) · [`00bffeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffe10.md#insn-00bffeb0) · [`00bffe3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffe10.md#insn-00bffe3c)
- 新版 [`00c037a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0374c.md#insn-00c037a4) · [`00c037ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0374c.md#insn-00c037ec) · [`00c03778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c0374c.md#insn-00c03778)

~~~diff
- 00bffe68 ["INT_ADD", "register:40f0:8", ["const:bffe68:8", "const:4:8"]]
- 00bffe68 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c037a4 ["INT_ADD", "register:40f0:8", ["const:c037a4:8", "const:4:8"]]
+ 00c037a4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bffe68 bytes d2650194
+ 00c037a4 bytes cb650194
- 00bffeb0 ["INT_ADD", "register:40f0:8", ["const:bffeb0:8", "const:4:8"]]
- 00bffeb0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c037ec ["INT_ADD", "register:40f0:8", ["const:c037ec:8", "const:4:8"]]
+ 00c037ec ["CALL", null, ["callee:00c5ced0:8"]]
- 00bffeb0 bytes c0650194
+ 00c037ec bytes b9650194
- 00bffe3c ["INT_ADD", "register:40f0:8", ["const:bffe3c:8", "const:4:8"]]
- 00bffe3c ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03778 ["INT_ADD", "register:40f0:8", ["const:c03778:8", "const:4:8"]]
+ 00c03778 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00bffe3c bytes d5650194
+ 00c03778 bytes ce650194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48ed81aa8b6ef32f9e5b6b0eb3df6e9a"></a>

### [`00bfffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bfffa0.md) → [`00c038dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c038dc.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEx

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c03930",
      "incomplete_value": true,
      "site": "00c03934",
      "value": [
        "LOAD",
        "8",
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bffff4",
      "incomplete_value": true,
      "site": "00bffff8",
      "value": [
        "LOAD",
        "8",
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
                "const:b68:8"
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
      "definition_site": "00c03978",
      "incomplete_value": true,
      "site": "00c0397c",
      "value": [
        "LOAD",
        "8",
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
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0003c",
      "incomplete_value": true,
      "site": "00c00040",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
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
      "00c03930",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03930",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03978",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c03930",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c03930",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03978",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bffff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bfffa0.md#insn-00bffff8) · [`00c00040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bfffa0.md#insn-00c00040) · [`00bfffcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bfffa0.md#insn-00bfffcc)
- 新版 [`00c03934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c038dc.md#insn-00c03934) · [`00c0397c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c038dc.md#insn-00c0397c) · [`00c03908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c038dc.md#insn-00c03908)

~~~diff
- 00bffff8 ["INT_ADD", "register:40f0:8", ["const:bffff8:8", "const:4:8"]]
- 00bffff8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03934 ["INT_ADD", "register:40f0:8", ["const:c03934:8", "const:4:8"]]
+ 00c03934 ["CALL", null, ["callee:00c5ced0:8"]]
- 00bffff8 bytes 6e650194
+ 00c03934 bytes 67650194
- 00c00040 ["INT_ADD", "register:40f0:8", ["const:c00040:8", "const:4:8"]]
- 00c00040 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0397c ["INT_ADD", "register:40f0:8", ["const:c0397c:8", "const:4:8"]]
+ 00c0397c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c00040 bytes 5c650194
+ 00c0397c bytes 55650194
- 00bfffcc ["INT_ADD", "register:40f0:8", ["const:bfffcc:8", "const:4:8"]]
- 00bfffcc ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03908 ["INT_ADD", "register:40f0:8", ["const:c03908:8", "const:4:8"]]
+ 00c03908 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00bfffcc bytes 71650194
+ 00c03908 bytes 6a650194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


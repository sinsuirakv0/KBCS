# v16.0.4 → v16.1.0 · 最優先の変更候補 (31)

[一覧の目次](README.md)

<a id="compare-246ea094b91a2831f692466eb695830a"></a>

### [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) → [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) FUN_0069c954

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`0089c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089c5f8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`00a8adb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8a/00a8adb8.md) · 呼出先 62件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md)
- 新版 呼出元 4件 [`005bcdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcdc4.md) [`0089edd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089e/0089edd4.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`00a8e134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8e/00a8e134.md) · 呼出先 62件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) [`00599c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.90% / 新版 66.90%

CFGの説明率　旧版 36.53% / 新版 36.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 45件, `call_target` 4件, `store_condition` 14件, `unresolved_branch_alignment` 221件, `unresolved_call_alignment` 182件, `unresolved_store_alignment` 169件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069a92c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069a92c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069a930"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0069a92c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0069a930",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0069a94c",
      "WRITE",
      [
        "storage",
        "Stack[-0x348]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0069c964",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0069c968",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0069c984",
      "WRITE",
      [
        "storage",
        "Stack[-0x348]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0069a92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md#insn-0069a92c) · [`0069a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md#insn-0069a930) · [`0069a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md#insn-0069a94c)

~~~diff
- 0069a92c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0069a92c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0069a92c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 0069a92c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0069a92c bytes f85f04a9
- 0069a930 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0069a930 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0069a930 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 0069a930 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0069a930 bytes f65705a9
- 0069a94c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0069a94c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0069a94c bytes e81700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83b83b21aea2f083618b08ae56c8202b"></a>

### [`0069ec1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ec1c.md) → [`006a0c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0c54.md) FUN_006a0c54

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 85.71% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0069ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ec1c.md#insn-0069ec30) · [`0069ec64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ec1c.md#insn-0069ec64) · [`0069ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ec1c.md#insn-0069ec74)
- 新版 [`006a0c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0c54.md#insn-006a0c68) · [`006a0c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0c54.md#insn-006a0c9c) · [`006a0cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0c54.md#insn-006a0cac)

~~~diff
- 0069ec30 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 0069ec30 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
+ 006a0c68 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 006a0c68 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 0069ec30 bytes 340300b4
+ 006a0c68 bytes 340300b4
- 0069ec64 ["INT_ADD", "register:40f0:8", ["const:69ec64:8", "const:4:8"]]
- 0069ec64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006a0c9c ["INT_ADD", "register:40f0:8", ["const:6a0c9c:8", "const:4:8"]]
+ 006a0c9c ["CALL", null, ["callee:00c5cb00:8"]]
- 0069ec64 bytes 5fe91694
+ 006a0c9c bytes 99ef1694
- 0069ec74 ["INT_ADD", "register:40f0:8", ["const:69ec74:8", "const:4:8"]]
- 0069ec74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006a0cac ["INT_ADD", "register:40f0:8", ["const:6a0cac:8", "const:4:8"]]
+ 006a0cac ["CALL", null, ["callee:00c5cb00:8"]]
- 0069ec74 bytes 5be91694
+ 006a0cac bytes 95ef1694
~~~


<a id="compare-bcb10be8bf9596f840524002e6b51062"></a>

### [`0069ed28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ed28.md) → [`006a0d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0d60.md) FUN_006a0d60

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00634d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634d5c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00636da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00636/00636da4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.57% / 新版 85.57%

CFGの説明率　旧版 33.33% / 新版 38.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069ee5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006a0e94"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0069ed98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0069ed98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a0eb4"
      ]
    ],
    [
      "unmatched:0069ee28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a0e7c"
      ]
    ]
  ],
  "added": [
    [
      "006a0dd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a0eb4"
      ]
    ],
    [
      "006a0e60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a0e7c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0069ed98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ed28.md#insn-0069ed98) · [`0069eda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ed28.md#insn-0069eda8) · [`0069ee18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ed28.md#insn-0069ee18)

~~~diff
- 0069ed98 ["CBRANCH", null, ["local:b27:8", "register:101:1"]]
- 0069ed98 bytes 20070054
- 0069eda8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0069eda8 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 0069eda8 ["COPY", "tmp:2:8", ["register:4048:8"]]
- 0069eda8 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 0069eda8 bytes 29859f9a
- 0069ee18 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0069ee18 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 0069ee18 ["COPY", "tmp:2:8", ["register:4050:8"]]
- 0069ee18 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 0069ee18 bytes 4881889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d5066b959d0e9a59562a574d5f8ac90"></a>

### [`0069eec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eec8.md) → [`006a0f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0f00.md) FUN_006a0f00

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0069f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f514.md) · 呼出先 5件 [`00550d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d24.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`006a154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a154c.md) · 呼出先 5件 [`00552f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f54.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 28.00% / 新版 29.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0069ef90"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0069efa0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "006a0fc8"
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
      "unmatched:0069eef8",
      "PARAM",
      [
        "storage",
        "002ad9d9",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0069efa0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a1058"
      ]
    ]
  ],
  "added": [
    [
      "006a0f30",
      "PARAM",
      [
        "storage",
        "002ae67a",
        null,
        "string"
      ]
    ],
    [
      "006a0fd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a1058"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0069eef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eec8.md#insn-0069eef0) · [`0069ef04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eec8.md#insn-0069ef04) · [`0069ef90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eec8.md#insn-0069ef90)
- 新版 [`006a0f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0f00.md#insn-006a0f28) · [`006a0f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0f00.md#insn-006a0f3c)

~~~diff
- 0069eef0 ["INT_ADD", "register:40f0:8", ["const:69eef0:8", "const:4:8"]]
- 0069eef0 ["CALL", null, ["callee:00c5cba0:8"]]
+ 006a0f28 ["INT_ADD", "register:40f0:8", ["const:6a0f28:8", "const:4:8"]]
+ 006a0f28 ["CALL", null, ["callee:00c5cba0:8"]]
- 0069eef0 bytes e4e81694
+ 006a0f28 bytes 1eef1694
- 0069ef04 ["INT_ADD", "register:40f0:8", ["const:69ef04:8", "const:4:8"]]
- 0069ef04 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 006a0f3c ["INT_ADD", "register:40f0:8", ["const:6a0f3c:8", "const:4:8"]]
+ 006a0f3c ["CALL", null, ["callee:00c5cbb0:8"]]
- 0069ef04 bytes e3e81694
+ 006a0f3c bytes 1def1694
- 0069ef90 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0069ef90 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 0069ef90 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 0069ef90 ["COPY", "register:4040:8", ["tmp:0:8"]]
- 0069ef90 bytes 0801959a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2878702a3662655221e86074b323a378"></a>

### [`0069f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f024.md) → [`006a105c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a105c.md) FUN_006a105c

採用 · 移動量 `+0x2038` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-47ebebc9ed0380cc4d5fdaaa0330213c"></a>

### [`0069f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md) → [`006a106c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a106c.md) FUN_006a106c

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) [`008557cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/008557cc.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0089c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089c5f8.md) · 呼出先 16件 [`00550d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d20.md) [`0069f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md) [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) [`006a3128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3128.md) [`006a312c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a312c.md)
- 新版 呼出元 6件 [`005bcdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcdc4.md) [`0085752c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/0085752c.md) [`00857f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857f24.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`0089edd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089e/0089edd4.md) · 呼出先 16件 [`00552f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f50.md) [`006a1364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md) [`006a4fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md) [`006a5160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5160.md) [`006a5164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5164.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.01% / 新版 86.01%

CFGの説明率　旧版 65.00% / 新版 54.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f044"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f044"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f058"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0069f044",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0069f058",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:0069f05c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a10d8"
      ]
    ]
  ],
  "added": [
    [
      "006a107c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006a1090",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "006a1094",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a10d8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0069f044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md#insn-0069f044) · [`0069f058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md#insn-0069f058) · [`0069f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md#insn-0069f05c)

~~~diff
- 0069f044 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0069f044 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0069f044 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 0069f044 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0069f044 bytes f44f09a9
- 0069f058 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0069f058 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0069f058 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0069f058 bytes a8831ff8
- 0069f05c ["INT_RIGHT", "tmp:0:4", ["register:4008:4", "const:0:4"]]
- 0069f05c ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 0069f05c ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 0069f05c ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 0069f05c bytes 21020036
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd6a3835e70eeacbdcc08de6ae986210"></a>

### [`0069f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md) → [`006a1364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md) FUN_006a1364

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 6件 [`0069f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md) [`006b7548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7548.md) [`008551e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/008551e8.md) [`00855454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855454.md) [`0088b4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md) · 呼出先 6件 [`006a0160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md) [`006a0408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 6件 [`006a106c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a106c.md) [`006b9580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9580.md) [`00857940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857940.md) [`00857bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857bac.md) [`0088dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcc0.md) · 呼出先 6件 [`006a2198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2198.md) [`006a2440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2440.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 82.76% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a145c",
      "incomplete_value": true,
      "site": "006a147c",
      "value": [
        "LOAD",
        "8",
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
                "const:58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a1478",
      "incomplete_value": true,
      "site": "006a147c",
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
            "const:f:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a1474",
      "incomplete_value": true,
      "site": "006a147c",
      "value": [
        "INT_MULT",
        "8",
        [
          [
            "INT_SRIGHT",
            "8",
            [
              "INT_SUB",
              [
                "leaf",
                "const:4:8"
              ]
            ]
          ],
          [
            "INT_OR",
            "8",
            [
              "INT_AND",
              [
                "leaf",
                "const:cccd:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 5,
    "slot": 4
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0069f444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md#insn-0069f444) · [`0069f358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md#insn-0069f358) · [`0069f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md#insn-0069f374)
- 新版 [`006a147c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md#insn-006a147c) · [`006a1390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md#insn-006a1390) · [`006a13ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md#insn-006a13ac)

~~~diff
- 0069f444 ["INT_ADD", "register:40f0:8", ["const:69f444:8", "const:4:8"]]
- 0069f444 ["CALL", null, ["callee:006a2440:8"]]
+ 006a147c ["INT_ADD", "register:40f0:8", ["const:6a147c:8", "const:4:8"]]
+ 006a147c ["CALL", null, ["callee:006a2440:8"]]
- 0069f444 bytes f1030094
+ 006a147c bytes f1030094
- 0069f358 ["INT_ADD", "register:40f0:8", ["const:69f358:8", "const:4:8"]]
- 0069f358 ["CALL", null, ["callee:00c5cd30:8"]]
+ 006a1390 ["INT_ADD", "register:40f0:8", ["const:6a1390:8", "const:4:8"]]
+ 006a1390 ["CALL", null, ["callee:00c5cd30:8"]]
- 0069f358 bytes 2ee81694
+ 006a1390 bytes 68ee1694
- 0069f374 ["COPY", "register:0:8", ["register:4040:8"]]
- 0069f374 ["INT_ADD", "register:40f0:8", ["const:69f374:8", "const:4:8"]]
- 0069f374 ["CALLIND", null, ["register:0:8"]]
+ 006a13ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a13ac ["INT_ADD", "register:40f0:8", ["const:6a13ac:8", "const:4:8"]]
+ 006a13ac ["CALLIND", null, ["register:0:8"]]
- 0069f374 bytes 00013fd6
+ 006a13ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ab12990a49aeb5ae2517c4bdd1c0476"></a>

### [`0069f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f514.md) → [`006a154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a154c.md) FUN_006a154c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006a3130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3130.md) [`006a3dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3dec.md) · 呼出先 26件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 2件 [`006a5168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5168.md) [`006a5e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5e24.md) · 呼出先 26件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 48.92% / 新版 48.40%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_condition` 7件, `store_value` 2件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f688"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f884"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0069f890"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0069f688",
      "WRITE",
      [
        "storage",
        "Stack[-0x1b0]",
        null,
        null
      ]
    ],
    [
      "unmatched:0069f68c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a16f4"
      ]
    ],
    [
      "006a16dc",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006a16c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1b0]",
        null,
        null
      ]
    ],
    [
      "006a16c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a16f4"
      ]
    ],
    [
      "006a16dc",
      "PARAM",
      [
        "storage",
        "002abf98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0069f688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f514.md#insn-0069f688) · [`0069f68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f514.md#insn-0069f68c) · [`0069f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f514.md#insn-0069f730)

~~~diff
- 0069f688 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 0069f688 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 0069f688 bytes f31300f9
- 0069f68c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0069f68c ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 0069f68c bytes 81010054
- 0069f730 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 0069f730 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 0069f730 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0069f730 ["COPY", "register:4040:8", ["tmp:0:8"]]
- 0069f730 bytes 4801899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8241064b98f613485a6af699120f1e4f"></a>

### [`006a0160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md) → [`006a2198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2198.md) FUN_006a2198

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0069f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006a03f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006a1364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006a242c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.94% / 新版 75.94%

CFGの説明率　旧版 60.00% / 新版 57.45%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0160"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0160"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0164"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a0160",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a0164",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a0168",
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
      "006a2198",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006a219c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006a21a0",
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

- 旧版 [`006a0160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md#insn-006a0160) · [`006a0164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md#insn-006a0164) · [`006a0168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md#insn-006a0168)

~~~diff
- 006a0160 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a0160 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a0160 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 006a0160 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006a0160 bytes fd7bbaa9
- 006a0164 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006a0164 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 006a0164 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 006a0164 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a0164 bytes fc6f01a9
- 006a0168 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006a0168 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006a0168 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006a0168 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a0168 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4617df8fbdbb55ec52a29fbd6cb1143a"></a>

### [`006a03f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md) → [`006a242c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md) FUN_006a242c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`006a0160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0160.md) [`006a39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`006a2198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2198.md) [`006a5a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5a28.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a2438",
      "incomplete_value": false,
      "site": "006a243c",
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
      "definition_site": "006a0400",
      "incomplete_value": false,
      "site": "006a0404",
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
      "006a2438",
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
      "006a2438",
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

- 旧版 [`006a0404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md#insn-006a0404) · [`006a03fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md#insn-006a03fc) · [`006a0400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md#insn-006a0400)
- 新版 [`006a243c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md#insn-006a243c) · [`006a2434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md#insn-006a2434) · [`006a2438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md#insn-006a2438)

~~~diff
- 006a0404 ["INT_ADD", "register:40f0:8", ["const:6a0404:8", "const:4:8"]]
- 006a0404 ["CALL", null, ["callee:0043dd18:8"]]
+ 006a243c ["INT_ADD", "register:40f0:8", ["const:6a243c:8", "const:4:8"]]
+ 006a243c ["CALL", null, ["callee:0043dd18:8"]]
- 006a0404 bytes b96df697
+ 006a243c bytes 376ef697
- 006a03fc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006a2434 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006a03fc bytes a0e0fff0
+ 006a2434 bytes a0e0ffd0
- 006a0400 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006a0400 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006a0400 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006a0400 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006a2438 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006a2438 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006a2438 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006a2438 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006a0400 bytes 001c3f91
+ 006a2438 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5a925dd6e37a5a07643b66a43309b85"></a>

### [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) → [`006a2694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md) FUN_006a2694

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 3件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) [`00849b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849b88.md) · 呼出先 2件 [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0069bd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069b/0069bd58.md) [`006a2694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md) [`0084c2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c2d0.md) · 呼出先 2件 [`006a2694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 60.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a065c) · [`006a0678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a0678) · [`006a0684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a0684)
- 新版 [`006a2694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md#insn-006a2694) · [`006a26b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md#insn-006a26b0) · [`006a26bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2694.md#insn-006a26bc)

~~~diff
- 006a065c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a065c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 006a2694 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a2694 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 006a065c bytes 610200b4
+ 006a2694 bytes 610200b4
- 006a0678 ["INT_ADD", "register:40f0:8", ["const:6a0678:8", "const:4:8"]]
- 006a0678 ["CALL", null, ["local:b0:8"]]
+ 006a26b0 ["INT_ADD", "register:40f0:8", ["const:6a26b0:8", "const:4:8"]]
+ 006a26b0 ["CALL", null, ["local:b0:8"]]
- 006a0678 bytes f9ffff97
+ 006a26b0 bytes f9ffff97
- 006a0684 ["INT_ADD", "register:40f0:8", ["const:6a0684:8", "const:4:8"]]
- 006a0684 ["CALL", null, ["local:b0:8"]]
+ 006a26bc ["INT_ADD", "register:40f0:8", ["const:6a26bc:8", "const:4:8"]]
+ 006a26bc ["CALL", null, ["local:b0:8"]]
- 006a0684 bytes f6ffff97
+ 006a26bc bytes f6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-301262280e24ef4aea69f6b9be108da9"></a>

### [`006a06ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md) → [`006a26e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a26e4.md) FUN_006a26e4

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006a08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md) [`006a0a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0069bd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069b/0069bd58.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006a28f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a28f8.md) [`006a2ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ab0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.23% / 新版 78.23%

CFGの説明率　旧版 55.56% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0798"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a07a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a07a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a070c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a28a4"
      ]
    ],
    [
      "unmatched:006a07b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a07d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006a2744",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a28a4"
      ]
    ],
    [
      "006a27e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "006a2808",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a070c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a070c) · [`006a0744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a0744) · [`006a074c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a074c)

~~~diff
- 006a070c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a070c ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 006a070c ["CBRANCH", null, ["local:b23:8", "tmp:1:1"]]
- 006a070c bytes 080b0054
- 006a0744 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a0744 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 006a0744 ["COPY", "tmp:2:8", ["register:4058:8"]]
- 006a0744 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 006a0744 bytes 6981899a
- 006a074c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 006a074c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 006a074c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 006a074c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 006a074c bytes 3631889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c29c6b175d916ed81ca0dbc2052732f9"></a>

### [`006a08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md) → [`006a28f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a28f8.md) FUN_006a28f8

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a06ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006a26e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a26e4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 74.67% / 新版 74.67%

CFGの説明率　旧版 9.09% / 新版 10.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a08c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a08c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a08c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a08c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a08c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a08c8",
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
      "006a28f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "006a28fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "006a2900",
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

- 旧版 [`006a08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a08c0) · [`006a08c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a08c4) · [`006a08c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a08c8)

~~~diff
- 006a08c0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a08c0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a08c0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 006a08c0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006a08c0 bytes fd7bbca9
- 006a08c4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006a08c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 006a08c4 bytes f70b00f9
- 006a08c8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 006a08c8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 006a08c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006a08c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a08c8 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39eecba512e88b333023df42bc6cbb58"></a>

### [`006a0a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md) → [`006a2ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ab0.md) FUN_006a2ab0

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`006a06ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`006a26e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a26e4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a2abc",
      "incomplete_value": false,
      "site": "006a2ac0",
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
      "definition_site": "006a0a84",
      "incomplete_value": false,
      "site": "006a0a88",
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
      "006a2abc",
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
      "006a2abc",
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

- 旧版 [`006a0a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md#insn-006a0a88) · [`006a0a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md#insn-006a0a80) · [`006a0a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md#insn-006a0a84)
- 新版 [`006a2ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ab0.md#insn-006a2ac0) · [`006a2ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ab0.md#insn-006a2ab8) · [`006a2abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ab0.md#insn-006a2abc)

~~~diff
- 006a0a88 ["INT_ADD", "register:40f0:8", ["const:6a0a88:8", "const:4:8"]]
- 006a0a88 ["CALL", null, ["callee:0043dd18:8"]]
+ 006a2ac0 ["INT_ADD", "register:40f0:8", ["const:6a2ac0:8", "const:4:8"]]
+ 006a2ac0 ["CALL", null, ["callee:0043dd18:8"]]
- 006a0a88 bytes 186cf697
+ 006a2ac0 bytes 966cf697
- 006a0a80 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006a2ab8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006a0a80 bytes a0e0fff0
+ 006a2ab8 bytes a0e0ffd0
- 006a0a84 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006a0a84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006a0a84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006a0a84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006a2abc ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006a2abc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006a2abc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006a2abc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006a0a84 bytes 001c3f91
+ 006a2abc bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12f26ed9500f5e1cf8e8e18c4902404b"></a>

### [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) → [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) FUN_006a2ad8

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) · 呼出先 5件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 3件 [`0069bd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069b/0069bd58.md) [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) [`006a2e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2e88.md) · 呼出先 5件 [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) [`006a2e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2e88.md) [`006a3200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3200.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.17% / 新版 85.17%

CFGの説明率　旧版 43.66% / 新版 40.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0ab0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0ab0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a0ab4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a0ab0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a0ab4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a0ac0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a2b18"
      ]
    ]
  ],
  "added": [
    [
      "006a2ae8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006a2aec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006a2af8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a2b18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a0ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0ab0) · [`006a0ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0ab4) · [`006a0ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0ac0)

~~~diff
- 006a0ab0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 006a0ab0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 006a0ab0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 006a0ab0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a0ab0 bytes f65704a9
- 006a0ab4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006a0ab4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006a0ab4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 006a0ab4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a0ab4 bytes f44f05a9
- 006a0ac0 ["CBRANCH", null, ["local:b2:8", "register:102:1"]]
- 006a0ac0 bytes 02010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da355c600905153a12fb7367540504ee"></a>

### [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) → [`006a2e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2e88.md) FUN_006a2e88

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) · 呼出先 3件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) · 呼出先 3件 [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 96.40% / 新版 96.40%

CFGの説明率　旧版 76.12% / 新版 77.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006a11c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "006a31f8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a2ee0",
      "incomplete_value": true,
      "site": "006a2ee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_ZEXT",
            "8",
            [
              "INT_OR"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006a0ea8",
      "incomplete_value": true,
      "site": "006a0eac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_ZEXT",
            "8",
            [
              "INT_OR"
            ]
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
      "unmatched:006a11c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a31a4"
      ]
    ]
  ],
  "added": [
    [
      "006a31f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a31a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a0eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a0eac) · [`006a0fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a0fcc) · [`006a11c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a11c0)
- 新版 [`006a2ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2e88.md#insn-006a2ee4) · [`006a3004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2e88.md#insn-006a3004)

~~~diff
- 006a0eac ["INT_ADD", "register:40f0:8", ["const:6a0eac:8", "const:4:8"]]
- 006a0eac ["CALL", null, ["callee:00805a44:8"]]
+ 006a2ee4 ["INT_ADD", "register:40f0:8", ["const:6a2ee4:8", "const:4:8"]]
+ 006a2ee4 ["CALL", null, ["callee:00805a44:8"]]
- 006a0eac bytes 46890594
+ 006a2ee4 bytes d88a0594
- 006a0fcc ["INT_ADD", "register:40f0:8", ["const:6a0fcc:8", "const:4:8"]]
- 006a0fcc ["CALL", null, ["callee:00805a44:8"]]
+ 006a3004 ["INT_ADD", "register:40f0:8", ["const:6a3004:8", "const:4:8"]]
+ 006a3004 ["CALL", null, ["callee:00805a44:8"]]
- 006a0fcc bytes fe880594
+ 006a3004 bytes 908a0594
- 006a11c0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a11c0 ["CBRANCH", null, ["local:b37:8", "tmp:0:1"]]
- 006a11c0 bytes 61fdff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c7e84f53daf95620cb251d6c783eda9"></a>

### [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) → [`006a3200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3200.md) FUN_006a3200

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) · 呼出先 4件 [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`006a2ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2ad8.md) [`006a3200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3200.md) · 呼出先 4件 [`006a3200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3200.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.55% / 新版 86.55%

CFGの説明率　旧版 39.31% / 新版 39.04%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1814"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006a3224",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006a1858"
      ]
    ],
    [
      "006a3258",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006a1858"
      ]
    ],
    [
      "unmatched:006a1240",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00805a44"
      ]
    ]
  ],
  "added": [
    [
      "006a3224",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a3890"
      ]
    ],
    [
      "006a3258",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a3890"
      ]
    ],
    [
      "006a3278",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00805a44"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a1240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a1240) · [`006a12cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a12cc) · [`006a12d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a12d8)

~~~diff
- 006a1240 ["INT_ADD", "register:40f0:8", ["const:6a1240:8", "const:4:8"]]
- 006a1240 ["CALL", null, ["callee:00805a44:8"]]
- 006a1240 bytes 61880594
- 006a12cc ["INT_ADD", "register:40f0:8", ["const:6a12cc:8", "const:4:8"]]
- 006a12cc ["CALL", null, ["callee:00854db4:8"]]
- 006a12cc bytes e2c40694
- 006a12d8 ["INT_ADD", "register:40f0:8", ["const:6a12d8:8", "const:4:8"]]
- 006a12d8 ["CALL", null, ["callee:00805a44:8"]]
- 006a12d8 bytes 3b880594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a672b1b780769b265141d6b0eddb0f2a"></a>

### [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) → [`006a38f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md) FUN_006a38f8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 4件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) [`00849b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849b88.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`006a38f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md) [`0084c2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c2d0.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 2件 [`006a38f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 28.57% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a390c",
      "incomplete_value": true,
      "site": "006a3914",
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

- 旧版 [`006a18dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18dc) · [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18c0) · [`006a18e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18e8)
- 新版 [`006a3914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md#insn-006a3914) · [`006a38f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md#insn-006a38f8) · [`006a3920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a38f8.md#insn-006a3920)

~~~diff
- 006a18dc ["INT_ADD", "register:40f0:8", ["const:6a18dc:8", "const:4:8"]]
- 006a18dc ["CALL", null, ["local:b0:8"]]
+ 006a3914 ["INT_ADD", "register:40f0:8", ["const:6a3914:8", "const:4:8"]]
+ 006a3914 ["CALL", null, ["local:b0:8"]]
- 006a18dc bytes f9ffff97
+ 006a3914 bytes f9ffff97
- 006a18c0 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a18c0 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 006a38f8 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a38f8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 006a18c0 bytes 610200b4
+ 006a38f8 bytes 610200b4
- 006a18e8 ["INT_ADD", "register:40f0:8", ["const:6a18e8:8", "const:4:8"]]
- 006a18e8 ["CALL", null, ["local:b0:8"]]
+ 006a3920 ["INT_ADD", "register:40f0:8", ["const:6a3920:8", "const:4:8"]]
+ 006a3920 ["CALL", null, ["local:b0:8"]]
- 006a18e8 bytes f6ffff97
+ 006a3920 bytes f6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e950d7e2f72e22a479fa2eaf05f5786"></a>

### [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) → [`006a3948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3948.md) FUN_006a3948

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`006a3948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3948.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 2件 [`006a3948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3948.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 28.57% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1940"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "006a3978"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "006a1940"
      ],
      [
        "FALL_THROUGH",
        "006a3978"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "006a3978",
      "incomplete_value": true,
      "site": "006a397c",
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
      "definition_site": "006a1940",
      "incomplete_value": true,
      "site": "006a1944",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a1940",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a3984"
      ]
    ]
  ],
  "added": [
    [
      "006a3978",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a3984"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a1940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md#insn-006a1940) · [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md#insn-006a1910)
- 新版 [`006a3978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3948.md#insn-006a3978) · [`006a3948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3948.md#insn-006a3948)

~~~diff
- 006a1940 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 006a1940 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 006a1940 bytes 600000b4
+ 006a3978 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 006a3978 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 006a3978 bytes 600000b4
- 006a1910 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a1910 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 006a3948 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a3948 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 006a1910 bytes 610200b4
+ 006a3948 bytes 610200b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11458a8056f532a4041246a0b5b3907a"></a>

### [`006a1960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1960.md) → [`006a3998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3998.md) FUN_006a3998

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a39a4",
      "incomplete_value": false,
      "site": "006a39a8",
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
      "definition_site": "006a196c",
      "incomplete_value": false,
      "site": "006a1970",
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
      "006a39a4",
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
      "006a39a4",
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

- 旧版 [`006a1970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1960.md#insn-006a1970) · [`006a1968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1960.md#insn-006a1968) · [`006a196c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1960.md#insn-006a196c)
- 新版 [`006a39a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3998.md#insn-006a39a8) · [`006a39a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3998.md#insn-006a39a0) · [`006a39a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3998.md#insn-006a39a4)

~~~diff
- 006a1970 ["INT_ADD", "register:40f0:8", ["const:6a1970:8", "const:4:8"]]
- 006a1970 ["CALL", null, ["callee:0043dd18:8"]]
+ 006a39a8 ["INT_ADD", "register:40f0:8", ["const:6a39a8:8", "const:4:8"]]
+ 006a39a8 ["CALL", null, ["callee:0043dd18:8"]]
- 006a1970 bytes 5e68f697
+ 006a39a8 bytes dc68f697
- 006a1968 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006a39a0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006a1968 bytes a0e0ffd0
+ 006a39a0 bytes a0e0ffb0
- 006a196c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006a196c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006a196c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006a196c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006a39a4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006a39a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006a39a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006a39a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006a196c bytes 001c3f91
+ 006a39a4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55dfe4c50d067d0a6cb89566bfcc4770"></a>

### [`006a1974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1974.md) → [`006a39ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39ac.md) FUN_006a39ac

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 1件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a39b8",
      "incomplete_value": false,
      "site": "006a39bc",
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
      "definition_site": "006a1980",
      "incomplete_value": false,
      "site": "006a1984",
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
      "006a39b8",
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
      "006a39b8",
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

- 旧版 [`006a1984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1974.md#insn-006a1984) · [`006a197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1974.md#insn-006a197c) · [`006a1980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1974.md#insn-006a1980)
- 新版 [`006a39bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39ac.md#insn-006a39bc) · [`006a39b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39ac.md#insn-006a39b4) · [`006a39b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39ac.md#insn-006a39b8)

~~~diff
- 006a1984 ["INT_ADD", "register:40f0:8", ["const:6a1984:8", "const:4:8"]]
- 006a1984 ["CALL", null, ["callee:00444ed0:8"]]
+ 006a39bc ["INT_ADD", "register:40f0:8", ["const:6a39bc:8", "const:4:8"]]
+ 006a39bc ["CALL", null, ["callee:00444ed0:8"]]
- 006a1984 bytes c784f697
+ 006a39bc bytes 4585f697
- 006a197c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006a39b4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006a197c bytes a0e0ffd0
+ 006a39b4 bytes a0e0ffb0
- 006a1980 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006a1980 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006a1980 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006a1980 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006a39b8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006a39b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006a39b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006a39b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006a1980 bytes 001c3f91
+ 006a39b8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fef2fd6512fbfddb6c00b5727d8d0a7"></a>

### [`006a1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md) → [`006a39c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39c0.md) FUN_006a39c0

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006a4ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4ee0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 20.00% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a199c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md#insn-006a199c) · [`006a19a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md#insn-006a19a4) · [`006a19ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md#insn-006a19ac)
- 新版 [`006a39d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39c0.md#insn-006a39d4) · [`006a39dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39c0.md#insn-006a39dc) · [`006a39e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39c0.md#insn-006a39e4)

~~~diff
- 006a199c ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 006a199c ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 006a39d4 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 006a39d4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 006a199c bytes 730100b4
+ 006a39d4 bytes 730100b4
- 006a19a4 ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 006a19a4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 006a39dc ["INT_EQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 006a39dc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 006a19a4 bytes a8000034
+ 006a39dc bytes a8000034
- 006a19ac ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 006a19ac ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 006a39e4 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 006a39e4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 006a19ac bytes 600000b4
+ 006a39e4 bytes 600000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35167d39135aeef607f8e0d91d4d795b"></a>

### [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) → [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) FUN_006a3a0c

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) · 呼出先 6件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md)
- 新版 呼出元 3件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) [`006a3e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3e88.md) · 呼出先 6件 [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) [`006a3e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3e88.md) [`006a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a42f4.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.59% / 新版 90.59%

CFGの説明率　旧版 39.36% / 新版 35.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a19d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a19d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a19dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a19d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a19dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a19e0",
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
      "006a3a10",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006a3a14",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006a3a18",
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

- 旧版 [`006a19d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a19d8) · [`006a19dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a19dc) · [`006a19e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a19e0)

~~~diff
- 006a19d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a19d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a19d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006a19d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a19d8 bytes fd7b02a9
- 006a19dc ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006a19dc ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 006a19dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 006a19dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a19dc bytes fc6f03a9
- 006a19e0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006a19e0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006a19e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 006a19e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a19e0 bytes fa6704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec4a0deb2813ca0317e24384f2a3fc66"></a>

### [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) → [`006a3e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3e88.md) FUN_006a3e88

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) · 呼出先 4件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) · 呼出先 4件 [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.81% / 新版 84.81%

CFGの説明率　旧版 45.10% / 新版 46.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_condition` 2件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1fa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006a3fdc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006a1fa8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a1fa4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a1fa8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a42d4"
      ]
    ],
    [
      "unmatched:006a1fcc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00803af4"
      ]
    ]
  ],
  "added": [
    [
      "006a3fdc",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "006a3fe0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a42d4"
      ]
    ],
    [
      "006a4004",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00803af4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a1ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1ed8) · [`006a1fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1fa4) · [`006a1fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1fa8)
- 新版 [`006a3f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3e88.md#insn-006a3f10)

~~~diff
- 006a1ed8 ["INT_ADD", "register:40f0:8", ["const:6a1ed8:8", "const:4:8"]]
- 006a1ed8 ["CALL", null, ["callee:00805a44:8"]]
+ 006a3f10 ["INT_ADD", "register:40f0:8", ["const:6a3f10:8", "const:4:8"]]
+ 006a3f10 ["CALL", null, ["callee:00805a44:8"]]
- 006a1ed8 bytes 3b850594
+ 006a3f10 bytes cd860594
- 006a1fa4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006a1fa4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 006a1fa4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006a1fa4 bytes a8831ff8
- 006a1fa8 ["CBRANCH", null, ["local:b67:8", "register:101:1"]]
- 006a1fa8 bytes a0170054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba8da1b51efde792677791f575fa5eb6"></a>

### [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) → [`006a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a42f4.md) FUN_006a42f4

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) · 呼出先 6件 [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) [`006a29b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 2件 [`006a3a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a3a0c.md) [`006a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a42f4.md) · 呼出先 6件 [`006a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a42f4.md) [`006a49ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a49ec.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00805a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805a44.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.96% / 新版 82.96%

CFGの説明率　旧版 35.34% / 新版 36.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a23cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a26fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2700"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006a431c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006a2964"
      ]
    ],
    [
      "006a4344",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006a2964"
      ]
    ],
    [
      "006a43e8",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006a2964"
      ]
    ]
  ],
  "added": [
    [
      "006a431c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a499c"
      ]
    ],
    [
      "006a4344",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a499c"
      ]
    ],
    [
      "006a43e8",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "006a499c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a23cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a23cc) · [`006a23d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a23d0) · [`006a253c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a253c)

~~~diff
- 006a23cc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006a23cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4060:8"]]
- 006a23cc bytes ec0b00f9
- 006a23d0 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 006a23d0 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 006a23d0 bytes ea070054
- 006a253c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a253c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 006a253c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 006a253c ["COPY", "tmp:3:8", ["register:4048:8"]]
- 006a253c bytes 36c1999a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3426a43b5018899c524e67ded6df7013"></a>

### [`006a29b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md) → [`006a49ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a49ec.md) FUN_006a49ec

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`006a42f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a42f4.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 77.86% / 新版 77.86%

CFGの説明率　旧版 50.00% / 新版 37.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 4件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2adc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2ae0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2b50"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a29f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a4abc"
      ]
    ],
    [
      "unmatched:006a2adc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a2ae0",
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
      "006a4a28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a4abc"
      ]
    ],
    [
      "006a4b14",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "006a4b18",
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

- 旧版 [`006a29f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a29f0) · [`006a2adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a2adc) · [`006a2ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a2ae0)

~~~diff
- 006a29f0 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
- 006a29f0 bytes a0040054
- 006a2adc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006a2adc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:4"]]
- 006a2adc bytes ea1300b9
- 006a2ae0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 006a2ae0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 006a2ae0 bytes e90700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23d180341572cd8dbc684afb1fbb33b1"></a>

### [`006a2d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2d00.md) → [`006a4d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4d38.md) FUN_006a4d38

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md) · 呼出先 0件 
- 新版 呼出元 1件 [`006a4c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 96.67% / 新版 98.31%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-e128fdba2eab898717df4c5b2b66d2e3"></a>

### [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) → [`006a4ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4ee0.md) FUN_006a4ee0

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md) · 呼出先 6件 [`005c20dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20dc.md) [`006a1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006a4c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md) · 呼出先 6件 [`005c4308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c4308.md) [`006a39c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a3/006a39c0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 33.33% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2f38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006a4f70"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006a2f70"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a2f70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a4fb8"
      ]
    ]
  ],
  "added": [
    [
      "006a4fa8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a4fb8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a2f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md#insn-006a2f38) · [`006a2f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md#insn-006a2f70)
- 新版 [`006a4f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4ee0.md#insn-006a4f70)

~~~diff
- 006a2f38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:38:8"]]
- 006a2f38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 006a2f38 bytes 951e00f9
- 006a2f70 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 006a2f70 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 006a2f70 bytes 880000b4
+ 006a4f70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:38:8"]]
+ 006a4f70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
+ 006a4f70 bytes 951e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5f4fdae358916d85aa1a5433d24765e"></a>

### [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) → [`006a4fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md) FUN_006a4fc8

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 14件 [`0069f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md) [`006b7548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7548.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00847dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md) [`008491dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008491dc.md) · 呼出先 8件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 14件 [`006a106c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a106c.md) [`006b9580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9580.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084a4f4.md) [`0084b924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b924.md) · 呼出先 8件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 87.50% / 新版 82.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fa4) · [`006a2fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fb0) · [`006a2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fb8)
- 新版 [`006a4fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md#insn-006a4fdc) · [`006a4fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md#insn-006a4fe8) · [`006a4ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md#insn-006a4ff0)

~~~diff
- 006a2fa4 ["INT_ADD", "register:40f0:8", ["const:6a2fa4:8", "const:4:8"]]
- 006a2fa4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 006a4fdc ["INT_ADD", "register:40f0:8", ["const:6a4fdc:8", "const:4:8"]]
+ 006a4fdc ["CALL", null, ["callee:00c5cd30:8"]]
- 006a2fa4 bytes 1bd91694
+ 006a4fdc bytes 55df1694
- 006a2fb0 ["INT_ADD", "register:40f0:8", ["const:6a2fb0:8", "const:4:8"]]
- 006a2fb0 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 006a4fe8 ["INT_ADD", "register:40f0:8", ["const:6a4fe8:8", "const:4:8"]]
+ 006a4fe8 ["CALL", null, ["callee:00c5cfd0:8"]]
- 006a2fb0 bytes c0d91694
+ 006a4fe8 bytes fadf1694
- 006a2fb8 ["INT_ADD", "register:40f0:8", ["const:6a2fb8:8", "const:4:8"]]
- 006a2fb8 ["CALL", null, ["callee:00c5cd40:8"]]
+ 006a4ff0 ["INT_ADD", "register:40f0:8", ["const:6a4ff0:8", "const:4:8"]]
+ 006a4ff0 ["CALL", null, ["callee:00c5cd40:8"]]
- 006a2fb8 bytes 1ad91694
+ 006a4ff0 bytes 54df1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdd77861b740ccadf8e0dcca17083e96"></a>

### [`006a304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a304c.md) → [`006a5084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5084.md) FUN_006a5084

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 81.25% / 新版 86.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a3060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a304c.md#insn-006a3060) · [`006a308c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a304c.md#insn-006a308c)
- 新版 [`006a5098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5084.md#insn-006a5098) · [`006a50c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5084.md#insn-006a50c4)

~~~diff
- 006a3060 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 006a3060 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
+ 006a5098 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 006a5098 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 006a3060 bytes 740300b4
+ 006a5098 bytes 740300b4
- 006a308c ["COPY", "register:0:8", ["register:4040:8"]]
- 006a308c ["INT_ADD", "register:40f0:8", ["const:6a308c:8", "const:4:8"]]
- 006a308c ["CALLIND", null, ["register:0:8"]]
+ 006a50c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a50c4 ["INT_ADD", "register:40f0:8", ["const:6a50c4:8", "const:4:8"]]
+ 006a50c4 ["CALLIND", null, ["register:0:8"]]
- 006a308c bytes 00013fd6
+ 006a50c4 bytes 00013fd6
~~~


<a id="compare-3221343308c4d617ea3a211e7e58aa2b"></a>

### [`006a30e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a30e0.md) → [`006a5118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5118.md) FUN_006a5118

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006a513c",
      "incomplete_value": false,
      "site": "006a513c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006a3104",
      "incomplete_value": false,
      "site": "006a3104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:c30:8"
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
      "006a513c",
      "DATA",
      [
        "storage",
        "00c76c30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006a513c",
      "DATA",
      [
        "storage",
        "00c7a550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a30f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a30e0.md#insn-006a30f4) · [`006a30fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a30e0.md#insn-006a30fc) · [`006a3100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a30e0.md#insn-006a3100)
- 新版 [`006a512c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5118.md#insn-006a512c) · [`006a5134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5118.md#insn-006a5134) · [`006a5138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5118.md#insn-006a5138)

~~~diff
- 006a30f4 ["INT_ADD", "register:40f0:8", ["const:6a30f4:8", "const:4:8"]]
- 006a30f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006a512c ["INT_ADD", "register:40f0:8", ["const:6a512c:8", "const:4:8"]]
+ 006a512c ["CALL", null, ["callee:00c5cae0:8"]]
- 006a30f4 bytes 33d81694
+ 006a512c bytes 6dde1694
- 006a30fc ["COPY", "register:4040:8", ["const:c76000:8"]]
+ 006a5134 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006a30fc bytes 882e00f0
+ 006a5134 bytes a82e00b0
- 006a3100 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 006a3100 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006a3100 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006a3100 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006a5138 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 006a5138 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006a5138 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006a5138 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006a3100 bytes 08c13091
+ 006a5138 bytes 08411591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-289e799a5d8ed41069b9ee3ff9b427b7"></a>

### [`006a3114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3114.md) → [`006a514c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a514c.md) FUN_006a514c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006a5158",
      "incomplete_value": false,
      "site": "006a5158",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006a3120",
      "incomplete_value": false,
      "site": "006a3120",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:c30:8"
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
      "006a5158",
      "DATA",
      [
        "storage",
        "00c76c30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006a5158",
      "DATA",
      [
        "storage",
        "00c7a550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a3118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3114.md#insn-006a3118) · [`006a311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3114.md#insn-006a311c)
- 新版 [`006a5150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a514c.md#insn-006a5150) · [`006a5154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a514c.md#insn-006a5154)

~~~diff
- 006a3118 ["COPY", "register:4048:8", ["const:c76000:8"]]
+ 006a5150 ["COPY", "register:4048:8", ["const:c7a000:8"]]
- 006a3118 bytes 892e00f0
+ 006a5150 bytes a92e00b0
- 006a311c ["COPY", "tmp:0:8", ["const:c30:8"]]
- 006a311c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006a311c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006a311c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 006a5154 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 006a5154 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 006a5154 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 006a5154 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006a311c bytes 29c13091
+ 006a5154 bytes 29411591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-373f9d8e07cdf649958930289531a4dc"></a>

### [`006a3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md) → [`006a519c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a519c.md) FUN_006a519c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`0069f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md) [`006b7548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7548.md) [`008551e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/008551e8.md) [`00855454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855454.md) [`0088b4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md) · 呼出先 6件 [`006a3c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3c90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) [`00c59440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59440.md)
- 新版 呼出元 6件 [`006a106c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a106c.md) [`006b9580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9580.md) [`00857940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857940.md) [`00857bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857bac.md) [`0088dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcc0.md) · 呼出先 6件 [`006a5cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5cc8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd50.md) [`00c5cd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 66.67% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3168"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3168"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a316c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a3168",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a316c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a3170",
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
      "006a51a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "006a51a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "006a51a8",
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

- 旧版 [`006a3168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md#insn-006a3168) · [`006a316c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md#insn-006a316c) · [`006a3170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md#insn-006a3170)

~~~diff
- 006a3168 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a3168 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a3168 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006a3168 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a3168 bytes fd7b02a9
- 006a316c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 006a316c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 006a316c bytes f71b00f9
- 006a3170 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 006a3170 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 006a3170 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 006a3170 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a3170 bytes f65704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c54ebc0dd750f5825031a195fee9855a"></a>

### [`006a35f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md) → [`006a562c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a562c.md) FUN_006a562c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) · 呼出先 2件 [`006a0408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`006a52a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a52a0.md) · 呼出先 2件 [`006a2440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a2440.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.77% / 新版 87.77%

CFGの説明率　旧版 48.89% / 新版 48.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 4件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a369c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a38a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006a56d4"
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
      "unmatched:006a369c",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a36ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a5740"
      ]
    ],
    [
      "unmatched:006a374c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a56dc"
      ]
    ]
  ],
  "added": [
    [
      "006a56d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ],
    [
      "006a5724",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a5740"
      ]
    ],
    [
      "006a5784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a56dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a369c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a369c) · [`006a36ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a36ec) · [`006a374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a374c)

~~~diff
- 006a369c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 006a369c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006a369c bytes e013803d
- 006a36ec ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 006a36ec ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 006a36ec bytes ea000054
- 006a374c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a374c ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 006a374c bytes c1faff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c59a3c242fda74774ba7cf6aeb659ac"></a>

### [`006a39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md) → [`006a5a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5a28.md) FUN_006a5a28

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006a03f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`006a52a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a52a0.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006a242c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a2/006a242c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.61% / 新版 88.61%

CFGの説明率　旧版 58.49% / 新版 60.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3aac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3aac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3ab4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a3a44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a5c70"
      ]
    ],
    [
      "unmatched:006a3aac",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a3ab4",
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
      "006a5a7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a5c70"
      ]
    ],
    [
      "006a5ae4",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "006a5aec",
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

- 旧版 [`006a3a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3a44) · [`006a3aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3aac) · [`006a3ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3ab4)

~~~diff
- 006a3a44 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006a3a44 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 006a3a44 ["CBRANCH", null, ["local:b34:8", "tmp:1:1"]]
- 006a3a44 bytes a80f0054
- 006a3aac ["COPY", "tmp:0:8", ["register:4000:8"]]
- 006a3aac ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 006a3aac ["COPY", "tmp:2:8", ["register:8:8"]]
- 006a3aac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a3aac bytes e05b00a9
- 006a3ab4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 006a3ab4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 006a3ab4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 006a3ab4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a3ab4 bytes f62301a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5f5dd512d753bdef1337b130b15dea4"></a>

### [`006a3d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d9c.md) → [`006a5dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5dd4.md) FUN_006a5dd4

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3dc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3dc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006a5df8"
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
      "unmatched:006a3dc0",
      "DATA",
      [
        "storage",
        "00c76cb0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:006a3dc4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a3dc8",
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
      "006a5df8",
      "DATA",
      [
        "storage",
        "00c7a5d0",
        null,
        "undefined *"
      ]
    ],
    [
      "006a5dfc",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006a5e00",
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

- 旧版 [`006a3db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d9c.md#insn-006a3db0) · [`006a3dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d9c.md#insn-006a3dc0) · [`006a3dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d9c.md#insn-006a3dcc)
- 新版 [`006a5de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5dd4.md#insn-006a5de8)

~~~diff
- 006a3db0 ["INT_ADD", "register:40f0:8", ["const:6a3db0:8", "const:4:8"]]
- 006a3db0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006a5de8 ["INT_ADD", "register:40f0:8", ["const:6a5de8:8", "const:4:8"]]
+ 006a5de8 ["CALL", null, ["callee:00c5cae0:8"]]
- 006a3db0 bytes 04d51694
+ 006a5de8 bytes 3edb1694
- 006a3dc0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006a3dc0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 006a3dc0 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 006a3dc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a3dc0 bytes 082400a9
- 006a3dcc ["COPY", "register:0:8", ["register:40f0:8"]]
- 006a3dcc ["RETURN", null, ["register:0:8"]]
- 006a3dcc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62f0dbb0515d0315ddad0c447233737b"></a>

### [`006a3dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3dd0.md) → [`006a5e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5e08.md) FUN_006a5e08

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006a5e14",
      "incomplete_value": false,
      "site": "006a5e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006a3ddc",
      "incomplete_value": false,
      "site": "006a3ddc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "006a5e14",
      "DATA",
      [
        "storage",
        "00c76cb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006a5e14",
      "DATA",
      [
        "storage",
        "00c7a5d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a3dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3dd0.md#insn-006a3dd4) · [`006a3dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3dd0.md#insn-006a3dd8)
- 新版 [`006a5e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5e08.md#insn-006a5e0c) · [`006a5e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5e08.md#insn-006a5e10)

~~~diff
- 006a3dd4 ["COPY", "register:4048:8", ["const:c76000:8"]]
+ 006a5e0c ["COPY", "register:4048:8", ["const:c7a000:8"]]
- 006a3dd4 bytes 892e00f0
+ 006a5e0c bytes a92e00b0
- 006a3dd8 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 006a3dd8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006a3dd8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006a3dd8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 006a5e10 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 006a5e10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 006a5e10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 006a5e10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006a3dd8 bytes 29c13291
+ 006a5e10 bytes 29411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e6ce25a4428144d531a780f1fabe7aa"></a>

### [`006a3e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3e1c.md) → [`006a5e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5e54.md) _INIT_102

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 80.79% / 新版 80.79%

CFGの説明率　旧版 59.46% / 新版 59.46%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3e4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3e74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a3e98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a3e4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a3e58",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:006a3e74",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006a5e84",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "006a5e90",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "006a5eac",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a3e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3e1c.md#insn-006a3e4c) · [`006a3e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3e1c.md#insn-006a3e74) · [`006a3e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3e1c.md#insn-006a3e98)

~~~diff
- 006a3e4c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 006a3e4c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 006a3e4c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006a3e4c bytes a9831ff8
- 006a3e74 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 006a3e74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006a3e74 bytes e013813c
- 006a3e98 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 006a3e98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006a3e98 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ae30a92df32b74988e8614197fb49ba"></a>

### [`006a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md) → [`006a6214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6214.md) FUN_006a6214

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004887a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048a9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.28% / 新版 71.28%

CFGの説明率　旧版 32.77% / 新版 30.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 4件, `store_destination` 1件, `store_value` 3件, `unresolved_branch_alignment` 28件, `unresolved_call_alignment` 13件, `unresolved_store_alignment` 38件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a422c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a4260"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a4264"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a422c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:006a422c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a4254",
      "READ",
      [
        "storage",
        "002a8f5d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "006a6264",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "006a6264",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "006a628c",
      "READ",
      [
        "storage",
        "002a9bbc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md#insn-006a422c) · [`006a4260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md#insn-006a4260) · [`006a4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md#insn-006a4264)

~~~diff
- 006a422c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:68:8"]]
- 006a422c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006a422c bytes e83700f9
- 006a4260 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:60:8"]]
- 006a4260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 006a4260 bytes e03300f9
- 006a4264 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 006a4264 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006a4264 bytes 0000803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3405860f26d339ace4ec50e8f1bf1b58"></a>

### [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) → [`006a6d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6d4c.md) FUN_006a6d4c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.11% / 新版 82.11%

CFGの説明率　旧版 49.48% / 新版 48.98%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a4d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a4d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a4d3c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a4d2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a4d3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a4d48",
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
      "006a6d64",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006a6d74",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "006a6d80",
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

- 旧版 [`006a4d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d2c) · [`006a4d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d3c) · [`006a4d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d48)

~~~diff
- 006a4d2c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006a4d2c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006a4d2c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 006a4d2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a4d2c bytes f44f08a9
- 006a4d3c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 006a4d3c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 006a4d3c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006a4d3c bytes a0031ff8
- 006a4d48 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006a4d48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4010:4"]]
- 006a4d48 bytes e21300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b881d024de1b16231cc4b3a48e46a319"></a>

### [`006a52e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md) → [`006a7318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7318.md) FUN_006a7318

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00910784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00910/00910784.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 61.20% / 新版 61.20%

CFGの説明率　旧版 34.48% / 新版 35.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a52e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a52e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a52e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a52e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a52e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a52e8",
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
      "006a7318",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006a731c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006a7320",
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

- 旧版 [`006a52e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a52e0) · [`006a52e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a52e4) · [`006a52e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a52e8)

~~~diff
- 006a52e0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a52e0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a52e0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 006a52e0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006a52e0 bytes fd7bbaa9
- 006a52e4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006a52e4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 006a52e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 006a52e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a52e4 bytes fc6f01a9
- 006a52e8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006a52e8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006a52e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006a52e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a52e8 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4bb670102fda5259caea186cf6fc226"></a>

### [`006a57d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md) → [`006a7808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7808.md) FUN_006a7808

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 3件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`00910784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00910/00910784.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 71.43% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "006a58b8",
      "incomplete_value": true,
      "site": "006a58c0",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006a58c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md#insn-006a58c0) · [`006a5814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md#insn-006a5814) · [`006a5830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md#insn-006a5830)
- 新版 [`006a78f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7808.md#insn-006a78f8) · [`006a784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7808.md#insn-006a784c) · [`006a7868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7808.md#insn-006a7868)

~~~diff
- 006a58c0 ["INT_ADD", "register:40f0:8", ["const:6a58c0:8", "const:4:8"]]
- 006a58c0 ["CALL", null, ["callee:0043e144:8"]]
+ 006a78f8 ["INT_ADD", "register:40f0:8", ["const:6a78f8:8", "const:4:8"]]
+ 006a78f8 ["CALL", null, ["callee:0043e144:8"]]
- 006a58c0 bytes 9559f697
+ 006a78f8 bytes 135af697
- 006a5814 ["BRANCH", null, ["local:b19:8"]]
+ 006a784c ["BRANCH", null, ["local:b21:8"]]
- 006a5814 bytes 30000014
+ 006a784c bytes 30000014
- 006a5830 ["BRANCH", null, ["local:b15:8"]]
+ 006a7868 ["BRANCH", null, ["local:b16:8"]]
- 006a5830 bytes 0c000014
+ 006a7868 bytes 0c000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b451b0325f22dbc60b91b742dc202ba2"></a>

### [`006a5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md) → [`006a7b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7b50.md) FUN_006a7b50

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 15件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 15件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.86% / 新版 82.86%

CFGの説明率　旧版 38.10% / 新版 39.02%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a5b44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a5b4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a5b68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a5b44",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f0]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a5b4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a5b50",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ],
  "added": [
    [
      "006a7b7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f0]",
        null,
        null
      ]
    ],
    [
      "006a7b84",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "006a7b88",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a5b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md#insn-006a5b44) · [`006a5b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md#insn-006a5b4c) · [`006a5b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md#insn-006a5b50)

~~~diff
- 006a5b44 ["COPY", "tmp:0:8", ["register:8:8"]]
- 006a5b44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006a5b44 bytes e80300f9
- 006a5b4c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006a5b4c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 006a5b4c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006a5b4c bytes a8031ff8
- 006a5b50 ["INT_ADD", "register:40f0:8", ["const:6a5b50:8", "const:4:8"]]
- 006a5b50 ["CALL", null, ["callee:0048a3c0:8"]]
- 006a5b50 bytes 9089f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-443354a888182e47c78f7e870dcbd0f2"></a>

### [`006a5f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5f44.md) → [`006a7f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7f7c.md) FUN_006a7f7c

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) [`0091bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091bee0.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) [`0091e5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091e/0091e5e4.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.50% / 新版 86.50%

CFGの説明率　旧版 65.54% / 新版 63.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 2件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a61ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a61b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6374"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a5fc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a7fe8"
      ]
    ],
    [
      "unmatched:006a6024",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a8068"
      ]
    ],
    [
      "006a8000",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a80ac"
      ]
    ]
  ],
  "added": [
    [
      "006a8000",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a7fe8"
      ]
    ],
    [
      "006a805c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a8068"
      ]
    ],
    [
      "006a809c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006a80ac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a5fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5f44.md#insn-006a5fc8) · [`006a5fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5f44.md#insn-006a5fec) · [`006a6024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5f44.md#insn-006a6024)
- 新版 [`006a8024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7f7c.md#insn-006a8024)

~~~diff
- 006a5fc8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 006a5fc8 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 006a5fc8 bytes 48ffffb5
- 006a5fec ["INT_ADD", "register:40f0:8", ["const:6a5fec:8", "const:4:8"]]
- 006a5fec ["CALL", null, ["callee:00c5cae0:8"]]
+ 006a8024 ["INT_ADD", "register:40f0:8", ["const:6a8024:8", "const:4:8"]]
+ 006a8024 ["CALL", null, ["callee:00c5cae0:8"]]
- 006a5fec bytes 75cc1694
+ 006a8024 bytes afd21694
- 006a6024 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 006a6024 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 006a6024 bytes 690000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c854620b692cc2e4dd54e82523faa7b"></a>

### [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) → [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md) FUN_006a8528

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 5件 [`006a41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md) [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`006a61e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a61e4.md) [`006a6d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6d4c.md) [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d16c.md) · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a855c",
      "incomplete_value": true,
      "site": "006a8560",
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
            "const:30:8"
          ]
        ]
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
      "definition_site": "006a8558",
      "incomplete_value": true,
      "site": "006a8560",
      "value": [
        "LOAD",
        "8",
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
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a6528) · [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a64f0) · [`006a6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a6510)
- 新版 [`006a8560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md#insn-006a8560) · [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md#insn-006a8528) · [`006a8548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md#insn-006a8548)

~~~diff
- 006a6528 ["INT_ADD", "register:40f0:8", ["const:6a6528:8", "const:4:8"]]
- 006a6528 ["CALL", null, ["callee:005c3dc8:8"]]
+ 006a8560 ["INT_ADD", "register:40f0:8", ["const:6a8560:8", "const:4:8"]]
+ 006a8560 ["CALL", null, ["callee:005c3dc8:8"]]
- 006a6528 bytes 9d6dfc97
+ 006a8560 bytes 1a6efc97
- 006a64f0 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a64f0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 006a8528 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a8528 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 006a64f0 bytes 610200b4
+ 006a8528 bytes 610200b4
- 006a6510 ["INT_ADD", "register:40f0:8", ["const:6a6510:8", "const:4:8"]]
- 006a6510 ["CALL", null, ["local:b0:8"]]
+ 006a8548 ["INT_ADD", "register:40f0:8", ["const:6a8548:8", "const:4:8"]]
+ 006a8548 ["CALL", null, ["local:b0:8"]]
- 006a6510 bytes f8ffff97
+ 006a8548 bytes f8ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43ef93073cb5f7a3ae5ebcaf59218e2a"></a>

### [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) → [`006a8578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md) FUN_006a8578

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 4件 [`006a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md) [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md) · 呼出先 2件 [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`006a6214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6214.md) [`006a8578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d16c.md) · 呼出先 2件 [`006a8578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 40.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a6540) · [`006a655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a655c) · [`006a6568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a6568)
- 新版 [`006a8578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md#insn-006a8578) · [`006a8594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md#insn-006a8594) · [`006a85a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md#insn-006a85a0)

~~~diff
- 006a6540 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a6540 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 006a8578 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a8578 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 006a6540 bytes 610200b4
+ 006a8578 bytes 610200b4
- 006a655c ["INT_ADD", "register:40f0:8", ["const:6a655c:8", "const:4:8"]]
- 006a655c ["CALL", null, ["local:b0:8"]]
+ 006a8594 ["INT_ADD", "register:40f0:8", ["const:6a8594:8", "const:4:8"]]
+ 006a8594 ["CALL", null, ["local:b0:8"]]
- 006a655c bytes f9ffff97
+ 006a8594 bytes f9ffff97
- 006a6568 ["INT_ADD", "register:40f0:8", ["const:6a6568:8", "const:4:8"]]
- 006a6568 ["CALL", null, ["local:b0:8"]]
+ 006a85a0 ["INT_ADD", "register:40f0:8", ["const:6a85a0:8", "const:4:8"]]
+ 006a85a0 ["CALL", null, ["local:b0:8"]]
- 006a6568 bytes f6ffff97
+ 006a85a0 bytes f6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b425072fae9127e4b6bca38fbd626cb7"></a>

### [`006a6590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6590.md) → [`006a85c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85c8.md) FUN_006a85c8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`006a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`006a6214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6214.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a85d4",
      "incomplete_value": false,
      "site": "006a85d8",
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
      "definition_site": "006a659c",
      "incomplete_value": false,
      "site": "006a65a0",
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
      "006a85d4",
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
      "006a85d4",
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

- 旧版 [`006a65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6590.md#insn-006a65a0) · [`006a6598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6590.md#insn-006a6598) · [`006a659c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6590.md#insn-006a659c)
- 新版 [`006a85d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85c8.md#insn-006a85d8) · [`006a85d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85c8.md#insn-006a85d0) · [`006a85d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85c8.md#insn-006a85d4)

~~~diff
- 006a65a0 ["INT_ADD", "register:40f0:8", ["const:6a65a0:8", "const:4:8"]]
- 006a65a0 ["CALL", null, ["callee:0043dd18:8"]]
+ 006a85d8 ["INT_ADD", "register:40f0:8", ["const:6a85d8:8", "const:4:8"]]
+ 006a85d8 ["CALL", null, ["callee:0043dd18:8"]]
- 006a65a0 bytes 5255f697
+ 006a85d8 bytes d055f697
- 006a6598 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006a85d0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006a6598 bytes 80e0ffb0
+ 006a85d0 bytes 80e0ff90
- 006a659c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006a659c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006a659c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006a659c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006a85d4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006a85d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006a85d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006a85d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006a659c bytes 001c3f91
+ 006a85d4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06214629e927749f00dcf62c3df86c07"></a>

### [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) → [`006a85dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md) FUN_006a85dc

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 3件 [`006a5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md) [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 3件 [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`006a7b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7b50.md) [`006a85dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 3件 [`006a85dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md) [`006a862c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006a8610",
      "incomplete_value": true,
      "site": "006a8614",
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
            "const:28:8"
          ]
        ]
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
      "definition_site": "006a860c",
      "incomplete_value": true,
      "site": "006a8614",
      "value": [
        "LOAD",
        "8",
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
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006a65dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65dc) · [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65a4) · [`006a65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65c4)
- 新版 [`006a8614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md#insn-006a8614) · [`006a85dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md#insn-006a85dc) · [`006a85fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md#insn-006a85fc)

~~~diff
- 006a65dc ["INT_ADD", "register:40f0:8", ["const:6a65dc:8", "const:4:8"]]
- 006a65dc ["CALL", null, ["callee:006a862c:8"]]
+ 006a8614 ["INT_ADD", "register:40f0:8", ["const:6a8614:8", "const:4:8"]]
+ 006a8614 ["CALL", null, ["callee:006a862c:8"]]
- 006a65dc bytes 06000094
+ 006a8614 bytes 06000094
- 006a65a4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006a65a4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 006a85dc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006a85dc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 006a65a4 bytes 610200b4
+ 006a85dc bytes 610200b4
- 006a65c4 ["INT_ADD", "register:40f0:8", ["const:6a65c4:8", "const:4:8"]]
- 006a65c4 ["CALL", null, ["local:b0:8"]]
+ 006a85fc ["INT_ADD", "register:40f0:8", ["const:6a85fc:8", "const:4:8"]]
+ 006a85fc ["CALL", null, ["local:b0:8"]]
- 006a65c4 bytes f8ffff97
+ 006a85fc bytes f8ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a35f8e10b04865324c3945e40a053c3"></a>

### [`006a6644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6644.md) → [`006a867c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a867c.md) _INIT_103

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.80% / 新版 67.80%

CFGの説明率　旧版 41.67% / 新版 44.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 20件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a664c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a6648",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a664c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a6650",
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
      "006a8680",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "006a8684",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006a8688",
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

- 旧版 [`006a6648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6644.md#insn-006a6648) · [`006a664c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6644.md#insn-006a664c) · [`006a6650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6644.md#insn-006a6650)

~~~diff
- 006a6648 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006a6648 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006a6648 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 006a6648 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a6648 bytes fd7b0fa9
- 006a664c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006a664c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 006a664c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 006a664c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a664c bytes fc5710a9
- 006a6650 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006a6650 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006a6650 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 006a6650 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a6650 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7849f219d6b55748cf9757d3154fdfc"></a>

### [`006a6e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6e6c.md) → [`006a8ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8ea4.md) FUN_006a8ea4

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006af7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af7b4.md) [`006afa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afa84.md) [`006afed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md) · 呼出先 18件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`006ae340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae340.md)
- 新版 呼出元 3件 [`006b17ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b17ec.md) [`006b1abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1abc.md) [`006b1f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1f0c.md) · 呼出先 18件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`005cf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf71c.md) [`006b0378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0378.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.58% / 新版 77.58%

CFGの説明率　旧版 64.58% / 新版 67.39%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_value` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6e7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6e7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a6e94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a6e7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a6e94",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a6e98",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "006a8eb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006a8ecc",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "006a8ed0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a6e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6e6c.md#insn-006a6e7c) · [`006a6e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6e6c.md#insn-006a6e94) · [`006a6e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6e6c.md#insn-006a6e98)

~~~diff
- 006a6e7c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006a6e7c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006a6e7c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:150:8"]]
- 006a6e7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006a6e7c bytes f44f15a9
- 006a6e94 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006a6e94 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 006a6e94 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006a6e94 bytes a8831ff8
- 006a6e98 ["INT_ADD", "register:40f0:8", ["const:6a6e98:8", "const:4:8"]]
- 006a6e98 ["CALL", null, ["callee:00854db4:8"]]
- 006a6e98 bytes efad0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-451b642a52ea707ebd1fd5a58b96e925"></a>

### [`006a78d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a78d8.md) → [`006a9910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a9/006a9910.md) FUN_006a9910

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 46件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md)
- 新版 呼出元 1件 [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) · 呼出先 46件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440dc8.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 42.92% / 新版 42.92%

CFGの説明率　旧版 19.92% / 新版 19.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 24件, `store_condition` 5件, `store_value` 2件, `unresolved_branch_alignment` 94件, `unresolved_call_alignment` 146件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 131件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a7934"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a7a2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006a7a94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006a7934",
      "WRITE",
      [
        "storage",
        "Stack[-0x2c0]",
        null,
        null
      ]
    ],
    [
      "unmatched:006a7940",
      "DATA",
      [
        "storage",
        "003b5258",
        null,
        "byte[67]"
      ]
    ],
    [
      "unmatched:006a7974",
      "DATA",
      [
        "storage",
        "003b6038",
        null,
        "uleb128"
      ]
    ]
  ],
  "added": [
    [
      "006a996c",
      "WRITE",
      [
        "storage",
        "Stack[-0x2c0]",
        null,
        null
      ]
    ],
    [
      "006a9978",
      "DATA",
      [
        "storage",
        "003df8e0",
        null,
        "qword"
      ]
    ],
    [
      "006a99ac",
      "DATA",
      [
        "storage",
        "003e06d0",
        null,
        "dword"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006a7934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a78d8.md#insn-006a7934) · [`006a7a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a78d8.md#insn-006a7a2c) · [`006a7a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a78d8.md#insn-006a7a94)

~~~diff
- 006a7934 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006a7934 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 006a7934 bytes f40b00f9
- 006a7a2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 006a7a2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 006a7a2c bytes 601201b9
- 006a7a94 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a0:8"]]
- 006a7a94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 006a7a94 bytes e0a200b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea2f52757655c012067940acf7b9817d"></a>

### [`006aa038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aa038.md) → [`006ac070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ac/006ac070.md) FUN_006ac070

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) · 呼出先 18件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md)
- 新版 呼出元 1件 [`0099b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0099b/0099b4e8.md) · 呼出先 18件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ada4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 76.26% / 新版 76.26%

CFGの説明率　旧版 4.40% / 新版 4.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 62件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 55件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006aa688"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006aa6ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006aa6d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006aa0b4",
      "DATA",
      [
        "storage",
        "003339e8",
        null,
        "fde_table_entry"
      ]
    ],
    [
      "unmatched:006aa0bc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "unmatched:006aa0c0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0046ef64"
      ]
    ]
  ],
  "added": [
    [
      "006ac0ec",
      "DATA",
      [
        "storage",
        "0035def8",
        null,
        "dword"
      ]
    ],
    [
      "006ac0f4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "006ac0f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0046ef64"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006aa0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aa038.md#insn-006aa0bc) · [`006aa0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aa038.md#insn-006aa0c0) · [`006aa0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aa038.md#insn-006aa0c8)

~~~diff
- 006aa0bc ["INT_ADD", "register:40f0:8", ["const:6aa0bc:8", "const:4:8"]]
- 006aa0bc ["CALL", null, ["callee:00854db4:8"]]
- 006aa0bc bytes 66a10694
- 006aa0c0 ["INT_ADD", "register:40f0:8", ["const:6aa0c0:8", "const:4:8"]]
- 006aa0c0 ["CALL", null, ["callee:0046ef64:8"]]
- 006aa0c0 bytes 1d0bf797
- 006aa0c8 ["INT_ADD", "register:40f0:8", ["const:6aa0c8:8", "const:4:8"]]
- 006aa0c8 ["CALL", null, ["callee:00854db4:8"]]
- 006aa0c8 bytes 63a10694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01ae9662b29e5d99194e0fb7a3d7338f"></a>

### [`006aaf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aaf6c.md) → [`006acfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ac/006acfa4.md) FUN_006acfa4

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) · 呼出先 11件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 1件 [`006aed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aed68.md) · 呼出先 11件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 26.45% / 新版 26.45%

CFGの説明率　旧版 13.64% / 新版 14.02%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 28件, `unresolved_store_alignment` 66件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab008"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab00c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab01c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006acfcc",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "006acfd8",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "006acfe0",
      "PARAM",
      [
        "storage",
        "00c724f0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "006acfcc",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "006acfd8",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "006acfe0",
      "PARAM",
      [
        "storage",
        "00c75e10",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ab008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aaf6c.md#insn-006ab008) · [`006ab00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aaf6c.md#insn-006ab00c) · [`006ab01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006aa/006aaf6c.md#insn-006ab01c)

~~~diff
- 006ab008 ["COPY", "tmp:0:4", ["const:0:4"]]
- 006ab008 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 006ab008 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:23:8"]]
- 006ab008 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 006ab008 bytes ff8f0039
- 006ab00c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 006ab00c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:18:8"]]
- 006ab00c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 006ab00c bytes e8630039
- 006ab01c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 006ab01c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 006ab01c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 006ab01c bytes e9130278
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b34a772ab855c37491bc31c0568348e"></a>

### [`006ab560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md) → [`006ad598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ad/006ad598.md) FUN_006ad598

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`006aed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aed68.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 86.01% / 新版 86.01%

CFGの説明率　旧版 67.35% / 新版 62.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab58c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab5b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab5c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006ab58c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006ad5e0"
      ]
    ],
    [
      "unmatched:006ab5b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006ad614"
      ]
    ],
    [
      "unmatched:006ab5bc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ]
  ],
  "added": [
    [
      "006ad5c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006ad5e0"
      ]
    ],
    [
      "006ad5e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006ad614"
      ]
    ],
    [
      "006ad5f4",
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

- 旧版 [`006ab58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab58c) · [`006ab5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab5b0) · [`006ab5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab5bc)

~~~diff
- 006ab58c ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 006ab58c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 006ab58c bytes e00000b5
- 006ab5b0 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 006ab5b0 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 006ab5b0 bytes 740100b4
- 006ab5bc ["INT_ADD", "register:40f0:8", ["const:6ab5bc:8", "const:4:8"]]
- 006ab5bc ["CALL", null, ["callee:00c58950:8"]]
- 006ab5bc bytes 99a61694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c76dcc789fb96c997dcf8f845c7dc8f4"></a>

### [`006ab79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab79c.md) → [`006ad7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ad/006ad7d4.md) FUN_006ad7d4

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) · 呼出先 32件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eae0.md) [`0046eae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eae8.md) [`0046eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eaf0.md)
- 新版 呼出元 1件 [`006aed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aed68.md) · 呼出先 32件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00470d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d10.md) [`00470d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d18.md) [`00470d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d20.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.31% / 新版 71.31%

CFGの説明率　旧版 19.46% / 新版 19.70%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 35件, `call_target` 5件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 20件, `unresolved_call_alignment` 39件, `unresolved_store_alignment` 66件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006ad91c",
      "incomplete_value": true,
      "site": "006ad934",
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ab8e4",
      "incomplete_value": true,
      "site": "006ab8fc",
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
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:4e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab964"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ab968"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006ab7dc",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:006ab80c",
      "READ",
      [
        "storage",
        "00c9bfd0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:006ab80c",
      "PARAM",
      [
        "storage",
        "00ca6318",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "006ad814",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "006ad844",
      "READ",
      [
        "storage",
        "00c9fcf0",
        null,
        "pointer"
      ]
    ],
    [
      "006ad844",
      "PARAM",
      [
        "storage",
        "00caa058",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ab964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab79c.md#insn-006ab964) · [`006ab968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab79c.md#insn-006ab968) · [`006aba6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab79c.md#insn-006aba6c)

~~~diff
- 006ab964 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006ab964 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006ab964 bytes 8003803d
- 006ab968 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006ab968 ["INT_ADD", "tmp:1:8", ["register:40e0:8", "const:d:8"]]
- 006ab968 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006ab968 bytes 88d300f8
- 006aba6c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 006aba6c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffff98:8"]]
- 006aba6c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 006aba6c bytes aa831938
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cf6ab287a72f412103d17af23d441ba"></a>

### [`006acc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acc84.md) → [`006aecbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aecbc.md) FUN_006aecbc

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) · 呼出先 5件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`006c11e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c11e8.md) [`006c1340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c1340.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 1件 [`0098995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00989/0098995c.md) · 呼出先 5件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`006c3208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c3208.md) [`006c3360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c3360.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.70% / 新版 90.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "006aecd8",
      "incomplete_value": true,
      "site": "006aecd8",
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
      "definition_site": "006acca0",
      "incomplete_value": true,
      "site": "006acca0",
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
      "definition_site": "006aece0",
      "incomplete_value": false,
      "site": "006aecf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006acca8",
      "incomplete_value": false,
      "site": "006accbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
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
      "definition_site": "006aece8",
      "incomplete_value": false,
      "site": "006aecf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006accb0",
      "incomplete_value": false,
      "site": "006accbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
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
      "006aecd4",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "006aece0",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "006aece8",
      "PARAM",
      [
        "storage",
        "00c724f0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "006aecd4",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "006aece0",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "006aece8",
      "PARAM",
      [
        "storage",
        "00c75e10",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006accbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acc84.md#insn-006accbc) · [`006acc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acc84.md#insn-006acc94) · [`006acc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acc84.md#insn-006acc9c)
- 新版 [`006aecf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aecbc.md#insn-006aecf4) · [`006aeccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aecbc.md#insn-006aeccc) · [`006aecd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aecbc.md#insn-006aecd4)

~~~diff
- 006accbc ["INT_ADD", "register:40f0:8", ["const:6accbc:8", "const:4:8"]]
- 006accbc ["CALL", null, ["callee:00c5d260:8"]]
+ 006aecf4 ["INT_ADD", "register:40f0:8", ["const:6aecf4:8", "const:4:8"]]
+ 006aecf4 ["CALL", null, ["callee:00c5d260:8"]]
- 006accbc bytes 21b31694
+ 006aecf4 bytes 5bb91694
- 006acc94 ["COPY", "register:4040:8", ["const:ca5000:8"]]
+ 006aeccc ["COPY", "register:4040:8", ["const:ca9000:8"]]
- 006acc94 bytes c82f00b0
+ 006aeccc bytes c82f00f0
- 006acc9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
- 006acc9c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 006aecd4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9f8:8"]]
+ 006aecd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 006acc9c bytes 085d46f9
+ 006aecd4 bytes 08fd44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b8cb5e6e55b1879acc5c0a63bbbcb88"></a>

### [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) → [`006aed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aed68.md) FUN_006aed68

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 11件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005cd104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd104.md) [`006a76fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md)
- 新版 呼出元 1件 [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) · 呼出先 11件 [`0047132c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047132c.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`005cf330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf330.md) [`006a9734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a9/006a9734.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 91.45% / 新版 91.45%

CFGの説明率　旧版 73.81% / 新版 73.81%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_condition` 3件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006aee38",
      "incomplete_value": true,
      "site": "006aee40",
      "value": [
        "LOAD",
        "8",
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
                "const:2c4000:8"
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
    "old": {
      "definition_site": "006ace00",
      "incomplete_value": true,
      "site": "006ace08",
      "value": [
        "LOAD",
        "8",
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
                "const:2c4000:8"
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ace44"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "006aee7c"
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
      "006aee38",
      "READ",
      [
        "storage",
        "002c40c0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:006ace24",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:006ace44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006aef30"
      ]
    ]
  ],
  "added": [
    [
      "006aee38",
      "READ",
      [
        "storage",
        "002c4d68",
        null,
        "undefined8"
      ]
    ],
    [
      "006aee5c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "006aee7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006aef30"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ace24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md#insn-006ace24) · [`006ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md#insn-006ace44) · [`006aceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md#insn-006aceb8)
- 新版 [`006aeef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aed68.md#insn-006aeef0)

~~~diff
- 006ace24 ["INT_ADD", "register:40f0:8", ["const:6ace24:8", "const:4:8"]]
- 006ace24 ["CALL", null, ["ram:47b064:8"]]
- 006ace24 bytes 9038f797
- 006ace44 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 006ace44 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 006ace44 bytes ab050054
- 006aceb8 ["INT_ADD", "register:40f0:8", ["const:6aceb8:8", "const:4:8"]]
- 006aceb8 ["CALL", null, ["ram:6a76fc:8"]]
+ 006aeef0 ["INT_ADD", "register:40f0:8", ["const:6aeef0:8", "const:4:8"]]
+ 006aeef0 ["CALL", null, ["ram:6a9734:8"]]
- 006aceb8 bytes 11eaff97
+ 006aeef0 bytes 11eaff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4266a7e7fc24f3bc68d20fa36d9ed4b"></a>

### [`006acf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md) → [`006aef3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aef3c.md) FUN_006aef3c

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) · 呼出先 21件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468c28.md)
- 新版 呼出元 1件 [`0099b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0099b/0099b4e8.md) · 呼出先 21件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a090.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046ae58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ae58.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 83.10% / 新版 83.10%

CFGの説明率　旧版 17.78% / 新版 19.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 1件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006acf3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ad18c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006ad1b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006acf38",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:006acf3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006aef9c"
      ]
    ],
    [
      "unmatched:006acf44",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "006aef70",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "006aef74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006aef9c"
      ]
    ],
    [
      "006aef7c",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006acf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md#insn-006acf3c) · [`006acf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md#insn-006acf58) · [`006ad04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md#insn-006ad04c)
- 新版 [`006aef90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aef3c.md#insn-006aef90) · [`006af084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ae/006aef3c.md#insn-006af084)

~~~diff
- 006acf3c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 006acf3c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 006acf3c bytes 480100b4
- 006acf58 ["INT_ADD", "register:40f0:8", ["const:6acf58:8", "const:4:8"]]
- 006acf58 ["CALL", null, ["callee:00c5d260:8"]]
+ 006aef90 ["INT_ADD", "register:40f0:8", ["const:6aef90:8", "const:4:8"]]
+ 006aef90 ["CALL", null, ["callee:00c5d260:8"]]
- 006acf58 bytes 7ab21694
+ 006aef90 bytes b4b81694
- 006ad04c ["INT_ADD", "register:40f0:8", ["const:6ad04c:8", "const:4:8"]]
- 006ad04c ["CALL", null, ["callee:0046a0cc:8"]]
+ 006af084 ["INT_ADD", "register:40f0:8", ["const:6af084:8", "const:4:8"]]
+ 006af084 ["CALL", null, ["callee:0046a0cc:8"]]
- 006ad04c bytes 94ebf697
+ 006af084 bytes 12ecf697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ceee25d6baa75cf01184174031bd0451"></a>

### [`006ae2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae2f0.md) → [`006b0328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0328.md) FUN_006b0328

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b0348",
      "incomplete_value": false,
      "site": "006b034c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ae310",
      "incomplete_value": false,
      "site": "006ae314",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "006b034c",
      "DATA",
      [
        "storage",
        "00c76d30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b034c",
      "DATA",
      [
        "storage",
        "00c7a650",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ae304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae2f0.md#insn-006ae304) · [`006ae30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae2f0.md#insn-006ae30c) · [`006ae310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae2f0.md#insn-006ae310)
- 新版 [`006b033c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0328.md#insn-006b033c) · [`006b0344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0328.md#insn-006b0344) · [`006b0348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0328.md#insn-006b0348)

~~~diff
- 006ae304 ["INT_ADD", "register:40f0:8", ["const:6ae304:8", "const:4:8"]]
- 006ae304 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b033c ["INT_ADD", "register:40f0:8", ["const:6b033c:8", "const:4:8"]]
+ 006b033c ["CALL", null, ["callee:00c5cae0:8"]]
- 006ae304 bytes afab1694
+ 006b033c bytes e9b11694
- 006ae30c ["COPY", "register:4040:8", ["const:c76000:8"]]
+ 006b0344 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006ae30c bytes 482e0090
+ 006b0344 bytes 482e00d0
- 006ae310 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 006ae310 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ae310 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ae310 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b0348 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 006b0348 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b0348 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b0348 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ae310 bytes 08c13491
+ 006b0348 bytes 08411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a2ce7f0b83790e0f770f2e6787b6a7b"></a>

### [`006ae328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae328.md) → [`006b0360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0360.md) FUN_006b0360

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b0364",
      "incomplete_value": false,
      "site": "006b0368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ae32c",
      "incomplete_value": false,
      "site": "006ae330",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "006b0368",
      "DATA",
      [
        "storage",
        "00c76d30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b0368",
      "DATA",
      [
        "storage",
        "00c7a650",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ae328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae328.md#insn-006ae328) · [`006ae32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae328.md#insn-006ae32c)
- 新版 [`006b0360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0360.md#insn-006b0360) · [`006b0364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0360.md#insn-006b0364)

~~~diff
- 006ae328 ["COPY", "register:4040:8", ["const:c76000:8"]]
+ 006b0360 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006ae328 bytes 482e0090
+ 006b0360 bytes 482e00d0
- 006ae32c ["COPY", "tmp:0:8", ["const:d30:8"]]
- 006ae32c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ae32c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ae32c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b0364 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 006b0364 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b0364 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b0364 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ae32c bytes 08c13491
+ 006b0364 bytes 08411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d01972dd337931876a3c3e87856901ad"></a>

### [`006af570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md) → [`006b15a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b15a8.md) FUN_006b15a8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`006b0380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0380.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 98.15% / 新版 98.15%

CFGの説明率　旧版 47.06% / 新版 53.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006af618"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006b1650"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006b1678",
      "incomplete_value": true,
      "site": "006b167c",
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


#### 変更候補の命令位置

- 旧版 [`006af618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md#insn-006af618) · [`006af644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md#insn-006af644)
- 新版 [`006b167c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b15a8.md#insn-006b167c) · [`006b1650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b15a8.md#insn-006b1650)

~~~diff
- 006af618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
- 006af618 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006af618 bytes 6082813c
- 006af644 ["INT_ADD", "register:40f0:8", ["const:6af644:8", "const:4:8"]]
- 006af644 ["CALL", null, ["callee:0043dd04:8"]]
+ 006b167c ["INT_ADD", "register:40f0:8", ["const:6b167c:8", "const:4:8"]]
+ 006b167c ["CALL", null, ["callee:0043dd04:8"]]
- 006af644 bytes 2431f697
+ 006b167c bytes a231f697
+ 006b1650 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
+ 006b1650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 006b1650 bytes 6082813c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa699b165efb31c7f3530bd9a41884cc"></a>

### [`006af664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md) → [`006b169c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b169c.md) FUN_006b169c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) [`009e5d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5d70.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 3件 [`006b0380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0380.md) [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) [`009e8e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e8/009e8e6c.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.74% / 新版 90.74%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006af6a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006b16e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006af690"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006af690",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b176c"
      ]
    ]
  ],
  "added": [
    [
      "006b16c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b176c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006af690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af690) · [`006af6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af6a8) · [`006af6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af6c4)

~~~diff
- 006af690 ["CBRANCH", null, ["local:b16:8", "register:102:1"]]
- 006af690 bytes 22050054
- 006af6a8 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 006af6a8 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 006af6a8 ["INT_ADD", "register:40b8:8", ["register:40b8:8", "const:1:8"]]
- 006af6a8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 006af6a8 bytes e8160038
- 006af6c4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006af6c4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 006af6c4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 006af6c4 ["COPY", "register:4040:8", ["tmp:0:8"]]
- 006af6c4 bytes 0801899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e8b35dc0974109389c3e3d8582025cb"></a>

### [`006af984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af984.md) → [`006b19bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b19bc.md) FUN_006b19bc

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b19c8",
      "incomplete_value": false,
      "site": "006b19c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006af990",
      "incomplete_value": false,
      "site": "006af990",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c76000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "006b19c8",
      "DATA",
      [
        "storage",
        "00c76e10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b19c8",
      "DATA",
      [
        "storage",
        "00c7a730",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006af988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af984.md#insn-006af988) · [`006af98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af984.md#insn-006af98c)
- 新版 [`006b19c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b19bc.md#insn-006b19c0) · [`006b19c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b19bc.md#insn-006b19c4)

~~~diff
- 006af988 ["COPY", "register:4048:8", ["const:c76000:8"]]
+ 006b19c0 ["COPY", "register:4048:8", ["const:c7a000:8"]]
- 006af988 bytes 292e00f0
+ 006b19c0 bytes 492e00b0
- 006af98c ["COPY", "tmp:0:8", ["const:e10:8"]]
- 006af98c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006af98c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006af98c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 006b19c4 ["COPY", "tmp:0:8", ["const:730:8"]]
+ 006b19c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 006b19c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 006b19c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006af98c bytes 29413891
+ 006b19c4 bytes 29c11c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88fc13a9a5766d89422ef48b3705f0d3"></a>

### [`006afb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb10.md) → [`006b1b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1b48.md) FUN_006b1b48

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 38.46% / 新版 38.46%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb14"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006afb10",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afb14",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afb34",
      "DATA",
      [
        "storage",
        "00c76f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b1b48",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006b1b4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006b1b6c",
      "DATA",
      [
        "storage",
        "00c7a850",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006afb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb10.md#insn-006afb10) · [`006afb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb10.md#insn-006afb14) · [`006afb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb10.md#insn-006afb24)
- 新版 [`006b1b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1b48.md#insn-006b1b5c)

~~~diff
- 006afb10 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006afb10 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006afb10 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 006afb10 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006afb10 bytes fd7bbea9
- 006afb14 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006afb14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 006afb14 bytes f30b00f9
- 006afb24 ["INT_ADD", "register:40f0:8", ["const:6afb24:8", "const:4:8"]]
- 006afb24 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b1b5c ["INT_ADD", "register:40f0:8", ["const:6b1b5c:8", "const:4:8"]]
+ 006b1b5c ["CALL", null, ["callee:00c5cae0:8"]]
- 006afb24 bytes a7a51694
+ 006b1b5c bytes e1ab1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64e7a6123acaa92e2f33aace1c9584e0"></a>

### [`006afb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb60.md) → [`006b1b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1b98.md) FUN_006b1b98

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) [`008ba658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba658.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`008bcddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcddc.md) [`008bce38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bce38.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.91% / 新版 81.91%

CFGの説明率　旧版 11.11% / 新版 7.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 22件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 11件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afb64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006afb60",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afb64",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afb68",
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
      "006b1b98",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006b1b9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006b1ba0",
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

- 旧版 [`006afb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb60.md#insn-006afb60) · [`006afb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb60.md#insn-006afb64) · [`006afb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afb60.md#insn-006afb68)

~~~diff
- 006afb60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006afb60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006afb60 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 006afb60 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006afb60 bytes fd7bbaa9
- 006afb64 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006afb64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 006afb64 bytes fb0b00f9
- 006afb68 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006afb68 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006afb68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006afb68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006afb68 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb93ef5f9d288f09f15b4fcc2310e7bb"></a>

### [`006afed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md) → [`006b1f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1f0c.md) FUN_006b1f0c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`006a6e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6e6c.md) [`00812464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00812/00812464.md) [`00ab1cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`006a8ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8ea4.md) [`00814b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00814/00814b04.md) [`00ab5020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5020.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.03% / 新版 81.03%

CFGの説明率　旧版 75.00% / 新版 70.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afed8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afed8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006afedc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006afed8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afedc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006afee0",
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
      "006b1f10",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "006b1f14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006b1f18",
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

- 旧版 [`006afed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md#insn-006afed8) · [`006afedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md#insn-006afedc) · [`006afee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md#insn-006afee0)

~~~diff
- 006afed8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006afed8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006afed8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 006afed8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006afed8 bytes fd7b03a9
- 006afedc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 006afedc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 006afedc bytes f52300f9
- 006afee0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006afee0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006afee0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 006afee0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006afee0 bytes f44f05a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61d8287f2a745fdbef022984b4ea9958"></a>

### [`006affe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006affe8.md) → [`006b2020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2020.md) FUN_006b2020

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2044",
      "incomplete_value": false,
      "site": "006b2044",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:950:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b000c",
      "incomplete_value": false,
      "site": "006b000c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "006b2044",
      "DATA",
      [
        "storage",
        "00c77030",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b2044",
      "DATA",
      [
        "storage",
        "00c7a950",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006afffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006affe8.md#insn-006afffc) · [`006b0004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006affe8.md#insn-006b0004) · [`006b0008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006affe8.md#insn-006b0008)
- 新版 [`006b2034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2020.md#insn-006b2034) · [`006b203c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2020.md#insn-006b203c) · [`006b2040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2020.md#insn-006b2040)

~~~diff
- 006afffc ["INT_ADD", "register:40f0:8", ["const:6afffc:8", "const:4:8"]]
- 006afffc ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b2034 ["INT_ADD", "register:40f0:8", ["const:6b2034:8", "const:4:8"]]
+ 006b2034 ["CALL", null, ["callee:00c5cae0:8"]]
- 006afffc bytes 71a41694
+ 006b2034 bytes abaa1694
- 006b0004 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b203c ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b0004 bytes 282e00f0
+ 006b203c bytes 482e0090
- 006b0008 ["COPY", "tmp:0:8", ["const:30:8"]]
- 006b0008 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b0008 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b0008 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b2040 ["COPY", "tmp:0:8", ["const:950:8"]]
+ 006b2040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b2040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b2040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b0008 bytes 08c10091
+ 006b2040 bytes 08412591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59c8b960c7824b3569a345279cc4f076"></a>

### [`006b001c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b001c.md) → [`006b2054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2054.md) FUN_006b2054

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2060",
      "incomplete_value": false,
      "site": "006b2060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:950:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b0028",
      "incomplete_value": false,
      "site": "006b0028",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "006b2060",
      "DATA",
      [
        "storage",
        "00c77030",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b2060",
      "DATA",
      [
        "storage",
        "00c7a950",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b0020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b001c.md#insn-006b0020) · [`006b0024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b001c.md#insn-006b0024)
- 新版 [`006b2058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2054.md#insn-006b2058) · [`006b205c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2054.md#insn-006b205c)

~~~diff
- 006b0020 ["COPY", "register:4048:8", ["const:c77000:8"]]
+ 006b2058 ["COPY", "register:4048:8", ["const:c7a000:8"]]
- 006b0020 bytes 292e00f0
+ 006b2058 bytes 492e0090
- 006b0024 ["COPY", "tmp:0:8", ["const:30:8"]]
- 006b0024 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006b0024 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006b0024 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 006b205c ["COPY", "tmp:0:8", ["const:950:8"]]
+ 006b205c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 006b205c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 006b205c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006b0024 bytes 29c10091
+ 006b205c bytes 29412591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f7fa93922268637751b8ee81b2e95bd"></a>

### [`006b0038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b0038.md) → [`006b2070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2070.md) FUN_006b2070

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`006a76fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`006a9734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a9/006a9734.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b2090",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b0058",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b209c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b0064",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006b2090",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006b209c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006b20bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006a76fc"
      ]
    ]
  ],
  "added": [
    [
      "006b2090",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "006b209c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "006b20bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006a9734"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b0058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b0038.md#insn-006b0058) · [`006b0064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b0038.md#insn-006b0064) · [`006b0084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b0038.md#insn-006b0084)
- 新版 [`006b2090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2070.md#insn-006b2090) · [`006b209c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2070.md#insn-006b209c) · [`006b20bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2070.md#insn-006b20bc)

~~~diff
- 006b0058 ["INT_ADD", "register:40f0:8", ["const:6b0058:8", "const:4:8"]]
- 006b0058 ["CALL", null, ["ram:47b064:8"]]
+ 006b2090 ["INT_ADD", "register:40f0:8", ["const:6b2090:8", "const:4:8"]]
+ 006b2090 ["CALL", null, ["ram:47d294:8"]]
- 006b0058 bytes 032cf797
+ 006b2090 bytes 812cf797
- 006b0064 ["INT_ADD", "register:40f0:8", ["const:6b0064:8", "const:4:8"]]
- 006b0064 ["CALL", null, ["ram:47b064:8"]]
+ 006b209c ["INT_ADD", "register:40f0:8", ["const:6b209c:8", "const:4:8"]]
+ 006b209c ["CALL", null, ["ram:47d294:8"]]
- 006b0064 bytes 002cf797
+ 006b209c bytes 7e2cf797
- 006b0084 ["BRANCH", null, ["ram:6a76fc:8"]]
+ 006b20bc ["BRANCH", null, ["ram:6a9734:8"]]
- 006b0084 bytes 9eddff17
+ 006b20bc bytes 9eddff17
~~~


<a id="compare-b2fe47eae970a2a12fecf6cf446dacf0"></a>

### [`006b00bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00bc.md) → [`006b20f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b20f4.md) FUN_006b20f4

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2118",
      "incomplete_value": false,
      "site": "006b2118",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b00e0",
      "incomplete_value": false,
      "site": "006b00e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "006b2118",
      "DATA",
      [
        "storage",
        "00c770b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b2118",
      "DATA",
      [
        "storage",
        "00c7a9d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b00d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00bc.md#insn-006b00d0) · [`006b00d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00bc.md#insn-006b00d8) · [`006b00dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00bc.md#insn-006b00dc)
- 新版 [`006b2108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b20f4.md#insn-006b2108) · [`006b2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b20f4.md#insn-006b2110) · [`006b2114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b20f4.md#insn-006b2114)

~~~diff
- 006b00d0 ["INT_ADD", "register:40f0:8", ["const:6b00d0:8", "const:4:8"]]
- 006b00d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b2108 ["INT_ADD", "register:40f0:8", ["const:6b2108:8", "const:4:8"]]
+ 006b2108 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b00d0 bytes 3ca41694
+ 006b2108 bytes 76aa1694
- 006b00d8 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b2110 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b00d8 bytes 282e00f0
+ 006b2110 bytes 482e0090
- 006b00dc ["COPY", "tmp:0:8", ["const:b0:8"]]
- 006b00dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b00dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b00dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b2114 ["COPY", "tmp:0:8", ["const:9d0:8"]]
+ 006b2114 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b2114 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b2114 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b00dc bytes 08c10291
+ 006b2114 bytes 08412791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf5764749b794052d0030c43e8a719ec"></a>

### [`006b00f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00f0.md) → [`006b2128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2128.md) FUN_006b2128

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2134",
      "incomplete_value": false,
      "site": "006b2134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b00fc",
      "incomplete_value": false,
      "site": "006b00fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "006b2134",
      "DATA",
      [
        "storage",
        "00c770b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b2134",
      "DATA",
      [
        "storage",
        "00c7a9d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b00f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00f0.md#insn-006b00f4) · [`006b00f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b00f0.md#insn-006b00f8)
- 新版 [`006b212c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2128.md#insn-006b212c) · [`006b2130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b2128.md#insn-006b2130)

~~~diff
- 006b00f4 ["COPY", "register:4048:8", ["const:c77000:8"]]
+ 006b212c ["COPY", "register:4048:8", ["const:c7a000:8"]]
- 006b00f4 bytes 292e00f0
+ 006b212c bytes 492e0090
- 006b00f8 ["COPY", "tmp:0:8", ["const:b0:8"]]
- 006b00f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006b00f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006b00f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 006b2130 ["COPY", "tmp:0:8", ["const:9d0:8"]]
+ 006b2130 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 006b2130 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 006b2130 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006b00f8 bytes 29c10291
+ 006b2130 bytes 29412791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b161bb4b7a2372c9e73fdec5d514dedb"></a>

### [`006b02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b02c0.md) → [`006b22f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b22f8.md) _INIT_104

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2334",
      "incomplete_value": true,
      "site": "006b2350",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b02fc",
      "incomplete_value": true,
      "site": "006b0318",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2358",
      "incomplete_value": true,
      "site": "006b2374",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b0320",
      "incomplete_value": true,
      "site": "006b033c",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006b2378",
      "incomplete_value": true,
      "site": "006b2394",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b0340",
      "incomplete_value": true,
      "site": "006b035c",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006b2334",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "006b2358",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "006b2378",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "006b2334",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "006b2358",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "006b2378",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b0420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b02c0.md#insn-006b0420) · [`006b04f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b02c0.md#insn-006b04f4) · [`006b02e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b02c0.md#insn-006b02e8)
- 新版 [`006b2458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b22f8.md#insn-006b2458) · [`006b252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b22f8.md#insn-006b252c) · [`006b2320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b2/006b22f8.md#insn-006b2320)

~~~diff
- 006b0420 ["INT_ADD", "register:40f0:8", ["const:6b0420:8", "const:4:8"]]
- 006b0420 ["CALL", null, ["callee:0043dd98:8"]]
+ 006b2458 ["INT_ADD", "register:40f0:8", ["const:6b2458:8", "const:4:8"]]
+ 006b2458 ["CALL", null, ["callee:0043dd98:8"]]
- 006b0420 bytes d22df697
+ 006b2458 bytes 502ef697
- 006b04f4 ["INT_ADD", "register:40f0:8", ["const:6b04f4:8", "const:4:8"]]
- 006b04f4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 006b252c ["INT_ADD", "register:40f0:8", ["const:6b252c:8", "const:4:8"]]
+ 006b252c ["CALL", null, ["callee:00c5ca80:8"]]
- 006b04f4 bytes 1ba31694
+ 006b252c bytes 55a91694
- 006b02e8 ["COPY", "register:4098:8", ["const:ca8000:8"]]
+ 006b2320 ["COPY", "register:4098:8", ["const:cac000:8"]]
- 006b02e8 bytes d32f0090
+ 006b2320 bytes d32f00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-086988aff440eaca44db6e4f115367df"></a>

### [`006b25fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md) → [`006b4634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4634.md) FUN_006b4634

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`006b7924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7924.md) [`007f17f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f17f0.md) [`008ccb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cc/008ccb54.md) [`00aed5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed5c0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 4件 [`006b995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b995c.md) [`007f3e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3e60.md) [`008cf338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cf338.md) [`00af08e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af08e8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 44.62% / 新版 45.31%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2650"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006b26e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2710"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b264c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ],
    [
      "unmatched:006b2650",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b46a4"
      ]
    ],
    [
      "006b4688",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b46d4"
      ]
    ]
  ],
  "added": [
    [
      "006b4688",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b46a4"
      ]
    ],
    [
      "006b46b4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ],
    [
      "006b46b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006b46d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b264c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b264c) · [`006b2650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b2650) · [`006b2660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b2660)

~~~diff
- 006b264c ["INT_ADD", "register:40f0:8", ["const:6b264c:8", "const:4:8"]]
- 006b264c ["CALL", null, ["callee:00c58950:8"]]
- 006b264c bytes 758a1694
- 006b2650 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 006b2650 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 006b2650 bytes e00000b5
- 006b2660 ["COPY", "register:0:8", ["register:4040:8"]]
- 006b2660 ["INT_ADD", "register:40f0:8", ["const:6b2660:8", "const:4:8"]]
- 006b2660 ["CALLIND", null, ["register:0:8"]]
- 006b2660 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b2d7055328f187ad788cabaa900c1ee"></a>

### [`006b2850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md) → [`006b4888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4888.md) FUN_006b4888

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2f74.md) [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) [`008e7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e7a14.md) · 呼出先 7件 [`0064ae08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064a/0064ae08.md) [`00658880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/00658880.md) [`006e8fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8fe0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8c44.md)
- 新版 呼出元 3件 [`006b4fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4fac.md) [`006b58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b58d0.md) [`008ea1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008ea1f0.md) · 呼出先 7件 [`0064ce60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064c/0064ce60.md) [`0065a8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065a/0065a8cc.md) [`006eb0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb0c4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bb424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb424.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.29% / 新版 90.29%

CFGの説明率　旧版 49.21% / 新版 49.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2850"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2850"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2854"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b2850",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b2854",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b299c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00658880"
      ]
    ]
  ],
  "added": [
    [
      "006b4888",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006b488c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006b49d4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0065a8cc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b2850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b2850) · [`006b2854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b2854) · [`006b28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b28e8)
- 新版 [`006b4920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4888.md#insn-006b4920)

~~~diff
- 006b2850 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006b2850 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006b2850 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 006b2850 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006b2850 bytes fd7bbea9
- 006b2854 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006b2854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 006b2854 bytes f30b00f9
- 006b28e8 ["INT_ADD", "register:40f0:8", ["const:6b28e8:8", "const:4:8"]]
- 006b28e8 ["CALL", null, ["callee:006eb0c4:8"]]
+ 006b4920 ["INT_ADD", "register:40f0:8", ["const:6b4920:8", "const:4:8"]]
+ 006b4920 ["CALL", null, ["callee:006eb0c4:8"]]
- 006b28e8 bytes bed90094
+ 006b4920 bytes e9d90094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04dca4b5a1c1d30975f7811b1afa5bdf"></a>

### [`006b2ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2ad0.md) → [`006b4b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4b08.md) FUN_006b4b08

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) [`00711e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00711/00711e04.md) · 呼出先 1件 [`00641f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641f60.md)
- 新版 呼出元 2件 [`00712870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00712/00712870.md) [`00713fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00713/00713fec.md) · 呼出先 1件 [`00643fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643fb4.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006b4b18",
      "incomplete_value": true,
      "site": "006b4b1c",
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
            "const:71c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b2ae0",
      "incomplete_value": true,
      "site": "006b2ae4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "live",
            "register:4040:8"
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

- 旧版 [`006b2ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2ad0.md#insn-006b2ae4) · [`006b2ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2ad0.md#insn-006b2ae0)
- 新版 [`006b4b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4b08.md#insn-006b4b1c) · [`006b4b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4b08.md#insn-006b4b18)

~~~diff
- 006b2ae4 ["INT_ADD", "register:40f0:8", ["const:6b2ae4:8", "const:4:8"]]
- 006b2ae4 ["CALL", null, ["callee:00643fb4:8"]]
+ 006b4b1c ["INT_ADD", "register:40f0:8", ["const:6b4b1c:8", "const:4:8"]]
+ 006b4b1c ["CALL", null, ["callee:00643fb4:8"]]
- 006b2ae4 bytes 1f3dfe97
+ 006b4b1c bytes 263dfe97
- 006b2ae0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006b2ae0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006b2ae0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006b2ae0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006b2ae0 bytes 0000088b
+ 006b4b18 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 006b4b18 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006b4b18 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006b4b18 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006b4b18 bytes 0000088b
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ee094b094a6d27e41cab9f8a65e4f67"></a>

### [`006b2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md) → [`006b4d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4d7c.md) FUN_006b4d7c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.97% / 新版 70.97%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2d68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2d74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b2d8c"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006b2d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md#insn-006b2d68) · [`006b2d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md#insn-006b2d74) · [`006b2d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md#insn-006b2d8c)

~~~diff
- 006b2d68 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 006b2d68 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 006b2d68 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 006b2d68 ["INT_LEFT", "tmp:2:8", ["tmp:2:8", "const:0:8"]]
- 006b2d68 bytes 096828f8
- 006b2d74 ["COPY", "tmp:0:4", ["const:0:4"]]
- 006b2d74 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 006b2d74 ["INT_ADD", "tmp:2:8", ["register:4040:8", "const:8:8"]]
- 006b2d74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 006b2d74 bytes 1f210039
- 006b2d8c ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:1fc0:8"]]
- 006b2d8c ["COPY", "tmp:1:4", ["const:0:4"]]
- 006b2d8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:4"]]
- 006b2d8c bytes 1fc01fb9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80a9c1fd47e9f48ae061310159829ac8"></a>

### [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) → [`006b58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b58d0.md) FUN_006b58d0

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b5/006b581c.md) · 呼出先 20件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`00468f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468f4c.md) [`00468fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468fd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md)
- 新版 呼出元 1件 [`006b7854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b7/006b7854.md) · 呼出先 20件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046b17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b17c.md) [`0046b200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b200.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.06% / 新版 81.06%

CFGの説明率　旧版 19.44% / 新版 19.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 19件, `call_target` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b3898"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b389c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b389c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b3898",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b389c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b38a0",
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
      "006b58d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006b58d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006b58d8",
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

- 旧版 [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md#insn-006b3898) · [`006b389c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md#insn-006b389c) · [`006b38a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md#insn-006b38a0)

~~~diff
- 006b3898 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 006b3898 ["STORE", null, ["const:1b1:8", "register:8:8", "register:5100:8"]]
- 006b3898 bytes e80f1afc
- 006b389c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006b389c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006b389c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 006b389c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b389c bytes fd7b01a9
- 006b38a0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006b38a0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006b38a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 006b38a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b38a0 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2b06b4c0fc814c7a11f0ff2b5b0816e"></a>

### [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) → [`006b9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md) FUN_006b9ae4

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006b7924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7924.md) [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) [`00aed5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed5c0.md) · 呼出先 4件 [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`006b995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b995c.md) [`006b9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md) [`00af08e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af08e8.md) · 呼出先 4件 [`006b9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 88.24% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "006b7b60",
      "incomplete_value": true,
      "site": "006b7b64",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 10,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006b7b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7b64) · [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7aac) · [`006b7ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7ac8)
- 新版 [`006b9b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md#insn-006b9b9c) · [`006b9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md#insn-006b9ae4) · [`006b9b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ae4.md#insn-006b9b00)

~~~diff
- 006b7b64 ["INT_ADD", "register:40f0:8", ["const:6b7b64:8", "const:4:8"]]
- 006b7b64 ["CALL", null, ["callee:00c5cad0:8"]]
+ 006b9b9c ["INT_ADD", "register:40f0:8", ["const:6b9b9c:8", "const:4:8"]]
+ 006b9b9c ["CALL", null, ["callee:00c5cad0:8"]]
- 006b7b64 bytes 93851694
+ 006b9b9c bytes cd8b1694
- 006b7aac ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 006b7aac ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 006b9ae4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 006b9ae4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 006b7aac bytes 610600b4
+ 006b9ae4 bytes 610600b4
- 006b7ac8 ["INT_ADD", "register:40f0:8", ["const:6b7ac8:8", "const:4:8"]]
- 006b7ac8 ["CALL", null, ["local:b0:8"]]
+ 006b9b00 ["INT_ADD", "register:40f0:8", ["const:6b9b00:8", "const:4:8"]]
+ 006b9b00 ["CALL", null, ["local:b0:8"]]
- 006b7ac8 bytes f9ffff97
+ 006b9b00 bytes f9ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-209f1e5e822d350c232deb4dc4ff57ad"></a>

### [`006b7b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7b80.md) → [`006b9bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9bb8.md) FUN_006b9bb8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b9bcc",
      "incomplete_value": false,
      "site": "006b9bd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b7b94",
      "incomplete_value": false,
      "site": "006b7b98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:150:8"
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
      "006b9bd0",
      "DATA",
      [
        "storage",
        "00c77150",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b9bd0",
      "DATA",
      [
        "storage",
        "00c7aa70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b7b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7b80.md#insn-006b7b8c) · [`006b7b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7b80.md#insn-006b7b90) · [`006b7b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7b80.md#insn-006b7b94)
- 新版 [`006b9bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9bb8.md#insn-006b9bc4) · [`006b9bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9bb8.md#insn-006b9bc8) · [`006b9bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9bb8.md#insn-006b9bcc)

~~~diff
- 006b7b8c ["INT_ADD", "register:40f0:8", ["const:6b7b8c:8", "const:4:8"]]
- 006b7b8c ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b9bc4 ["INT_ADD", "register:40f0:8", ["const:6b9bc4:8", "const:4:8"]]
+ 006b9bc4 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b7b8c bytes 8d851694
+ 006b9bc4 bytes c78b1694
- 006b7b90 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b9bc8 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b7b90 bytes 082e0090
+ 006b9bc8 bytes 082e00b0
- 006b7b94 ["COPY", "tmp:0:8", ["const:150:8"]]
- 006b7b94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b7b94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b7b94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b9bcc ["COPY", "tmp:0:8", ["const:a70:8"]]
+ 006b9bcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9bcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9bcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b7b94 bytes 08410591
+ 006b9bcc bytes 08c12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ba046a5477226187094629800179abe"></a>

### [`006b7bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7bbc.md) → [`006b9bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9bf4.md) FUN_006b9bf4

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`006b7df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7df8.md) [`006b7dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7dfc.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`006b9e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9e30.md) [`006b9e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9e34.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.08% / 新版 71.08%

CFGの説明率　旧版 50.00% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b7bc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b7bc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b7bc4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b7bc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b7bc4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b7bc8",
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
      "006b9bf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "006b9bfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006b9c00",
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

- 旧版 [`006b7bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7bbc.md#insn-006b7bc0) · [`006b7bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7bbc.md#insn-006b7bc4) · [`006b7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7bbc.md#insn-006b7bc8)

~~~diff
- 006b7bc0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006b7bc0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006b7bc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 006b7bc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b7bc0 bytes fd7b07a9
- 006b7bc4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:80:8"]]
- 006b7bc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 006b7bc4 bytes f54300f9
- 006b7bc8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 006b7bc8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 006b7bc8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 006b7bc8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b7bc8 bytes f44f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-339e0ff86a01d699033462463169fc33"></a>

### [`006b7dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7dc4.md) → [`006b9dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9dfc.md) FUN_006b9dfc

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b9e10",
      "incomplete_value": false,
      "site": "006b9e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b7dd8",
      "incomplete_value": false,
      "site": "006b7ddc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "006b9e14",
      "DATA",
      [
        "storage",
        "00c771c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b9e14",
      "DATA",
      [
        "storage",
        "00c7aae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b7dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7dc4.md#insn-006b7dd0) · [`006b7dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7dc4.md#insn-006b7dd4) · [`006b7dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7dc4.md#insn-006b7dd8)
- 新版 [`006b9e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9dfc.md#insn-006b9e08) · [`006b9e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9dfc.md#insn-006b9e0c) · [`006b9e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9dfc.md#insn-006b9e10)

~~~diff
- 006b7dd0 ["INT_ADD", "register:40f0:8", ["const:6b7dd0:8", "const:4:8"]]
- 006b7dd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b9e08 ["INT_ADD", "register:40f0:8", ["const:6b9e08:8", "const:4:8"]]
+ 006b9e08 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b7dd0 bytes fc841694
+ 006b9e08 bytes 368b1694
- 006b7dd4 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b9e0c ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b7dd4 bytes 082e0090
+ 006b9e0c bytes 082e00b0
- 006b7dd8 ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 006b7dd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b7dd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b7dd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b9e10 ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 006b9e10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9e10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9e10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b7dd8 bytes 08010791
+ 006b9e10 bytes 08812b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7f6c8eed928a6efd460639c9ada7424"></a>

### [`006b7de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7de8.md) → [`006b9e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9e20.md) FUN_006b9e20

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b9e24",
      "incomplete_value": false,
      "site": "006b9e28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b7dec",
      "incomplete_value": false,
      "site": "006b7df0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "006b9e28",
      "DATA",
      [
        "storage",
        "00c771c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b9e28",
      "DATA",
      [
        "storage",
        "00c7aae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b7de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7de8.md#insn-006b7de8) · [`006b7dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7de8.md#insn-006b7dec)
- 新版 [`006b9e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9e20.md#insn-006b9e20) · [`006b9e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9e20.md#insn-006b9e24)

~~~diff
- 006b7de8 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b9e20 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b7de8 bytes 082e0090
+ 006b9e20 bytes 082e00b0
- 006b7dec ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 006b7dec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b7dec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b7dec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b9e24 ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 006b9e24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9e24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9e24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b7dec bytes 08010791
+ 006b9e24 bytes 08812b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d838cda2ed1201b392f93ea964de898f"></a>

### [`006b7ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7ea0.md) → [`006b9ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ed8.md) FUN_006b9ed8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b9eec",
      "incomplete_value": false,
      "site": "006b9ef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b7eb4",
      "incomplete_value": false,
      "site": "006b7eb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:250:8"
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
      "006b9ef0",
      "DATA",
      [
        "storage",
        "00c77250",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b9ef0",
      "DATA",
      [
        "storage",
        "00c7ab70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b7eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7ea0.md#insn-006b7eac) · [`006b7eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7ea0.md#insn-006b7eb0) · [`006b7eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7ea0.md#insn-006b7eb4)
- 新版 [`006b9ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ed8.md#insn-006b9ee4) · [`006b9ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ed8.md#insn-006b9ee8) · [`006b9eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9ed8.md#insn-006b9eec)

~~~diff
- 006b7eac ["INT_ADD", "register:40f0:8", ["const:6b7eac:8", "const:4:8"]]
- 006b7eac ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b9ee4 ["INT_ADD", "register:40f0:8", ["const:6b9ee4:8", "const:4:8"]]
+ 006b9ee4 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b7eac bytes c5841694
+ 006b9ee4 bytes ff8a1694
- 006b7eb0 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b9ee8 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b7eb0 bytes 082e0090
+ 006b9ee8 bytes 082e00b0
- 006b7eb4 ["COPY", "tmp:0:8", ["const:250:8"]]
- 006b7eb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b7eb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b7eb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b9eec ["COPY", "tmp:0:8", ["const:b70:8"]]
+ 006b9eec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9eec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9eec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b7eb4 bytes 08410991
+ 006b9eec bytes 08c12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec2027b6a6684c02f9e8b87d5bb49fa1"></a>

### [`006b7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7edc.md) → [`006b9f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f14.md) FUN_006b9f14

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b9f30",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b7ef8",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "006b9f30",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "006b9f30",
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

- 旧版 [`006b7ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7edc.md#insn-006b7ef8) · [`006b7f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7edc.md#insn-006b7f04)
- 新版 [`006b9f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f14.md#insn-006b9f30) · [`006b9f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f14.md#insn-006b9f3c)

~~~diff
- 006b7ef8 ["INT_ADD", "register:40f0:8", ["const:6b7ef8:8", "const:4:8"]]
- 006b7ef8 ["CALL", null, ["ram:47b064:8"]]
+ 006b9f30 ["INT_ADD", "register:40f0:8", ["const:6b9f30:8", "const:4:8"]]
+ 006b9f30 ["CALL", null, ["ram:47d294:8"]]
- 006b7ef8 bytes 5b0cf797
+ 006b9f30 bytes d90cf797
- 006b7f04 ["INT_ADD", "register:40f0:8", ["const:6b7f04:8", "const:4:8"]]
- 006b7f04 ["CALL", null, ["callee:0047f374:8"]]
+ 006b9f3c ["INT_ADD", "register:40f0:8", ["const:6b9f3c:8", "const:4:8"]]
+ 006b9f3c ["CALL", null, ["callee:0047f374:8"]]
- 006b7f04 bytes 9014f797
+ 006b9f3c bytes 0e15f797
~~~


<a id="compare-bcae97172c0998d781d7a27b059e4ac9"></a>

### [`006b7f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f48.md) → [`006b9f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f80.md) FUN_006b9f80

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006b9f94",
      "incomplete_value": false,
      "site": "006b9f98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b7f5c",
      "incomplete_value": false,
      "site": "006b7f60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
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
      "006b9f98",
      "DATA",
      [
        "storage",
        "00c772d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006b9f98",
      "DATA",
      [
        "storage",
        "00c7abf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b7f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f48.md#insn-006b7f54) · [`006b7f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f48.md#insn-006b7f58) · [`006b7f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f48.md#insn-006b7f5c)
- 新版 [`006b9f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f80.md#insn-006b9f8c) · [`006b9f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f80.md#insn-006b9f90) · [`006b9f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9f80.md#insn-006b9f94)

~~~diff
- 006b7f54 ["INT_ADD", "register:40f0:8", ["const:6b7f54:8", "const:4:8"]]
- 006b7f54 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006b9f8c ["INT_ADD", "register:40f0:8", ["const:6b9f8c:8", "const:4:8"]]
+ 006b9f8c ["CALL", null, ["callee:00c5cae0:8"]]
- 006b7f54 bytes 9b841694
+ 006b9f8c bytes d58a1694
- 006b7f58 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006b9f90 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b7f58 bytes 082e0090
+ 006b9f90 bytes 082e00b0
- 006b7f5c ["COPY", "tmp:0:8", ["const:2d0:8"]]
- 006b7f5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b7f5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b7f5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006b9f94 ["COPY", "tmp:0:8", ["const:bf0:8"]]
+ 006b9f94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9f94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006b9f94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b7f5c bytes 08410b91
+ 006b9f94 bytes 08c12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b3b4a95cadaf032188caad72ba468db"></a>

### [`006b7f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f84.md) → [`006b9fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9fbc.md) FUN_006b9fbc

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b9fd8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006b7fa0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006b9fdc",
      "incomplete_value": false,
      "site": "006b9fe4",
      "value": [
        "leaf",
        "const:b:8"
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
      "definition_site": "006b9fe0",
      "incomplete_value": false,
      "site": "006b9fe4",
      "value": [
        "leaf",
        "const:0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006b9fd8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "006b9fd8",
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

- 旧版 [`006b7fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f84.md#insn-006b7fa0) · [`006b7fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7f84.md#insn-006b7fac)
- 新版 [`006b9fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9fbc.md#insn-006b9fd8) · [`006b9fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b9/006b9fbc.md#insn-006b9fe4)

~~~diff
- 006b7fa0 ["INT_ADD", "register:40f0:8", ["const:6b7fa0:8", "const:4:8"]]
- 006b7fa0 ["CALL", null, ["ram:47b064:8"]]
+ 006b9fd8 ["INT_ADD", "register:40f0:8", ["const:6b9fd8:8", "const:4:8"]]
+ 006b9fd8 ["CALL", null, ["ram:47d294:8"]]
- 006b7fa0 bytes 310cf797
+ 006b9fd8 bytes af0cf797
- 006b7fac ["INT_ADD", "register:40f0:8", ["const:6b7fac:8", "const:4:8"]]
- 006b7fac ["CALL", null, ["callee:0047f374:8"]]
+ 006b9fe4 ["INT_ADD", "register:40f0:8", ["const:6b9fe4:8", "const:4:8"]]
+ 006b9fe4 ["CALL", null, ["callee:0047f374:8"]]
- 006b7fac bytes 6614f797
+ 006b9fe4 bytes e414f797
~~~


<a id="compare-0417de3d281c29dbf7b5fb5bab845f03"></a>

### [`006b8044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8044.md) → [`006ba07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba07c.md) FUN_006ba07c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`006b8074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md)
- 新版 呼出元 0件  · 呼出先 1件 [`006ba0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba0ac.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b8048",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "006ba0ac"
      ]
    ]
  ],
  "added": [
    [
      "006ba080",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "006ba0ac"
      ]
    ]
  ]
}
~~~


<a id="compare-84b13992cdc18f7400482796414232da"></a>

### [`006b8074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md) → [`006ba0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba0ac.md) FUN_006ba0ac

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`006b8044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8044.md) [`006b8500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8500.md) [`006b8588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8588.md) [`006b8610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8610.md) · 呼出先 10件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00550d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d20.md) [`00550d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d2c.md) [`00598238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598238.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 4件 [`006ba07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba07c.md) [`006ba538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba538.md) [`006ba5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba5c0.md) [`006ba648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba648.md) · 呼出先 10件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00552f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f50.md) [`00552f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f5c.md) [`0059a468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a468.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.83% / 新版 66.83%

CFGの説明率　旧版 41.18% / 新版 38.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 1件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006ba118",
      "incomplete_value": true,
      "site": "006ba118",
      "value": [
        "LOAD",
        "8",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:fc7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b80e0",
      "incomplete_value": true,
      "site": "006b80e0",
      "value": [
        "LOAD",
        "8",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:347:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8108"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8110"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ba0ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a85f70"
      ]
    ],
    [
      "006ba104",
      "READ",
      [
        "storage",
        "002a2347",
        null,
        "string"
      ]
    ],
    [
      "006ba12c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006b8100"
      ]
    ]
  ],
  "added": [
    [
      "006ba0ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a892c8"
      ]
    ],
    [
      "006ba104",
      "READ",
      [
        "storage",
        "002a2fc7",
        null,
        "string"
      ]
    ],
    [
      "006ba12c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006ba138"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md#insn-006b80b4) · [`006b8108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md#insn-006b8108) · [`006b8110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md#insn-006b8110)
- 新版 [`006ba0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba0ac.md#insn-006ba0ec)

~~~diff
- 006b80b4 ["INT_ADD", "register:40f0:8", ["const:6b80b4:8", "const:4:8"]]
- 006b80b4 ["CALL", null, ["ram:a85f70:8"]]
+ 006ba0ec ["INT_ADD", "register:40f0:8", ["const:6ba0ec:8", "const:4:8"]]
+ 006ba0ec ["CALL", null, ["ram:a892c8:8"]]
- 006b80b4 bytes af370f94
+ 006ba0ec bytes 773c0f94
- 006b8108 ["COPY", "tmp:0:4", ["const:0:4"]]
- 006b8108 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 006b8108 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffc9:8"]]
- 006b8108 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 006b8108 bytes bf931c38
- 006b8110 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 006b8110 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
- 006b8110 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 006b8110 bytes a8031c38
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c315709a1c40a1540d5b93cc1f6bed7"></a>

### [`006b8500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8500.md) → [`006ba538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba538.md) FUN_006ba538

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`006b8074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8074.md)
- 新版 呼出元 0件  · 呼出先 1件 [`006ba0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba0ac.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b8504",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "006ba0ac"
      ]
    ]
  ],
  "added": [
    [
      "006ba53c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "006ba0ac"
      ]
    ]
  ]
}
~~~


<a id="compare-9d02ad8022e6fdfd5c8f535a41b8e1ca"></a>

### [`006b8534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8534.md) → [`006ba56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba56c.md) FUN_006ba56c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 38.46% / 新版 38.46%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8534"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8534"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8538"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b8534",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b8538",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b8558",
      "DATA",
      [
        "storage",
        "00c77450",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006ba56c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "006ba570",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "006ba590",
      "DATA",
      [
        "storage",
        "00c7ad70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b8534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8534.md#insn-006b8534) · [`006b8538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8534.md#insn-006b8538) · [`006b8548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8534.md#insn-006b8548)
- 新版 [`006ba580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba56c.md#insn-006ba580)

~~~diff
- 006b8534 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006b8534 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006b8534 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 006b8534 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 006b8534 bytes fd7bbea9
- 006b8538 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 006b8538 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 006b8538 bytes f30b00f9
- 006b8548 ["INT_ADD", "register:40f0:8", ["const:6b8548:8", "const:4:8"]]
- 006b8548 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006ba580 ["INT_ADD", "register:40f0:8", ["const:6ba580:8", "const:4:8"]]
+ 006ba580 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b8548 bytes 1e831694
+ 006ba580 bytes 58891694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01a2074bb38b0d8b8dfc689b8f477d99"></a>

### [`006b85bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b85bc.md) → [`006ba5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba5f4.md) FUN_006ba5f4

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006ba618",
      "incomplete_value": false,
      "site": "006ba618",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7a000:8"
          ],
          [
            "leaf",
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006b85e0",
      "incomplete_value": false,
      "site": "006b85e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:4d0:8"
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
      "006ba618",
      "DATA",
      [
        "storage",
        "00c774d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006ba618",
      "DATA",
      [
        "storage",
        "00c7adf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b85d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b85bc.md#insn-006b85d0) · [`006b85d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b85bc.md#insn-006b85d8) · [`006b85dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b85bc.md#insn-006b85dc)
- 新版 [`006ba608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba5f4.md#insn-006ba608) · [`006ba610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba5f4.md#insn-006ba610) · [`006ba614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba5f4.md#insn-006ba614)

~~~diff
- 006b85d0 ["INT_ADD", "register:40f0:8", ["const:6b85d0:8", "const:4:8"]]
- 006b85d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006ba608 ["INT_ADD", "register:40f0:8", ["const:6ba608:8", "const:4:8"]]
+ 006ba608 ["CALL", null, ["callee:00c5cae0:8"]]
- 006b85d0 bytes fc821694
+ 006ba608 bytes 36891694
- 006b85d8 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006ba610 ["COPY", "register:4040:8", ["const:c7a000:8"]]
- 006b85d8 bytes e82d00f0
+ 006ba610 bytes 082e0090
- 006b85dc ["COPY", "tmp:0:8", ["const:4d0:8"]]
- 006b85dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006b85dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006b85dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006ba614 ["COPY", "tmp:0:8", ["const:df0:8"]]
+ 006ba614 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006ba614 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006ba614 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006b85dc bytes 08411391
+ 006ba614 bytes 08c13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-475e0d479e2f154f789a4430116e4e0d"></a>

### [`006b8640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8640.md) → [`006ba678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006ba678.md) _INIT_105

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 57.14% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8670"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8698"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b86bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b8670",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b867c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:006b8698",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006ba6a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "006ba6b4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "006ba6d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b8670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8640.md#insn-006b8670) · [`006b8698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8640.md#insn-006b8698) · [`006b86bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8640.md#insn-006b86bc)

~~~diff
- 006b8670 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 006b8670 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 006b8670 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006b8670 bytes a9831ff8
- 006b8698 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 006b8698 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006b8698 bytes e013813c
- 006b86bc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 006b86bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 006b86bc bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fa51488956c77a4d66e6c3bd58e179d"></a>

### [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) → [`006baa08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006baa08.md) FUN_006baa08

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b13098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b13/00b13098.md) · 呼出先 20件 [`00440eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440eec.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b169b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b16/00b169b4.md) · 呼出先 20件 [`0044311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044311c.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.18% / 新版 82.18%

CFGの説明率　旧版 53.41% / 新版 58.02%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b89fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8a04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b8a18"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b89fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f8]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b8a04",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b8a08",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ],
  "added": [
    [
      "006baa34",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f8]",
        null,
        null
      ]
    ],
    [
      "006baa3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "006baa40",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b89fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md#insn-006b89fc) · [`006b8a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md#insn-006b8a04) · [`006b8a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md#insn-006b8a18)

~~~diff
- 006b89fc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 006b89fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006b89fc bytes e80700f9
- 006b8a04 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006b8a04 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 006b8a04 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 006b8a04 bytes a8031ff8
- 006b8a18 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 006b8a18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006b8a18 bytes e81f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-060341871e9337ab93fabad3aa520cb1"></a>

### [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) → [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) FUN_006bb094

採用 · 移動量 `+0x2038` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 17件 [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 17件 [`006baa08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006baa08.md) [`006bb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb0a8.md) [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bbe34.md) [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006bb0a0",
      "incomplete_value": false,
      "site": "006bb0a4",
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
      "definition_site": "006b9068",
      "incomplete_value": false,
      "site": "006b906c",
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
      "006bb0a0",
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
      "006bb0a0",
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

- 旧版 [`006b906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md#insn-006b906c) · [`006b9064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md#insn-006b9064) · [`006b9068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md#insn-006b9068)
- 新版 [`006bb0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md#insn-006bb0a4) · [`006bb09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md#insn-006bb09c) · [`006bb0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md#insn-006bb0a0)

~~~diff
- 006b906c ["INT_ADD", "register:40f0:8", ["const:6b906c:8", "const:4:8"]]
- 006b906c ["CALL", null, ["callee:0043dd18:8"]]
+ 006bb0a4 ["INT_ADD", "register:40f0:8", ["const:6bb0a4:8", "const:4:8"]]
+ 006bb0a4 ["CALL", null, ["callee:0043dd18:8"]]
- 006b906c bytes 9f0af697
+ 006bb0a4 bytes 1d0bf697
- 006b9064 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006bb09c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006b9064 bytes e0dfffd0
+ 006bb09c bytes e0dfffb0
- 006b9068 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006b9068 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006b9068 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006b9068 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006bb0a0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006bb0a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006bb0a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006bb0a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006b9068 bytes 001c3f91
+ 006bb0a0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dd1b0989c1fa27b55d02b87755e3dc0"></a>

### [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) → [`006bb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb0a8.md) FUN_006bb0a8

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b92f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md) [`006b9364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`006baa08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006baa08.md) · 呼出先 9件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) [`006bb32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb32c.md) [`006bb39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb39c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.82% / 新版 88.82%

CFGの説明率　旧版 59.57% / 新版 62.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b9140"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b914c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b914c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b90c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb2a4"
      ]
    ],
    [
      "unmatched:006b914c",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b9150",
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
      "006bb100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb2a4"
      ]
    ],
    [
      "006bb184",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ],
    [
      "006bb188",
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

- 旧版 [`006b90c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b90c8) · [`006b9140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b9140) · [`006b914c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b914c)

~~~diff
- 006b90c8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006b90c8 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 006b90c8 ["CBRANCH", null, ["local:b23:8", "tmp:1:1"]]
- 006b90c8 bytes 280d0054
- 006b9140 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006b9140 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006b9140 bytes 880300f9
- 006b914c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 006b914c ["COPY", "tmp:1:8", ["register:40e0:8"]]
- 006b914c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 006b914c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b914c bytes e07301a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-587ed56d67b25f4e3aaaaa448dc1214e"></a>

### [`006b92f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md) → [`006bb32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb32c.md) FUN_006bb32c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006bb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb0a8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 36.36% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b9330"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006bb368"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "006b930c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b930c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006b9328"
      ]
    ],
    [
      "unmatched:006b9324",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb37c"
      ]
    ],
    [
      "unmatched:006b9334",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb34c"
      ]
    ]
  ],
  "added": [
    [
      "006bb344",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb360"
      ]
    ],
    [
      "006bb35c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb37c"
      ]
    ],
    [
      "006bb36c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bb34c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md#insn-006b930c) · [`006b9324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md#insn-006b9324) · [`006b9330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md#insn-006b9330)

~~~diff
- 006b930c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006b930c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 006b930c bytes e1000054
- 006b9324 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 006b9324 bytes 00010054
- 006b9330 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 006b9330 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 006b9330 bytes 690a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8aac3c250c25d39e78c3fe318a15374"></a>

### [`006b9364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md) → [`006bb39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb39c.md) FUN_006bb39c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`006bb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb0a8.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006bb3a8",
      "incomplete_value": false,
      "site": "006bb3ac",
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
      "definition_site": "006b9370",
      "incomplete_value": false,
      "site": "006b9374",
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
      "006bb3a8",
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
      "006bb3a8",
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

- 旧版 [`006b9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md#insn-006b9374) · [`006b936c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md#insn-006b936c) · [`006b9370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md#insn-006b9370)
- 新版 [`006bb3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb39c.md#insn-006bb3ac) · [`006bb3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb39c.md#insn-006bb3a4) · [`006bb3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb39c.md#insn-006bb3a8)

~~~diff
- 006b9374 ["INT_ADD", "register:40f0:8", ["const:6b9374:8", "const:4:8"]]
- 006b9374 ["CALL", null, ["callee:0043dd18:8"]]
+ 006bb3ac ["INT_ADD", "register:40f0:8", ["const:6bb3ac:8", "const:4:8"]]
+ 006bb3ac ["CALL", null, ["callee:0043dd18:8"]]
- 006b9374 bytes dd09f697
+ 006bb3ac bytes 5b0af697
- 006b936c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 006bb3a4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 006b936c bytes e0dfffd0
+ 006bb3a4 bytes e0dfffb0
- 006b9370 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 006b9370 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006b9370 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006b9370 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006bb3a8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 006bb3a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006bb3a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006bb3a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006b9370 bytes 001c3f91
+ 006bb3a8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b3111b7dbb782e751ff9b8c7149853a"></a>

### [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) → [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) FUN_006bb3b0

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) · 呼出先 10件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md)
- 新版 呼出元 3件 [`006baa08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ba/006baa08.md) [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bbe34.md) · 呼出先 10件 [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bbe34.md) [`006bc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc924.md) [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 93.06% / 新版 93.06%

CFGの説明率　旧版 41.21% / 新版 40.80%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 11件, `unresolved_branch_alignment` 8件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b94f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b95cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b960c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b93b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bbe30"
      ]
    ],
    [
      "unmatched:006b94c4",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b94f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x170]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006bb3f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bbe30"
      ]
    ],
    [
      "006bb4fc",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "006bb530",
      "WRITE",
      [
        "storage",
        "Stack[-0x170]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006b94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b94f8) · [`006b95cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b95cc) · [`006b960c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b960c)

~~~diff
- 006b94f8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 006b94f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 006b94f8 bytes e92300f9
- 006b95cc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 006b95cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 006b95cc bytes 680200f9
- 006b960c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 006b960c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 006b960c bytes e91f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2325cc1af8a82e4101edde8cec7de992"></a>

### [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) → [`006bbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bbe34.md) FUN_006bbe34

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) · 呼出先 8件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) · 呼出先 8件 [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc924.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.40% / 新版 85.40%

CFGの説明率　旧版 47.54% / 新版 46.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 5件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 45件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b9f1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b9f1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006b9f28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006b9f1c",
      "WRITE",
      [
        "storage",
        "Stack[-0xd8]",
        null,
        null
      ]
    ],
    [
      "unmatched:006b9f60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bc5fc"
      ]
    ],
    [
      "unmatched:006b9fcc",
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
      "006bbf54",
      "WRITE",
      [
        "storage",
        "Stack[-0xd8]",
        null,
        null
      ]
    ],
    [
      "006bbf98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006bc5fc"
      ]
    ],
    [
      "006bc004",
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

- 旧版 [`006b9f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006b9f1c) · [`006b9f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006b9f28) · [`006b9f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006b9f58)

~~~diff
- 006b9f1c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006b9f1c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 006b9f1c ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffff88:8"]]
- 006b9f1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006b9f1c bytes baa338a9
- 006b9f28 ["COPY", "tmp:0:8", ["const:0:8"]]
- 006b9f28 ["COPY", "tmp:1:8", ["const:0:8"]]
- 006b9f28 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 006b9f28 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 006b9f28 bytes 5fff01a9
- 006b9f58 ["COPY", "tmp:0:8", ["const:0:8"]]
- 006b9f58 ["COPY", "tmp:1:8", ["const:0:8"]]
- 006b9f58 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 006b9f58 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 006b9f58 bytes 7f7f01a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-615609056befebb2cfdcc850efa35565"></a>

### [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) → [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md) FUN_006bc990

採用 · 移動量 `+0x2038` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) · 呼出先 8件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md) · 呼出先 8件 [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) [`006bc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc924.md) [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 34.42% / 新版 34.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_condition` 11件, `unresolved_branch_alignment` 27件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 86件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ba95c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ba95c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ba960"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006ba95c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:006ba960",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:006ba964",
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
      "006bc994",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "006bc998",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "006bc99c",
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

- 旧版 [`006ba95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006ba95c) · [`006ba960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006ba960) · [`006ba964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006ba964)

~~~diff
- 006ba95c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 006ba95c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 006ba95c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 006ba95c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006ba95c bytes fd7b12a9
- 006ba960 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 006ba960 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 006ba960 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:130:8"]]
- 006ba960 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006ba960 bytes fc6f13a9
- 006ba964 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 006ba964 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 006ba964 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:140:8"]]
- 006ba964 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 006ba964 bytes fa6714a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


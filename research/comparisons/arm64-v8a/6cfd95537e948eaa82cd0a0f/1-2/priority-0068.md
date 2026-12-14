# v16.0.4 → v16.1.0 · 最優先の変更候補 (68)

[一覧の目次](README.md)

<a id="compare-784b130b1ac4f40b4496bea2ee0960ef"></a>

### [`00b60e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md) → [`00b64748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64748.md) _ZN8firebase26ReferenceCountedFutureImpl13ReleaseFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 80.82% / 新版 80.82%

CFGの説明率　旧版 51.61% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60e3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60e50"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b60e58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b60e3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b64858"
      ]
    ],
    [
      "unmatched:00b60e58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b60e44"
      ]
    ],
    [
      "unmatched:00b60e60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b64858"
      ]
    ]
  ],
  "added": [
    [
      "00b64778",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b64858"
      ]
    ],
    [
      "00b64794",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b64780"
      ]
    ],
    [
      "00b6479c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b64858"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b60e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60e3c) · [`00b60e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60e50) · [`00b60e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60e58)

~~~diff
- 00b60e3c ["INT_EQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00b60e3c ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00b60e3c bytes 0a0700b4
- 00b60e50 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b60e50 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b60e50 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b60e50 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b60e50 bytes b5328a9a
- 00b60e58 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00b60e58 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b60e58 bytes 6affffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5b0f798acf4eeec58eb464b5a040912"></a>

### [`00b60fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md) → [`00b64914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64914.md) _ZNK8firebase26ReferenceCountedFutureImpl14GetFutureErrorERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 56.25% / 新版 64.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b64990",
      "incomplete_value": true,
      "site": "00b649a0",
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
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b60ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b60ff8) · [`00b61004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b61004) · [`00b6100c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b6100c)
- 新版 [`00b64934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64914.md#insn-00b64934) · [`00b64940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64914.md#insn-00b64940) · [`00b64948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64914.md#insn-00b64948)

~~~diff
- 00b60ff8 ["INT_ADD", "register:40f0:8", ["const:b60ff8:8", "const:4:8"]]
- 00b60ff8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b64934 ["INT_ADD", "register:40f0:8", ["const:b64934:8", "const:4:8"]]
+ 00b64934 ["CALL", null, ["callee:00c5f650:8"]]
- 00b60ff8 bytes 4eeb0394
+ 00b64934 bytes 47eb0394
- 00b61004 ["INT_ADD", "register:40f0:8", ["const:b61004:8", "const:4:8"]]
- 00b61004 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b64940 ["INT_ADD", "register:40f0:8", ["const:b64940:8", "const:4:8"]]
+ 00b64940 ["CALL", null, ["callee:00c5f650:8"]]
- 00b61004 bytes 4beb0394
+ 00b64940 bytes 44eb0394
- 00b6100c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00b6100c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b64948 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00b64948 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b6100c bytes a90100b4
+ 00b64948 bytes a90100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f76a0de5360907591edb1ddee1ab2cb"></a>

### [`00b61140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md) → [`00b64a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64a7c.md) _ZNK8firebase26ReferenceCountedFutureImpl15GetFutureResultERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 42.11% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61188"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b64ac4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b64af0",
      "incomplete_value": true,
      "site": "00b64af4",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 3,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b61188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b61188) · [`00b611b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b611b8) · [`00b611d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b611d8)
- 新版 [`00b64af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64a7c.md#insn-00b64af4) · [`00b64b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64a7c.md#insn-00b64b14)

~~~diff
- 00b61188 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b61188 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b61188 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b61188 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b61188 bytes 0831899a
- 00b611b8 ["INT_ADD", "register:40f0:8", ["const:b611b8:8", "const:4:8"]]
- 00b611b8 ["CALL", null, ["callee:00c5f660:8"]]
+ 00b64af4 ["INT_ADD", "register:40f0:8", ["const:b64af4:8", "const:4:8"]]
+ 00b64af4 ["CALL", null, ["callee:00c5f660:8"]]
- 00b611b8 bytes e2ea0394
+ 00b64af4 bytes dbea0394
- 00b611d8 ["INT_ADD", "register:40f0:8", ["const:b611d8:8", "const:4:8"]]
- 00b611d8 ["CALL", null, ["callee:00c5f660:8"]]
+ 00b64b14 ["INT_ADD", "register:40f0:8", ["const:b64b14:8", "const:4:8"]]
+ 00b64b14 ["CALL", null, ["callee:00c5f660:8"]]
- 00b611d8 bytes daea0394
+ 00b64b14 bytes d3ea0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-438e75f211c8b446cfe5fd69d053af9c"></a>

### [`00b611f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md) → [`00b64b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64b2c.md) _ZN8firebase26ReferenceCountedFutureImpl21AddCompletionCallbackERKNS_12FutureHandleEPFvRKNS_10FutureBaseEPvES7_PFvS7_Eb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 94.50% / 新版 94.50%

CFGの説明率　旧版 52.50% / 新版 67.74%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61320"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61350"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61354"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b6122c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b6122c) · [`00b61320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b61320) · [`00b61350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b61350)
- 新版 [`00b64b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64b2c.md#insn-00b64b68)

~~~diff
- 00b6122c ["INT_ADD", "register:40f0:8", ["const:b6122c:8", "const:4:8"]]
- 00b6122c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b64b68 ["INT_ADD", "register:40f0:8", ["const:b64b68:8", "const:4:8"]]
+ 00b64b68 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b6122c bytes e5df0394
+ 00b64b68 bytes dedf0394
- 00b61320 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b61320 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b61320 bytes 280100f9
- 00b61350 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:20:8"]]
- 00b61350 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b61350 bytes 882300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c58401e765cc268d90a66d21eabd251c"></a>

### [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) → [`00b64ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64ed4.md) _ZN8firebase26ReferenceCountedFutureImpl27AddCompletionCallbackLambdaERKNS_12FutureHandleENSt6__ndk18functionIFvRKNS_10FutureBaseEEEEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b617a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md) [`00b617e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b650e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b650e4.md) [`00b6511c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6511c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 96.21% / 新版 96.21%

CFGの説明率　旧版 73.68% / 新版 68.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b64f6c",
      "incomplete_value": false,
      "site": "00b64f6c",
      "value": [
        "leaf",
        "const:b650e4:8"
      ]
    },
    "old": {
      "definition_site": "00b61630",
      "incomplete_value": false,
      "site": "00b61630",
      "value": [
        "leaf",
        "const:b617a8:8"
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61640"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61640"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b64f6c",
      "DATA",
      [
        "storage",
        "00b617a8",
        null,
        null
      ]
    ],
    [
      "unmatched:00b61644",
      "DATA",
      [
        "storage",
        "00b617e0",
        null,
        null
      ]
    ],
    [
      "unmatched:00b6170c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65060"
      ]
    ]
  ],
  "added": [
    [
      "00b64f6c",
      "DATA",
      [
        "storage",
        "00b650e4",
        null,
        null
      ]
    ],
    [
      "00b64f80",
      "DATA",
      [
        "storage",
        "00b6511c",
        null,
        null
      ]
    ],
    [
      "00b65048",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65060"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b61640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b61640) · [`00b61644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b61644) · [`00b6170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b6170c)

~~~diff
- 00b61640 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b61640 ["COPY", "tmp:1:8", ["register:40a0:8"]]
- 00b61640 ["COPY", "tmp:2:8", ["register:40a0:8"]]
- 00b61640 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b61640 bytes 945200a9
- 00b61644 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:20:8"]]
- 00b61644 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b61644 bytes 891200f9
- 00b6170c ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00b6170c ["CBRANCH", null, ["local:b20:8", "tmp:0:1"]]
- 00b6170c bytes c00000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-986e4fc6065ae6e97111e355f3c8a25e"></a>

### [`00b61830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md) → [`00b6516c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6516c.md) _ZNK8firebase26ReferenceCountedFutureImpl14IsSafeToDeleteEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d010.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60930.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 85.00% / 新版 80.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md#insn-00b61848) · [`00b6185c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md#insn-00b6185c) · [`00b61868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md#insn-00b61868)
- 新版 [`00b65184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6516c.md#insn-00b65184) · [`00b65198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6516c.md#insn-00b65198) · [`00b651a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6516c.md#insn-00b651a4)

~~~diff
- 00b61848 ["INT_ADD", "register:40f0:8", ["const:b61848:8", "const:4:8"]]
- 00b61848 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b65184 ["INT_ADD", "register:40f0:8", ["const:b65184:8", "const:4:8"]]
+ 00b65184 ["CALL", null, ["callee:00c5f650:8"]]
- 00b61848 bytes 3ae90394
+ 00b65184 bytes 33e90394
- 00b6185c ["BRANCH", null, ["local:b11:8"]]
+ 00b65198 ["BRANCH", null, ["local:b12:8"]]
- 00b6185c bytes 1a000014
+ 00b65198 bytes 1a000014
- 00b61868 ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
+ 00b651a4 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00b61868 bytes e0020054
+ 00b651a4 bytes e0020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83f12b5d657e470bee2bc914a919c2e9"></a>

### [`00b61928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md) → [`00b65264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65264.md) _ZNK8firebase26ReferenceCountedFutureImpl22IsReferencedExternallyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.71% / 新版 84.71%

CFGの説明率　旧版 42.42% / 新版 45.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61928"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61928"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6192c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b61928",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b6192c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b61930",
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
      "00b65264",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b65268",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b6526c",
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

- 旧版 [`00b61928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b61928) · [`00b6192c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b6192c) · [`00b61930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b61930)

~~~diff
- 00b61928 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b61928 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b61928 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00b61928 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b61928 bytes fa67bba9
- 00b6192c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b6192c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b6192c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b6192c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b6192c bytes f85f01a9
- 00b61930 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b61930 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b61930 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b61930 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b61930 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04ae23487ba967b51d35217a6234fd10"></a>

### [`00b61a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md) → [`00b653b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b653b8.md) _ZN8firebase26ReferenceCountedFutureImpl14SetContextDataERKNS_12FutureHandleEPvPFvS4_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfd0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c608f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608f0.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 57.89% / 新版 52.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61aec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b65428"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b653d4",
      "incomplete_value": true,
      "site": "00b653e4",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": {
      "definition_site": "00b61a98",
      "incomplete_value": true,
      "site": "00b61aa8",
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


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b61aec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6544c"
      ]
    ],
    [
      "00b65468",
      "PARAM",
      [
        "storage",
        "002b8ad5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b65428",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6544c"
      ]
    ],
    [
      "00b65468",
      "PARAM",
      [
        "storage",
        "002b97e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b61aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61aa8) · [`00b61aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61aec) · [`00b61b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61b30)
- 新版 [`00b653e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b653b8.md#insn-00b653e4) · [`00b6546c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b653b8.md#insn-00b6546c)

~~~diff
- 00b61aa8 ["INT_ADD", "register:40f0:8", ["const:b61aa8:8", "const:4:8"]]
- 00b61aa8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b653e4 ["INT_ADD", "register:40f0:8", ["const:b653e4:8", "const:4:8"]]
+ 00b653e4 ["CALL", null, ["callee:00c5f650:8"]]
- 00b61aa8 bytes a2e80394
+ 00b653e4 bytes 9be80394
- 00b61aec ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b61aec ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 00b61aec ["CBRANCH", null, ["local:b7:8", "tmp:1:1"]]
- 00b61aec bytes 29010054
- 00b61b30 ["INT_ADD", "register:40f0:8", ["const:b61b30:8", "const:4:8"]]
- 00b61b30 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6546c ["INT_ADD", "register:40f0:8", ["const:b6546c:8", "const:4:8"]]
+ 00b6546c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b61b30 bytes 00ea0394
+ 00b6546c bytes f9e90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-435bef8150ed4676b2175c833edb89ec"></a>

### [`00b61b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61b3c.md) → [`00b65478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65478.md) _ZN8firebase26ReferenceCountedFutureImpl15LastResultProxyEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfe0.md) · 呼出先 15件 [`00b61f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61f44.md) [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00b6244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6244c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c60900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60900.md) · 呼出先 15件 [`00b65880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65880.md) [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00b65d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d88.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 91.09% / 新版 91.09%

CFGの説明率　旧版 33.33% / 新版 28.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 15件, `store_condition` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61e1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61e20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b65758"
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
      "00b65530",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ],
    [
      "unmatched:00b61c20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65590"
      ]
    ],
    [
      "unmatched:00b61c8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b655f4"
      ]
    ]
  ],
  "added": [
    [
      "00b65530",
      "PARAM",
      [
        "storage",
        "00b65afc",
        null,
        null
      ]
    ],
    [
      "00b6555c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65590"
      ]
    ],
    [
      "00b655c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b655f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b61c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61b3c.md#insn-00b61c00) · [`00b61c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61b3c.md#insn-00b61c08) · [`00b61c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61b3c.md#insn-00b61c14)
- 新版 [`00b6553c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65478.md#insn-00b6553c) · [`00b65544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65478.md#insn-00b65544) · [`00b65550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65478.md#insn-00b65550)

~~~diff
- 00b61c00 ["INT_ADD", "register:40f0:8", ["const:b61c00:8", "const:4:8"]]
- 00b61c00 ["CALL", null, ["callee:00c5f850:8"]]
+ 00b6553c ["INT_ADD", "register:40f0:8", ["const:b6553c:8", "const:4:8"]]
+ 00b6553c ["CALL", null, ["callee:00c5f850:8"]]
- 00b61c00 bytes cce80394
+ 00b6553c bytes c5e80394
- 00b61c08 ["INT_ADD", "register:40f0:8", ["const:b61c08:8", "const:4:8"]]
- 00b61c08 ["CALL", null, ["callee:00c5f660:8"]]
+ 00b65544 ["INT_ADD", "register:40f0:8", ["const:b65544:8", "const:4:8"]]
+ 00b65544 ["CALL", null, ["callee:00c5f660:8"]]
- 00b61c08 bytes 4ee80394
+ 00b65544 bytes 47e80394
- 00b61c14 ["INT_ADD", "register:40f0:8", ["const:b61c14:8", "const:4:8"]]
- 00b61c14 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b65550 ["INT_ADD", "register:40f0:8", ["const:b65550:8", "const:4:8"]]
+ 00b65550 ["CALL", null, ["callee:00c5f650:8"]]
- 00b61c14 bytes 47e80394
+ 00b65550 bytes 40e80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93f3f4d40b7e4692b8ffecf958c1b5df"></a>

### [`00b61f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61f44.md) → [`00b65880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65880.md) FUN_00b65880

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b61b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61b3c.md) · 呼出先 6件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md)
- 新版 呼出元 1件 [`00b65478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65478.md) · 呼出先 6件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.73% / 新版 79.73%

CFGの説明率　旧版 18.18% / 新版 15.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b6590c",
      "incomplete_value": true,
      "site": "00b65910",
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
    "old": {
      "definition_site": "00b61fd0",
      "incomplete_value": true,
      "site": "00b61fd4",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b61fdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b65918"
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
      "unmatched:00b61f84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b658d8"
      ]
    ],
    [
      "00b65908",
      "READ",
      [
        "storage",
        "00c9cad8",
        null,
        "pointer"
      ]
    ],
    [
      "00b6590c",
      "READ",
      [
        "storage",
        "01127358",
        "_ZN8firebase26ReferenceCountedFutureImpl14kInvalidHandleE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b658c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b658d8"
      ]
    ],
    [
      "00b65908",
      "READ",
      [
        "storage",
        "00ca07f8",
        null,
        "pointer"
      ]
    ],
    [
      "00b6590c",
      "READ",
      [
        "storage",
        "011561c8",
        "_ZN8firebase26ReferenceCountedFutureImpl14kInvalidHandleE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b61f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61f44.md#insn-00b61f84) · [`00b61fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61f44.md#insn-00b61fdc) · [`00b61fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61f44.md#insn-00b61fe0)

~~~diff
- 00b61f84 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 00b61f84 bytes c0000054
- 00b61fdc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8:8"]]
- 00b61fdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b61fdc bytes a00600f9
- 00b61fe0 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00b61fe0 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00b61fe0 bytes 600100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e176541fd974ed1b5f43c789d6de4123"></a>

### [`00b6206c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6206c.md) → [`00b659a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b659a8.md) _ZN8firebase10CleanupMgrEPNS_6detail18FutureApiInterfaceE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-64871c8a7f5c054f8bcdedcf9e265296"></a>

### [`00b62074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md) → [`00b659b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b659b0.md) _ZN8firebase26ReferenceCountedFutureImpl18ForceReleaseFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cff0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60910.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 35.29% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b620ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b659e8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b659d8",
      "incomplete_value": true,
      "site": "00b659dc",
      "value": [
        "live",
        "register:4098:8"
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
      "unmatched:00b620ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65a1c"
      ]
    ]
  ],
  "added": [
    [
      "00b659e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65a1c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b620a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md#insn-00b620a0) · [`00b620ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md#insn-00b620ac)
- 新版 [`00b659dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b659b0.md#insn-00b659dc) · [`00b659e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b659b0.md#insn-00b659e8)

~~~diff
- 00b620a0 ["INT_ADD", "register:40f0:8", ["const:b620a0:8", "const:4:8"]]
- 00b620a0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b659dc ["INT_ADD", "register:40f0:8", ["const:b659dc:8", "const:4:8"]]
+ 00b659dc ["CALL", null, ["callee:00c5f650:8"]]
- 00b620a0 bytes 24e70394
+ 00b659dc bytes 1de70394
- 00b620ac ["INT_EQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00b620ac ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b620ac bytes aa0100b4
+ 00b659e8 ["INT_EQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
+ 00b659e8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00b659e8 bytes aa0100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77f01ce1752e6ef33957922e23bb2732"></a>

### [`00b6212c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6212c.md) → [`00b65a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65a68.md) _ZN8firebase26ReferenceCountedFutureImpl12MarkOrphanedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b62144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6212c.md#insn-00b62144)
- 新版 [`00b65a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65a68.md#insn-00b65a80)

~~~diff
- 00b62144 ["INT_ADD", "register:40f0:8", ["const:b62144:8", "const:4:8"]]
- 00b62144 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b65a80 ["INT_ADD", "register:40f0:8", ["const:b65a80:8", "const:4:8"]]
+ 00b65a80 ["CALL", null, ["callee:00c5f650:8"]]
- 00b62144 bytes fbe60394
+ 00b65a80 bytes f4e60394
~~~


<a id="compare-ad99a0db699a19b49720af2d2645da76"></a>

### [`00b62278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62278.md) → [`00b65bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65bb4.md) _ZN8firebase12FutureHandleaSERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c150.md) · 呼出先 3件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c5fa70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa70.md) · 呼出先 3件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 65.71% / 新版 65.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62278"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62278"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6227c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b62278",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b6227c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b622c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65c30"
      ]
    ]
  ],
  "added": [
    [
      "00b65bb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b65bb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b65c04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65c30"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62278.md#insn-00b62278) · [`00b6227c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62278.md#insn-00b6227c) · [`00b6229c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62278.md#insn-00b6229c)
- 新版 [`00b65bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65bb4.md#insn-00b65bd8)

~~~diff
- 00b62278 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b62278 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b62278 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b62278 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b62278 bytes f44fbea9
- 00b6227c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b6227c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b6227c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b6227c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b6227c bytes fd7b01a9
- 00b6229c ["INT_ADD", "register:40f0:8", ["const:b6229c:8", "const:4:8"]]
- 00b6229c ["CALL", null, ["callee:00c5f860:8"]]
+ 00b65bd8 ["INT_ADD", "register:40f0:8", ["const:b65bd8:8", "const:4:8"]]
+ 00b65bd8 ["CALL", null, ["callee:00c5f860:8"]]
- 00b6229c bytes 29e70394
+ 00b65bd8 bytes 22e70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-539fb4e96ed84afc18eb680184e1cdf1"></a>

### [`00b62304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md) → [`00b65c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65c40.md) _ZN8firebase12FutureHandleC1EOS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf90.md) · 呼出先 3件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c608b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608b0.md) · 呼出先 3件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 25.00% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6232c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b65c68"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62340"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b6232c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65c90"
      ]
    ],
    [
      "unmatched:00b6233c",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62340",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f850"
      ]
    ]
  ],
  "added": [
    [
      "00b65c68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65c90"
      ]
    ],
    [
      "00b65c78",
      "PARAM",
      [
        "storage",
        "00b65afc",
        null,
        null
      ]
    ],
    [
      "00b65c7c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f850"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b6232c) · [`00b62340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b62340) · [`00b62350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b62350)
- 新版 [`00b65c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65c40.md#insn-00b65c8c)

~~~diff
- 00b6232c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00b6232c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b6232c bytes 490100b4
- 00b62340 ["INT_ADD", "register:40f0:8", ["const:b62340:8", "const:4:8"]]
- 00b62340 ["CALL", null, ["callee:00c5f850:8"]]
- 00b62340 bytes fce60394
- 00b62350 ["INT_ADD", "register:40f0:8", ["const:b62350:8", "const:4:8"]]
- 00b62350 ["CALL", null, ["callee:00c5f860:8"]]
+ 00b65c8c ["INT_ADD", "register:40f0:8", ["const:b65c8c:8", "const:4:8"]]
+ 00b65c8c ["CALL", null, ["callee:00c5f860:8"]]
- 00b62350 bytes fce60394
+ 00b65c8c bytes f5e60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1901eb7c847e25d7895be6fd5c289fd6"></a>

### [`00b62364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md) → [`00b65ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65ca0.md) _ZN8firebase12FutureHandleaSEOS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfa0.md) · 呼出先 3件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c608c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608c0.md) · 呼出先 3件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 72.97% / 新版 72.97%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b623b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b623b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b65cec"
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
      "unmatched:00b6237c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65ce0"
      ]
    ],
    [
      "unmatched:00b623bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65d20"
      ]
    ],
    [
      "unmatched:00b623c8",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b65cb8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65ce0"
      ]
    ],
    [
      "00b65cf8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b65d20"
      ]
    ],
    [
      "00b65d04",
      "PARAM",
      [
        "storage",
        "00b65afc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6237c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b6237c) · [`00b623b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b623b0) · [`00b623b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b623b8)

~~~diff
- 00b6237c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b6237c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b6237c bytes 480100b4
- 00b623b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8:8"]]
- 00b623b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b623b0 bytes 680600f9
- 00b623b8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b623b8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b623b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b623b8 bytes 9f0200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44e1d6048d03828d6384d383cff6a95e"></a>

### [`00b623f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md) → [`00b65d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d34.md) _ZN8firebase12FutureHandle6DetachEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) · 呼出先 1件 [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c5fa40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa40.md) · 呼出先 1件 [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b623f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b623fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b623fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b623f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b623fc",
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
      "00b65d34",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b65d38",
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

- 旧版 [`00b623f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md#insn-00b623f8) · [`00b623fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md#insn-00b623fc) · [`00b62418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md#insn-00b62418)
- 新版 [`00b65d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d34.md#insn-00b65d54)

~~~diff
- 00b623f8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b623f8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b623f8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b623f8 bytes f30f1ef8
- 00b623fc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b623fc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b623fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b623fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b623fc bytes fd7b01a9
- 00b62418 ["INT_ADD", "register:40f0:8", ["const:b62418:8", "const:4:8"]]
- 00b62418 ["CALL", null, ["callee:00c5f860:8"]]
+ 00b65d54 ["INT_ADD", "register:40f0:8", ["const:b65d54:8", "const:4:8"]]
+ 00b65d54 ["CALL", null, ["callee:00c5f860:8"]]
- 00b62418 bytes cae60394
+ 00b65d54 bytes c3e60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-478b7c6db41d303ce20c2037abfa1e07"></a>

### [`00b62450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62450.md) → [`00b65d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d8c.md) _ZNSt6__ndk16vectorIN8firebase12FutureHandleENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d020.md) · 呼出先 6件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c60940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60940.md) · 呼出先 6件 [`00b65afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65afc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.34% / 新版 79.34%

CFGの説明率　旧版 54.05% / 新版 43.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62450"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62454"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62454"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b62450",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62454",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62458",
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
      "00b65d8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b65d90",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b65d94",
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

- 旧版 [`00b62450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62450.md#insn-00b62450) · [`00b62454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62450.md#insn-00b62454) · [`00b62458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62450.md#insn-00b62458)

~~~diff
- 00b62450 ["COPY", "tmp:0:8", ["register:40d8:8"]]
- 00b62450 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00b62450 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b62450 bytes fb0f1af8
- 00b62454 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b62454 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b62454 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b62454 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62454 bytes fa6701a9
- 00b62458 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b62458 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b62458 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b62458 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62458 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdce8c217638d36a8859a81518163a98"></a>

### [`00b626e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b626e4.md) → [`00b66020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66020.md) _ZN8firebase17ModuleInitializerC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf70.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f890.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies, store_value

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b66038",
      "incomplete_value": true,
      "site": "00b6603c",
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
      "definition_site": "00b626fc",
      "incomplete_value": true,
      "site": "00b62700",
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
    "new": null,
    "old": {
      "definition_site": "00b62718",
      "incomplete_value": true,
      "site": "00b62724",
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
            "const:130:8"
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
      "00b66030",
      "READ",
      [
        "storage",
        "00c9cb18",
        null,
        "pointer"
      ]
    ],
    [
      "00b6603c",
      "DATA",
      [
        "storage",
        "00c91808",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00b66030",
      "READ",
      [
        "storage",
        "00ca0838",
        null,
        "pointer"
      ]
    ],
    [
      "00b6603c",
      "DATA",
      [
        "storage",
        "00c95528",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b626e4.md#insn-00b62724) · [`00b626f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b626e4.md#insn-00b626f0) · [`00b626f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b626e4.md#insn-00b626f4)
- 新版 [`00b66060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66020.md#insn-00b66060) · [`00b6602c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66020.md#insn-00b6602c) · [`00b66030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66020.md#insn-00b66030)

~~~diff
- 00b62724 ["INT_ADD", "register:40f0:8", ["const:b62724:8", "const:4:8"]]
- 00b62724 ["CALL", null, ["callee:00c5f830:8"]]
+ 00b66060 ["INT_ADD", "register:40f0:8", ["const:b66060:8", "const:4:8"]]
+ 00b66060 ["CALL", null, ["callee:00c5f830:8"]]
- 00b62724 bytes fbe50394
+ 00b66060 bytes f4e50394
- 00b626f0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00b6602c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00b626f0 bytes c80900d0
+ 00b6602c bytes c80900d0
- 00b626f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b18:8"]]
- 00b626f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66030 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:838:8"]]
+ 00b66030 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b626f4 bytes 088d45f9
+ 00b66030 bytes 081d44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a84f069c9b11afc0bec76947ab84afdf"></a>

### [`00b62808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md) → [`00b66144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66144.md) _ZN8firebase17ModuleInitializer10InitializeEPNS_3AppEPvPFNS_10InitResultES2_S3_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d080.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c609a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 79.07% / 新版 79.07%

CFGの説明率　旧版 35.71% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6280c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6280c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62810"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b6280c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62810",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b66180",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b62890"
      ]
    ]
  ],
  "added": [
    [
      "00b66148",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b6614c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b66180",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b661cc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6280c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b6280c) · [`00b62810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b62810) · [`00b6288c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b6288c)

~~~diff
- 00b6280c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b6280c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b6280c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b6280c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b6280c bytes f85f01a9
- 00b62810 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b62810 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b62810 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b62810 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62810 bytes f65702a9
- 00b6288c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b6288c ["RETURN", null, ["register:0:8"]]
- 00b6288c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e31b342ffd4971ac14c8830148a124a"></a>

### [`00b628b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md) → [`00b661f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b661f0.md) _ZN8firebase17ModuleInitializer10InitializeEPNS_3AppEPvPKPFNS_10InitResultES2_S3_Em

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d080.md) · 呼出先 14件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 1件 [`00c609a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609a0.md) · 呼出先 14件 [`00b663a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b663a4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.57% / 新版 82.57%

CFGの説明率　旧版 2.22% / 新版 3.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_condition` 2件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b628c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b628c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b628c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b628c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b628c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b66234",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b629e0"
      ]
    ]
  ],
  "added": [
    [
      "00b66200",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b66204",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b66234",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6631c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b628c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b628c4) · [`00b628c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b628c8) · [`00b62908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b62908)
- 新版 [`00b66244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b661f0.md#insn-00b66244)

~~~diff
- 00b628c4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b628c4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b628c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00b628c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b628c4 bytes f44f07a9
- 00b628c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b628c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b628c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b628c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b628c8 bytes fd7b08a9
- 00b62908 ["INT_ADD", "register:40f0:8", ["const:b62908:8", "const:4:8"]]
- 00b62908 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00b66244 ["INT_ADD", "register:40f0:8", ["const:b66244:8", "const:4:8"]]
+ 00b66244 ["CALL", null, ["callee:00c5fa50:8"]]
- 00b62908 bytes 0ae60394
+ 00b66244 bytes 03e60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0e2d2ff7a525ffa78f587e693f0bc74"></a>

### [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) → [`00b663a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b663a4.md) FUN_00b663a4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b628b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md) [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) · 呼出先 15件 [`00b63c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c08.md) [`00b63c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c20.md) [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00b661f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b661f0.md) [`00b67568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67568.md) · 呼出先 15件 [`00b67544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67544.md) [`00b6755c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b6755c.md) [`00b67568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67568.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.92% / 新版 84.92%

CFGの説明率　旧版 44.00% / 新版 40.74%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62a6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62a6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62a70"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b62a6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62a70",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62a74",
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
      "00b663a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b663ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b663b0",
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

- 旧版 [`00b62a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62a6c) · [`00b62a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62a70) · [`00b62a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62a74)

~~~diff
- 00b62a6c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b62a6c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b62a6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b62a6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62a6c bytes f65708a9
- 00b62a70 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b62a70 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b62a70 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00b62a70 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62a70 bytes f44f09a9
- 00b62a74 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b62a74 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b62a74 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00b62a74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62a74 bytes fd7b0aa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66489fb036d9b09f7a3f77be241157b6"></a>

### [`00b62cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62cc0.md) → [`00b665fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b665fc.md) _ZN8firebase11AppCallback19NotifyAllAppCreatedEPNS_3AppEPNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_10In

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5caa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5caa0.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)
- 新版 呼出元 1件 [`00c603c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603c0.md) · 呼出先 8件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 92.37% / 新版 92.37%

CFGの説明率　旧版 40.82% / 新版 48.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62dd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b66714"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66670",
      "incomplete_value": true,
      "site": "00b66670",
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
      "definition_site": "00b62d34",
      "incomplete_value": true,
      "site": "00b62d34",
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
      "00b66654",
      "READ",
      [
        "storage",
        "00c9caf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b66658",
      "READ",
      [
        "storage",
        "01127370",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66668",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b66654",
      "READ",
      [
        "storage",
        "00ca0810",
        null,
        "pointer"
      ]
    ],
    [
      "00b66658",
      "READ",
      [
        "storage",
        "011561e0",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66668",
      "READ",
      [
        "storage",
        "00ca0808",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62cc0.md#insn-00b62d04) · [`00b62d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62cc0.md#insn-00b62d24) · [`00b62d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62cc0.md#insn-00b62d34)
- 新版 [`00b66640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b665fc.md#insn-00b66640) · [`00b66660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b665fc.md#insn-00b66660) · [`00b66670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b665fc.md#insn-00b66670)

~~~diff
- 00b62d04 ["INT_ADD", "register:40f0:8", ["const:b62d04:8", "const:4:8"]]
- 00b62d04 ["CALL", null, ["callee:00c609d0:8"]]
+ 00b66640 ["INT_ADD", "register:40f0:8", ["const:b66640:8", "const:4:8"]]
+ 00b66640 ["CALL", null, ["callee:00c609d0:8"]]
- 00b62d04 bytes ebe80394
+ 00b66640 bytes e4e80394
- 00b62d24 ["INT_ADD", "register:40f0:8", ["const:b62d24:8", "const:4:8"]]
- 00b62d24 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b66660 ["INT_ADD", "register:40f0:8", ["const:b66660:8", "const:4:8"]]
+ 00b66660 ["CALL", null, ["callee:00c5f650:8"]]
- 00b62d24 bytes 03e40394
+ 00b66660 bytes fce30394
- 00b62d34 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b62d34 ["CBRANCH", null, ["local:b30:8", "tmp:0:1"]]
+ 00b66670 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b66670 ["CBRANCH", null, ["local:b24:8", "tmp:0:1"]]
- 00b62d34 bytes 480900b4
+ 00b66670 bytes 480900b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb9de3c749c46679916d0ff88ea96935"></a>

### [`00b62e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62e98.md) → [`00b667d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b667d4.md) _ZN8firebase11AppCallback21NotifyAllAppDestroyedEPNS_3AppE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cab0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c603d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c603d0.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 80.00% / 新版 86.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66808",
      "incomplete_value": true,
      "site": "00b66808",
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
      "definition_site": "00b62ecc",
      "incomplete_value": true,
      "site": "00b62ecc",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b667f4",
      "incomplete_value": true,
      "site": "00b667f8",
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
    "old": {
      "definition_site": "00b62eb8",
      "incomplete_value": true,
      "site": "00b62ebc",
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
      "00b667e8",
      "READ",
      [
        "storage",
        "00c9caf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b667f0",
      "READ",
      [
        "storage",
        "01127370",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66800",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b667e8",
      "READ",
      [
        "storage",
        "00ca0810",
        null,
        "pointer"
      ]
    ],
    [
      "00b667f0",
      "READ",
      [
        "storage",
        "011561e0",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66800",
      "READ",
      [
        "storage",
        "00ca0808",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62e98.md#insn-00b62ebc) · [`00b62ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62e98.md#insn-00b62ea8) · [`00b62eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62e98.md#insn-00b62eac)
- 新版 [`00b667f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b667d4.md#insn-00b667f8) · [`00b667e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b667d4.md#insn-00b667e4) · [`00b667e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b667d4.md#insn-00b667e8)

~~~diff
- 00b62ebc ["INT_ADD", "register:40f0:8", ["const:b62ebc:8", "const:4:8"]]
- 00b62ebc ["CALL", null, ["callee:00c5f650:8"]]
+ 00b667f8 ["INT_ADD", "register:40f0:8", ["const:b667f8:8", "const:4:8"]]
+ 00b667f8 ["CALL", null, ["callee:00c5f650:8"]]
- 00b62ebc bytes 9de30394
+ 00b667f8 bytes 96e30394
- 00b62ea8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00b667e4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00b62ea8 bytes c80900d0
+ 00b667e4 bytes c80900d0
- 00b62eac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:af0:8"]]
- 00b62eac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b667e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:810:8"]]
+ 00b667e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b62eac bytes 087945f9
+ 00b667e8 bytes 080944f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-085994bbb0074a04a320616f804e0d12"></a>

### [`00b62f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62f6c.md) → [`00b668a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b668a8.md) _ZN8firebase11AppCallback16GetEnabledByNameEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf00.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5f820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f820.md) · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_store_alignment

命令の説明率　旧版 86.59% / 新版 86.59%

CFGの説明率　旧版 78.26% / 新版 90.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 11件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62f70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62f70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b62f74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b62f70",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62f74",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b62f78",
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
      "00b668ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b668b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b668b4",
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

- 旧版 [`00b62f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62f6c.md#insn-00b62f70) · [`00b62f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62f6c.md#insn-00b62f74) · [`00b62f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62f6c.md#insn-00b62f78)

~~~diff
- 00b62f70 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b62f70 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b62f70 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b62f70 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62f70 bytes fa6702a9
- 00b62f74 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b62f74 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b62f74 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b62f74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62f74 bytes f85f03a9
- 00b62f78 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b62f78 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b62f78 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b62f78 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b62f78 bytes f65704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71bfe88654e35cc34f9b6a2f5fc74445"></a>

### [`00b630b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md) → [`00b669f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b669f0.md) _ZN8firebase11AppCallback16SetEnabledByNameEPKcb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 65.00% / 新版 61.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66a44",
      "incomplete_value": true,
      "site": "00b66a44",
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
      "definition_site": "00b63108",
      "incomplete_value": true,
      "site": "00b63108",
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
      "site": "00b631c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63208"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b66a28",
      "READ",
      [
        "storage",
        "00c9caf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b66a2c",
      "READ",
      [
        "storage",
        "01127370",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66a3c",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b66a28",
      "READ",
      [
        "storage",
        "00ca0810",
        null,
        "pointer"
      ]
    ],
    [
      "00b66a2c",
      "READ",
      [
        "storage",
        "011561e0",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66a3c",
      "READ",
      [
        "storage",
        "00ca0808",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b630f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b630f8) · [`00b631c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b631c4) · [`00b631d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b631d4)
- 新版 [`00b66a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b669f0.md#insn-00b66a34) · [`00b66b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b669f0.md#insn-00b66b10)

~~~diff
- 00b630f8 ["INT_ADD", "register:40f0:8", ["const:b630f8:8", "const:4:8"]]
- 00b630f8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b66a34 ["INT_ADD", "register:40f0:8", ["const:b66a34:8", "const:4:8"]]
+ 00b66a34 ["CALL", null, ["callee:00c5f650:8"]]
- 00b630f8 bytes 0ee30394
+ 00b66a34 bytes 07e30394
- 00b631c4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b631c4 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b631c4 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b631c4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b631c4 bytes 2211889a
- 00b631d4 ["INT_ADD", "register:40f0:8", ["const:b631d4:8", "const:4:8"]]
- 00b631d4 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00b66b10 ["INT_ADD", "register:40f0:8", ["const:b66b10:8", "const:4:8"]]
+ 00b66b10 ["CALL", null, ["callee:00c5fd80:8"]]
- 00b631d4 bytes a3e40394
+ 00b66b10 bytes 9ce40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20e2c8b217926aad9897052856bd5515"></a>

### [`00b63234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63234.md) → [`00b66b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66b70.md) _ZN8firebase11AppCallback13SetEnabledAllEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 72.97% / 新版 72.97%

CFGの説明率　旧版 77.78% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66ba8",
      "incomplete_value": true,
      "site": "00b66ba8",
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
      "definition_site": "00b6326c",
      "incomplete_value": true,
      "site": "00b6326c",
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
      "site": "00b63288"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b632a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b66b88",
      "READ",
      [
        "storage",
        "00c9caf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b66b90",
      "READ",
      [
        "storage",
        "01127370",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66ba0",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b66b88",
      "READ",
      [
        "storage",
        "00ca0810",
        null,
        "pointer"
      ]
    ],
    [
      "00b66b90",
      "READ",
      [
        "storage",
        "011561e0",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66ba0",
      "READ",
      [
        "storage",
        "00ca0808",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6325c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63234.md#insn-00b6325c) · [`00b6326c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63234.md#insn-00b6326c) · [`00b63288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63234.md#insn-00b63288)
- 新版 [`00b66b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66b70.md#insn-00b66b98) · [`00b66ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66b70.md#insn-00b66ba8)

~~~diff
- 00b6325c ["INT_ADD", "register:40f0:8", ["const:b6325c:8", "const:4:8"]]
- 00b6325c ["CALL", null, ["callee:00c5f650:8"]]
+ 00b66b98 ["INT_ADD", "register:40f0:8", ["const:b66b98:8", "const:4:8"]]
+ 00b66b98 ["CALL", null, ["callee:00c5f650:8"]]
- 00b6325c bytes b5e20394
+ 00b66b98 bytes aee20394
- 00b6326c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b6326c ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00b66ba8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b66ba8 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00b6326c bytes c80600b4
+ 00b66ba8 bytes c80600b4
- 00b63288 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b63288 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b63288 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b63288 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b63288 bytes 2111889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e9043569e7a360a391737489ea93296"></a>

### [`00b6335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md) → [`00b66c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66c98.md) _ZN8firebase11AppCallback11AddCallbackEPS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f810.md) · 呼出先 11件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 95.54% / 新版 95.54%

CFGの説明率　旧版 92.86% / 新版 88.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 4件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6338c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b66cc8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63398"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b6338c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b63390",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b63394",
      "READ",
      [
        "storage",
        "01127368",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66cc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b66ccc",
      "READ",
      [
        "storage",
        "00ca0808",
        null,
        "pointer"
      ]
    ],
    [
      "00b66cd0",
      "READ",
      [
        "storage",
        "011561d8",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6338c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b6338c) · [`00b63398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b63398) · [`00b6346c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b6346c)
- 新版 [`00b66da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66c98.md#insn-00b66da8)

~~~diff
- 00b6338c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00b6338c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b6338c bytes e81700f9
- 00b63398 ["INT_NOTEQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00b63398 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b63398 bytes 340100b5
- 00b6346c ["INT_ADD", "register:40f0:8", ["const:b6346c:8", "const:4:8"]]
- 00b6346c ["CALL", null, ["callee:00c5fa30:8"]]
+ 00b66da8 ["INT_ADD", "register:40f0:8", ["const:b66da8:8", "const:4:8"]]
+ 00b66da8 ["CALL", null, ["callee:00c5fa30:8"]]
- 00b6346c bytes 29e30394
+ 00b66da8 bytes 22e30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35843645f3622a1eb05e0b24902a6ab7"></a>

### [`00b635d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b635d0.md) → [`00b66f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66f0c.md) _ZN8firebase16StaticFutureData26CleanupFutureDataForModuleEPKv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d070.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 1件 [`00c60990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60990.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8a0.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 84.06% / 新版 84.06%

CFGの説明率　旧版 70.37% / 新版 59.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66f40",
      "incomplete_value": true,
      "site": "00b66f40",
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
      "definition_site": "00b63604",
      "incomplete_value": true,
      "site": "00b63604",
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
      "site": "00b63610"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63688"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b66f20",
      "READ",
      [
        "storage",
        "00c9cb00",
        null,
        "pointer"
      ]
    ],
    [
      "00b66f28",
      "READ",
      [
        "storage",
        "01127378",
        "_ZN8firebase16StaticFutureData16s_futures_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66f38",
      "READ",
      [
        "storage",
        "00c9caf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b66f20",
      "READ",
      [
        "storage",
        "00ca0820",
        null,
        "pointer"
      ]
    ],
    [
      "00b66f28",
      "READ",
      [
        "storage",
        "011561e8",
        "_ZN8firebase16StaticFutureData16s_futures_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b66f38",
      "READ",
      [
        "storage",
        "00ca0818",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b635f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b635d0.md#insn-00b635f4) · [`00b63604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b635d0.md#insn-00b63604) · [`00b63610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b635d0.md#insn-00b63610)
- 新版 [`00b66f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66f0c.md#insn-00b66f30) · [`00b66f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b66f0c.md#insn-00b66f40)

~~~diff
- 00b635f4 ["INT_ADD", "register:40f0:8", ["const:b635f4:8", "const:4:8"]]
- 00b635f4 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b66f30 ["INT_ADD", "register:40f0:8", ["const:b66f30:8", "const:4:8"]]
+ 00b66f30 ["CALL", null, ["callee:00c5f650:8"]]
- 00b635f4 bytes cfe10394
+ 00b66f30 bytes c8e10394
- 00b63604 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b63604 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
+ 00b66f40 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b66f40 ["CBRANCH", null, ["local:b21:8", "tmp:0:1"]]
- 00b63604 bytes 680600b4
+ 00b66f40 bytes 680600b4
- 00b63610 ["INT_EQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00b63610 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00b63610 bytes 0a0600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0573c28b0a881dacd564692ab8d5cd49"></a>

### [`00b636e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b636e4.md) → [`00b67020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67020.md) _ZN8firebase16StaticFutureData22GetFutureDataForModuleEPKvi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d060.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf70.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c60980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60980.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f890.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 63.04% / 新版 70.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b67060",
      "incomplete_value": true,
      "site": "00b67060",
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
      "definition_site": "00b63724",
      "incomplete_value": true,
      "site": "00b63724",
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
      "site": "00b6378c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b670c8"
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
      "00b6703c",
      "READ",
      [
        "storage",
        "00c9cb00",
        null,
        "pointer"
      ]
    ],
    [
      "00b67048",
      "READ",
      [
        "storage",
        "01127378",
        "_ZN8firebase16StaticFutureData16s_futures_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b67058",
      "READ",
      [
        "storage",
        "00c9caf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b6703c",
      "READ",
      [
        "storage",
        "00ca0820",
        null,
        "pointer"
      ]
    ],
    [
      "00b67048",
      "READ",
      [
        "storage",
        "011561e8",
        "_ZN8firebase16StaticFutureData16s_futures_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b67058",
      "READ",
      [
        "storage",
        "00ca0818",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b63714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b636e4.md#insn-00b63714) · [`00b63724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b636e4.md#insn-00b63724) · [`00b6378c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b636e4.md#insn-00b6378c)
- 新版 [`00b67050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67020.md#insn-00b67050) · [`00b67060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67020.md#insn-00b67060)

~~~diff
- 00b63714 ["INT_ADD", "register:40f0:8", ["const:b63714:8", "const:4:8"]]
- 00b63714 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b67050 ["INT_ADD", "register:40f0:8", ["const:b67050:8", "const:4:8"]]
+ 00b67050 ["CALL", null, ["callee:00c5f650:8"]]
- 00b63714 bytes 87e10394
+ 00b67050 bytes 80e10394
- 00b63724 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00b63724 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b67060 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00b67060 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b63724 bytes 800000b4
+ 00b67060 bytes 800000b4
- 00b6378c ["INT_NOTEQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00b6378c ["CBRANCH", null, ["local:b30:8", "tmp:0:1"]]
- 00b6378c bytes 950600b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-044fc6f644cbc436ce6b6a625219ede2"></a>

### [`00b63ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md) → [`00b67400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67400.md) _ZN8firebase19CreateApiIdentifierEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d090.md) · 呼出先 2件 [`00b63b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md) [`00c59920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59920.md)
- 新版 呼出元 1件 [`00c609b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609b0.md) · 呼出先 2件 [`00b674a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b674a0.md) [`00c5d240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d240.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6741c",
      "READ",
      [
        "storage",
        "01127388",
        null,
        "undefined4"
      ]
    ],
    [
      "unmatched:00b63b10",
      "WRITE",
      [
        "storage",
        "01127388",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b6741c",
      "READ",
      [
        "storage",
        "011561f8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6744c",
      "WRITE",
      [
        "storage",
        "011561f8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b63b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63b08) · [`00b63b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63b0c) · [`00b63b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63b10)

~~~diff
- 00b63b08 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00b63b08 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b63b08 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00b63b08 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00b63b08 bytes bf7e00a9
- 00b63b0c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:10:8"]]
- 00b63b0c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b63b0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b63b0c bytes bf0a00f9
- 00b63b10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:388:8"]]
- 00b63b10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00b63b10 bytes 098903b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b86b3b1536179c1faee411f4a8a6517"></a>

### [`00b63b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md) → [`00b674a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b674a0.md) FUN_00b674a0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b63ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0f0.md)
- 新版 呼出元 1件 [`00b67400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67400.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c60a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a10.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 58.54% / 新版 58.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63b6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b63b68",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b63b6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b63b74",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b674a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b674a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b674b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b63b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md#insn-00b63b68) · [`00b63b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md#insn-00b63b6c) · [`00b63b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md#insn-00b63b74)

~~~diff
- 00b63b68 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b63b68 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b63b68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00b63b68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b63b68 bytes fc4f0fa9
- 00b63b6c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b63b6c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b63b6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00b63b6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b63b6c bytes fd7b10a9
- 00b63b74 ["COPY", "tmp:0:8", ["register:4020:8"]]
- 00b63b74 ["COPY", "tmp:1:8", ["register:4028:8"]]
- 00b63b74 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b63b74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b63b74 bytes e41708a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d7b033c8cfff524db56c4e3fc7e5d1b"></a>

### [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) → [`00b67568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67568.md) FUN_00b67568

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) · 呼出先 12件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 1件 [`00b663a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b663a4.md) · 呼出先 12件 [`00b663a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b66/00b663a4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 95.06% / 新版 95.06%

CFGの説明率　旧版 80.00% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b63c74"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b675f8",
      "incomplete_value": false,
      "site": "00b675fc",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b63cbc",
      "incomplete_value": false,
      "site": "00b63cc0",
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
            "const:1b1:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6762c",
      "incomplete_value": false,
      "site": "00b67630",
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
            "const:36:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b63cf0",
      "incomplete_value": false,
      "site": "00b63cf4",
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
            "const:37f:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b675f8",
      "PARAM",
      [
        "storage",
        "002ae1b1",
        null,
        "string"
      ]
    ],
    [
      "00b6762c",
      "PARAM",
      [
        "storage",
        "002af37f",
        null,
        "string"
      ]
    ],
    [
      "00b67658",
      "PARAM",
      [
        "storage",
        "0029fa34",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b675f8",
      "PARAM",
      [
        "storage",
        "002aee68",
        null,
        "string"
      ]
    ],
    [
      "00b6762c",
      "PARAM",
      [
        "storage",
        "002b0036",
        null,
        "string"
      ]
    ],
    [
      "00b67658",
      "PARAM",
      [
        "storage",
        "002a06b4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b63c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63c74) · [`00b63cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63cc0) · [`00b63cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63cf4)
- 新版 [`00b675fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67568.md#insn-00b675fc) · [`00b67630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67568.md#insn-00b67630)

~~~diff
- 00b63c74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b63c74 ["INT_ADD", "register:40f0:8", ["const:b63c74:8", "const:4:8"]]
- 00b63c74 ["CALLIND", null, ["register:0:8"]]
- 00b63c74 bytes 00013fd6
- 00b63cc0 ["INT_ADD", "register:40f0:8", ["const:b63cc0:8", "const:4:8"]]
- 00b63cc0 ["CALL", null, ["callee:00c5fc30:8"]]
+ 00b675fc ["INT_ADD", "register:40f0:8", ["const:b675fc:8", "const:4:8"]]
+ 00b675fc ["CALL", null, ["callee:00c5fc30:8"]]
- 00b63cc0 bytes 94e10394
+ 00b675fc bytes 8de10394
- 00b63cf4 ["INT_ADD", "register:40f0:8", ["const:b63cf4:8", "const:4:8"]]
- 00b63cf4 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b67630 ["INT_ADD", "register:40f0:8", ["const:b67630:8", "const:4:8"]]
+ 00b67630 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b63cf4 bytes b7e00394
+ 00b67630 bytes b0e00394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9455fd18daf7f627a8c0a8830f9362a"></a>

### [`00b640dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md) → [`00b67a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67a18.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN8firebase11AppCallbackEEENS_19__map_value_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c609e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609e0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 80.00% / 新版 64.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64104"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6411c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64120"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b64104",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b67b08"
      ]
    ]
  ],
  "added": [
    [
      "00b67a40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b67b08"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md#insn-00b64104) · [`00b6411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md#insn-00b6411c) · [`00b64120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md#insn-00b64120)

~~~diff
- 00b64104 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 00b64104 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00b64104 bytes 570600b4
- 00b6411c ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b6411c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b6411c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b6411c ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 00b6411c bytes 7801899a
- 00b64120 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b64120 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b64120 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b64120 ["INT_ADD", "tmp:1:8", ["register:4010:8", "const:1:8"]]
- 00b64120 bytes 5515829a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5a2f5661b43674a25847ed5b1bc5fbe"></a>

### [`00b64254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md) → [`00b67b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67b90.md) _ZN8firebase7VariantaSERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) · 呼出先 11件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md) · 呼出先 11件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.33% / 新版 70.33%

CFGの説明率　旧版 62.50% / 新版 66.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 23件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64258"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6425c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6425c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b64258",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b6425c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b64260",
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
      "00b67b94",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b67b98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b67b9c",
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

- 旧版 [`00b64258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b64258) · [`00b6425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b6425c) · [`00b64260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b64260)

~~~diff
- 00b64258 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b64258 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00b64258 bytes f51300f9
- 00b6425c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b6425c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b6425c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b6425c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b6425c bytes f44f03a9
- 00b64260 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b64260 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b64260 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b64260 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b64260 bytes fd7b04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cad262e999df50b5342921af527c25f1"></a>

### [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) → [`00b67ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67ed4.md) _ZN8firebase7Variant5ClearENS0_4TypeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) · 呼出先 6件 [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)
- 新版 呼出元 2件 [`00b67ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67ed4.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) · 呼出先 6件 [`00b67ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67ed4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 57.55% / 新版 61.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b647f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b68134"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64614"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b645d0",
      "DATA",
      [
        "storage",
        "0030bc94",
        "switchD_00b645d8::switchdataD_0030bc94",
        "byte"
      ]
    ],
    [
      "unmatched:00b64614",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b68018"
      ]
    ],
    [
      "unmatched:00b64644",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b67f9c"
      ]
    ]
  ],
  "added": [
    [
      "00b67f0c",
      "DATA",
      [
        "storage",
        "0030d1ec",
        "switchD_00b67f14::switchdataD_0030d1ec",
        "byte"
      ]
    ],
    [
      "00b67f50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b68018"
      ]
    ],
    [
      "00b67f80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b67f9c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b64614) · [`00b64644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b64644) · [`00b646d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b646d4)
- 新版 [`00b68010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67ed4.md#insn-00b68010)

~~~diff
- 00b64614 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b64614 ["CBRANCH", null, ["local:b30:8", "tmp:0:1"]]
- 00b64614 bytes 41060054
- 00b64644 ["CBRANCH", null, ["local:b21:8", "register:101:1"]]
- 00b64644 bytes e0000054
- 00b646d4 ["INT_ADD", "register:40f0:8", ["const:b646d4:8", "const:4:8"]]
- 00b646d4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b68010 ["INT_ADD", "register:40f0:8", ["const:b68010:8", "const:4:8"]]
+ 00b68010 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b646d4 bytes 17df0394
+ 00b68010 bytes 10df0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70e289146f956c9ff49727dc8f9a5f2c"></a>

### [`00b64854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64854.md) → [`00b68190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68190.md) _ZNK8firebase7Variant14mutable_stringEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d110.md) · 呼出先 3件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c60a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a30.md) · 呼出先 3件 [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 75.00% / 新版 81.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b648c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b68204"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b648a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b681ac",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b648a4",
      "PARAM",
      [
        "storage",
        "002be6c9",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b648a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f8f0"
      ]
    ]
  ],
  "added": [
    [
      "00b681ac",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b681e0",
      "PARAM",
      [
        "storage",
        "002bf3d7",
        null,
        "string"
      ]
    ],
    [
      "00b681e4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f8f0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b648a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64854.md#insn-00b648a8) · [`00b648bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64854.md#insn-00b648bc) · [`00b648c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64854.md#insn-00b648c8)

~~~diff
- 00b648a8 ["INT_ADD", "register:40f0:8", ["const:b648a8:8", "const:4:8"]]
- 00b648a8 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b648a8 bytes cadd0394
- 00b648bc ["INT_ADD", "register:40f0:8", ["const:b648bc:8", "const:4:8"]]
- 00b648bc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b648bc bytes 9dde0394
- 00b648c8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b648c8 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00b648c8 ["CBRANCH", null, ["local:b11:8", "tmp:1:1"]]
- 00b648c8 bytes a8010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36f22c31e4557f1a30cd6c8826d099f9"></a>

### [`00b64954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md) → [`00b68290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68290.md) _ZN8firebase7Variant16set_mutable_blobEPKvm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5d100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d100.md) · 呼出先 5件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)
- 新版 呼出元 1件 [`00c60a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a20.md) · 呼出先 5件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60aa0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 86.49% / 新版 86.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b682ec",
      "incomplete_value": false,
      "site": "00b682f0",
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
            "const:b42:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b649b0",
      "incomplete_value": false,
      "site": "00b649b4",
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
            "const:e2f:8"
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
      "definition_site": "00b68304",
      "incomplete_value": false,
      "site": "00b6830c",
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
            "const:e64:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b649c8",
      "incomplete_value": false,
      "site": "00b649d0",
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
            "const:199:8"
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
      "definition_site": "00b68308",
      "incomplete_value": true,
      "site": "00b6830c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b649cc",
      "incomplete_value": true,
      "site": "00b649d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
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
      "00b682ec",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b682fc",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b68304",
      "PARAM",
      [
        "storage",
        "002a7199",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b682ec",
      "PARAM",
      [
        "storage",
        "002bcb42",
        null,
        "string"
      ]
    ],
    [
      "00b682fc",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b68304",
      "PARAM",
      [
        "storage",
        "002a7e64",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b649b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b649b4) · [`00b649d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b649d0) · [`00b64974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b64974)
- 新版 [`00b682f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68290.md#insn-00b682f0) · [`00b6830c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68290.md#insn-00b6830c) · [`00b682b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68290.md#insn-00b682b0)

~~~diff
- 00b649b4 ["INT_ADD", "register:40f0:8", ["const:b649b4:8", "const:4:8"]]
- 00b649b4 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b682f0 ["INT_ADD", "register:40f0:8", ["const:b682f0:8", "const:4:8"]]
+ 00b682f0 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b649b4 bytes 87dd0394
+ 00b682f0 bytes 80dd0394
- 00b649d0 ["INT_ADD", "register:40f0:8", ["const:b649d0:8", "const:4:8"]]
- 00b649d0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6830c ["INT_ADD", "register:40f0:8", ["const:b6830c:8", "const:4:8"]]
+ 00b6830c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b649d0 bytes 58de0394
+ 00b6830c bytes 51de0394
- 00b64974 ["INT_ADD", "register:40f0:8", ["const:b64974:8", "const:4:8"]]
- 00b64974 ["CALL", null, ["callee:00c60aa0:8"]]
+ 00b682b0 ["INT_ADD", "register:40f0:8", ["const:b682b0:8", "const:4:8"]]
+ 00b682b0 ["CALL", null, ["callee:00c60aa0:8"]]
- 00b64974 bytes 03e20394
+ 00b682b0 bytes fce10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-148433fc8f8df2cd1f5689dec04afa72"></a>

### [`00b649e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md) → [`00b68324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68324.md) _ZN8firebase7VariantaSEOS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) · 呼出先 3件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) · 呼出先 3件 [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b683d0",
      "incomplete_value": false,
      "site": "00b683d4",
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
            "const:b42:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64a94",
      "incomplete_value": false,
      "site": "00b64a98",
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
            "const:e2f:8"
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
      "definition_site": "00b683e8",
      "incomplete_value": false,
      "site": "00b683f0",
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
            "const:e64:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64aac",
      "incomplete_value": false,
      "site": "00b64ab4",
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
            "const:199:8"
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
      "definition_site": "00b683ec",
      "incomplete_value": true,
      "site": "00b683f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64ab0",
      "incomplete_value": true,
      "site": "00b64ab4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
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
      "00b68378",
      "DATA",
      [
        "storage",
        "0030bcaa",
        "switchD_00b64a44::switchdataD_0030bcaa",
        "byte"
      ]
    ],
    [
      "00b683d0",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b683e0",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b68378",
      "DATA",
      [
        "storage",
        "0030d202",
        "switchD_00b68380::switchdataD_0030d202",
        "byte"
      ]
    ],
    [
      "00b683d0",
      "PARAM",
      [
        "storage",
        "002bcb42",
        null,
        "string"
      ]
    ],
    [
      "00b683e0",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64a98) · [`00b64ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64ab4) · [`00b64ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64ae8)
- 新版 [`00b683d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68324.md#insn-00b683d4) · [`00b683f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68324.md#insn-00b683f0) · [`00b68424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b68324.md#insn-00b68424)

~~~diff
- 00b64a98 ["INT_ADD", "register:40f0:8", ["const:b64a98:8", "const:4:8"]]
- 00b64a98 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b683d4 ["INT_ADD", "register:40f0:8", ["const:b683d4:8", "const:4:8"]]
+ 00b683d4 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b64a98 bytes 4edd0394
+ 00b683d4 bytes 47dd0394
- 00b64ab4 ["INT_ADD", "register:40f0:8", ["const:b64ab4:8", "const:4:8"]]
- 00b64ab4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b683f0 ["INT_ADD", "register:40f0:8", ["const:b683f0:8", "const:4:8"]]
+ 00b683f0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b64ab4 bytes 1fde0394
+ 00b683f0 bytes 18de0394
- 00b64ae8 ["INT_ADD", "register:40f0:8", ["const:b64ae8:8", "const:4:8"]]
- 00b64ae8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b68424 ["INT_ADD", "register:40f0:8", ["const:b68424:8", "const:4:8"]]
+ 00b68424 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b64ae8 bytes 12de0394
+ 00b68424 bytes 0bde0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a274851dd5dea1a88ba276fd6405900"></a>

### [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) → [`00b6843c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md) _ZNK8firebase7VarianteqERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md) · 呼出先 5件 [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 2件 [`00b6843c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md) [`00c60a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a40.md) · 呼出先 5件 [`00b6843c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 79.20% / 新版 79.20%

CFGの説明率　旧版 84.72% / 新版 83.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 29件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 4件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64d1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b64ddc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b68658"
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
      "00b684d4",
      "DATA",
      [
        "storage",
        "0030bcb5",
        "switchD_00b64ba4::switchdataD_0030bcb5",
        "byte"
      ]
    ],
    [
      "00b68530",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b68544",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b684d4",
      "DATA",
      [
        "storage",
        "0030d20d",
        "switchD_00b684e0::switchdataD_0030d20d",
        "byte"
      ]
    ],
    [
      "00b68530",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b68544",
      "PARAM",
      [
        "storage",
        "002bcb42",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c0c) · [`00b64c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c20) · [`00b64c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c40)
- 新版 [`00b68548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md#insn-00b68548) · [`00b6855c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md#insn-00b6855c) · [`00b6857c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b6843c.md#insn-00b6857c)

~~~diff
- 00b64c0c ["INT_ADD", "register:40f0:8", ["const:b64c0c:8", "const:4:8"]]
- 00b64c0c ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b68548 ["INT_ADD", "register:40f0:8", ["const:b68548:8", "const:4:8"]]
+ 00b68548 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b64c0c bytes f1dc0394
+ 00b68548 bytes eadc0394
- 00b64c20 ["INT_ADD", "register:40f0:8", ["const:b64c20:8", "const:4:8"]]
- 00b64c20 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6855c ["INT_ADD", "register:40f0:8", ["const:b6855c:8", "const:4:8"]]
+ 00b6855c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b64c20 bytes c4dd0394
+ 00b6855c bytes bddd0394
- 00b64c40 ["INT_ADD", "register:40f0:8", ["const:b64c40:8", "const:4:8"]]
- 00b64c40 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b6857c ["INT_ADD", "register:40f0:8", ["const:b6857c:8", "const:4:8"]]
+ 00b6857c ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b64c40 bytes e4dc0394
+ 00b6857c bytes dddc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0063ac84ff3ae08321a3c129c0ed820a"></a>

### [`00b6507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md) → [`00b689b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b689b8.md) _ZNK8firebase7VariantltERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) · 呼出先 5件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md)
- 新版 呼出元 1件 [`00c601f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601f0.md) · 呼出先 5件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md) [`00c60a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a40.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 73.84% / 新版 73.84%

CFGの説明率　旧版 67.89% / 新版 67.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 29件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 16件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65094"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65094"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b689d0"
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
      "unmatched:00b65094",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b689dc",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b65150",
      "DATA",
      [
        "storage",
        "0030bcc2",
        "switchD_00b65158::switchdataD_0030bcc2",
        "ushort"
      ]
    ]
  ],
  "added": [
    [
      "00b689d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b689dc",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b68a8c",
      "DATA",
      [
        "storage",
        "0030d21a",
        "switchD_00b68a94::switchdataD_0030d21a",
        "ushort"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b65094) · [`00b65248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b65248) · [`00b6527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b6527c)
- 新版 [`00b68bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b68/00b689b8.md#insn-00b68bb8)

~~~diff
- 00b65094 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b65094 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b65094 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b65094 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b65094 bytes fd7b06a9
- 00b65248 ["INT_ADD", "register:40f0:8", ["const:b65248:8", "const:4:8"]]
- 00b65248 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b65248 bytes 3adc0394
- 00b6527c ["INT_ADD", "register:40f0:8", ["const:b6527c:8", "const:4:8"]]
- 00b6527c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b68bb8 ["INT_ADD", "register:40f0:8", ["const:b68bb8:8", "const:4:8"]]
+ 00b68bb8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b6527c bytes 2ddc0394
+ 00b68bb8 bytes 26dc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-501c66009a2ce71b3005b9c1025ba1ae"></a>

### [`00b658e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md) → [`00b69224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69224.md) _ZNK8firebase7Variant14assert_is_typeENS0_4TypeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be30.md) · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5f750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f750.md) · 呼出先 2件 [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69250",
      "incomplete_value": false,
      "site": "00b69258",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65914",
      "incomplete_value": false,
      "site": "00b6591c",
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
            "const:1e1:8"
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
      "unmatched:00b65914",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b65928",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b6592c",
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
      "00b69250",
      "PARAM",
      [
        "storage",
        "002aee98",
        null,
        "string"
      ]
    ],
    [
      "00b69264",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b69268",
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

- 旧版 [`00b6591c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b6591c) · [`00b65914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b65914) · [`00b65920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b65920)
- 新版 [`00b69258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69224.md#insn-00b69258) · [`00b6925c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69224.md#insn-00b6925c)

~~~diff
- 00b6591c ["INT_ADD", "register:40f0:8", ["const:b6591c:8", "const:4:8"]]
- 00b6591c ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b69258 ["INT_ADD", "register:40f0:8", ["const:b69258:8", "const:4:8"]]
+ 00b69258 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b6591c bytes add90394
+ 00b69258 bytes a6d90394
- 00b65914 ["COPY", "tmp:0:8", ["const:1e1:8"]]
- 00b65914 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b65914 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b65914 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b65914 bytes 00840791
- 00b65920 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00b6925c ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00b65920 bytes a90900f0
+ 00b6925c bytes a90900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9e47083e4fc7846f4e264ae0f29f99e"></a>

### [`00b65948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md) → [`00b69284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69284.md) _ZNK8firebase7Variant18assert_is_not_typeENS0_4TypeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 76.19% / 新版 76.19%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b692ac",
      "incomplete_value": false,
      "site": "00b692b4",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65970",
      "incomplete_value": false,
      "site": "00b65978",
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
            "const:1e1:8"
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
      "unmatched:00b65970",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ],
    [
      "00b692bc",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b6598c",
      "PARAM",
      [
        "storage",
        "002a962b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b692ac",
      "PARAM",
      [
        "storage",
        "002aee98",
        null,
        "string"
      ]
    ],
    [
      "00b692bc",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b692c8",
      "PARAM",
      [
        "storage",
        "002aa28a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b65978) · [`00b65970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b65970) · [`00b6597c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b6597c)
- 新版 [`00b692b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69284.md#insn-00b692b4) · [`00b692b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69284.md#insn-00b692b8)

~~~diff
- 00b65978 ["INT_ADD", "register:40f0:8", ["const:b65978:8", "const:4:8"]]
- 00b65978 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b692b4 ["INT_ADD", "register:40f0:8", ["const:b692b4:8", "const:4:8"]]
+ 00b692b4 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b65978 bytes 96d90394
+ 00b692b4 bytes 8fd90394
- 00b65970 ["COPY", "tmp:0:8", ["const:1e1:8"]]
- 00b65970 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b65970 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b65970 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b65970 bytes 00840791
- 00b6597c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00b692b8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00b6597c bytes a80900f0
+ 00b692b8 bytes a80900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ed500145b8a86690eb99883a605aa05"></a>

### [`00b65a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md) → [`00b69344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69344.md) _ZNK8firebase7Variant14assert_is_blobEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8c0.md) · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c601e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601e0.md) · 呼出先 2件 [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69374",
      "incomplete_value": false,
      "site": "00b69378",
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
            "const:b42:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65a38",
      "incomplete_value": false,
      "site": "00b65a3c",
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
            "const:e2f:8"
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
      "00b69374",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b69384",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b69390",
      "PARAM",
      [
        "storage",
        "002a7199",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b69374",
      "PARAM",
      [
        "storage",
        "002bcb42",
        null,
        "string"
      ]
    ],
    [
      "00b69384",
      "READ",
      [
        "storage",
        "00ca0840",
        null,
        "pointer"
      ]
    ],
    [
      "00b69390",
      "PARAM",
      [
        "storage",
        "002a7e64",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a3c) · [`00b65a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a34) · [`00b65a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a38)
- 新版 [`00b69378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69344.md#insn-00b69378) · [`00b69370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69344.md#insn-00b69370) · [`00b69374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69344.md#insn-00b69374)

~~~diff
- 00b65a3c ["INT_ADD", "register:40f0:8", ["const:b65a3c:8", "const:4:8"]]
- 00b65a3c ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b69378 ["INT_ADD", "register:40f0:8", ["const:b69378:8", "const:4:8"]]
+ 00b69378 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b65a3c bytes 65d90394
+ 00b69378 bytes 5ed90394
- 00b65a34 ["COPY", "register:4000:8", ["const:2bb000:8"]]
+ 00b69370 ["COPY", "register:4000:8", ["const:2bc000:8"]]
- 00b65a34 bytes a0baffd0
+ 00b69370 bytes 80bafff0
- 00b65a38 ["COPY", "tmp:0:8", ["const:e2f:8"]]
- 00b65a38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b65a38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b65a38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b69374 ["COPY", "tmp:0:8", ["const:b42:8"]]
+ 00b69374 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b69374 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b69374 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b65a38 bytes 00bc3891
+ 00b69374 bytes 00082d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-142edc95ff4ba404b53e587046d70862"></a>

### [`00b65a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md) → [`00b693a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b693a0.md) _ZNK8firebase7Variant8AsStringEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5be40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be40.md) · 呼出先 10件 [`00b65c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65c08.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00c5f760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f760.md) · 呼出先 10件 [`00b69544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69544.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.76% / 新版 84.76%

CFGの説明率　旧版 53.12% / 新版 51.52%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65a88"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b693c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69430",
      "incomplete_value": false,
      "site": "00b69438",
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
            "const:d9e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65af4",
      "incomplete_value": false,
      "site": "00b65afc",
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
            "const:fd:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b65a88",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b693e4",
      "DATA",
      [
        "storage",
        "0030bcd8",
        "switchD_00b65ab4::switchdataD_0030bcd8",
        "byte"
      ]
    ],
    [
      "00b693f0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00b65aec"
      ]
    ]
  ],
  "added": [
    [
      "00b693c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b693e4",
      "DATA",
      [
        "storage",
        "0030d230",
        "switchD_00b693f0::switchdataD_0030d230",
        "byte"
      ]
    ],
    [
      "00b693f0",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00b69428"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65a88) · [`00b65afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65afc) · [`00b65b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65b30)
- 新版 [`00b69438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b693a0.md#insn-00b69438) · [`00b6946c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b693a0.md#insn-00b6946c)

~~~diff
- 00b65a88 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b65a88 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00b65a88 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b65a88 bytes a9831cf8
- 00b65afc ["INT_ADD", "register:40f0:8", ["const:b65afc:8", "const:4:8"]]
- 00b65afc ["CALL", null, ["callee:00b69544:8"]]
+ 00b69438 ["INT_ADD", "register:40f0:8", ["const:b69438:8", "const:4:8"]]
+ 00b69438 ["CALL", null, ["callee:00b69544:8"]]
- 00b65afc bytes 43000094
+ 00b69438 bytes 43000094
- 00b65b30 ["INT_ADD", "register:40f0:8", ["const:b65b30:8", "const:4:8"]]
- 00b65b30 ["CALL", null, ["callee:00b69544:8"]]
+ 00b6946c ["INT_ADD", "register:40f0:8", ["const:b6946c:8", "const:4:8"]]
+ 00b6946c ["CALL", null, ["callee:00b69544:8"]]
- 00b65b30 bytes 36000094
+ 00b6946c bytes 36000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9618b705749050f86cb959682a2f3d89"></a>

### [`00b65ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65ca0.md) → [`00b695dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b695dc.md) _ZNK8firebase7Variant7AsInt64Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5be20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be20.md) · 呼出先 3件 [`00c598c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598c0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md)
- 新版 呼出元 1件 [`00c5f740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f740.md) · 呼出先 3件 [`00c5d1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1e0.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.52% / 新版 88.52%

CFGの説明率　旧版 76.92% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65ca0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65ca0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65ca4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b65ca0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b65ca4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b69608",
      "DATA",
      [
        "storage",
        "0030bce2",
        "switchD_00b65cd8::switchdataD_0030bce2",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00b695dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b695e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b69608",
      "DATA",
      [
        "storage",
        "0030d23a",
        "switchD_00b69614::switchdataD_0030d23a",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65ca0.md#insn-00b65ca0) · [`00b65ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65ca0.md#insn-00b65ca4) · [`00b65d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65ca0.md#insn-00b65d34)
- 新版 [`00b69670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b695dc.md#insn-00b69670)

~~~diff
- 00b65ca0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b65ca0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b65ca0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b65ca0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b65ca0 bytes f44fbea9
- 00b65ca4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b65ca4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b65ca4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b65ca4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b65ca4 bytes fd7b01a9
- 00b65d34 ["INT_ADD", "register:40f0:8", ["const:b65d34:8", "const:4:8"]]
- 00b65d34 ["CALL", null, ["callee:00c5f480:8"]]
+ 00b69670 ["INT_ADD", "register:40f0:8", ["const:b69670:8", "const:4:8"]]
+ 00b69670 ["CALL", null, ["callee:00c5f480:8"]]
- 00b65d34 bytes 8bd70394
+ 00b69670 bytes 84d70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c39f290feb55e33541c9a21d4d7bf91"></a>

### [`00b65e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md) → [`00b697c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b697c8.md) _ZNK8firebase7Variant6AsBoolEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c60a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a40.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.54% / 新版 89.54%

CFGの説明率　旧版 52.78% / 新版 51.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b65fc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6604c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b698fc"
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
      "unmatched:00b65fc0",
      "DATA",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b65fc0",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b65fc4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c60a40"
      ]
    ]
  ],
  "added": [
    [
      "00b698fc",
      "DATA",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00b698fc",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "00b69900",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c60a40"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65f74) · [`00b65fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65fac) · [`00b65fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65fc0)
- 新版 [`00b698b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b697c8.md#insn-00b698b0) · [`00b698e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b697c8.md#insn-00b698e8)

~~~diff
- 00b65f74 ["INT_ADD", "register:40f0:8", ["const:b65f74:8", "const:4:8"]]
- 00b65f74 ["CALL", null, ["callee:00c5f480:8"]]
+ 00b698b0 ["INT_ADD", "register:40f0:8", ["const:b698b0:8", "const:4:8"]]
+ 00b698b0 ["CALL", null, ["callee:00c5f480:8"]]
- 00b65f74 bytes fbd60394
+ 00b698b0 bytes f4d60394
- 00b65fac ["INT_ADD", "register:40f0:8", ["const:b65fac:8", "const:4:8"]]
- 00b65fac ["CALL", null, ["callee:00c5f480:8"]]
+ 00b698e8 ["INT_ADD", "register:40f0:8", ["const:b698e8:8", "const:4:8"]]
+ 00b698e8 ["CALL", null, ["callee:00c5f480:8"]]
- 00b65fac bytes edd60394
+ 00b698e8 bytes e6d60394
- 00b65fc0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:58:8"]]
- 00b65fc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b65fc0 bytes e82f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7b73fef8780b87ddcb9e8818e618a3c"></a>

### [`00b660f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md) → [`00b69a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69a2c.md) _ZN8firebase7Variant8TypeNameENS0_4TypeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c320.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc40.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_store_alignment

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 62.50% / 新版 55.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6611c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b69a58"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69a70",
      "incomplete_value": false,
      "site": "00b69a74",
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
            "const:2c2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66134",
      "incomplete_value": false,
      "site": "00b66138",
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
            "const:663:8"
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
      "00b69a3c",
      "READ",
      [
        "storage",
        "0112738c",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b6611c",
      "WRITE",
      [
        "storage",
        "0112738c",
        null,
        "undefined1"
      ]
    ],
    [
      "00b69a70",
      "PARAM",
      [
        "storage",
        "002a9663",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b69a3c",
      "READ",
      [
        "storage",
        "011561fc",
        null,
        "undefined1"
      ]
    ],
    [
      "00b69a58",
      "WRITE",
      [
        "storage",
        "011561fc",
        null,
        "undefined1"
      ]
    ],
    [
      "00b69a70",
      "PARAM",
      [
        "storage",
        "002aa2c2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6611c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md#insn-00b6611c) · [`00b66138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md#insn-00b66138)
- 新版 [`00b69a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69a2c.md#insn-00b69a74) · [`00b69a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69a2c.md#insn-00b69a58)

~~~diff
- 00b6611c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b6611c ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:38c:8"]]
- 00b6611c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b6611c bytes 28310e39
- 00b66138 ["INT_ADD", "register:40f0:8", ["const:b66138:8", "const:4:8"]]
- 00b66138 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b69a74 ["INT_ADD", "register:40f0:8", ["const:b69a74:8", "const:4:8"]]
+ 00b69a74 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b66138 bytes 7ed80394
+ 00b69a74 bytes 77d80394
+ 00b69a58 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00b69a58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:1fc:8"]]
+ 00b69a58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b69a58 bytes 28f10739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd4fab0eebec609636ff9b8c1b59b2dc"></a>

### [`00b66154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md) → [`00b69a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69a90.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE6assignIPS2_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constru

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d160.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a80.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.69% / 新版 78.69%

CFGの説明率　旧版 47.92% / 新版 54.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66158"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b66154",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b66158",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b6615c",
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
      "00b69a90",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b69a94",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b69a98",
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

- 旧版 [`00b66154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b66154) · [`00b66158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b66158) · [`00b6615c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b6615c)

~~~diff
- 00b66154 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b66154 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b66154 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00b66154 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b66154 bytes fa67bba9
- 00b66158 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b66158 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b66158 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b66158 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b66158 bytes f85f01a9
- 00b6615c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b6615c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b6615c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b6615c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b6615c bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd67b245c3c7b019a80fe2e1d876961b"></a>

### [`00b6633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md) → [`00b69c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69c78.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__ass

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d130.md) · 呼出先 5件 [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d140.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)
- 新版 呼出元 1件 [`00c60a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a50.md) · 呼出先 5件 [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md) [`00c601f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601f0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c60a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a60.md) [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 87.83% / 新版 87.83%

CFGの説明率　旧版 64.49% / 新版 61.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 6件, `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6633c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66340"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66340"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b6633c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b66340",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b66344",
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
      "00b69c78",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b69c7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b69c80",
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

- 旧版 [`00b6633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b6633c) · [`00b66340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b66340) · [`00b66344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b66344)

~~~diff
- 00b6633c ["COPY", "tmp:0:8", ["register:40d8:8"]]
- 00b6633c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00b6633c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b6633c bytes fb0f1af8
- 00b66340 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b66340 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b66340 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b66340 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b66340 bytes fa6701a9
- 00b66344 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b66344 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b66344 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b66344 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b66344 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efb002dad253ca1f17950a00f5d79bfc"></a>

### [`00b66630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md) → [`00b69f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69f6c.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destro

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)
- 新版 呼出元 1件 [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c60a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a70.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69f80",
      "incomplete_value": true,
      "site": "00b69f88",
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

- 旧版 [`00b6664c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b6664c) · [`00b66630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b66630) · [`00b66658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b66658)
- 新版 [`00b69f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69f6c.md#insn-00b69f88) · [`00b69f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69f6c.md#insn-00b69f6c) · [`00b69f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69f6c.md#insn-00b69f94)

~~~diff
- 00b6664c ["INT_ADD", "register:40f0:8", ["const:b6664c:8", "const:4:8"]]
- 00b6664c ["CALL", null, ["callee:00c60a70:8"]]
+ 00b69f88 ["INT_ADD", "register:40f0:8", ["const:b69f88:8", "const:4:8"]]
+ 00b69f88 ["CALL", null, ["callee:00c60a70:8"]]
- 00b6664c bytes c1da0394
+ 00b69f88 bytes bada0394
- 00b66630 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b66630 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b69f6c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b69f6c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b66630 bytes c10200b4
+ 00b69f6c bytes c10200b4
- 00b66658 ["INT_ADD", "register:40f0:8", ["const:b66658:8", "const:4:8"]]
- 00b66658 ["CALL", null, ["callee:00c60a70:8"]]
+ 00b69f94 ["INT_ADD", "register:40f0:8", ["const:b69f94:8", "const:4:8"]]
+ 00b69f94 ["CALL", null, ["callee:00c60a70:8"]]
- 00b66658 bytes beda0394
+ 00b69f94 bytes b7da0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b638995d861218ccf8576a1e507df60"></a>

### [`00b66768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md) → [`00b6a0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a0a4.md) _ZN8firebase5MutexC1ENS0_4ModeE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1b0.md) [`00c5d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1c0.md) [`00c5d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1d0.md)
- 新版 呼出元 2件 [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ad0.md) [`00c60ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ae0.md) [`00c60af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60af0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 70.59% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6a0dc",
      "incomplete_value": false,
      "site": "00b6a0e0",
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
            "const:da2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b667a0",
      "incomplete_value": false,
      "site": "00b667a4",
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
            "const:101:8"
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
      "definition_site": "00b6a0e8",
      "incomplete_value": true,
      "site": "00b6a0f0",
      "value": [
        "live",
        "register:8:8"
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
      "definition_site": "00b6a0ec",
      "incomplete_value": false,
      "site": "00b6a0f0",
      "value": [
        "leaf",
        "const:1:8"
      ]
    },
    "old": null,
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
      "00b6a0dc",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b667c0",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ],
    [
      "00b6a118",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6a0dc",
      "PARAM",
      [
        "storage",
        "002adda2",
        null,
        "string"
      ]
    ],
    [
      "00b6a0fc",
      "PARAM",
      [
        "storage",
        "002adda2",
        null,
        "string"
      ]
    ],
    [
      "00b6a118",
      "PARAM",
      [
        "storage",
        "002adda2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b667a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667a4) · [`00b667b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667b4) · [`00b667c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667c4)
- 新版 [`00b6a0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a0a4.md#insn-00b6a0e0) · [`00b6a0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a0a4.md#insn-00b6a0f0) · [`00b6a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a0a4.md#insn-00b6a100)

~~~diff
- 00b667a4 ["INT_ADD", "register:40f0:8", ["const:b667a4:8", "const:4:8"]]
- 00b667a4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6a0e0 ["INT_ADD", "register:40f0:8", ["const:b6a0e0:8", "const:4:8"]]
+ 00b6a0e0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b667a4 bytes e3d60394
+ 00b6a0e0 bytes dcd60394
- 00b667b4 ["INT_ADD", "register:40f0:8", ["const:b667b4:8", "const:4:8"]]
- 00b667b4 ["CALL", null, ["callee:00c60b00:8"]]
+ 00b6a0f0 ["INT_ADD", "register:40f0:8", ["const:b6a0f0:8", "const:4:8"]]
+ 00b6a0f0 ["CALL", null, ["callee:00c60b00:8"]]
- 00b667b4 bytes 8bda0394
+ 00b6a0f0 bytes 84da0394
- 00b667c4 ["INT_ADD", "register:40f0:8", ["const:b667c4:8", "const:4:8"]]
- 00b667c4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6a100 ["INT_ADD", "register:40f0:8", ["const:b6a100:8", "const:4:8"]]
+ 00b6a100 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b667c4 bytes dbd60394
+ 00b6a100 bytes d4d60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b52d2ecbdc7756128691641a28a3ec4"></a>

### [`00b6684c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6684c.md) → [`00b6a188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a188.md) _ZN8firebase5Mutex7AcquireEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) · 呼出先 2件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)
- 新版 呼出元 1件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) · 呼出先 2件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6a1ac",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6a1ac",
      "PARAM",
      [
        "storage",
        "002adda2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6684c.md#insn-00b66854) · [`00b66858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6684c.md#insn-00b66858) · [`00b66860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6684c.md#insn-00b66860)
- 新版 [`00b6a190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a188.md#insn-00b6a190) · [`00b6a194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a188.md#insn-00b6a194) · [`00b6a19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a188.md#insn-00b6a19c)

~~~diff
- 00b66854 ["INT_ADD", "register:40f0:8", ["const:b66854:8", "const:4:8"]]
- 00b66854 ["CALL", null, ["callee:00c602f0:8"]]
+ 00b6a190 ["INT_ADD", "register:40f0:8", ["const:b6a190:8", "const:4:8"]]
+ 00b6a190 ["CALL", null, ["callee:00c602f0:8"]]
- 00b66854 bytes 5fd80394
+ 00b6a190 bytes 58d80394
- 00b66858 ["INT_EQUAL", "tmp:0:1", ["register:4000:4", "const:0:4"]]
- 00b66858 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b6a194 ["INT_EQUAL", "tmp:0:1", ["register:4000:4", "const:0:4"]]
+ 00b6a194 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b66858 bytes 60000034
+ 00b6a194 bytes 60000034
- 00b66860 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b66860 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b6a19c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00b6a19c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b66860 bytes 61000054
+ 00b6a19c bytes 61000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab4576d1bb6b81fdd14eac46fcc26c44"></a>

### [`00b668a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md) → [`00b6a1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a1e0.md) _ZN8firebase3app19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEENS_4util16Clas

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
      "definition_site": "00b6a20c",
      "incomplete_value": true,
      "site": "00b6a20c",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b668d0",
      "incomplete_value": true,
      "site": "00b668d0",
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
            "const:390:8"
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
      "definition_site": "00b6a1f4",
      "incomplete_value": true,
      "site": "00b6a1f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b668b8",
      "incomplete_value": true,
      "site": "00b668b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a200",
      "incomplete_value": false,
      "site": "00b6a204",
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
            "const:a7b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b668c4",
      "incomplete_value": false,
      "site": "00b668c8",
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
            "const:c9b:8"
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
      "00b6a1f0",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a200",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b6a20c",
      "WRITE",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a1f0",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a200",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ],
    [
      "00b6a20c",
      "WRITE",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b668c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668c8) · [`00b668d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668d0) · [`00b668b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668b0)
- 新版 [`00b6a204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a1e0.md#insn-00b6a204) · [`00b6a20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a1e0.md#insn-00b6a20c) · [`00b6a1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a1e0.md#insn-00b6a1ec)

~~~diff
- 00b668c8 ["INT_ADD", "register:40f0:8", ["const:b668c8:8", "const:4:8"]]
- 00b668c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a204 ["INT_ADD", "register:40f0:8", ["const:b6a204:8", "const:4:8"]]
+ 00b6a204 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b668c8 bytes 5ed60394
+ 00b6a204 bytes 57d60394
- 00b668d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
- 00b668d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a20c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:200:8"]]
+ 00b6a20c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b668d0 bytes 60ca01f9
+ 00b6a20c bytes 600201f9
- 00b668b0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a1ec ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b668b0 bytes 132e00b0
+ 00b6a1ec bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03d8021b7957a6ea29199c9996ae97e3"></a>

### [`00b668e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md) → [`00b6a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a220.md) _ZN8firebase3app19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b6a24c",
      "incomplete_value": true,
      "site": "00b6a24c",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66910",
      "incomplete_value": true,
      "site": "00b66910",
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
            "const:390:8"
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
      "definition_site": "00b6a234",
      "incomplete_value": true,
      "site": "00b6a234",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b668f8",
      "incomplete_value": true,
      "site": "00b668f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a23c",
      "incomplete_value": false,
      "site": "00b6a244",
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
            "const:a7b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66900",
      "incomplete_value": false,
      "site": "00b66908",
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
            "const:c9b:8"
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
      "00b6a230",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a23c",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b6a24c",
      "WRITE",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a230",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a23c",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ],
    [
      "00b6a24c",
      "WRITE",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b66908) · [`00b66910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b66910) · [`00b668f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b668f0)
- 新版 [`00b6a244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a220.md#insn-00b6a244) · [`00b6a24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a220.md#insn-00b6a24c) · [`00b6a22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a220.md#insn-00b6a22c)

~~~diff
- 00b66908 ["INT_ADD", "register:40f0:8", ["const:b66908:8", "const:4:8"]]
- 00b66908 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a244 ["INT_ADD", "register:40f0:8", ["const:b6a244:8", "const:4:8"]]
+ 00b6a244 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66908 bytes 4ed60394
+ 00b6a244 bytes 47d60394
- 00b66910 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
- 00b66910 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a24c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:200:8"]]
+ 00b6a24c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66910 bytes 60ca01f9
+ 00b6a24c bytes 600201f9
- 00b668f0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a22c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b668f0 bytes 132e00b0
+ 00b6a22c bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1553b8d64a42eb4307712dc59acfc596"></a>

### [`00b66924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md) → [`00b6a260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a260.md) _ZN8firebase3app10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b6a290",
      "incomplete_value": true,
      "site": "00b6a290",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66954",
      "incomplete_value": true,
      "site": "00b66954",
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
            "const:390:8"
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
      "definition_site": "00b6a274",
      "incomplete_value": true,
      "site": "00b6a274",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66938",
      "incomplete_value": true,
      "site": "00b66938",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a280",
      "incomplete_value": false,
      "site": "00b6a288",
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
            "const:a7b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66944",
      "incomplete_value": false,
      "site": "00b6694c",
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
            "const:c9b:8"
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
      "00b6a270",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a280",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b6a290",
      "WRITE",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a270",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a280",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ],
    [
      "00b6a290",
      "WRITE",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b6694c) · [`00b66954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b66954) · [`00b66930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b66930)
- 新版 [`00b6a288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a260.md#insn-00b6a288) · [`00b6a290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a260.md#insn-00b6a290) · [`00b6a26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a260.md#insn-00b6a26c)

~~~diff
- 00b6694c ["INT_ADD", "register:40f0:8", ["const:b6694c:8", "const:4:8"]]
- 00b6694c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a288 ["INT_ADD", "register:40f0:8", ["const:b6a288:8", "const:4:8"]]
+ 00b6a288 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b6694c bytes 3dd60394
+ 00b6a288 bytes 36d60394
- 00b66954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
- 00b66954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:200:8"]]
+ 00b6a290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66954 bytes 60ca01f9
+ 00b6a290 bytes 600201f9
- 00b66930 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a26c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66930 bytes 132e00b0
+ 00b6a26c bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89542f31c30e93e8625e3555d5d990d9"></a>

### [`00b66968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md) → [`00b6a2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a2a4.md) _ZN8firebase3app10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b66998"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b6a2d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b6a2b8",
      "incomplete_value": true,
      "site": "00b6a2b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6697c",
      "incomplete_value": true,
      "site": "00b6697c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b6a2b4",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a2b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b6699c"
      ]
    ],
    [
      "unmatched:00b66984",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6a2b4",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a2b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6a2d8"
      ]
    ],
    [
      "00b6a2c0",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6697c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b6697c) · [`00b66990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b66990) · [`00b66998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b66998)
- 新版 [`00b6a2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a2a4.md#insn-00b6a2b8) · [`00b6a2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a2a4.md#insn-00b6a2cc)

~~~diff
- 00b6697c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b6697c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b6a2b8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b6a2b8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b6697c bytes 080100b5
+ 00b6a2b8 bytes 080100b5
- 00b66990 ["INT_ADD", "register:40f0:8", ["const:b66990:8", "const:4:8"]]
- 00b66990 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a2cc ["INT_ADD", "register:40f0:8", ["const:b6a2cc:8", "const:4:8"]]
+ 00b6a2cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66990 bytes 2cd60394
+ 00b6a2cc bytes 25d60394
- 00b66998 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
- 00b66998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66998 bytes 60ca01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d210e389b9411feb4598703c4866b63"></a>

### [`00b669b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md) → [`00b6a2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a2f4.md) _ZN8firebase3app15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 40.74% / 新版 40.74%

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
      "site": "00b669b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b669bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b669bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b669b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b669bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b669c0",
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
      "00b6a2f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b6a2f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b6a2fc",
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

- 旧版 [`00b669b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b669b8) · [`00b669bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b669bc) · [`00b669c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b669c0)

~~~diff
- 00b669b8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b669b8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b669b8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b669b8 bytes f50f1df8
- 00b669bc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b669bc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b669bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b669bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b669bc bytes f44f01a9
- 00b669c0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b669c0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b669c0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b669c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b669c0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c02dc42185466a4b0f5d7c134b5b4324"></a>

### [`00b66a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md) → [`00b6a3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a3d0.md) _ZN8firebase3app14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6a410",
      "incomplete_value": true,
      "site": "00b6a410",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ad4",
      "incomplete_value": true,
      "site": "00b66ad4",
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
            "const:390:8"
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
      "definition_site": "00b6a3ec",
      "incomplete_value": true,
      "site": "00b6a3ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66ab0",
      "incomplete_value": true,
      "site": "00b66ab0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a3f4",
      "incomplete_value": false,
      "site": "00b6a408",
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
            "const:a7b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ab8",
      "incomplete_value": false,
      "site": "00b66acc",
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
            "const:c9b:8"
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
      "00b6a3e4",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a3f4",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b6a410",
      "WRITE",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a3e4",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a3f4",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ],
    [
      "00b6a410",
      "WRITE",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66acc) · [`00b66ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66ad4) · [`00b66aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66aa0)
- 新版 [`00b6a408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a3d0.md#insn-00b6a408) · [`00b6a410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a3d0.md#insn-00b6a410) · [`00b6a3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a3d0.md#insn-00b6a3dc)

~~~diff
- 00b66acc ["INT_ADD", "register:40f0:8", ["const:b66acc:8", "const:4:8"]]
- 00b66acc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a408 ["INT_ADD", "register:40f0:8", ["const:b6a408:8", "const:4:8"]]
+ 00b6a408 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66acc bytes ddd50394
+ 00b6a408 bytes d6d50394
- 00b66ad4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
- 00b66ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a410 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:200:8"]]
+ 00b6a410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66ad4 bytes 80ca01f9
+ 00b6a410 bytes 800201f9
- 00b66aa0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6a3dc ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b66aa0 bytes 142e00b0
+ 00b6a3dc bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-967dd40b75acbdc6eac5cd508670b734"></a>

### [`00b66b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md) → [`00b6a440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a440.md) _ZN8firebase3app11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b6a45c",
      "incomplete_value": false,
      "site": "00b6a460",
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
      "definition_site": "00b66b20",
      "incomplete_value": false,
      "site": "00b66b24",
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
      "definition_site": "00b6a46c",
      "incomplete_value": true,
      "site": "00b6a478",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b66b30",
      "incomplete_value": true,
      "site": "00b66b3c",
      "value": [
        "LOAD",
        "8",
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
      "00b6a45c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b6a46c",
      "DATA",
      [
        "storage",
        "011273a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a45c",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b6a46c",
      "DATA",
      [
        "storage",
        "01156210",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b24) · [`00b66b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b1c) · [`00b66b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b20)
- 新版 [`00b6a460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a440.md#insn-00b6a460) · [`00b6a458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a440.md#insn-00b6a458) · [`00b6a45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a440.md#insn-00b6a45c)

~~~diff
- 00b66b24 ["INT_ADD", "register:40f0:8", ["const:b66b24:8", "const:4:8"]]
- 00b66b24 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6a460 ["INT_ADD", "register:40f0:8", ["const:b6a460:8", "const:4:8"]]
+ 00b6a460 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b66b24 bytes 03d60394
+ 00b6a460 bytes fcd50394
- 00b66b1c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b6a458 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b66b1c bytes 00baffd0
+ 00b6a458 bytes e0b9fff0
- 00b66b20 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b66b20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66b20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66b20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6a45c ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b6a45c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a45c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a45c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66b20 bytes 00600f91
+ 00b6a45c bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2ed82ea1fb137f50d23370c581c22fe"></a>

### [`00b66b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md) → [`00b6a47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a47c.md) _ZN8firebase3app13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6a4bc",
      "incomplete_value": true,
      "site": "00b6a4bc",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b80",
      "incomplete_value": true,
      "site": "00b66b80",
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
            "const:390:8"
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
      "definition_site": "00b6a498",
      "incomplete_value": true,
      "site": "00b6a498",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66b5c",
      "incomplete_value": true,
      "site": "00b66b5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a4a0",
      "incomplete_value": false,
      "site": "00b6a4b4",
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
            "const:a7b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b64",
      "incomplete_value": false,
      "site": "00b66b78",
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
            "const:c9b:8"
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
      "00b6a490",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a4a0",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b6a4bc",
      "WRITE",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a490",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a4a0",
      "PARAM",
      [
        "storage",
        "002b7a7b",
        null,
        "string"
      ]
    ],
    [
      "00b6a4bc",
      "WRITE",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b78) · [`00b66b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b80) · [`00b66b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b4c)
- 新版 [`00b6a4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a47c.md#insn-00b6a4b4) · [`00b6a4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a47c.md#insn-00b6a4bc) · [`00b6a488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a47c.md#insn-00b6a488)

~~~diff
- 00b66b78 ["INT_ADD", "register:40f0:8", ["const:b66b78:8", "const:4:8"]]
- 00b66b78 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a4b4 ["INT_ADD", "register:40f0:8", ["const:b6a4b4:8", "const:4:8"]]
+ 00b6a4b4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66b78 bytes b2d50394
+ 00b6a4b4 bytes abd50394
- 00b66b80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
- 00b66b80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a4bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:200:8"]]
+ 00b6a4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66b80 bytes 80ca01f9
+ 00b6a4bc bytes 800201f9
- 00b66b4c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6a488 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b66b4c bytes 142e00b0
+ 00b6a488 bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29a9b856f5efe4bb9037d3723fe57588"></a>

### [`00b66bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md) → [`00b6a4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a4ec.md) _ZN8firebase3app10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b6a508",
      "incomplete_value": false,
      "site": "00b6a50c",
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
      "definition_site": "00b66bcc",
      "incomplete_value": false,
      "site": "00b66bd0",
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
      "definition_site": "00b6a518",
      "incomplete_value": true,
      "site": "00b6a524",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b66bdc",
      "incomplete_value": true,
      "site": "00b66be8",
      "value": [
        "LOAD",
        "8",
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
      "00b6a508",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b6a518",
      "DATA",
      [
        "storage",
        "011273e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6a508",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b6a518",
      "DATA",
      [
        "storage",
        "01156258",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bd0) · [`00b66bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bc8) · [`00b66bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bcc)
- 新版 [`00b6a50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a4ec.md#insn-00b6a50c) · [`00b6a504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a4ec.md#insn-00b6a504) · [`00b6a508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a4ec.md#insn-00b6a508)

~~~diff
- 00b66bd0 ["INT_ADD", "register:40f0:8", ["const:b66bd0:8", "const:4:8"]]
- 00b66bd0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6a50c ["INT_ADD", "register:40f0:8", ["const:b6a50c:8", "const:4:8"]]
+ 00b6a50c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b66bd0 bytes d8d50394
+ 00b6a50c bytes d1d50394
- 00b66bc8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b6a504 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b66bc8 bytes 00bafff0
+ 00b6a504 bytes 00baff90
- 00b66bcc ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b66bcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66bcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66bcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6a508 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b6a508 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a508 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a508 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66bcc bytes 003c1691
+ 00b6a508 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db6c0c483e07a6b524d422956899bd1e"></a>

### [`00b66bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md) → [`00b6a528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a528.md) _ZN8firebase15options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEN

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
      "definition_site": "00b6a554",
      "incomplete_value": true,
      "site": "00b6a554",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c18",
      "incomplete_value": true,
      "site": "00b66c18",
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
            "const:3f0:8"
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
      "definition_site": "00b6a53c",
      "incomplete_value": true,
      "site": "00b6a53c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c00",
      "incomplete_value": true,
      "site": "00b66c00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a548",
      "incomplete_value": false,
      "site": "00b6a54c",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c0c",
      "incomplete_value": false,
      "site": "00b66c10",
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
            "const:a49:8"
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
      "00b6a538",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a548",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b6a554",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a538",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a548",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ],
    [
      "00b6a554",
      "WRITE",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66c10) · [`00b66c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66c18) · [`00b66bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66bf8)
- 新版 [`00b6a54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a528.md#insn-00b6a54c) · [`00b6a554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a528.md#insn-00b6a554) · [`00b6a534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a528.md#insn-00b6a534)

~~~diff
- 00b66c10 ["INT_ADD", "register:40f0:8", ["const:b66c10:8", "const:4:8"]]
- 00b66c10 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a54c ["INT_ADD", "register:40f0:8", ["const:b6a54c:8", "const:4:8"]]
+ 00b6a54c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66c10 bytes 8cd50394
+ 00b6a54c bytes 85d50394
- 00b66c18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
- 00b66c18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:260:8"]]
+ 00b6a554 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66c18 bytes 60fa01f9
+ 00b6a554 bytes 603201f9
- 00b66bf8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a534 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66bf8 bytes 132e00b0
+ 00b6a534 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cf51dd0d285e9f285b24e343b38cf42"></a>

### [`00b66c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md) → [`00b6a568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a568.md) _ZN8firebase15options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b6a594",
      "incomplete_value": true,
      "site": "00b6a594",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c58",
      "incomplete_value": true,
      "site": "00b66c58",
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
            "const:3f0:8"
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
      "definition_site": "00b6a57c",
      "incomplete_value": true,
      "site": "00b6a57c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c40",
      "incomplete_value": true,
      "site": "00b66c40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a584",
      "incomplete_value": false,
      "site": "00b6a58c",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c48",
      "incomplete_value": false,
      "site": "00b66c50",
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
            "const:a49:8"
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
      "00b6a578",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a584",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b6a594",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a578",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a584",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ],
    [
      "00b6a594",
      "WRITE",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c50) · [`00b66c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c58) · [`00b66c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c38)
- 新版 [`00b6a58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a568.md#insn-00b6a58c) · [`00b6a594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a568.md#insn-00b6a594) · [`00b6a574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a568.md#insn-00b6a574)

~~~diff
- 00b66c50 ["INT_ADD", "register:40f0:8", ["const:b66c50:8", "const:4:8"]]
- 00b66c50 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a58c ["INT_ADD", "register:40f0:8", ["const:b6a58c:8", "const:4:8"]]
+ 00b6a58c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66c50 bytes 7cd50394
+ 00b6a58c bytes 75d50394
- 00b66c58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
- 00b66c58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a594 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:260:8"]]
+ 00b6a594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66c58 bytes 60fa01f9
+ 00b6a594 bytes 603201f9
- 00b66c38 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a574 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66c38 bytes 132e00b0
+ 00b6a574 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d077f8241d2138eef8b0a3085f128c5"></a>

### [`00b66c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md) → [`00b6a5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5a8.md) _ZN8firebase15options_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b6a5d8",
      "incomplete_value": true,
      "site": "00b6a5d8",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c9c",
      "incomplete_value": true,
      "site": "00b66c9c",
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
            "const:3f0:8"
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
      "definition_site": "00b6a5bc",
      "incomplete_value": true,
      "site": "00b6a5bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c80",
      "incomplete_value": true,
      "site": "00b66c80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a5c8",
      "incomplete_value": false,
      "site": "00b6a5d0",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c8c",
      "incomplete_value": false,
      "site": "00b66c94",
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
            "const:a49:8"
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
      "00b6a5b8",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a5c8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b6a5d8",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a5b8",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a5c8",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ],
    [
      "00b6a5d8",
      "WRITE",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c94) · [`00b66c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c9c) · [`00b66c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c78)
- 新版 [`00b6a5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5a8.md#insn-00b6a5d0) · [`00b6a5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5a8.md#insn-00b6a5d8) · [`00b6a5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5a8.md#insn-00b6a5b4)

~~~diff
- 00b66c94 ["INT_ADD", "register:40f0:8", ["const:b66c94:8", "const:4:8"]]
- 00b66c94 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a5d0 ["INT_ADD", "register:40f0:8", ["const:b6a5d0:8", "const:4:8"]]
+ 00b6a5d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66c94 bytes 6bd50394
+ 00b6a5d0 bytes 64d50394
- 00b66c9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
- 00b66c9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a5d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:260:8"]]
+ 00b6a5d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66c9c bytes 60fa01f9
+ 00b6a5d8 bytes 603201f9
- 00b66c78 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a5b4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66c78 bytes 132e00b0
+ 00b6a5b4 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fff0a525c6990394e00f1cd60d5c36df"></a>

### [`00b66cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md) → [`00b6a5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5ec.md) _ZN8firebase15options_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6a61c",
      "incomplete_value": true,
      "site": "00b6a61c",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ce0",
      "incomplete_value": true,
      "site": "00b66ce0",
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
            "const:3f0:8"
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
      "definition_site": "00b6a600",
      "incomplete_value": true,
      "site": "00b6a600",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66cc4",
      "incomplete_value": true,
      "site": "00b66cc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a608",
      "incomplete_value": false,
      "site": "00b6a614",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ccc",
      "incomplete_value": false,
      "site": "00b66cd8",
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
            "const:a49:8"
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
      "00b6a5fc",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a608",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b6a61c",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a5fc",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a608",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ],
    [
      "00b6a61c",
      "WRITE",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66cd8) · [`00b66ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66ce0) · [`00b66cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66cbc)
- 新版 [`00b6a614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5ec.md#insn-00b6a614) · [`00b6a61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5ec.md#insn-00b6a61c) · [`00b6a5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a5ec.md#insn-00b6a5f8)

~~~diff
- 00b66cd8 ["INT_ADD", "register:40f0:8", ["const:b66cd8:8", "const:4:8"]]
- 00b66cd8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a614 ["INT_ADD", "register:40f0:8", ["const:b6a614:8", "const:4:8"]]
+ 00b6a614 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66cd8 bytes 5ad50394
+ 00b6a614 bytes 53d50394
- 00b66ce0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
- 00b66ce0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a61c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:260:8"]]
+ 00b6a61c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66ce0 bytes 60fa01f9
+ 00b6a61c bytes 603201f9
- 00b66cbc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a5f8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66cbc bytes 132e00b0
+ 00b6a5f8 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8eb583778ad2313710299f23940dbc22"></a>

### [`00b66d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md) → [`00b6a63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a63c.md) _ZN8firebase15options_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66d58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b6a694"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6a670",
      "incomplete_value": true,
      "site": "00b6a67c",
      "value": [
        "LOAD",
        "8",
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
                "const:260:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d34",
      "incomplete_value": true,
      "site": "00b66d40",
      "value": [
        "LOAD",
        "8",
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
                "const:3f0:8"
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
      "00b6a650",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b66d34",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b66d58",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6a650",
      "READ",
      [
        "storage",
        "01156268",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6a670",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a694",
      "WRITE",
      [
        "storage",
        "01156268",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md#insn-00b66d40) · [`00b66d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md#insn-00b66d58)
- 新版 [`00b6a67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a63c.md#insn-00b6a67c) · [`00b6a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a63c.md#insn-00b6a694)

~~~diff
- 00b66d40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66d40 ["INT_ADD", "register:40f0:8", ["const:b66d40:8", "const:4:8"]]
- 00b66d40 ["CALLIND", null, ["register:0:8"]]
+ 00b6a67c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6a67c ["INT_ADD", "register:40f0:8", ["const:b6a67c:8", "const:4:8"]]
+ 00b6a67c ["CALLIND", null, ["register:0:8"]]
- 00b66d40 bytes 00013fd6
+ 00b6a67c bytes 00013fd6
- 00b66d58 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b66d58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:3f8:8"]]
- 00b66d58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b66d58 bytes a0e20f39
+ 00b6a694 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b6a694 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:268:8"]]
+ 00b6a694 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b6a694 bytes a0a20939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f29cff29a2e83f1d40c671e0cd80cbd0"></a>

### [`00b66d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md) → [`00b6a6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a6a8.md) _ZN8firebase15options_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b6a6e4",
      "incomplete_value": true,
      "site": "00b6a6e4",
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
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66da8",
      "incomplete_value": true,
      "site": "00b66da8",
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
            "const:3f8:8"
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
      "definition_site": "00b6a704",
      "incomplete_value": true,
      "site": "00b6a704",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66dc8",
      "incomplete_value": true,
      "site": "00b66dc8",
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
            "const:3f0:8"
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
      "definition_site": "00b6a6c0",
      "incomplete_value": true,
      "site": "00b6a6c0",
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
      "definition_site": "00b66d84",
      "incomplete_value": true,
      "site": "00b66d84",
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
      "00b6a6bc",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a6c8",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6a6e4",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6a6bc",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a6c8",
      "READ",
      [
        "storage",
        "01156268",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6a6e4",
      "WRITE",
      [
        "storage",
        "01156268",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66da8) · [`00b66dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66dc4) · [`00b66dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66dc8)
- 新版 [`00b6a6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a6a8.md#insn-00b6a6e4) · [`00b6a700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a6a8.md#insn-00b6a700) · [`00b6a704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a6a8.md#insn-00b6a704)

~~~diff
- 00b66da8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b66da8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b66da8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:3f8:8"]]
- 00b66da8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b6a6e4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b6a6e4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b6a6e4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:268:8"]]
+ 00b6a6e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b66da8 bytes bfe20f39
+ 00b6a6e4 bytes bfa20939
- 00b66dc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66dc4 ["INT_ADD", "register:40f0:8", ["const:b66dc4:8", "const:4:8"]]
- 00b66dc4 ["CALLIND", null, ["register:0:8"]]
+ 00b6a700 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6a700 ["INT_ADD", "register:40f0:8", ["const:b6a700:8", "const:4:8"]]
+ 00b6a700 ["CALLIND", null, ["register:0:8"]]
- 00b66dc4 bytes 00013fd6
+ 00b6a700 bytes 00013fd6
- 00b66dc8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
- 00b66dc8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b66dc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b6a704 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:260:8"]]
+ 00b6a704 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b6a704 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b66dc8 bytes 9ffa01f9
+ 00b6a704 bytes 9f3201f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b65e43cf4a332ee0046d2909853d43f1"></a>

### [`00b66ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md) → [`00b6a718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a718.md) _ZN8firebase15options_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6a758",
      "incomplete_value": true,
      "site": "00b6a758",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66e1c",
      "incomplete_value": true,
      "site": "00b66e1c",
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
            "const:3f0:8"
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
      "definition_site": "00b6a734",
      "incomplete_value": true,
      "site": "00b6a734",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66df8",
      "incomplete_value": true,
      "site": "00b66df8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a73c",
      "incomplete_value": false,
      "site": "00b6a750",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66e00",
      "incomplete_value": false,
      "site": "00b66e14",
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
            "const:a49:8"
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
      "00b6a72c",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a73c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b6a758",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a72c",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a73c",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ],
    [
      "00b6a758",
      "WRITE",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66e14) · [`00b66e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66e1c) · [`00b66de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66de8)
- 新版 [`00b6a750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a718.md#insn-00b6a750) · [`00b6a758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a718.md#insn-00b6a758) · [`00b6a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a718.md#insn-00b6a724)

~~~diff
- 00b66e14 ["INT_ADD", "register:40f0:8", ["const:b66e14:8", "const:4:8"]]
- 00b66e14 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a750 ["INT_ADD", "register:40f0:8", ["const:b6a750:8", "const:4:8"]]
+ 00b6a750 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66e14 bytes 0bd50394
+ 00b6a750 bytes 04d50394
- 00b66e1c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
- 00b66e1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a758 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:260:8"]]
+ 00b6a758 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66e1c bytes 80fa01f9
+ 00b6a758 bytes 803201f9
- 00b66de8 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6a724 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b66de8 bytes 142e00b0
+ 00b6a724 bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-512f6a5823df81d19a1925baf4fbce62"></a>

### [`00b66e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md) → [`00b6a788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a788.md) _ZN8firebase15options_builder11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b6a7a4",
      "incomplete_value": false,
      "site": "00b6a7a8",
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
      "definition_site": "00b66e68",
      "incomplete_value": false,
      "site": "00b66e6c",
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
      "definition_site": "00b6a7b4",
      "incomplete_value": true,
      "site": "00b6a7c0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b66e78",
      "incomplete_value": true,
      "site": "00b66e84",
      "value": [
        "LOAD",
        "8",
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
      "00b6a7a4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b6a7b4",
      "DATA",
      [
        "storage",
        "01127400",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a7a4",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b6a7b4",
      "DATA",
      [
        "storage",
        "01156270",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e6c) · [`00b66e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e64) · [`00b66e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e68)
- 新版 [`00b6a7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a788.md#insn-00b6a7a8) · [`00b6a7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a788.md#insn-00b6a7a0) · [`00b6a7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a788.md#insn-00b6a7a4)

~~~diff
- 00b66e6c ["INT_ADD", "register:40f0:8", ["const:b66e6c:8", "const:4:8"]]
- 00b66e6c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6a7a8 ["INT_ADD", "register:40f0:8", ["const:b6a7a8:8", "const:4:8"]]
+ 00b6a7a8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b66e6c bytes 31d50394
+ 00b6a7a8 bytes 2ad50394
- 00b66e64 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b6a7a0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b66e64 bytes 00baffd0
+ 00b6a7a0 bytes e0b9fff0
- 00b66e68 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b66e68 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66e68 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66e68 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6a7a4 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b6a7a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a7a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6a7a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66e68 bytes 00600f91
+ 00b6a7a4 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bbcdccfb68e0a11f415da7cdd896366"></a>

### [`00b66e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md) → [`00b6a7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a7c4.md) _ZN8firebase15options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b66ec8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b6a804"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b66ea4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b66e9c",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b66ea4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6a808"
      ]
    ],
    [
      "unmatched:00b66eac",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6a7d8",
      "READ",
      [
        "storage",
        "01156260",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a7e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6a808"
      ]
    ],
    [
      "00b6a7e8",
      "PARAM",
      [
        "storage",
        "002a36a8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66ea4) · [`00b66ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66ec0) · [`00b66ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66ec8)
- 新版 [`00b6a7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a7c4.md#insn-00b6a7fc)

~~~diff
- 00b66ea4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b66ea4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b66ea4 bytes 410100b5
- 00b66ec0 ["INT_ADD", "register:40f0:8", ["const:b66ec0:8", "const:4:8"]]
- 00b66ec0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a7fc ["INT_ADD", "register:40f0:8", ["const:b6a7fc:8", "const:4:8"]]
+ 00b6a7fc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66ec0 bytes e0d40394
+ 00b6a7fc bytes d9d40394
- 00b66ec8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
- 00b66ec8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66ec8 bytes 80fa01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afe4e35c9fe4c6a47cdcb4c3dc5f97b6"></a>

### [`00b66f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md) → [`00b6a870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a870.md) _ZN8firebase7options19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEENS_4util16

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
      "definition_site": "00b6a89c",
      "incomplete_value": true,
      "site": "00b6a89c",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66f60",
      "incomplete_value": true,
      "site": "00b66f60",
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
            "const:448:8"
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
      "definition_site": "00b6a884",
      "incomplete_value": true,
      "site": "00b6a884",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66f48",
      "incomplete_value": true,
      "site": "00b66f48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a890",
      "incomplete_value": false,
      "site": "00b6a894",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66f54",
      "incomplete_value": false,
      "site": "00b66f58",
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
            "const:95b:8"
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
      "00b6a880",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a890",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6a89c",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a880",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a890",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6a89c",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f58) · [`00b66f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f60) · [`00b66f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f40)
- 新版 [`00b6a894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a870.md#insn-00b6a894) · [`00b6a89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a870.md#insn-00b6a89c) · [`00b6a87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a870.md#insn-00b6a87c)

~~~diff
- 00b66f58 ["INT_ADD", "register:40f0:8", ["const:b66f58:8", "const:4:8"]]
- 00b66f58 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a894 ["INT_ADD", "register:40f0:8", ["const:b6a894:8", "const:4:8"]]
+ 00b6a894 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66f58 bytes bad40394
+ 00b6a894 bytes b3d40394
- 00b66f60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
- 00b66f60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a89c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:2b8:8"]]
+ 00b6a89c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66f60 bytes 602602f9
+ 00b6a89c bytes 605e01f9
- 00b66f40 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a87c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66f40 bytes 132e00b0
+ 00b6a87c bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b6219cca19f444e9b2057ec6c9703e3"></a>

### [`00b66f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md) → [`00b6a8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8b0.md) _ZN8firebase7options19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b6a8dc",
      "incomplete_value": true,
      "site": "00b6a8dc",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66fa0",
      "incomplete_value": true,
      "site": "00b66fa0",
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
            "const:448:8"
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
      "definition_site": "00b6a8c4",
      "incomplete_value": true,
      "site": "00b6a8c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66f88",
      "incomplete_value": true,
      "site": "00b66f88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a8cc",
      "incomplete_value": false,
      "site": "00b6a8d4",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66f90",
      "incomplete_value": false,
      "site": "00b66f98",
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
            "const:95b:8"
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
      "00b6a8c0",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a8cc",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6a8dc",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a8c0",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a8cc",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6a8dc",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66f98) · [`00b66fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66fa0) · [`00b66f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66f80)
- 新版 [`00b6a8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8b0.md#insn-00b6a8d4) · [`00b6a8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8b0.md#insn-00b6a8dc) · [`00b6a8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8b0.md#insn-00b6a8bc)

~~~diff
- 00b66f98 ["INT_ADD", "register:40f0:8", ["const:b66f98:8", "const:4:8"]]
- 00b66f98 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a8d4 ["INT_ADD", "register:40f0:8", ["const:b6a8d4:8", "const:4:8"]]
+ 00b6a8d4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66f98 bytes aad40394
+ 00b6a8d4 bytes a3d40394
- 00b66fa0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
- 00b66fa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a8dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:2b8:8"]]
+ 00b6a8dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66fa0 bytes 602602f9
+ 00b6a8dc bytes 605e01f9
- 00b66f80 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a8bc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66f80 bytes 132e00b0
+ 00b6a8bc bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc531bbb1b79ace3e2dca974645a7113"></a>

### [`00b66fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md) → [`00b6a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8f0.md) _ZN8firebase7options10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b6a920",
      "incomplete_value": true,
      "site": "00b6a920",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66fe4",
      "incomplete_value": true,
      "site": "00b66fe4",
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
            "const:448:8"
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
      "definition_site": "00b6a904",
      "incomplete_value": true,
      "site": "00b6a904",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66fc8",
      "incomplete_value": true,
      "site": "00b66fc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a910",
      "incomplete_value": false,
      "site": "00b6a918",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66fd4",
      "incomplete_value": false,
      "site": "00b66fdc",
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
            "const:95b:8"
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
      "00b6a900",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a910",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6a920",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a900",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a910",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6a920",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fdc) · [`00b66fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fe4) · [`00b66fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fc0)
- 新版 [`00b6a918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8f0.md#insn-00b6a918) · [`00b6a920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8f0.md#insn-00b6a920) · [`00b6a8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a8f0.md#insn-00b6a8fc)

~~~diff
- 00b66fdc ["INT_ADD", "register:40f0:8", ["const:b66fdc:8", "const:4:8"]]
- 00b66fdc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a918 ["INT_ADD", "register:40f0:8", ["const:b6a918:8", "const:4:8"]]
+ 00b6a918 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b66fdc bytes 99d40394
+ 00b6a918 bytes 92d40394
- 00b66fe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
- 00b66fe4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:2b8:8"]]
+ 00b6a920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66fe4 bytes 602602f9
+ 00b6a920 bytes 605e01f9
- 00b66fc0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a8fc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b66fc0 bytes 132e00b0
+ 00b6a8fc bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1044706ffcf8a3b32b949be8f826799d"></a>

### [`00b66ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md) → [`00b6a934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a934.md) _ZN8firebase7options10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6a964",
      "incomplete_value": true,
      "site": "00b6a964",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67028",
      "incomplete_value": true,
      "site": "00b67028",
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
            "const:448:8"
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
      "definition_site": "00b6a948",
      "incomplete_value": true,
      "site": "00b6a948",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6700c",
      "incomplete_value": true,
      "site": "00b6700c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6a950",
      "incomplete_value": false,
      "site": "00b6a95c",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67014",
      "incomplete_value": false,
      "site": "00b67020",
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
            "const:95b:8"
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
      "00b6a944",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a950",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6a964",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6a944",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a950",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6a964",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67020) · [`00b67028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67028) · [`00b67004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67004)
- 新版 [`00b6a95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a934.md#insn-00b6a95c) · [`00b6a964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a934.md#insn-00b6a964) · [`00b6a940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a934.md#insn-00b6a940)

~~~diff
- 00b67020 ["INT_ADD", "register:40f0:8", ["const:b67020:8", "const:4:8"]]
- 00b67020 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6a95c ["INT_ADD", "register:40f0:8", ["const:b6a95c:8", "const:4:8"]]
+ 00b6a95c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b67020 bytes 88d40394
+ 00b6a95c bytes 81d40394
- 00b67028 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
- 00b67028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6a964 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:2b8:8"]]
+ 00b6a964 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67028 bytes 602602f9
+ 00b6a964 bytes 605e01f9
- 00b67004 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6a940 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b67004 bytes 132e0090
+ 00b6a940 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d19918e90e526449102ec41b0c45878"></a>

### [`00b67048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md) → [`00b6a984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a984.md) _ZN8firebase7options15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b6a9dc",
      "incomplete_value": true,
      "site": "00b6a9dc",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670a0",
      "incomplete_value": true,
      "site": "00b670a0",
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
            "const:450:8"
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
      "definition_site": "00b6a9b8",
      "incomplete_value": true,
      "site": "00b6a9c4",
      "value": [
        "LOAD",
        "8",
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
                "const:2b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6707c",
      "incomplete_value": true,
      "site": "00b67088",
      "value": [
        "LOAD",
        "8",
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
                "const:448:8"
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
      "00b6a998",
      "READ",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6a9b8",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a9dc",
      "WRITE",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6a998",
      "READ",
      [
        "storage",
        "011562c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6a9b8",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6a9dc",
      "WRITE",
      [
        "storage",
        "011562c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b67088) · [`00b670a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b670a0) · [`00b67058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b67058)
- 新版 [`00b6a9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a984.md#insn-00b6a9c4) · [`00b6a9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a984.md#insn-00b6a9dc) · [`00b6a994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a984.md#insn-00b6a994)

~~~diff
- 00b67088 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b67088 ["INT_ADD", "register:40f0:8", ["const:b67088:8", "const:4:8"]]
- 00b67088 ["CALLIND", null, ["register:0:8"]]
+ 00b6a9c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6a9c4 ["INT_ADD", "register:40f0:8", ["const:b6a9c4:8", "const:4:8"]]
+ 00b6a9c4 ["CALLIND", null, ["register:0:8"]]
- 00b67088 bytes 00013fd6
+ 00b6a9c4 bytes 00013fd6
- 00b670a0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b670a0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:450:8"]]
- 00b670a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b6a9dc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b6a9dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:2c0:8"]]
+ 00b6a9dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b670a0 bytes a0421139
+ 00b6a9dc bytes a0020b39
- 00b67058 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00b6a994 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00b67058 bytes 152e0090
+ 00b6a994 bytes 752f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7b866e15c697901462201e15394fc81"></a>

### [`00b670b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md) → [`00b6a9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a9f0.md) _ZN8firebase7options12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b6aa2c",
      "incomplete_value": true,
      "site": "00b6aa2c",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670f0",
      "incomplete_value": true,
      "site": "00b670f0",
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
            "const:450:8"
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
      "definition_site": "00b6aa4c",
      "incomplete_value": true,
      "site": "00b6aa4c",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67110",
      "incomplete_value": true,
      "site": "00b67110",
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
            "const:448:8"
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
      "definition_site": "00b6aa08",
      "incomplete_value": true,
      "site": "00b6aa08",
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
      "definition_site": "00b670cc",
      "incomplete_value": true,
      "site": "00b670cc",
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
      "00b6aa04",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6aa10",
      "READ",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6aa2c",
      "WRITE",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6aa04",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6aa10",
      "READ",
      [
        "storage",
        "011562c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6aa2c",
      "WRITE",
      [
        "storage",
        "011562c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b670f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b670f0) · [`00b6710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b6710c) · [`00b67110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b67110)
- 新版 [`00b6aa2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a9f0.md#insn-00b6aa2c) · [`00b6aa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a9f0.md#insn-00b6aa48) · [`00b6aa4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6a9f0.md#insn-00b6aa4c)

~~~diff
- 00b670f0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b670f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b670f0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:450:8"]]
- 00b670f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b6aa2c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b6aa2c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b6aa2c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:2c0:8"]]
+ 00b6aa2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b670f0 bytes bf421139
+ 00b6aa2c bytes bf020b39
- 00b6710c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6710c ["INT_ADD", "register:40f0:8", ["const:b6710c:8", "const:4:8"]]
- 00b6710c ["CALLIND", null, ["register:0:8"]]
+ 00b6aa48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6aa48 ["INT_ADD", "register:40f0:8", ["const:b6aa48:8", "const:4:8"]]
+ 00b6aa48 ["CALLIND", null, ["register:0:8"]]
- 00b6710c bytes 00013fd6
+ 00b6aa48 bytes 00013fd6
- 00b67110 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
- 00b67110 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b67110 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b6aa4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:2b8:8"]]
+ 00b6aa4c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b6aa4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b67110 bytes 9f2602f9
+ 00b6aa4c bytes 9f5e01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5afd51bcfb1dc21c3f9063f0c69d0fc"></a>

### [`00b67124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md) → [`00b6aa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aa60.md) _ZN8firebase7options14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6aaa0",
      "incomplete_value": true,
      "site": "00b6aaa0",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67164",
      "incomplete_value": true,
      "site": "00b67164",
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
            "const:448:8"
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
      "definition_site": "00b6aa7c",
      "incomplete_value": true,
      "site": "00b6aa7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67140",
      "incomplete_value": true,
      "site": "00b67140",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6aa84",
      "incomplete_value": false,
      "site": "00b6aa98",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67148",
      "incomplete_value": false,
      "site": "00b6715c",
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
            "const:95b:8"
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
      "00b6aa74",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6aa84",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6aaa0",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6aa74",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6aa84",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6aaa0",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6715c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b6715c) · [`00b67164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b67164) · [`00b67130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b67130)
- 新版 [`00b6aa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aa60.md#insn-00b6aa98) · [`00b6aaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aa60.md#insn-00b6aaa0) · [`00b6aa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aa60.md#insn-00b6aa6c)

~~~diff
- 00b6715c ["INT_ADD", "register:40f0:8", ["const:b6715c:8", "const:4:8"]]
- 00b6715c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6aa98 ["INT_ADD", "register:40f0:8", ["const:b6aa98:8", "const:4:8"]]
+ 00b6aa98 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b6715c bytes 39d40394
+ 00b6aa98 bytes 32d40394
- 00b67164 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
- 00b67164 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6aaa0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:2b8:8"]]
+ 00b6aaa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67164 bytes 802602f9
+ 00b6aaa0 bytes 805e01f9
- 00b67130 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6aa6c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b67130 bytes 142e0090
+ 00b6aa6c bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2847d8dbeb648447030631267ef94314"></a>

### [`00b67194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md) → [`00b6aad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aad0.md) _ZN8firebase7options11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b6aaec",
      "incomplete_value": false,
      "site": "00b6aaf0",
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
      "definition_site": "00b671b0",
      "incomplete_value": false,
      "site": "00b671b4",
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
      "definition_site": "00b6aafc",
      "incomplete_value": true,
      "site": "00b6ab08",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b671c0",
      "incomplete_value": true,
      "site": "00b671cc",
      "value": [
        "LOAD",
        "8",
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
      "00b6aaec",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b6aafc",
      "DATA",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6aaec",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b6aafc",
      "DATA",
      [
        "storage",
        "011562c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b671b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671b4) · [`00b671ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671ac) · [`00b671b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671b0)
- 新版 [`00b6aaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aad0.md#insn-00b6aaf0) · [`00b6aae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aad0.md#insn-00b6aae8) · [`00b6aaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aad0.md#insn-00b6aaec)

~~~diff
- 00b671b4 ["INT_ADD", "register:40f0:8", ["const:b671b4:8", "const:4:8"]]
- 00b671b4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6aaf0 ["INT_ADD", "register:40f0:8", ["const:b6aaf0:8", "const:4:8"]]
+ 00b6aaf0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b671b4 bytes 5fd40394
+ 00b6aaf0 bytes 58d40394
- 00b671ac ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b6aae8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b671ac bytes 00baffb0
+ 00b6aae8 bytes e0b9fff0
- 00b671b0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b671b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b671b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b671b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6aaec ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b6aaec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6aaec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6aaec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b671b0 bytes 00600f91
+ 00b6aaec bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1acca869985fcf5b02618c9c9060e7d4"></a>

### [`00b671d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md) → [`00b6ab0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab0c.md) _ZN8firebase7options13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6ab4c",
      "incomplete_value": true,
      "site": "00b6ab4c",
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
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67210",
      "incomplete_value": true,
      "site": "00b67210",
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
            "const:448:8"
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
      "definition_site": "00b6ab28",
      "incomplete_value": true,
      "site": "00b6ab28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b671ec",
      "incomplete_value": true,
      "site": "00b671ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6ab30",
      "incomplete_value": false,
      "site": "00b6ab44",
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
            "const:73b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b671f4",
      "incomplete_value": false,
      "site": "00b67208",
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
            "const:95b:8"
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
      "00b6ab20",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ab30",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b6ab4c",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ab20",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ab30",
      "PARAM",
      [
        "storage",
        "002b673b",
        null,
        "string"
      ]
    ],
    [
      "00b6ab4c",
      "WRITE",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b67208) · [`00b67210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b67210) · [`00b671dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b671dc)
- 新版 [`00b6ab44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab0c.md#insn-00b6ab44) · [`00b6ab4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab0c.md#insn-00b6ab4c) · [`00b6ab18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab0c.md#insn-00b6ab18)

~~~diff
- 00b67208 ["INT_ADD", "register:40f0:8", ["const:b67208:8", "const:4:8"]]
- 00b67208 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6ab44 ["INT_ADD", "register:40f0:8", ["const:b6ab44:8", "const:4:8"]]
+ 00b6ab44 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b67208 bytes 0ed40394
+ 00b6ab44 bytes 07d40394
- 00b67210 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
- 00b67210 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6ab4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:2b8:8"]]
+ 00b6ab4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67210 bytes 802602f9
+ 00b6ab4c bytes 805e01f9
- 00b671dc ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6ab18 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b671dc bytes 142e0090
+ 00b6ab18 bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-101556faae4414cc78d0fe0429f2812f"></a>

### [`00b67240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md) → [`00b6ab7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab7c.md) _ZN8firebase7options10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b6ab98",
      "incomplete_value": false,
      "site": "00b6ab9c",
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
      "definition_site": "00b6725c",
      "incomplete_value": false,
      "site": "00b67260",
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
      "definition_site": "00b6aba8",
      "incomplete_value": true,
      "site": "00b6abb4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b6726c",
      "incomplete_value": true,
      "site": "00b67278",
      "value": [
        "LOAD",
        "8",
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
      "00b6ab98",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b6aba8",
      "DATA",
      [
        "storage",
        "01127490",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6ab98",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b6aba8",
      "DATA",
      [
        "storage",
        "01156300",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b67260) · [`00b67258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b67258) · [`00b6725c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b6725c)
- 新版 [`00b6ab9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab7c.md#insn-00b6ab9c) · [`00b6ab94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab7c.md#insn-00b6ab94) · [`00b6ab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ab7c.md#insn-00b6ab98)

~~~diff
- 00b67260 ["INT_ADD", "register:40f0:8", ["const:b67260:8", "const:4:8"]]
- 00b67260 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6ab9c ["INT_ADD", "register:40f0:8", ["const:b6ab9c:8", "const:4:8"]]
+ 00b6ab9c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b67260 bytes 34d40394
+ 00b6ab9c bytes 2dd40394
- 00b67258 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b6ab94 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b67258 bytes 00baffd0
+ 00b6ab94 bytes 00baff90
- 00b6725c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b6725c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b6725c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b6725c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6ab98 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b6ab98 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6ab98 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6ab98 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b6725c bytes 003c1691
+ 00b6ab98 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd7286529a770f3654e11b03b0f97211"></a>

### [`00b6727c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md) → [`00b6abb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abb8.md) _ZN8firebase17version_registrar19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEE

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
      "definition_site": "00b6abe4",
      "incomplete_value": true,
      "site": "00b6abe4",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672a8",
      "incomplete_value": true,
      "site": "00b672a8",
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
            "const:498:8"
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
      "definition_site": "00b6abcc",
      "incomplete_value": true,
      "site": "00b6abcc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67290",
      "incomplete_value": true,
      "site": "00b67290",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6abd8",
      "incomplete_value": false,
      "site": "00b6abdc",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6729c",
      "incomplete_value": false,
      "site": "00b672a0",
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
            "const:a04:8"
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
      "00b6abc8",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6abd8",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6abe4",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6abc8",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6abd8",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6abe4",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b672a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b672a0) · [`00b672a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b672a8) · [`00b67288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b67288)
- 新版 [`00b6abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abb8.md#insn-00b6abdc) · [`00b6abe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abb8.md#insn-00b6abe4) · [`00b6abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abb8.md#insn-00b6abc4)

~~~diff
- 00b672a0 ["INT_ADD", "register:40f0:8", ["const:b672a0:8", "const:4:8"]]
- 00b672a0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6abdc ["INT_ADD", "register:40f0:8", ["const:b6abdc:8", "const:4:8"]]
+ 00b6abdc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b672a0 bytes e8d30394
+ 00b6abdc bytes e1d30394
- 00b672a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
- 00b672a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6abe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:308:8"]]
+ 00b6abe4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b672a8 bytes 604e02f9
+ 00b6abe4 bytes 608601f9
- 00b67288 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6abc4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b67288 bytes 132e0090
+ 00b6abc4 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2f01720ab6ec4f1f79b05a861d0750b"></a>

### [`00b672bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md) → [`00b6abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abf8.md) _ZN8firebase17version_registrar19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEE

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
      "definition_site": "00b6ac24",
      "incomplete_value": true,
      "site": "00b6ac24",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672e8",
      "incomplete_value": true,
      "site": "00b672e8",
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
            "const:498:8"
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
      "definition_site": "00b6ac0c",
      "incomplete_value": true,
      "site": "00b6ac0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b672d0",
      "incomplete_value": true,
      "site": "00b672d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6ac14",
      "incomplete_value": false,
      "site": "00b6ac1c",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672d8",
      "incomplete_value": false,
      "site": "00b672e0",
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
            "const:a04:8"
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
      "00b6ac08",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac14",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6ac24",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ac08",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac14",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6ac24",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b672e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672e0) · [`00b672e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672e8) · [`00b672c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672c8)
- 新版 [`00b6ac1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abf8.md#insn-00b6ac1c) · [`00b6ac24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abf8.md#insn-00b6ac24) · [`00b6ac04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6abf8.md#insn-00b6ac04)

~~~diff
- 00b672e0 ["INT_ADD", "register:40f0:8", ["const:b672e0:8", "const:4:8"]]
- 00b672e0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6ac1c ["INT_ADD", "register:40f0:8", ["const:b6ac1c:8", "const:4:8"]]
+ 00b6ac1c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b672e0 bytes d8d30394
+ 00b6ac1c bytes d1d30394
- 00b672e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
- 00b672e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6ac24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:308:8"]]
+ 00b6ac24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b672e8 bytes 604e02f9
+ 00b6ac24 bytes 608601f9
- 00b672c8 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6ac04 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b672c8 bytes 132e0090
+ 00b6ac04 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcfee1fbc87cb17feee96fb18fecf588"></a>

### [`00b672fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md) → [`00b6ac38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac38.md) _ZN8firebase17version_registrar10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b6ac68",
      "incomplete_value": true,
      "site": "00b6ac68",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6732c",
      "incomplete_value": true,
      "site": "00b6732c",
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
            "const:498:8"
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
      "definition_site": "00b6ac4c",
      "incomplete_value": true,
      "site": "00b6ac4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67310",
      "incomplete_value": true,
      "site": "00b67310",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6ac58",
      "incomplete_value": false,
      "site": "00b6ac60",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6731c",
      "incomplete_value": false,
      "site": "00b67324",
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
            "const:a04:8"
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
      "00b6ac48",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac58",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6ac68",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ac48",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac58",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6ac68",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b67324) · [`00b6732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b6732c) · [`00b67308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b67308)
- 新版 [`00b6ac60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac38.md#insn-00b6ac60) · [`00b6ac68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac38.md#insn-00b6ac68) · [`00b6ac44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac38.md#insn-00b6ac44)

~~~diff
- 00b67324 ["INT_ADD", "register:40f0:8", ["const:b67324:8", "const:4:8"]]
- 00b67324 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6ac60 ["INT_ADD", "register:40f0:8", ["const:b6ac60:8", "const:4:8"]]
+ 00b6ac60 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b67324 bytes c7d30394
+ 00b6ac60 bytes c0d30394
- 00b6732c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
- 00b6732c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6ac68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:308:8"]]
+ 00b6ac68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b6732c bytes 604e02f9
+ 00b6ac68 bytes 608601f9
- 00b67308 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6ac44 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b67308 bytes 132e0090
+ 00b6ac44 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f01a661b6b99584d750e38d6f9dcfa0"></a>

### [`00b67340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md) → [`00b6ac7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac7c.md) _ZN8firebase17version_registrar10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6acac",
      "incomplete_value": true,
      "site": "00b6acac",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67370",
      "incomplete_value": true,
      "site": "00b67370",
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
            "const:498:8"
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
      "definition_site": "00b6ac90",
      "incomplete_value": true,
      "site": "00b6ac90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67354",
      "incomplete_value": true,
      "site": "00b67354",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6ac98",
      "incomplete_value": false,
      "site": "00b6aca4",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6735c",
      "incomplete_value": false,
      "site": "00b67368",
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
            "const:a04:8"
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
      "00b6ac8c",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac98",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6acac",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ac8c",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ac98",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6acac",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b67368) · [`00b67370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b67370) · [`00b6734c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b6734c)
- 新版 [`00b6aca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac7c.md#insn-00b6aca4) · [`00b6acac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac7c.md#insn-00b6acac) · [`00b6ac88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ac7c.md#insn-00b6ac88)

~~~diff
- 00b67368 ["INT_ADD", "register:40f0:8", ["const:b67368:8", "const:4:8"]]
- 00b67368 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6aca4 ["INT_ADD", "register:40f0:8", ["const:b6aca4:8", "const:4:8"]]
+ 00b6aca4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b67368 bytes b6d30394
+ 00b6aca4 bytes afd30394
- 00b67370 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
- 00b67370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6acac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:308:8"]]
+ 00b6acac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67370 bytes 604e02f9
+ 00b6acac bytes 608601f9
- 00b6734c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b6ac88 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00b6734c bytes 132e0090
+ 00b6ac88 bytes 732f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d18cb71cb6df3093911d73a35e0977c"></a>

### [`00b67390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md) → [`00b6accc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6accc.md) _ZN8firebase17version_registrar15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b6ad24",
      "incomplete_value": true,
      "site": "00b6ad24",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b673e8",
      "incomplete_value": true,
      "site": "00b673e8",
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
            "const:4a0:8"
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
      "definition_site": "00b6ad00",
      "incomplete_value": true,
      "site": "00b6ad0c",
      "value": [
        "LOAD",
        "8",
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
                "const:308:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b673c4",
      "incomplete_value": true,
      "site": "00b673d0",
      "value": [
        "LOAD",
        "8",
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
                "const:498:8"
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
      "00b6ace0",
      "READ",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6ad00",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ad24",
      "WRITE",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6ace0",
      "READ",
      [
        "storage",
        "01156310",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6ad00",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ad24",
      "WRITE",
      [
        "storage",
        "01156310",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b673d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673d0) · [`00b673e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673e8) · [`00b673a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673a0)
- 新版 [`00b6ad0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6accc.md#insn-00b6ad0c) · [`00b6ad24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6accc.md#insn-00b6ad24) · [`00b6acdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6accc.md#insn-00b6acdc)

~~~diff
- 00b673d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b673d0 ["INT_ADD", "register:40f0:8", ["const:b673d0:8", "const:4:8"]]
- 00b673d0 ["CALLIND", null, ["register:0:8"]]
+ 00b6ad0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6ad0c ["INT_ADD", "register:40f0:8", ["const:b6ad0c:8", "const:4:8"]]
+ 00b6ad0c ["CALLIND", null, ["register:0:8"]]
- 00b673d0 bytes 00013fd6
+ 00b6ad0c bytes 00013fd6
- 00b673e8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b673e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:4a0:8"]]
- 00b673e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b6ad24 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b6ad24 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:310:8"]]
+ 00b6ad24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b673e8 bytes a0821239
+ 00b6ad24 bytes a0420c39
- 00b673a0 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00b6acdc ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00b673a0 bytes 152e0090
+ 00b6acdc bytes 752f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce61a45172f892e870b2a2efe5d8715c"></a>

### [`00b673fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md) → [`00b6ad38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ad38.md) _ZN8firebase17version_registrar12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b6ad74",
      "incomplete_value": true,
      "site": "00b6ad74",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67438",
      "incomplete_value": true,
      "site": "00b67438",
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
            "const:4a0:8"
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
      "definition_site": "00b6ad94",
      "incomplete_value": true,
      "site": "00b6ad94",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67458",
      "incomplete_value": true,
      "site": "00b67458",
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
            "const:498:8"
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
      "definition_site": "00b6ad50",
      "incomplete_value": true,
      "site": "00b6ad50",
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
      "definition_site": "00b67414",
      "incomplete_value": true,
      "site": "00b67414",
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
      "00b6ad4c",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ad58",
      "READ",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6ad74",
      "WRITE",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6ad4c",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ad58",
      "READ",
      [
        "storage",
        "01156310",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6ad74",
      "WRITE",
      [
        "storage",
        "01156310",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67438) · [`00b67454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67454) · [`00b67458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67458)
- 新版 [`00b6ad74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ad38.md#insn-00b6ad74) · [`00b6ad90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ad38.md#insn-00b6ad90) · [`00b6ad94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ad38.md#insn-00b6ad94)

~~~diff
- 00b67438 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b67438 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b67438 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:4a0:8"]]
- 00b67438 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b6ad74 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b6ad74 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b6ad74 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:310:8"]]
+ 00b6ad74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b67438 bytes bf821239
+ 00b6ad74 bytes bf420c39
- 00b67454 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b67454 ["INT_ADD", "register:40f0:8", ["const:b67454:8", "const:4:8"]]
- 00b67454 ["CALLIND", null, ["register:0:8"]]
+ 00b6ad90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6ad90 ["INT_ADD", "register:40f0:8", ["const:b6ad90:8", "const:4:8"]]
+ 00b6ad90 ["CALLIND", null, ["register:0:8"]]
- 00b67454 bytes 00013fd6
+ 00b6ad90 bytes 00013fd6
- 00b67458 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
- 00b67458 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b67458 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b6ad94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:308:8"]]
+ 00b6ad94 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b6ad94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b67458 bytes 9f4e02f9
+ 00b6ad94 bytes 9f8601f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1a59f76822a6485b8ea0ad70e0b8cae"></a>

### [`00b6746c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md) → [`00b6ada8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ada8.md) _ZN8firebase17version_registrar14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6ade8",
      "incomplete_value": true,
      "site": "00b6ade8",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b674ac",
      "incomplete_value": true,
      "site": "00b674ac",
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
            "const:498:8"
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
      "definition_site": "00b6adc4",
      "incomplete_value": true,
      "site": "00b6adc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67488",
      "incomplete_value": true,
      "site": "00b67488",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6adcc",
      "incomplete_value": false,
      "site": "00b6ade0",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67490",
      "incomplete_value": false,
      "site": "00b674a4",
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
            "const:a04:8"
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
      "00b6adbc",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6adcc",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6ade8",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6adbc",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6adcc",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6ade8",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b674a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b674a4) · [`00b674ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b674ac) · [`00b67478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b67478)
- 新版 [`00b6ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ada8.md#insn-00b6ade0) · [`00b6ade8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ada8.md#insn-00b6ade8) · [`00b6adb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ada8.md#insn-00b6adb4)

~~~diff
- 00b674a4 ["INT_ADD", "register:40f0:8", ["const:b674a4:8", "const:4:8"]]
- 00b674a4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6ade0 ["INT_ADD", "register:40f0:8", ["const:b6ade0:8", "const:4:8"]]
+ 00b6ade0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b674a4 bytes 67d30394
+ 00b6ade0 bytes 60d30394
- 00b674ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
- 00b674ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6ade8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:308:8"]]
+ 00b6ade8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b674ac bytes 804e02f9
+ 00b6ade8 bytes 808601f9
- 00b67478 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6adb4 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b67478 bytes 142e0090
+ 00b6adb4 bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61804fdf0edd13702379ee3e17ee5e1c"></a>

### [`00b674dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md) → [`00b6ae18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae18.md) _ZN8firebase17version_registrar11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b6ae34",
      "incomplete_value": false,
      "site": "00b6ae38",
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
      "definition_site": "00b674f8",
      "incomplete_value": false,
      "site": "00b674fc",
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
      "definition_site": "00b6ae44",
      "incomplete_value": true,
      "site": "00b6ae50",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b67508",
      "incomplete_value": true,
      "site": "00b67514",
      "value": [
        "LOAD",
        "8",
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
      "00b6ae34",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b6ae44",
      "DATA",
      [
        "storage",
        "011274a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ae34",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b6ae44",
      "DATA",
      [
        "storage",
        "01156318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b674fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b674fc) · [`00b674f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b674f4) · [`00b674f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b674f8)
- 新版 [`00b6ae38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae18.md#insn-00b6ae38) · [`00b6ae30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae18.md#insn-00b6ae30) · [`00b6ae34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae18.md#insn-00b6ae34)

~~~diff
- 00b674fc ["INT_ADD", "register:40f0:8", ["const:b674fc:8", "const:4:8"]]
- 00b674fc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6ae38 ["INT_ADD", "register:40f0:8", ["const:b6ae38:8", "const:4:8"]]
+ 00b6ae38 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b674fc bytes 8dd30394
+ 00b6ae38 bytes 86d30394
- 00b674f4 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b6ae30 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b674f4 bytes 00baffb0
+ 00b6ae30 bytes e0b9fff0
- 00b674f8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b674f8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b674f8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b674f8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6ae34 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b6ae34 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6ae34 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6ae34 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b674f8 bytes 00600f91
+ 00b6ae34 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13144a841004c0ad5a704958ca43defa"></a>

### [`00b67518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md) → [`00b6ae54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae54.md) _ZN8firebase17version_registrar13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b6ae94",
      "incomplete_value": true,
      "site": "00b6ae94",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67558",
      "incomplete_value": true,
      "site": "00b67558",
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
            "const:498:8"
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
      "definition_site": "00b6ae70",
      "incomplete_value": true,
      "site": "00b6ae70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67534",
      "incomplete_value": true,
      "site": "00b67534",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6ae78",
      "incomplete_value": false,
      "site": "00b6ae8c",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6753c",
      "incomplete_value": false,
      "site": "00b67550",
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
            "const:a04:8"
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
      "00b6ae68",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ae78",
      "PARAM",
      [
        "storage",
        "002c0a04",
        null,
        "string"
      ]
    ],
    [
      "00b6ae94",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ae68",
      "READ",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ae78",
      "PARAM",
      [
        "storage",
        "002c16d0",
        null,
        "string"
      ]
    ],
    [
      "00b6ae94",
      "WRITE",
      [
        "storage",
        "01156308",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b67550) · [`00b67558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b67558) · [`00b67524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b67524)
- 新版 [`00b6ae8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae54.md#insn-00b6ae8c) · [`00b6ae94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae54.md#insn-00b6ae94) · [`00b6ae60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6ae54.md#insn-00b6ae60)

~~~diff
- 00b67550 ["INT_ADD", "register:40f0:8", ["const:b67550:8", "const:4:8"]]
- 00b67550 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6ae8c ["INT_ADD", "register:40f0:8", ["const:b6ae8c:8", "const:4:8"]]
+ 00b6ae8c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b67550 bytes 3cd30394
+ 00b6ae8c bytes 35d30394
- 00b67558 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
- 00b67558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6ae94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:308:8"]]
+ 00b6ae94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67558 bytes 804e02f9
+ 00b6ae94 bytes 808601f9
- 00b67524 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b6ae60 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00b67524 bytes 142e0090
+ 00b6ae60 bytes 742f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edb0e8f4535fcf77132dc5a5bd7550c5"></a>

### [`00b67588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md) → [`00b6aec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aec4.md) _ZN8firebase17version_registrar10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b6aee0",
      "incomplete_value": false,
      "site": "00b6aee4",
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
      "definition_site": "00b675a4",
      "incomplete_value": false,
      "site": "00b675a8",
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
      "definition_site": "00b6aef0",
      "incomplete_value": true,
      "site": "00b6aefc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b675b4",
      "incomplete_value": true,
      "site": "00b675c0",
      "value": [
        "LOAD",
        "8",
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
      "00b6aee0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b6aef0",
      "DATA",
      [
        "storage",
        "011274c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6aee0",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b6aef0",
      "DATA",
      [
        "storage",
        "01156330",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b675a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675a8) · [`00b675a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675a0) · [`00b675a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675a4)
- 新版 [`00b6aee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aec4.md#insn-00b6aee4) · [`00b6aedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aec4.md#insn-00b6aedc) · [`00b6aee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6aec4.md#insn-00b6aee0)

~~~diff
- 00b675a8 ["INT_ADD", "register:40f0:8", ["const:b675a8:8", "const:4:8"]]
- 00b675a8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6aee4 ["INT_ADD", "register:40f0:8", ["const:b6aee4:8", "const:4:8"]]
+ 00b6aee4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b675a8 bytes 62d30394
+ 00b6aee4 bytes 5bd30394
- 00b675a0 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b6aedc ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b675a0 bytes 00baffd0
+ 00b6aedc bytes 00baff90
- 00b675a4 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b675a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b675a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b675a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6aee0 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b6aee0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6aee0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6aee0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b675a4 bytes 003c1691
+ 00b6aee0 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4120c83d8846e30403f000ab84ecb332"></a>

### [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) → [`00b6af00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md) _ZN8firebase10AppOptions11LoadDefaultEPS0_P7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1f0.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67950.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c60b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60b10.md) · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md) [`00b6b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b28c.md) [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.10% / 新版 98.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6af48",
      "incomplete_value": true,
      "site": "00b6af58",
      "value": [
        "LOAD",
        "8",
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
                "const:2b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6760c",
      "incomplete_value": true,
      "site": "00b6761c",
      "value": [
        "LOAD",
        "8",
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
                "const:448:8"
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
      "definition_site": "00b6af4c",
      "incomplete_value": true,
      "site": "00b6af58",
      "value": [
        "LOAD",
        "8",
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
                "const:2c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67610",
      "incomplete_value": true,
      "site": "00b6761c",
      "value": [
        "LOAD",
        "8",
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
                "const:458:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00b6af48",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6af4c",
      "READ",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6af48",
      "READ",
      [
        "storage",
        "011562b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6af4c",
      "READ",
      [
        "storage",
        "011562c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6761c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b6761c) · [`00b675fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b675fc) · [`00b67604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b67604)
- 新版 [`00b6af58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md#insn-00b6af58) · [`00b6af38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md#insn-00b6af38) · [`00b6af40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md#insn-00b6af40)

~~~diff
- 00b6761c ["INT_ADD", "register:40f0:8", ["const:b6761c:8", "const:4:8"]]
- 00b6761c ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00b6af58 ["INT_ADD", "register:40f0:8", ["const:b6af58:8", "const:4:8"]]
+ 00b6af58 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00b6761c bytes 2dd20394
+ 00b6af58 bytes 26d20394
- 00b675fc ["INT_ADD", "register:40f0:8", ["const:b675fc:8", "const:4:8"]]
- 00b675fc ["CALL", null, ["callee:00b6b0a4:8"]]
+ 00b6af38 ["INT_ADD", "register:40f0:8", ["const:b6af38:8", "const:4:8"]]
+ 00b6af38 ["CALL", null, ["callee:00b6b0a4:8"]]
- 00b675fc bytes 5b000094
+ 00b6af38 bytes 5b000094
- 00b67604 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00b6af40 ["COPY", "register:4040:8", ["const:1156000:8"]]
- 00b67604 bytes 082e0090
+ 00b6af40 bytes 682f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d00d7ba12177f3d139b554e6edecb31"></a>

### [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) → [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md) FUN_00b6b0a4

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) [`00b69554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md) · 呼出先 5件 [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c5c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1d0.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) [`00c5d030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d030.md)
- 新版 呼出元 4件 [`00b6af00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md) [`00b6b8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md) [`00b6b9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md) [`00b6ce90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce90.md) · 呼出先 5件 [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md) [`00c5faf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faf0.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md) [`00c60950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 81.97% / 新版 81.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `store_destination` 6件

アドレスに依存する影響 `branch_value` 4件, `store_condition` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6b0c0",
      "incomplete_value": false,
      "site": "00b6b0c0",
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
            "const:338:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67784",
      "incomplete_value": false,
      "site": "00b67784",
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
            "const:4c8:8"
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
      "definition_site": "00b6b10c",
      "incomplete_value": true,
      "site": "00b6b10c",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b677d0",
      "incomplete_value": true,
      "site": "00b677d0",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6b164",
      "incomplete_value": true,
      "site": "00b6b164",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67828",
      "incomplete_value": true,
      "site": "00b67828",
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
            "const:3f0:8"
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
      "00b6b0b8",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b0c0",
      "WRITE",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b0e4",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6b0b8",
      "READ",
      [
        "storage",
        "01156338",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b0c0",
      "WRITE",
      [
        "storage",
        "01156338",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b0e4",
      "READ",
      [
        "storage",
        "01156200",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b67784) · [`00b677c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b677c8) · [`00b677d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b677d0)
- 新版 [`00b6b0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md#insn-00b6b0c0) · [`00b6b104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md#insn-00b6b104) · [`00b6b10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md#insn-00b6b10c)

~~~diff
- 00b67784 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:4c8:8"]]
- 00b67784 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00b6b0c0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:338:8"]]
+ 00b6b0c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00b67784 bytes a9ca04b9
+ 00b6b0c0 bytes a93a03b9
- 00b677c8 ["INT_ADD", "register:40f0:8", ["const:b677c8:8", "const:4:8"]]
- 00b677c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b6b104 ["INT_ADD", "register:40f0:8", ["const:b6b104:8", "const:4:8"]]
+ 00b6b104 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b677c8 bytes 9ed20394
+ 00b6b104 bytes 97d20394
- 00b677d0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:390:8"]]
- 00b677d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6b10c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:200:8"]]
+ 00b6b10c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b677d0 bytes a0ca01f9
+ 00b6b10c bytes a00201f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d0d9ca360cbe0fecdd2a16f67fc1eab"></a>

### [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) → [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md) FUN_00b6b698

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md) [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) · 呼出先 4件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d050.md)
- 新版 呼出元 6件 [`00b6af00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6a/00b6af00.md) [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md) [`00b6b848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b848.md) [`00b6b8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md) [`00b6b9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md) · 呼出先 4件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc20.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60970.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.05% / 新版 85.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 10件

アドレスに依存する影響 `branch_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6b6cc",
      "incomplete_value": true,
      "site": "00b6b6cc",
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
            "const:338:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67d90",
      "incomplete_value": true,
      "site": "00b67d90",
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
            "const:4c8:8"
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
      "definition_site": "00b6b70c",
      "incomplete_value": true,
      "site": "00b6b70c",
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
            "const:208:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67dd0",
      "incomplete_value": true,
      "site": "00b67dd0",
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
            "const:398:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6b72c",
      "incomplete_value": true,
      "site": "00b6b72c",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67df0",
      "incomplete_value": true,
      "site": "00b67df0",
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
            "const:390:8"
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
      "00b6b6ac",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b6bc",
      "PARAM",
      [
        "storage",
        "002bbe39",
        null,
        "string"
      ]
    ],
    [
      "00b6b6c4",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b6b6ac",
      "READ",
      [
        "storage",
        "01156338",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6b6bc",
      "PARAM",
      [
        "storage",
        "002bcb4c",
        null,
        "string"
      ]
    ],
    [
      "00b6b6c4",
      "READ",
      [
        "storage",
        "01156338",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67d84) · [`00b67d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67d90) · [`00b67dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67dd0)
- 新版 [`00b6b6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md#insn-00b6b6c0) · [`00b6b6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md#insn-00b6b6cc) · [`00b6b70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md#insn-00b6b70c)

~~~diff
- 00b67d84 ["INT_ADD", "register:40f0:8", ["const:b67d84:8", "const:4:8"]]
- 00b67d84 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6b6c0 ["INT_ADD", "register:40f0:8", ["const:b6b6c0:8", "const:4:8"]]
+ 00b6b6c0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b67d84 bytes 6bd10394
+ 00b6b6c0 bytes 64d10394
- 00b67d90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:4c8:8"]]
- 00b67d90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b6b6cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:338:8"]]
+ 00b6b6cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b67d90 bytes 88ca04b9
+ 00b6b6cc bytes 883a03b9
- 00b67dd0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b67dd0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b67dd0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:398:8"]]
- 00b67dd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b6b70c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b6b70c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b6b70c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:208:8"]]
+ 00b6b70c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b67dd0 bytes bf620e39
+ 00b6b70c bytes bf220839
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0feda6166015220c03c8a4226d84ce1e"></a>

### [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) → [`00b6b8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md) _ZN8firebase3App6CreateEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc80.md) · 呼出先 7件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 1件 [`00c5f5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f5a0.md) · 呼出先 7件 [`0087d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d7dc.md) [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md) [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.21% / 新版 98.21%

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
      "definition_site": "00b6b978",
      "incomplete_value": true,
      "site": "00b6b97c",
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
    "old": {
      "definition_site": "00b6803c",
      "incomplete_value": true,
      "site": "00b68040",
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6b994",
      "incomplete_value": false,
      "site": "00b6b998",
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
            "const:a7f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b68058",
      "incomplete_value": false,
      "site": "00b6805c",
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
            "const:d2a:8"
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
      "00b6b968",
      "READ",
      [
        "storage",
        "00c9caa8",
        null,
        "pointer"
      ]
    ],
    [
      "00b6b978",
      "READ",
      [
        "storage",
        "00c91530",
        "_ZN8firebase15kDefaultAppNameE",
        "pointer"
      ]
    ],
    [
      "00b6b978",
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
      "00b6b968",
      "READ",
      [
        "storage",
        "00ca07c8",
        null,
        "pointer"
      ]
    ],
    [
      "00b6b978",
      "READ",
      [
        "storage",
        "00c95250",
        "_ZN8firebase15kDefaultAppNameE",
        "pointer"
      ]
    ],
    [
      "00b6b978",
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

- 旧版 [`00b68040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b68040) · [`00b6805c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b6805c) · [`00b67fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b67fe8)
- 新版 [`00b6b97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md#insn-00b6b97c) · [`00b6b998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md#insn-00b6b998) · [`00b6b924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b8fc.md#insn-00b6b924)

~~~diff
- 00b68040 ["INT_ADD", "register:40f0:8", ["const:b68040:8", "const:4:8"]]
- 00b68040 ["CALL", null, ["callee:00c60b20:8"]]
+ 00b6b97c ["INT_ADD", "register:40f0:8", ["const:b6b97c:8", "const:4:8"]]
+ 00b6b97c ["CALL", null, ["callee:00c60b20:8"]]
- 00b68040 bytes 70d40394
+ 00b6b97c bytes 69d40394
- 00b6805c ["INT_ADD", "register:40f0:8", ["const:b6805c:8", "const:4:8"]]
- 00b6805c ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b6b998 ["INT_ADD", "register:40f0:8", ["const:b6b998:8", "const:4:8"]]
+ 00b6b998 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b6805c bytes ddcf0394
+ 00b6b998 bytes d6cf0394
- 00b67fe8 ["INT_ADD", "register:40f0:8", ["const:b67fe8:8", "const:4:8"]]
- 00b67fe8 ["CALL", null, ["callee:00b6b0a4:8"]]
+ 00b6b924 ["INT_ADD", "register:40f0:8", ["const:b6b924:8", "const:4:8"]]
+ 00b6b924 ["CALL", null, ["callee:00b6b0a4:8"]]
- 00b67fe8 bytes e0fdff97
+ 00b6b924 bytes e0fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9517c34e4600cea7344d44f0e6a605d"></a>

### [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) → [`00b6b9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md) _ZN8firebase3App6CreateERKNS_10AppOptionsEPKcP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d200.md) · 呼出先 28件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md)
- 新版 呼出元 1件 [`00c60b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60b20.md) · 呼出先 28件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`0087d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d7dc.md) [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 92.75% / 新版 92.75%

CFGの説明率　旧版 88.46% / 新版 87.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 21件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 11件

アドレスに依存する影響 `call_argument_candidate` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b68f80"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b69020"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b6907c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6ba44",
      "PARAM",
      [
        "storage",
        "0029fa79",
        null,
        "string"
      ]
    ],
    [
      "00b6ba58",
      "READ",
      [
        "storage",
        "00c9cb28",
        null,
        "pointer"
      ]
    ],
    [
      "00b6ba60",
      "PARAM",
      [
        "storage",
        "002bd1b4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6ba44",
      "PARAM",
      [
        "storage",
        "002a06f9",
        null,
        "string"
      ]
    ],
    [
      "00b6ba58",
      "READ",
      [
        "storage",
        "00ca0848",
        null,
        "pointer"
      ]
    ],
    [
      "00b6ba60",
      "PARAM",
      [
        "storage",
        "002bdf56",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b68110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b68110) · [`00b68130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b68130) · [`00b6816c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b6816c)
- 新版 [`00b6ba4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md#insn-00b6ba4c) · [`00b6ba6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md#insn-00b6ba6c) · [`00b6baa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b9f4.md#insn-00b6baa8)

~~~diff
- 00b68110 ["INT_ADD", "register:40f0:8", ["const:b68110:8", "const:4:8"]]
- 00b68110 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00b6ba4c ["INT_ADD", "register:40f0:8", ["const:b6ba4c:8", "const:4:8"]]
+ 00b6ba4c ["CALL", null, ["callee:00c5f8f0:8"]]
- 00b68110 bytes b0cf0394
+ 00b6ba4c bytes a9cf0394
- 00b68130 ["INT_ADD", "register:40f0:8", ["const:b68130:8", "const:4:8"]]
- 00b68130 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00b6ba6c ["INT_ADD", "register:40f0:8", ["const:b6ba6c:8", "const:4:8"]]
+ 00b6ba6c ["CALL", null, ["callee:00c5fd80:8"]]
- 00b68130 bytes ccd00394
+ 00b6ba6c bytes c5d00394
- 00b6816c ["INT_ADD", "register:40f0:8", ["const:b6816c:8", "const:4:8"]]
- 00b6816c ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00b6baa8 ["INT_ADD", "register:40f0:8", ["const:b6baa8:8", "const:4:8"]]
+ 00b6baa8 ["CALL", null, ["callee:00c5f7f0:8"]]
- 00b6816c bytes 59cf0394
+ 00b6baa8 bytes 52cf0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06ad33ee7d08e7314b28f808e6d9ab0d"></a>

### [`00b6935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md) → [`00b6cc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cc98.md) _ZN8firebase3App15RegisterLibraryEPKcS2_Pv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cae0.md) · 呼出先 5件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca50.md)
- 新版 呼出元 1件 [`00c60400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60400.md) · 呼出先 5件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c60370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60370.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 89.71% / 新版 89.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b69388"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6ccd0",
      "incomplete_value": true,
      "site": "00b6ccdc",
      "value": [
        "LOAD",
        "8",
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
                "const:308:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69394",
      "incomplete_value": true,
      "site": "00b693a0",
      "value": [
        "LOAD",
        "8",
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
                "const:498:8"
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
      "definition_site": "00b6ccd4",
      "incomplete_value": true,
      "site": "00b6ccdc",
      "value": [
        "LOAD",
        "8",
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
                "const:318:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69398",
      "incomplete_value": true,
      "site": "00b693a0",
      "value": [
        "LOAD",
        "8",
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
                "const:4a8:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00b6ccb8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b6938c"
      ]
    ],
    [
      "unmatched:00b69384",
      "PARAM",
      [
        "storage",
        "002b8b16",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b69388",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b6ccb8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6ccc8"
      ]
    ],
    [
      "00b6ccc0",
      "PARAM",
      [
        "storage",
        "002b9829",
        null,
        "string"
      ]
    ],
    [
      "00b6ccc4",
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

- 旧版 [`00b69388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b69388) · [`00b693a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b693a0) · [`00b693bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b693bc)
- 新版 [`00b6ccdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cc98.md#insn-00b6ccdc) · [`00b6ccf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cc98.md#insn-00b6ccf8)

~~~diff
- 00b69388 ["INT_ADD", "register:40f0:8", ["const:b69388:8", "const:4:8"]]
- 00b69388 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b69388 bytes eacb0394
- 00b693a0 ["INT_ADD", "register:40f0:8", ["const:b693a0:8", "const:4:8"]]
- 00b693a0 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00b6ccdc ["INT_ADD", "register:40f0:8", ["const:b6ccdc:8", "const:4:8"]]
+ 00b6ccdc ["CALL", null, ["callee:00c5f7f0:8"]]
- 00b693a0 bytes ccca0394
+ 00b6ccdc bytes c5ca0394
- 00b693bc ["INT_ADD", "register:40f0:8", ["const:b693bc:8", "const:4:8"]]
- 00b693bc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b6ccf8 ["INT_ADD", "register:40f0:8", ["const:b6ccf8:8", "const:4:8"]]
+ 00b6ccf8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b693bc bytes ddcb0394
+ 00b6ccf8 bytes d6cb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1199dd791a8cf979a64688a4e65246db"></a>

### [`00b69470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md) → [`00b6cdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cdac.md) _ZN8firebase3App31SetDataCollectionDefaultEnabledEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c60010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60010.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b6cdc4",
      "incomplete_value": true,
      "site": "00b6cdc4",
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
      "definition_site": "00b69488",
      "incomplete_value": true,
      "site": "00b69488",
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
      "definition_site": "00b6cde0",
      "incomplete_value": true,
      "site": "00b6cdf0",
      "value": [
        "LOAD",
        "8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:250:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b694a4",
      "incomplete_value": true,
      "site": "00b694b4",
      "value": [
        "LOAD",
        "8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:3e0:8"
              ]
            ]
          ]
        ]
      ]
    },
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
      "00b6cdc0",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6cde0",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ce14",
      "PARAM",
      [
        "storage",
        "002bd1d4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6cdc0",
      "READ",
      [
        "storage",
        "01156250",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6cde0",
      "READ",
      [
        "storage",
        "01156250",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ce14",
      "PARAM",
      [
        "storage",
        "002bdf76",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b694b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b694b4) · [`00b69480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b69480) · [`00b69484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b69484)
- 新版 [`00b6cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cdac.md#insn-00b6cdf0) · [`00b6cdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cdac.md#insn-00b6cdbc) · [`00b6cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6cdac.md#insn-00b6cdc0)

~~~diff
- 00b694b4 ["INT_ADD", "register:40f0:8", ["const:b694b4:8", "const:4:8"]]
- 00b694b4 ["CALL", null, ["callee:0057728c:8"]]
+ 00b6cdf0 ["INT_ADD", "register:40f0:8", ["const:b6cdf0:8", "const:4:8"]]
+ 00b6cdf0 ["CALL", null, ["callee:0057728c:8"]]
- 00b694b4 bytes ea2ee897
+ 00b6cdf0 bytes 2729e897
- 00b69480 ["COPY", "register:40b0:8", ["const:1127000:8"]]
+ 00b6cdbc ["COPY", "register:40b0:8", ["const:1156000:8"]]
- 00b69480 bytes f62d00d0
+ 00b6cdbc bytes 562f00d0
- 00b69484 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:3e0:8"]]
- 00b69484 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6cdc0 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:250:8"]]
+ 00b6cdc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b69484 bytes c8f241f9
+ 00b6cdc0 bytes c82a41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e412f236ce33477a27e6aeaeb08dc8f"></a>

### [`00b694e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md) → [`00b6ce20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce20.md) _ZNK8firebase3App30IsDataCollectionDefaultEnabledEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c60010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60010.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b6ce34",
      "incomplete_value": true,
      "site": "00b6ce34",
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
      "definition_site": "00b694f8",
      "incomplete_value": true,
      "site": "00b694f8",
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
      "definition_site": "00b6ce4c",
      "incomplete_value": true,
      "site": "00b6ce58",
      "value": [
        "LOAD",
        "8",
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
                "const:248:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69510",
      "incomplete_value": true,
      "site": "00b6951c",
      "value": [
        "LOAD",
        "8",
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
                "const:3d8:8"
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
    "new": null,
    "old": {
      "definition_site": "00b69524",
      "incomplete_value": true,
      "site": "00b69528",
      "value": [
        "live",
        "register:4098:8"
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
      "00b6ce30",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b69510",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6ce30",
      "READ",
      [
        "storage",
        "01156248",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6ce4c",
      "READ",
      [
        "storage",
        "01156248",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b694f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b694f8) · [`00b6951c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b6951c) · [`00b69528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b69528)
- 新版 [`00b6ce34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce20.md#insn-00b6ce34) · [`00b6ce58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce20.md#insn-00b6ce58) · [`00b6ce64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce20.md#insn-00b6ce64)

~~~diff
- 00b694f8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b694f8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b6ce34 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b6ce34 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b694f8 bytes 080200b4
+ 00b6ce34 bytes 080200b4
- 00b6951c ["INT_ADD", "register:40f0:8", ["const:b6951c:8", "const:4:8"]]
- 00b6951c ["CALL", null, ["callee:00499fe8:8"]]
+ 00b6ce58 ["INT_ADD", "register:40f0:8", ["const:b6ce58:8", "const:4:8"]]
+ 00b6ce58 ["CALL", null, ["callee:00499fe8:8"]]
- 00b6951c bytes 27bae497
+ 00b6ce58 bytes 64b4e497
- 00b69528 ["INT_ADD", "register:40f0:8", ["const:b69528:8", "const:4:8"]]
- 00b69528 ["CALL", null, ["callee:00c5fbb0:8"]]
+ 00b6ce64 ["INT_ADD", "register:40f0:8", ["const:b6ce64:8", "const:4:8"]]
+ 00b6ce64 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00b69528 bytes 5acb0394
+ 00b6ce64 bytes 53cb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a890039c8fe3cc32a244db8c278b17c7"></a>

### [`00b69af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md) → [`00b6d430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6d/00b6d430.md) _ZN8firebase10AppOptions18LoadFromJsonConfigEPKcPS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 15件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0087d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d7dc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.67% / 新版 90.67%

CFGの説明率　旧版 77.47% / 新版 78.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b69bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b69bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b69bb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6d488",
      "READ",
      [
        "storage",
        "00c9ca70",
        null,
        "pointer"
      ]
    ],
    [
      "00b6d488",
      "PARAM",
      [
        "storage",
        "0030bd58",
        "_ZN8firebase3fbs29google_services_resource_dataE",
        "string"
      ]
    ],
    [
      "unmatched:00b69b8c",
      "READ",
      [
        "storage",
        "002c3e00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6d488",
      "READ",
      [
        "storage",
        "00ca0790",
        null,
        "pointer"
      ]
    ],
    [
      "00b6d488",
      "PARAM",
      [
        "storage",
        "0030d2b0",
        "_ZN8firebase3fbs29google_services_resource_dataE",
        "string"
      ]
    ],
    [
      "00b6d4c8",
      "READ",
      [
        "storage",
        "002c4aa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b69b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69b5c) · [`00b69bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69bac) · [`00b69bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69bb0)
- 新版 [`00b6d498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6d/00b6d430.md#insn-00b6d498)

~~~diff
- 00b69b5c ["INT_ADD", "register:40f0:8", ["const:b69b5c:8", "const:4:8"]]
- 00b69b5c ["CALL", null, ["callee:00c60b60:8"]]
+ 00b6d498 ["INT_ADD", "register:40f0:8", ["const:b6d498:8", "const:4:8"]]
+ 00b6d498 ["CALL", null, ["callee:00c60b60:8"]]
- 00b69b5c bytes b9cd0394
+ 00b6d498 bytes b2cd0394
- 00b69bac ["COPY", "tmp:0:8", ["register:40b8:8"]]
- 00b69bac ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b69bac ["COPY", "tmp:2:8", ["register:8:8"]]
- 00b69bac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b69bac bytes f72300a9
- 00b69bb0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00b69bb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:8"]]
- 00b69bb0 bytes e00b00fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (2)

[一覧の目次](README.md)

<a id="compare-de2e4797468140c71a1b0db2bffd15ea"></a>

### [`0044bc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bc08.md) → [`0044de38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044de38.md) FUN_0044de38

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 2件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`00441200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441200.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044de54",
      "incomplete_value": false,
      "site": "0044de6c",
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
            "const:c03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bc24",
      "incomplete_value": false,
      "site": "0044bc3c",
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
            "const:e23:8"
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
      "definition_site": "0044de60",
      "incomplete_value": false,
      "site": "0044de6c",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bc30",
      "incomplete_value": false,
      "site": "0044bc3c",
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
            "const:da8:8"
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
      "definition_site": "0044de74",
      "incomplete_value": false,
      "site": "0044de7c",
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
            "const:2b4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bc44",
      "incomplete_value": false,
      "site": "0044bc4c",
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
            "const:5e9:8"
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
      "0044de54",
      "PARAM",
      [
        "storage",
        "002b5e23",
        null,
        "string"
      ]
    ],
    [
      "0044de60",
      "PARAM",
      [
        "storage",
        "00ca5da8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044de74",
      "PARAM",
      [
        "storage",
        "002a75e9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044de54",
      "PARAM",
      [
        "storage",
        "002b6c03",
        null,
        "string"
      ]
    ],
    [
      "0044de60",
      "PARAM",
      [
        "storage",
        "00ca9ae8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044de74",
      "PARAM",
      [
        "storage",
        "002a82b4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044bc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bc08.md#insn-0044bc3c) · [`0044bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bc08.md#insn-0044bc4c) · [`0044bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bc08.md#insn-0044bc20)
- 新版 [`0044de6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044de38.md#insn-0044de6c) · [`0044de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044de38.md#insn-0044de7c) · [`0044de50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044de38.md#insn-0044de50)

~~~diff
- 0044bc3c ["INT_ADD", "register:40f0:8", ["const:44bc3c:8", "const:4:8"]]
- 0044bc3c ["CALL", null, ["callee:00c5cd00:8"]]
+ 0044de6c ["INT_ADD", "register:40f0:8", ["const:44de6c:8", "const:4:8"]]
+ 0044de6c ["CALL", null, ["callee:00c5cd00:8"]]
- 0044bc3c bytes e9352094
+ 0044de6c bytes a53b2094
- 0044bc4c ["INT_ADD", "register:40f0:8", ["const:44bc4c:8", "const:4:8"]]
- 0044bc4c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044de7c ["INT_ADD", "register:40f0:8", ["const:44de7c:8", "const:4:8"]]
+ 0044de7c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bc4c bytes 95352094
+ 0044de7c bytes 513b2094
- 0044bc20 ["COPY", "register:4000:8", ["const:2b5000:8"]]
+ 0044de50 ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 0044bc20 bytes 40f3ffd0
+ 0044de50 bytes 40f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-791b687d80f62ec3e21f2668832cb499"></a>

### [`0044bcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bcc8.md) → [`0044def8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044def8.md) FUN_0044def8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00458e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`0045b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044df14",
      "incomplete_value": false,
      "site": "0044df2c",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bce4",
      "incomplete_value": false,
      "site": "0044bcfc",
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
            "const:3f8:8"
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
      "definition_site": "0044df20",
      "incomplete_value": false,
      "site": "0044df2c",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bcf0",
      "incomplete_value": false,
      "site": "0044bcfc",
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
            "const:da8:8"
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
      "definition_site": "0044df34",
      "incomplete_value": false,
      "site": "0044df3c",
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
            "const:5f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bd04",
      "incomplete_value": false,
      "site": "0044bd0c",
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
            "const:93f:8"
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
      "0044df14",
      "PARAM",
      [
        "storage",
        "002a63f8",
        null,
        "string"
      ]
    ],
    [
      "0044df20",
      "PARAM",
      [
        "storage",
        "00ca5da8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044df34",
      "PARAM",
      [
        "storage",
        "002b093f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044df14",
      "PARAM",
      [
        "storage",
        "002a70c3",
        null,
        "string"
      ]
    ],
    [
      "0044df20",
      "PARAM",
      [
        "storage",
        "00ca9ae8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044df34",
      "PARAM",
      [
        "storage",
        "002b15f6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044bcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bcc8.md#insn-0044bcfc) · [`0044bd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bcc8.md#insn-0044bd0c) · [`0044bce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bcc8.md#insn-0044bce0)
- 新版 [`0044df2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044def8.md#insn-0044df2c) · [`0044df3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044def8.md#insn-0044df3c) · [`0044df10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044def8.md#insn-0044df10)

~~~diff
- 0044bcfc ["INT_ADD", "register:40f0:8", ["const:44bcfc:8", "const:4:8"]]
- 0044bcfc ["CALL", null, ["callee:00c5cd00:8"]]
+ 0044df2c ["INT_ADD", "register:40f0:8", ["const:44df2c:8", "const:4:8"]]
+ 0044df2c ["CALL", null, ["callee:00c5cd00:8"]]
- 0044bcfc bytes b9352094
+ 0044df2c bytes 753b2094
- 0044bd0c ["INT_ADD", "register:40f0:8", ["const:44bd0c:8", "const:4:8"]]
- 0044bd0c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044df3c ["INT_ADD", "register:40f0:8", ["const:44df3c:8", "const:4:8"]]
+ 0044df3c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bd0c bytes 65352094
+ 0044df3c bytes 213b2094
- 0044bce0 ["COPY", "register:4000:8", ["const:2a6000:8"]]
+ 0044df10 ["COPY", "register:4000:8", ["const:2a7000:8"]]
- 0044bce0 bytes c0f2fff0
+ 0044df10 bytes c0f2ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd834ab63909eb17f2b7b5ad5f626011"></a>

### [`0044bd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bd88.md) → [`0044dfb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dfb8.md) FUN_0044dfb8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00980bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980bfc.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`00983dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00983/00983dd8.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044dfd4",
      "incomplete_value": false,
      "site": "0044dfec",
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
            "const:604:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bda4",
      "incomplete_value": false,
      "site": "0044bdbc",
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
            "const:94d:8"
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
      "definition_site": "0044dfe0",
      "incomplete_value": false,
      "site": "0044dfec",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bdb0",
      "incomplete_value": false,
      "site": "0044bdbc",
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
            "const:da8:8"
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
      "definition_site": "0044dff4",
      "incomplete_value": false,
      "site": "0044dffc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bdc4",
      "incomplete_value": false,
      "site": "0044bdcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:33e:8"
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
      "0044dfd4",
      "PARAM",
      [
        "storage",
        "002b094d",
        null,
        "string"
      ]
    ],
    [
      "0044dfe0",
      "PARAM",
      [
        "storage",
        "00ca5da8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044dff4",
      "PARAM",
      [
        "storage",
        "002a533e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044dfd4",
      "PARAM",
      [
        "storage",
        "002b1604",
        null,
        "string"
      ]
    ],
    [
      "0044dfe0",
      "PARAM",
      [
        "storage",
        "00ca9ae8",
        null,
        "undefined2"
      ]
    ],
    [
      "0044dff4",
      "PARAM",
      [
        "storage",
        "002a5fe8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044bdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bd88.md#insn-0044bdbc) · [`0044bdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bd88.md#insn-0044bdcc) · [`0044bda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bd88.md#insn-0044bda0)
- 新版 [`0044dfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dfb8.md#insn-0044dfec) · [`0044dffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dfb8.md#insn-0044dffc) · [`0044dfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dfb8.md#insn-0044dfd0)

~~~diff
- 0044bdbc ["INT_ADD", "register:40f0:8", ["const:44bdbc:8", "const:4:8"]]
- 0044bdbc ["CALL", null, ["callee:00c5cd00:8"]]
+ 0044dfec ["INT_ADD", "register:40f0:8", ["const:44dfec:8", "const:4:8"]]
+ 0044dfec ["CALL", null, ["callee:00c5cd00:8"]]
- 0044bdbc bytes 89352094
+ 0044dfec bytes 453b2094
- 0044bdcc ["INT_ADD", "register:40f0:8", ["const:44bdcc:8", "const:4:8"]]
- 0044bdcc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044dffc ["INT_ADD", "register:40f0:8", ["const:44dffc:8", "const:4:8"]]
+ 0044dffc ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bdcc bytes 35352094
+ 0044dffc bytes f13a2094
- 0044bda0 ["COPY", "register:4000:8", ["const:2b0000:8"]]
+ 0044dfd0 ["COPY", "register:4000:8", ["const:2b1000:8"]]
- 0044bda0 bytes 20f3ffb0
+ 0044dfd0 bytes 20f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1919d9b1652b97162ab184bea37dce06"></a>

### [`0044be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044be48.md) → [`0044e078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e078.md) FUN_0044e078

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`006a9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9b7c.md) [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`006abbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ab/006abbb4.md) [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e0a0",
      "incomplete_value": true,
      "site": "0044e0b0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044be70",
      "incomplete_value": true,
      "site": "0044be80",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e0b4",
      "incomplete_value": true,
      "site": "0044e0b4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044be84",
      "incomplete_value": true,
      "site": "0044be84",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e0c0",
      "incomplete_value": false,
      "site": "0044e0c8",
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
    "old": {
      "definition_site": "0044be90",
      "incomplete_value": false,
      "site": "0044be98",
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
            "const:dc9:8"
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
      "0044e0a0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e0a8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e0c0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e0a0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e0a8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e0c0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044be98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044be48.md#insn-0044be98) · [`0044bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044be48.md#insn-0044bed0) · [`0044be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044be48.md#insn-0044be60)
- 新版 [`0044e0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e078.md#insn-0044e0c8) · [`0044e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e078.md#insn-0044e100) · [`0044e090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e078.md#insn-0044e090)

~~~diff
- 0044be98 ["INT_ADD", "register:40f0:8", ["const:44be98:8", "const:4:8"]]
- 0044be98 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e0c8 ["INT_ADD", "register:40f0:8", ["const:44e0c8:8", "const:4:8"]]
+ 0044e0c8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044be98 bytes 02352094
+ 0044e0c8 bytes be3a2094
- 0044bed0 ["INT_ADD", "register:40f0:8", ["const:44bed0:8", "const:4:8"]]
- 0044bed0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e100 ["INT_ADD", "register:40f0:8", ["const:44e100:8", "const:4:8"]]
+ 0044e100 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bed0 bytes f4342094
+ 0044e100 bytes b03a2094
- 0044be60 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e090 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044be60 bytes a9f3ff90
+ 0044e090 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2f51748b6527edd6f90686a075e5b4f"></a>

### [`0044bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bf60.md) → [`0044e190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e190.md) FUN_0044e190

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`008f7e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7e50.md) [`00b13098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b13/00b13098.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) [`008fa61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa61c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e1b8",
      "incomplete_value": true,
      "site": "0044e1c8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bf88",
      "incomplete_value": true,
      "site": "0044bf98",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e1cc",
      "incomplete_value": true,
      "site": "0044e1cc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044bf9c",
      "incomplete_value": true,
      "site": "0044bf9c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e1d8",
      "incomplete_value": false,
      "site": "0044e1e0",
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
    "old": {
      "definition_site": "0044bfa8",
      "incomplete_value": false,
      "site": "0044bfb0",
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
            "const:dc9:8"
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
      "0044e1b8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e1c0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e1d8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e1b8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e1c0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e1d8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bf60.md#insn-0044bfb0) · [`0044bfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bf60.md#insn-0044bfe8) · [`0044bf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bf60.md#insn-0044bf78)
- 新版 [`0044e1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e190.md#insn-0044e1e0) · [`0044e218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e190.md#insn-0044e218) · [`0044e1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e190.md#insn-0044e1a8)

~~~diff
- 0044bfb0 ["INT_ADD", "register:40f0:8", ["const:44bfb0:8", "const:4:8"]]
- 0044bfb0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e1e0 ["INT_ADD", "register:40f0:8", ["const:44e1e0:8", "const:4:8"]]
+ 0044e1e0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bfb0 bytes bc342094
+ 0044e1e0 bytes 783a2094
- 0044bfe8 ["INT_ADD", "register:40f0:8", ["const:44bfe8:8", "const:4:8"]]
- 0044bfe8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e218 ["INT_ADD", "register:40f0:8", ["const:44e218:8", "const:4:8"]]
+ 0044e218 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044bfe8 bytes ae342094
+ 0044e218 bytes 6a3a2094
- 0044bf78 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e1a8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044bf78 bytes a9f3ff90
+ 0044e1a8 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-204dfb9861712ff3a370b0944b75a324"></a>

### [`0044c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c078.md) → [`0044e2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e2a8.md) FUN_0044e2a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e2d4",
      "incomplete_value": true,
      "site": "0044e2e8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c0a4",
      "incomplete_value": true,
      "site": "0044c0b8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e2ec",
      "incomplete_value": true,
      "site": "0044e2ec",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c0bc",
      "incomplete_value": true,
      "site": "0044c0bc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e2f8",
      "incomplete_value": false,
      "site": "0044e300",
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
            "const:bba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c0c8",
      "incomplete_value": false,
      "site": "0044c0d0",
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
            "const:dda:8"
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
      "0044e2d4",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e2e0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e2f8",
      "PARAM",
      [
        "storage",
        "002b5dda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e2d4",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e2e0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e2f8",
      "PARAM",
      [
        "storage",
        "002b6bba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c078.md#insn-0044c0d0) · [`0044c108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c078.md#insn-0044c108) · [`0044c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c078.md#insn-0044c168)
- 新版 [`0044e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e2a8.md#insn-0044e300) · [`0044e338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e2a8.md#insn-0044e338) · [`0044e398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e2a8.md#insn-0044e398)

~~~diff
- 0044c0d0 ["INT_ADD", "register:40f0:8", ["const:44c0d0:8", "const:4:8"]]
- 0044c0d0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e300 ["INT_ADD", "register:40f0:8", ["const:44e300:8", "const:4:8"]]
+ 0044e300 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c0d0 bytes 74342094
+ 0044e300 bytes 303a2094
- 0044c108 ["INT_ADD", "register:40f0:8", ["const:44c108:8", "const:4:8"]]
- 0044c108 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e338 ["INT_ADD", "register:40f0:8", ["const:44e338:8", "const:4:8"]]
+ 0044e338 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c108 bytes 66342094
+ 0044e338 bytes 223a2094
- 0044c168 ["INT_ADD", "register:40f0:8", ["const:44c168:8", "const:4:8"]]
- 0044c168 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e398 ["INT_ADD", "register:40f0:8", ["const:44e398:8", "const:4:8"]]
+ 0044e398 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c168 bytes 4e342094
+ 0044e398 bytes 0a3a2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e1a98ab21647afc71f610fe4ff4285d"></a>

### [`0044c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c284.md) → [`0044e4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e4b4.md) FUN_0044e4b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007836b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0078590c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078590c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e4dc",
      "incomplete_value": true,
      "site": "0044e4ec",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c2ac",
      "incomplete_value": true,
      "site": "0044c2bc",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e4f0",
      "incomplete_value": true,
      "site": "0044e4f0",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c2c0",
      "incomplete_value": true,
      "site": "0044c2c0",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e4fc",
      "incomplete_value": false,
      "site": "0044e504",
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
    "old": {
      "definition_site": "0044c2cc",
      "incomplete_value": false,
      "site": "0044c2d4",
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
            "const:dc9:8"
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
      "0044e4dc",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e4e4",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e4fc",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e4dc",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e4e4",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e4fc",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c284.md#insn-0044c2d4) · [`0044c30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c284.md#insn-0044c30c) · [`0044c29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c284.md#insn-0044c29c)
- 新版 [`0044e504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e4b4.md#insn-0044e504) · [`0044e53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e4b4.md#insn-0044e53c) · [`0044e4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e4b4.md#insn-0044e4cc)

~~~diff
- 0044c2d4 ["INT_ADD", "register:40f0:8", ["const:44c2d4:8", "const:4:8"]]
- 0044c2d4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e504 ["INT_ADD", "register:40f0:8", ["const:44e504:8", "const:4:8"]]
+ 0044e504 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c2d4 bytes f3332094
+ 0044e504 bytes af392094
- 0044c30c ["INT_ADD", "register:40f0:8", ["const:44c30c:8", "const:4:8"]]
- 0044c30c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e53c ["INT_ADD", "register:40f0:8", ["const:44e53c:8", "const:4:8"]]
+ 0044e53c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c30c bytes e5332094
+ 0044e53c bytes a1392094
- 0044c29c ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e4cc ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c29c bytes 89f3fff0
+ 0044e4cc bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6069f10c18205dddd1326b37ca734a7"></a>

### [`0044c39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c39c.md) → [`0044e5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e5cc.md) FUN_0044e5cc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007836b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0078590c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/0078590c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e5f4",
      "incomplete_value": true,
      "site": "0044e604",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c3c4",
      "incomplete_value": true,
      "site": "0044c3d4",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e608",
      "incomplete_value": true,
      "site": "0044e608",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c3d8",
      "incomplete_value": true,
      "site": "0044c3d8",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e614",
      "incomplete_value": false,
      "site": "0044e61c",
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
    "old": {
      "definition_site": "0044c3e4",
      "incomplete_value": false,
      "site": "0044c3ec",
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
            "const:dc9:8"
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
      "0044e5f4",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e5fc",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e614",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e5f4",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e5fc",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e614",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c39c.md#insn-0044c3ec) · [`0044c424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c39c.md#insn-0044c424) · [`0044c3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c39c.md#insn-0044c3b4)
- 新版 [`0044e61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e5cc.md#insn-0044e61c) · [`0044e654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e5cc.md#insn-0044e654) · [`0044e5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e5cc.md#insn-0044e5e4)

~~~diff
- 0044c3ec ["INT_ADD", "register:40f0:8", ["const:44c3ec:8", "const:4:8"]]
- 0044c3ec ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e61c ["INT_ADD", "register:40f0:8", ["const:44e61c:8", "const:4:8"]]
+ 0044e61c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c3ec bytes ad332094
+ 0044e61c bytes 69392094
- 0044c424 ["INT_ADD", "register:40f0:8", ["const:44c424:8", "const:4:8"]]
- 0044c424 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e654 ["INT_ADD", "register:40f0:8", ["const:44e654:8", "const:4:8"]]
+ 0044e654 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c424 bytes 9f332094
+ 0044e654 bytes 5b392094
- 0044c3b4 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e5e4 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c3b4 bytes 89f3fff0
+ 0044e5e4 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-508a8fbe4794e4aec1483122d70ba51b"></a>

### [`0044c4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c4b4.md) → [`0044e6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e6e4.md) FUN_0044e6e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e70c",
      "incomplete_value": true,
      "site": "0044e71c",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c4dc",
      "incomplete_value": true,
      "site": "0044c4ec",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e720",
      "incomplete_value": true,
      "site": "0044e720",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c4f0",
      "incomplete_value": true,
      "site": "0044c4f0",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e72c",
      "incomplete_value": false,
      "site": "0044e734",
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
    "old": {
      "definition_site": "0044c4fc",
      "incomplete_value": false,
      "site": "0044c504",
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
            "const:dc9:8"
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
      "0044e70c",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e714",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e72c",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e70c",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e714",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e72c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c4b4.md#insn-0044c504) · [`0044c53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c4b4.md#insn-0044c53c) · [`0044c4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c4b4.md#insn-0044c4cc)
- 新版 [`0044e734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e6e4.md#insn-0044e734) · [`0044e76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e6e4.md#insn-0044e76c) · [`0044e6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e6e4.md#insn-0044e6fc)

~~~diff
- 0044c504 ["INT_ADD", "register:40f0:8", ["const:44c504:8", "const:4:8"]]
- 0044c504 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e734 ["INT_ADD", "register:40f0:8", ["const:44e734:8", "const:4:8"]]
+ 0044e734 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c504 bytes 67332094
+ 0044e734 bytes 23392094
- 0044c53c ["INT_ADD", "register:40f0:8", ["const:44c53c:8", "const:4:8"]]
- 0044c53c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e76c ["INT_ADD", "register:40f0:8", ["const:44e76c:8", "const:4:8"]]
+ 0044e76c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c53c bytes 59332094
+ 0044e76c bytes 15392094
- 0044c4cc ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e6fc ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c4cc bytes 89f3fff0
+ 0044e6fc bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad896f6fafb7f6261a48828b3668865a"></a>

### [`0044c5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md) → [`0044e7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e7fc.md) FUN_0044e7fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00830284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830284.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`00832954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00832/00832954.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e824",
      "incomplete_value": true,
      "site": "0044e834",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c5f4",
      "incomplete_value": true,
      "site": "0044c604",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e838",
      "incomplete_value": true,
      "site": "0044e838",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c608",
      "incomplete_value": true,
      "site": "0044c608",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e844",
      "incomplete_value": false,
      "site": "0044e84c",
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
    "old": {
      "definition_site": "0044c614",
      "incomplete_value": false,
      "site": "0044c61c",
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
            "const:dc9:8"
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
      "0044e824",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e82c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e844",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e824",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e82c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e844",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c61c) · [`0044c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c654) · [`0044c5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c5e4)
- 新版 [`0044e84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e7fc.md#insn-0044e84c) · [`0044e884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e7fc.md#insn-0044e884) · [`0044e814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e7fc.md#insn-0044e814)

~~~diff
- 0044c61c ["INT_ADD", "register:40f0:8", ["const:44c61c:8", "const:4:8"]]
- 0044c61c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e84c ["INT_ADD", "register:40f0:8", ["const:44e84c:8", "const:4:8"]]
+ 0044e84c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c61c bytes 21332094
+ 0044e84c bytes dd382094
- 0044c654 ["INT_ADD", "register:40f0:8", ["const:44c654:8", "const:4:8"]]
- 0044c654 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e884 ["INT_ADD", "register:40f0:8", ["const:44e884:8", "const:4:8"]]
+ 0044e884 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c654 bytes 13332094
+ 0044e884 bytes cf382094
- 0044c5e4 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e814 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c5e4 bytes 89f3fff0
+ 0044e814 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63604ed621d82a275b17dea9bc047696"></a>

### [`0044c6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c6e4.md) → [`0044e914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e914.md) FUN_0044e914

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044e93c",
      "incomplete_value": true,
      "site": "0044e94c",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c70c",
      "incomplete_value": true,
      "site": "0044c71c",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044e950",
      "incomplete_value": true,
      "site": "0044e950",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c720",
      "incomplete_value": true,
      "site": "0044c720",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044e95c",
      "incomplete_value": false,
      "site": "0044e964",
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
    "old": {
      "definition_site": "0044c72c",
      "incomplete_value": false,
      "site": "0044c734",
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
            "const:dc9:8"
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
      "0044e93c",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044e944",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044e95c",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044e93c",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044e944",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044e95c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c6e4.md#insn-0044c734) · [`0044c76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c6e4.md#insn-0044c76c) · [`0044c6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c6e4.md#insn-0044c6fc)
- 新版 [`0044e964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e914.md#insn-0044e964) · [`0044e99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e914.md#insn-0044e99c) · [`0044e92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044e914.md#insn-0044e92c)

~~~diff
- 0044c734 ["INT_ADD", "register:40f0:8", ["const:44c734:8", "const:4:8"]]
- 0044c734 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e964 ["INT_ADD", "register:40f0:8", ["const:44e964:8", "const:4:8"]]
+ 0044e964 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c734 bytes db322094
+ 0044e964 bytes 97382094
- 0044c76c ["INT_ADD", "register:40f0:8", ["const:44c76c:8", "const:4:8"]]
- 0044c76c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044e99c ["INT_ADD", "register:40f0:8", ["const:44e99c:8", "const:4:8"]]
+ 0044e99c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c76c bytes cd322094
+ 0044e99c bytes 89382094
- 0044c6fc ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044e92c ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c6fc bytes 89f3fff0
+ 0044e92c bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd5b06438a416166d3656688ccf22ae0"></a>

### [`0044c7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c7fc.md) → [`0044ea2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ea2c.md) FUN_0044ea2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007af6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af6b4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007b2554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2554.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044ea54",
      "incomplete_value": true,
      "site": "0044ea64",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c824",
      "incomplete_value": true,
      "site": "0044c834",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044ea68",
      "incomplete_value": true,
      "site": "0044ea68",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c838",
      "incomplete_value": true,
      "site": "0044c838",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044ea74",
      "incomplete_value": false,
      "site": "0044ea7c",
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
    "old": {
      "definition_site": "0044c844",
      "incomplete_value": false,
      "site": "0044c84c",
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
            "const:dc9:8"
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
      "0044ea54",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044ea5c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044ea74",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044ea54",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044ea5c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044ea74",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c7fc.md#insn-0044c84c) · [`0044c884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c7fc.md#insn-0044c884) · [`0044c814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c7fc.md#insn-0044c814)
- 新版 [`0044ea7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ea2c.md#insn-0044ea7c) · [`0044eab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ea2c.md#insn-0044eab4) · [`0044ea44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ea2c.md#insn-0044ea44)

~~~diff
- 0044c84c ["INT_ADD", "register:40f0:8", ["const:44c84c:8", "const:4:8"]]
- 0044c84c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ea7c ["INT_ADD", "register:40f0:8", ["const:44ea7c:8", "const:4:8"]]
+ 0044ea7c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c84c bytes 95322094
+ 0044ea7c bytes 51382094
- 0044c884 ["INT_ADD", "register:40f0:8", ["const:44c884:8", "const:4:8"]]
- 0044c884 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044eab4 ["INT_ADD", "register:40f0:8", ["const:44eab4:8", "const:4:8"]]
+ 0044eab4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c884 bytes 87322094
+ 0044eab4 bytes 43382094
- 0044c814 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044ea44 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c814 bytes 89f3fff0
+ 0044ea44 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d883fe60d2f9601c34dc14938ec8edb"></a>

### [`0044c914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c914.md) → [`0044eb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044eb44.md) FUN_0044eb44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00815cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00815/00815cf4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`008183bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00818/008183bc.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044eb6c",
      "incomplete_value": true,
      "site": "0044eb7c",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c93c",
      "incomplete_value": true,
      "site": "0044c94c",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044eb80",
      "incomplete_value": true,
      "site": "0044eb80",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044c950",
      "incomplete_value": true,
      "site": "0044c950",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044eb8c",
      "incomplete_value": false,
      "site": "0044eb94",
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
    "old": {
      "definition_site": "0044c95c",
      "incomplete_value": false,
      "site": "0044c964",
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
            "const:dc9:8"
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
      "0044eb6c",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044eb74",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044eb8c",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044eb6c",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044eb74",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044eb8c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044c964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c914.md#insn-0044c964) · [`0044c99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c914.md#insn-0044c99c) · [`0044c92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c914.md#insn-0044c92c)
- 新版 [`0044eb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044eb44.md#insn-0044eb94) · [`0044ebcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044eb44.md#insn-0044ebcc) · [`0044eb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044eb44.md#insn-0044eb5c)

~~~diff
- 0044c964 ["INT_ADD", "register:40f0:8", ["const:44c964:8", "const:4:8"]]
- 0044c964 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044eb94 ["INT_ADD", "register:40f0:8", ["const:44eb94:8", "const:4:8"]]
+ 0044eb94 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c964 bytes 4f322094
+ 0044eb94 bytes 0b382094
- 0044c99c ["INT_ADD", "register:40f0:8", ["const:44c99c:8", "const:4:8"]]
- 0044c99c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ebcc ["INT_ADD", "register:40f0:8", ["const:44ebcc:8", "const:4:8"]]
+ 0044ebcc ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044c99c bytes 41322094
+ 0044ebcc bytes fd372094
- 0044c92c ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044eb5c ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044c92c bytes 89f3fff0
+ 0044eb5c bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4d56850f493b8a93acd62af04a9f6f5"></a>

### [`0044ca2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044ca2c.md) → [`0044ec5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ec5c.md) FUN_0044ec5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044ec84",
      "incomplete_value": true,
      "site": "0044ec94",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ca54",
      "incomplete_value": true,
      "site": "0044ca64",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044ec98",
      "incomplete_value": true,
      "site": "0044ec98",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ca68",
      "incomplete_value": true,
      "site": "0044ca68",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044eca4",
      "incomplete_value": false,
      "site": "0044ecac",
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
    "old": {
      "definition_site": "0044ca74",
      "incomplete_value": false,
      "site": "0044ca7c",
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
            "const:dc9:8"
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
      "0044ec84",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044ec8c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044eca4",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044ec84",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044ec8c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044eca4",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044ca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044ca2c.md#insn-0044ca7c) · [`0044cab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044ca2c.md#insn-0044cab4) · [`0044ca44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044ca2c.md#insn-0044ca44)
- 新版 [`0044ecac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ec5c.md#insn-0044ecac) · [`0044ece4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ec5c.md#insn-0044ece4) · [`0044ec74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ec5c.md#insn-0044ec74)

~~~diff
- 0044ca7c ["INT_ADD", "register:40f0:8", ["const:44ca7c:8", "const:4:8"]]
- 0044ca7c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ecac ["INT_ADD", "register:40f0:8", ["const:44ecac:8", "const:4:8"]]
+ 0044ecac ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ca7c bytes 09322094
+ 0044ecac bytes c5372094
- 0044cab4 ["INT_ADD", "register:40f0:8", ["const:44cab4:8", "const:4:8"]]
- 0044cab4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ece4 ["INT_ADD", "register:40f0:8", ["const:44ece4:8", "const:4:8"]]
+ 0044ece4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cab4 bytes fb312094
+ 0044ece4 bytes b7372094
- 0044ca44 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044ec74 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ca44 bytes 89f3fff0
+ 0044ec74 bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5be5e967fa63d1493b58dd95806a9c0d"></a>

### [`0044cb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cb44.md) → [`0044ed74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ed74.md) FUN_0044ed74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0088d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md) · 呼出先 4件 [`0044b5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b5c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00890000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md) · 呼出先 4件 [`0044d7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d7f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044eda0",
      "incomplete_value": false,
      "site": "0044eda8",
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
            "const:d4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cb70",
      "incomplete_value": false,
      "site": "0044cb78",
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
            "const:ff9:8"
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
      "0044eda0",
      "PARAM",
      [
        "storage",
        "002b7ff9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044eda0",
      "PARAM",
      [
        "storage",
        "002b8d4e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044cb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cb44.md#insn-0044cb78) · [`0044cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cb44.md#insn-0044cb68) · [`0044cb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cb44.md#insn-0044cb6c)
- 新版 [`0044eda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ed74.md#insn-0044eda8) · [`0044ed98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ed74.md#insn-0044ed98) · [`0044ed9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ed74.md#insn-0044ed9c)

~~~diff
- 0044cb78 ["INT_ADD", "register:40f0:8", ["const:44cb78:8", "const:4:8"]]
- 0044cb78 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044eda8 ["INT_ADD", "register:40f0:8", ["const:44eda8:8", "const:4:8"]]
+ 0044eda8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cb78 bytes ca312094
+ 0044eda8 bytes 86372094
- 0044cb68 ["INT_ADD", "register:40f0:8", ["const:44cb68:8", "const:4:8"]]
- 0044cb68 ["CALL", null, ["callee:0044d7f4:8"]]
+ 0044ed98 ["INT_ADD", "register:40f0:8", ["const:44ed98:8", "const:4:8"]]
+ 0044ed98 ["CALL", null, ["callee:0044d7f4:8"]]
- 0044cb68 bytes 97faff97
+ 0044ed98 bytes 97faff97
- 0044cb6c ["COPY", "register:4008:8", ["const:2b7000:8"]]
+ 0044ed9c ["COPY", "register:4008:8", ["const:2b8000:8"]]
- 0044cb6c bytes 41f3fff0
+ 0044ed9c bytes 41f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9010c8c6db84e94b2eaef1376ce78b46"></a>

### [`0044cbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cbf4.md) → [`0044ee24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ee24.md) FUN_0044ee24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008cc79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cc/008cc79c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`008cef80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ce/008cef80.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044ee4c",
      "incomplete_value": true,
      "site": "0044ee5c",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cc1c",
      "incomplete_value": true,
      "site": "0044cc2c",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044ee60",
      "incomplete_value": true,
      "site": "0044ee60",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cc30",
      "incomplete_value": true,
      "site": "0044cc30",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044ee6c",
      "incomplete_value": false,
      "site": "0044ee74",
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
    "old": {
      "definition_site": "0044cc3c",
      "incomplete_value": false,
      "site": "0044cc44",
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
            "const:dc9:8"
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
      "0044ee4c",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044ee54",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044ee6c",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044ee4c",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044ee54",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044ee6c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044cc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cbf4.md#insn-0044cc44) · [`0044cc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cbf4.md#insn-0044cc7c) · [`0044cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cbf4.md#insn-0044cc0c)
- 新版 [`0044ee74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ee24.md#insn-0044ee74) · [`0044eeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ee24.md#insn-0044eeac) · [`0044ee3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ee24.md#insn-0044ee3c)

~~~diff
- 0044cc44 ["INT_ADD", "register:40f0:8", ["const:44cc44:8", "const:4:8"]]
- 0044cc44 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ee74 ["INT_ADD", "register:40f0:8", ["const:44ee74:8", "const:4:8"]]
+ 0044ee74 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cc44 bytes 97312094
+ 0044ee74 bytes 53372094
- 0044cc7c ["INT_ADD", "register:40f0:8", ["const:44cc7c:8", "const:4:8"]]
- 0044cc7c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044eeac ["INT_ADD", "register:40f0:8", ["const:44eeac:8", "const:4:8"]]
+ 0044eeac ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cc7c bytes 89312094
+ 0044eeac bytes 45372094
- 0044cc0c ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044ee3c ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044cc0c bytes 89f3fff0
+ 0044ee3c bytes 89f3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-834d417a2a6254b7d6b764a4f16b546b"></a>

### [`0044cd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cd0c.md) → [`0044ef3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ef3c.md) FUN_0044ef3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00a3f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3f/00a3f5c4.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00a4276c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a42/00a4276c.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044ef68",
      "incomplete_value": true,
      "site": "0044ef7c",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cd38",
      "incomplete_value": true,
      "site": "0044cd4c",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044ef80",
      "incomplete_value": true,
      "site": "0044ef80",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cd50",
      "incomplete_value": true,
      "site": "0044cd50",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044ef8c",
      "incomplete_value": false,
      "site": "0044ef94",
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
    "old": {
      "definition_site": "0044cd5c",
      "incomplete_value": false,
      "site": "0044cd64",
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
            "const:dc9:8"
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
      "0044ef68",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044ef74",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044ef8c",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044ef68",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044ef74",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044ef8c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cd0c.md#insn-0044cd64) · [`0044cd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cd0c.md#insn-0044cd9c) · [`0044cdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cd0c.md#insn-0044cdfc)
- 新版 [`0044ef94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ef3c.md#insn-0044ef94) · [`0044efcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ef3c.md#insn-0044efcc) · [`0044f02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ef3c.md#insn-0044f02c)

~~~diff
- 0044cd64 ["INT_ADD", "register:40f0:8", ["const:44cd64:8", "const:4:8"]]
- 0044cd64 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ef94 ["INT_ADD", "register:40f0:8", ["const:44ef94:8", "const:4:8"]]
+ 0044ef94 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cd64 bytes 4f312094
+ 0044ef94 bytes 0b372094
- 0044cd9c ["INT_ADD", "register:40f0:8", ["const:44cd9c:8", "const:4:8"]]
- 0044cd9c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044efcc ["INT_ADD", "register:40f0:8", ["const:44efcc:8", "const:4:8"]]
+ 0044efcc ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cd9c bytes 41312094
+ 0044efcc bytes fd362094
- 0044cdfc ["INT_ADD", "register:40f0:8", ["const:44cdfc:8", "const:4:8"]]
- 0044cdfc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f02c ["INT_ADD", "register:40f0:8", ["const:44f02c:8", "const:4:8"]]
+ 0044f02c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cdfc bytes 29312094
+ 0044f02c bytes e5362094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01f8a795eb2346f236a52ef2c24ca4f8"></a>

### [`0044cf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cf18.md) → [`0044f148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f148.md) FUN_0044f148

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00a3f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3f/00a3f5c4.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00a4276c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a42/00a4276c.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044f174",
      "incomplete_value": true,
      "site": "0044f188",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cf44",
      "incomplete_value": true,
      "site": "0044cf58",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044f18c",
      "incomplete_value": true,
      "site": "0044f18c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044cf5c",
      "incomplete_value": true,
      "site": "0044cf5c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044f198",
      "incomplete_value": false,
      "site": "0044f1a0",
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
    "old": {
      "definition_site": "0044cf68",
      "incomplete_value": false,
      "site": "0044cf70",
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
            "const:dc9:8"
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
      "0044f174",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044f180",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044f198",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044f174",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044f180",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044f198",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044cf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cf18.md#insn-0044cf70) · [`0044cfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cf18.md#insn-0044cfa8) · [`0044d008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cf18.md#insn-0044d008)
- 新版 [`0044f1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f148.md#insn-0044f1a0) · [`0044f1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f148.md#insn-0044f1d8) · [`0044f238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f148.md#insn-0044f238)

~~~diff
- 0044cf70 ["INT_ADD", "register:40f0:8", ["const:44cf70:8", "const:4:8"]]
- 0044cf70 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f1a0 ["INT_ADD", "register:40f0:8", ["const:44f1a0:8", "const:4:8"]]
+ 0044f1a0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cf70 bytes cc302094
+ 0044f1a0 bytes 88362094
- 0044cfa8 ["INT_ADD", "register:40f0:8", ["const:44cfa8:8", "const:4:8"]]
- 0044cfa8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f1d8 ["INT_ADD", "register:40f0:8", ["const:44f1d8:8", "const:4:8"]]
+ 0044f1d8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044cfa8 bytes be302094
+ 0044f1d8 bytes 7a362094
- 0044d008 ["INT_ADD", "register:40f0:8", ["const:44d008:8", "const:4:8"]]
- 0044d008 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f238 ["INT_ADD", "register:40f0:8", ["const:44f238:8", "const:4:8"]]
+ 0044f238 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d008 bytes a6302094
+ 0044f238 bytes 62362094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3454cb2475d874f3d1dfcf023d17a4f3"></a>

### [`0044d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d124.md) → [`0044f354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f354.md) FUN_0044f354

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00900098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900098.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00902864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902864.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044f380",
      "incomplete_value": true,
      "site": "0044f394",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d150",
      "incomplete_value": true,
      "site": "0044d164",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044f398",
      "incomplete_value": true,
      "site": "0044f398",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d168",
      "incomplete_value": true,
      "site": "0044d168",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044f3a4",
      "incomplete_value": false,
      "site": "0044f3ac",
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
    "old": {
      "definition_site": "0044d174",
      "incomplete_value": false,
      "site": "0044d17c",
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
            "const:dc9:8"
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
      "0044f380",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044f38c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044f3a4",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044f380",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044f38c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044f3a4",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044d17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d124.md#insn-0044d17c) · [`0044d1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d124.md#insn-0044d1b4) · [`0044d214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d124.md#insn-0044d214)
- 新版 [`0044f3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f354.md#insn-0044f3ac) · [`0044f3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f354.md#insn-0044f3e4) · [`0044f444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f354.md#insn-0044f444)

~~~diff
- 0044d17c ["INT_ADD", "register:40f0:8", ["const:44d17c:8", "const:4:8"]]
- 0044d17c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f3ac ["INT_ADD", "register:40f0:8", ["const:44f3ac:8", "const:4:8"]]
+ 0044f3ac ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d17c bytes 49302094
+ 0044f3ac bytes 05362094
- 0044d1b4 ["INT_ADD", "register:40f0:8", ["const:44d1b4:8", "const:4:8"]]
- 0044d1b4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f3e4 ["INT_ADD", "register:40f0:8", ["const:44f3e4:8", "const:4:8"]]
+ 0044f3e4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d1b4 bytes 3b302094
+ 0044f3e4 bytes f7352094
- 0044d214 ["INT_ADD", "register:40f0:8", ["const:44d214:8", "const:4:8"]]
- 0044d214 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f444 ["INT_ADD", "register:40f0:8", ["const:44f444:8", "const:4:8"]]
+ 0044f444 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d214 bytes 23302094
+ 0044f444 bytes df352094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-668bafb2ec715788617924155ce932e3"></a>

### [`0044d330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d330.md) → [`0044f560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f560.md) FUN_0044f560

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00900098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900098.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00902864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902864.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044f58c",
      "incomplete_value": true,
      "site": "0044f5a0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d35c",
      "incomplete_value": true,
      "site": "0044d370",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044f5a4",
      "incomplete_value": true,
      "site": "0044f5a4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d374",
      "incomplete_value": true,
      "site": "0044d374",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044f5b0",
      "incomplete_value": false,
      "site": "0044f5b8",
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
    "old": {
      "definition_site": "0044d380",
      "incomplete_value": false,
      "site": "0044d388",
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
            "const:dc9:8"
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
      "0044f58c",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044f598",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044f5b0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044f58c",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044f598",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044f5b0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044d388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d330.md#insn-0044d388) · [`0044d3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d330.md#insn-0044d3c0) · [`0044d420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d330.md#insn-0044d420)
- 新版 [`0044f5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f560.md#insn-0044f5b8) · [`0044f5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f560.md#insn-0044f5f0) · [`0044f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f560.md#insn-0044f650)

~~~diff
- 0044d388 ["INT_ADD", "register:40f0:8", ["const:44d388:8", "const:4:8"]]
- 0044d388 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f5b8 ["INT_ADD", "register:40f0:8", ["const:44f5b8:8", "const:4:8"]]
+ 0044f5b8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d388 bytes c62f2094
+ 0044f5b8 bytes 82352094
- 0044d3c0 ["INT_ADD", "register:40f0:8", ["const:44d3c0:8", "const:4:8"]]
- 0044d3c0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f5f0 ["INT_ADD", "register:40f0:8", ["const:44f5f0:8", "const:4:8"]]
+ 0044f5f0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d3c0 bytes b82f2094
+ 0044f5f0 bytes 74352094
- 0044d420 ["INT_ADD", "register:40f0:8", ["const:44d420:8", "const:4:8"]]
- 0044d420 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f650 ["INT_ADD", "register:40f0:8", ["const:44f650:8", "const:4:8"]]
+ 0044f650 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d420 bytes a02f2094
+ 0044f650 bytes 5c352094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a48472ae2f22be68eebcadcd4bdc5b4"></a>

### [`0044d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d53c.md) → [`0044f76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f76c.md) FUN_0044f76c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`0091dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091d/0091dd00.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044f7a4",
      "incomplete_value": true,
      "site": "0044f7b8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d574",
      "incomplete_value": true,
      "site": "0044d588",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
      "definition_site": "0044f7bc",
      "incomplete_value": true,
      "site": "0044f7bc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d58c",
      "incomplete_value": true,
      "site": "0044d58c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044f7c4",
      "incomplete_value": false,
      "site": "0044f7cc",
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
    "old": {
      "definition_site": "0044d594",
      "incomplete_value": false,
      "site": "0044d59c",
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
            "const:dc9:8"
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
      "0044f7a4",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044f7a8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044f7c4",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044f7a4",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044f7a8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044f7c4",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044d59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d53c.md#insn-0044d59c) · [`0044d5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d53c.md#insn-0044d5d4) · [`0044d634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d53c.md#insn-0044d634)
- 新版 [`0044f7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f76c.md#insn-0044f7cc) · [`0044f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f76c.md#insn-0044f804) · [`0044f864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f76c.md#insn-0044f864)

~~~diff
- 0044d59c ["INT_ADD", "register:40f0:8", ["const:44d59c:8", "const:4:8"]]
- 0044d59c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f7cc ["INT_ADD", "register:40f0:8", ["const:44f7cc:8", "const:4:8"]]
+ 0044f7cc ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d59c bytes 412f2094
+ 0044f7cc bytes fd342094
- 0044d5d4 ["INT_ADD", "register:40f0:8", ["const:44d5d4:8", "const:4:8"]]
- 0044d5d4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f804 ["INT_ADD", "register:40f0:8", ["const:44f804:8", "const:4:8"]]
+ 0044f804 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d5d4 bytes 332f2094
+ 0044f804 bytes ef342094
- 0044d634 ["INT_ADD", "register:40f0:8", ["const:44d634:8", "const:4:8"]]
- 0044d634 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044f864 ["INT_ADD", "register:40f0:8", ["const:44f864:8", "const:4:8"]]
+ 0044f864 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d634 bytes 1b2f2094
+ 0044f864 bytes d7342094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9865102a7a452994cec8a6bfb0089dd9"></a>

### [`0044d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d830.md) → [`0044fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fa60.md) FUN_0044fa60

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044fa88",
      "incomplete_value": true,
      "site": "0044fa98",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d858",
      "incomplete_value": true,
      "site": "0044d868",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044fa9c",
      "incomplete_value": true,
      "site": "0044fa9c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d86c",
      "incomplete_value": true,
      "site": "0044d86c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044faa8",
      "incomplete_value": false,
      "site": "0044fab0",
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
    "old": {
      "definition_site": "0044d878",
      "incomplete_value": false,
      "site": "0044d880",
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
            "const:dc9:8"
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
      "0044fa88",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044fa90",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044faa8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044fa88",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044fa90",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044faa8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d830.md#insn-0044d880) · [`0044d8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d830.md#insn-0044d8b8) · [`0044d848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d830.md#insn-0044d848)
- 新版 [`0044fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fa60.md#insn-0044fab0) · [`0044fae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fa60.md#insn-0044fae8) · [`0044fa78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fa60.md#insn-0044fa78)

~~~diff
- 0044d880 ["INT_ADD", "register:40f0:8", ["const:44d880:8", "const:4:8"]]
- 0044d880 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fab0 ["INT_ADD", "register:40f0:8", ["const:44fab0:8", "const:4:8"]]
+ 0044fab0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d880 bytes 882e2094
+ 0044fab0 bytes 44342094
- 0044d8b8 ["INT_ADD", "register:40f0:8", ["const:44d8b8:8", "const:4:8"]]
- 0044d8b8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fae8 ["INT_ADD", "register:40f0:8", ["const:44fae8:8", "const:4:8"]]
+ 0044fae8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d8b8 bytes 7a2e2094
+ 0044fae8 bytes 36342094
- 0044d848 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fa78 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044d848 bytes 89f3ffd0
+ 0044fa78 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a225120c79297ec8e3099da103628072"></a>

### [`0044d948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d948.md) → [`0044fb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fb78.md) FUN_0044fb78

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044fba0",
      "incomplete_value": true,
      "site": "0044fbb0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d970",
      "incomplete_value": true,
      "site": "0044d980",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044fbb4",
      "incomplete_value": true,
      "site": "0044fbb4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044d984",
      "incomplete_value": true,
      "site": "0044d984",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044fbc0",
      "incomplete_value": false,
      "site": "0044fbc8",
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
    "old": {
      "definition_site": "0044d990",
      "incomplete_value": false,
      "site": "0044d998",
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
            "const:dc9:8"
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
      "0044fba0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044fba8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044fbc0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044fba0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044fba8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044fbc0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044d998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d948.md#insn-0044d998) · [`0044d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d948.md#insn-0044d9d0) · [`0044d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d948.md#insn-0044d960)
- 新版 [`0044fbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fb78.md#insn-0044fbc8) · [`0044fc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fb78.md#insn-0044fc00) · [`0044fb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fb78.md#insn-0044fb90)

~~~diff
- 0044d998 ["INT_ADD", "register:40f0:8", ["const:44d998:8", "const:4:8"]]
- 0044d998 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fbc8 ["INT_ADD", "register:40f0:8", ["const:44fbc8:8", "const:4:8"]]
+ 0044fbc8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d998 bytes 422e2094
+ 0044fbc8 bytes fe332094
- 0044d9d0 ["INT_ADD", "register:40f0:8", ["const:44d9d0:8", "const:4:8"]]
- 0044d9d0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fc00 ["INT_ADD", "register:40f0:8", ["const:44fc00:8", "const:4:8"]]
+ 0044fc00 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044d9d0 bytes 342e2094
+ 0044fc00 bytes f0332094
- 0044d960 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fb90 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044d960 bytes 89f3ffd0
+ 0044fb90 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08cb21bd872c1d90f7971994a1c72470"></a>

### [`0044da60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044da60.md) → [`0044fc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fc90.md) FUN_0044fc90

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044fcb8",
      "incomplete_value": true,
      "site": "0044fcc8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044da88",
      "incomplete_value": true,
      "site": "0044da98",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044fccc",
      "incomplete_value": true,
      "site": "0044fccc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044da9c",
      "incomplete_value": true,
      "site": "0044da9c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044fcd8",
      "incomplete_value": false,
      "site": "0044fce0",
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
    "old": {
      "definition_site": "0044daa8",
      "incomplete_value": false,
      "site": "0044dab0",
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
            "const:dc9:8"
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
      "0044fcb8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044fcc0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044fcd8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044fcb8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044fcc0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044fcd8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044dab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044da60.md#insn-0044dab0) · [`0044dae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044da60.md#insn-0044dae8) · [`0044da78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044da60.md#insn-0044da78)
- 新版 [`0044fce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fc90.md#insn-0044fce0) · [`0044fd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fc90.md#insn-0044fd18) · [`0044fca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fc90.md#insn-0044fca8)

~~~diff
- 0044dab0 ["INT_ADD", "register:40f0:8", ["const:44dab0:8", "const:4:8"]]
- 0044dab0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fce0 ["INT_ADD", "register:40f0:8", ["const:44fce0:8", "const:4:8"]]
+ 0044fce0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dab0 bytes fc2d2094
+ 0044fce0 bytes b8332094
- 0044dae8 ["INT_ADD", "register:40f0:8", ["const:44dae8:8", "const:4:8"]]
- 0044dae8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fd18 ["INT_ADD", "register:40f0:8", ["const:44fd18:8", "const:4:8"]]
+ 0044fd18 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dae8 bytes ee2d2094
+ 0044fd18 bytes aa332094
- 0044da78 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fca8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044da78 bytes 89f3ffd0
+ 0044fca8 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd9e0b2204a546b5fc9e8efb94ef9e6f"></a>

### [`0044db78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044db78.md) → [`0044fda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fda8.md) FUN_0044fda8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044fdd0",
      "incomplete_value": true,
      "site": "0044fde0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dba0",
      "incomplete_value": true,
      "site": "0044dbb0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044fde4",
      "incomplete_value": true,
      "site": "0044fde4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dbb4",
      "incomplete_value": true,
      "site": "0044dbb4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044fdf0",
      "incomplete_value": false,
      "site": "0044fdf8",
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
    "old": {
      "definition_site": "0044dbc0",
      "incomplete_value": false,
      "site": "0044dbc8",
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
            "const:dc9:8"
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
      "0044fdd0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044fdd8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044fdf0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044fdd0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044fdd8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044fdf0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044dbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044db78.md#insn-0044dbc8) · [`0044dc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044db78.md#insn-0044dc00) · [`0044db90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044db78.md#insn-0044db90)
- 新版 [`0044fdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fda8.md#insn-0044fdf8) · [`0044fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fda8.md#insn-0044fe30) · [`0044fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fda8.md#insn-0044fdc0)

~~~diff
- 0044dbc8 ["INT_ADD", "register:40f0:8", ["const:44dbc8:8", "const:4:8"]]
- 0044dbc8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fdf8 ["INT_ADD", "register:40f0:8", ["const:44fdf8:8", "const:4:8"]]
+ 0044fdf8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dbc8 bytes b62d2094
+ 0044fdf8 bytes 72332094
- 0044dc00 ["INT_ADD", "register:40f0:8", ["const:44dc00:8", "const:4:8"]]
- 0044dc00 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044fe30 ["INT_ADD", "register:40f0:8", ["const:44fe30:8", "const:4:8"]]
+ 0044fe30 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dc00 bytes a82d2094
+ 0044fe30 bytes 64332094
- 0044db90 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fdc0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044db90 bytes 89f3ffd0
+ 0044fdc0 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa4b1ec4510699d351ad86d8aec78616"></a>

### [`0044dc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dc90.md) → [`0044fec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fec0.md) FUN_0044fec0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`005c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c8fa4.md) [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0044fee8",
      "incomplete_value": true,
      "site": "0044fef8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dcb8",
      "incomplete_value": true,
      "site": "0044dcc8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0044fefc",
      "incomplete_value": true,
      "site": "0044fefc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dccc",
      "incomplete_value": true,
      "site": "0044dccc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0044ff08",
      "incomplete_value": false,
      "site": "0044ff10",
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
    "old": {
      "definition_site": "0044dcd8",
      "incomplete_value": false,
      "site": "0044dce0",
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
            "const:dc9:8"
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
      "0044fee8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0044fef0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0044ff08",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0044fee8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0044fef0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "0044ff08",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dc90.md#insn-0044dce0) · [`0044dd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dc90.md#insn-0044dd18) · [`0044dca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dc90.md#insn-0044dca8)
- 新版 [`0044ff10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fec0.md#insn-0044ff10) · [`0044ff48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fec0.md#insn-0044ff48) · [`0044fed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044fec0.md#insn-0044fed8)

~~~diff
- 0044dce0 ["INT_ADD", "register:40f0:8", ["const:44dce0:8", "const:4:8"]]
- 0044dce0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ff10 ["INT_ADD", "register:40f0:8", ["const:44ff10:8", "const:4:8"]]
+ 0044ff10 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dce0 bytes 702d2094
+ 0044ff10 bytes 2c332094
- 0044dd18 ["INT_ADD", "register:40f0:8", ["const:44dd18:8", "const:4:8"]]
- 0044dd18 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0044ff48 ["INT_ADD", "register:40f0:8", ["const:44ff48:8", "const:4:8"]]
+ 0044ff48 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044dd18 bytes 622d2094
+ 0044ff48 bytes 1e332094
- 0044dca8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fed8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044dca8 bytes 89f3ffd0
+ 0044fed8 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c69ad495743169957f12a3024fc03ce"></a>

### [`0044dda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dda8.md) → [`0044ffd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044ffd8.md) FUN_0044ffd8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008d4560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4560.md) [`008daf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf6c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`008d6d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6d44.md) [`008dd750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd750.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450000",
      "incomplete_value": true,
      "site": "00450010",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ddd0",
      "incomplete_value": true,
      "site": "0044dde0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450014",
      "incomplete_value": true,
      "site": "00450014",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dde4",
      "incomplete_value": true,
      "site": "0044dde4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450020",
      "incomplete_value": false,
      "site": "00450028",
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
    "old": {
      "definition_site": "0044ddf0",
      "incomplete_value": false,
      "site": "0044ddf8",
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
            "const:dc9:8"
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
      "00450000",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450008",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450020",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450000",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450008",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450020",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044ddf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dda8.md#insn-0044ddf8) · [`0044de30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dda8.md#insn-0044de30) · [`0044ddc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dda8.md#insn-0044ddc0)
- 新版 [`00450028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044ffd8.md#insn-00450028) · [`00450060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044ffd8.md#insn-00450060) · [`0044fff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044ffd8.md#insn-0044fff0)

~~~diff
- 0044ddf8 ["INT_ADD", "register:40f0:8", ["const:44ddf8:8", "const:4:8"]]
- 0044ddf8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450028 ["INT_ADD", "register:40f0:8", ["const:450028:8", "const:4:8"]]
+ 00450028 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ddf8 bytes 2a2d2094
+ 00450028 bytes e6322094
- 0044de30 ["INT_ADD", "register:40f0:8", ["const:44de30:8", "const:4:8"]]
- 0044de30 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450060 ["INT_ADD", "register:40f0:8", ["const:450060:8", "const:4:8"]]
+ 00450060 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044de30 bytes 1c2d2094
+ 00450060 bytes d8322094
- 0044ddc0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 0044fff0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ddc0 bytes 89f3ffd0
+ 0044fff0 bytes 89f3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ed82d041b5f6294bf1bf4d3d6305fe9"></a>

### [`0044dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dec0.md) → [`004500f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004500f0.md) FUN_004500f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0065838c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/0065838c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0065a3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065a/0065a3d8.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450118",
      "incomplete_value": true,
      "site": "00450128",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044dee8",
      "incomplete_value": true,
      "site": "0044def8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0045012c",
      "incomplete_value": true,
      "site": "0045012c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044defc",
      "incomplete_value": true,
      "site": "0044defc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450138",
      "incomplete_value": false,
      "site": "00450140",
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
    "old": {
      "definition_site": "0044df08",
      "incomplete_value": false,
      "site": "0044df10",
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
            "const:dc9:8"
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
      "00450118",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450120",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450138",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450118",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450120",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450138",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dec0.md#insn-0044df10) · [`0044df48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dec0.md#insn-0044df48) · [`0044ded8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dec0.md#insn-0044ded8)
- 新版 [`00450140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004500f0.md#insn-00450140) · [`00450178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004500f0.md#insn-00450178) · [`00450108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004500f0.md#insn-00450108)

~~~diff
- 0044df10 ["INT_ADD", "register:40f0:8", ["const:44df10:8", "const:4:8"]]
- 0044df10 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450140 ["INT_ADD", "register:40f0:8", ["const:450140:8", "const:4:8"]]
+ 00450140 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044df10 bytes e42c2094
+ 00450140 bytes a0322094
- 0044df48 ["INT_ADD", "register:40f0:8", ["const:44df48:8", "const:4:8"]]
- 0044df48 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450178 ["INT_ADD", "register:40f0:8", ["const:450178:8", "const:4:8"]]
+ 00450178 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044df48 bytes d62c2094
+ 00450178 bytes 92322094
- 0044ded8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450108 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ded8 bytes 89f3ffd0
+ 00450108 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c26b52c931707fa10a6793255a8c783c"></a>

### [`0044dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dfd8.md) → [`00450208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450208.md) FUN_00450208

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450230",
      "incomplete_value": true,
      "site": "00450240",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e000",
      "incomplete_value": true,
      "site": "0044e010",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450244",
      "incomplete_value": true,
      "site": "00450244",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e014",
      "incomplete_value": true,
      "site": "0044e014",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450250",
      "incomplete_value": false,
      "site": "00450258",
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
    "old": {
      "definition_site": "0044e020",
      "incomplete_value": false,
      "site": "0044e028",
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
            "const:dc9:8"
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
      "00450230",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450238",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450250",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450230",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450238",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450250",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dfd8.md#insn-0044e028) · [`0044e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dfd8.md#insn-0044e060) · [`0044dff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044dfd8.md#insn-0044dff0)
- 新版 [`00450258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450208.md#insn-00450258) · [`00450290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450208.md#insn-00450290) · [`00450220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450208.md#insn-00450220)

~~~diff
- 0044e028 ["INT_ADD", "register:40f0:8", ["const:44e028:8", "const:4:8"]]
- 0044e028 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450258 ["INT_ADD", "register:40f0:8", ["const:450258:8", "const:4:8"]]
+ 00450258 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e028 bytes 9e2c2094
+ 00450258 bytes 5a322094
- 0044e060 ["INT_ADD", "register:40f0:8", ["const:44e060:8", "const:4:8"]]
- 0044e060 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450290 ["INT_ADD", "register:40f0:8", ["const:450290:8", "const:4:8"]]
+ 00450290 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e060 bytes 902c2094
+ 00450290 bytes 4c322094
- 0044dff0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450220 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044dff0 bytes 89f3ffd0
+ 00450220 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8a9084fe14ac040086800a86366b20f"></a>

### [`0044e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e0f0.md) → [`00450320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450320.md) FUN_00450320

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) [`00870c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00870/00870c88.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 2件 [`00873478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00873/00873478.md) [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450348",
      "incomplete_value": true,
      "site": "00450358",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e118",
      "incomplete_value": true,
      "site": "0044e128",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0045035c",
      "incomplete_value": true,
      "site": "0045035c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e12c",
      "incomplete_value": true,
      "site": "0044e12c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450368",
      "incomplete_value": false,
      "site": "00450370",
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
    "old": {
      "definition_site": "0044e138",
      "incomplete_value": false,
      "site": "0044e140",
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
            "const:dc9:8"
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
      "00450348",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450350",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450368",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450348",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450350",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450368",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e0f0.md#insn-0044e140) · [`0044e178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e0f0.md#insn-0044e178) · [`0044e108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e0f0.md#insn-0044e108)
- 新版 [`00450370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450320.md#insn-00450370) · [`004503a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450320.md#insn-004503a8) · [`00450338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450320.md#insn-00450338)

~~~diff
- 0044e140 ["INT_ADD", "register:40f0:8", ["const:44e140:8", "const:4:8"]]
- 0044e140 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450370 ["INT_ADD", "register:40f0:8", ["const:450370:8", "const:4:8"]]
+ 00450370 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e140 bytes 582c2094
+ 00450370 bytes 14322094
- 0044e178 ["INT_ADD", "register:40f0:8", ["const:44e178:8", "const:4:8"]]
- 0044e178 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004503a8 ["INT_ADD", "register:40f0:8", ["const:4503a8:8", "const:4:8"]]
+ 004503a8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e178 bytes 4a2c2094
+ 004503a8 bytes 06322094
- 0044e108 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450338 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e108 bytes 89f3ffb0
+ 00450338 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa56ade39ba1f7d0d481443c2e5974c4"></a>

### [`0044e208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e208.md) → [`00450438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450438.md) FUN_00450438

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450460",
      "incomplete_value": true,
      "site": "00450470",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e230",
      "incomplete_value": true,
      "site": "0044e240",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450474",
      "incomplete_value": true,
      "site": "00450474",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e244",
      "incomplete_value": true,
      "site": "0044e244",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450480",
      "incomplete_value": false,
      "site": "00450488",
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
    "old": {
      "definition_site": "0044e250",
      "incomplete_value": false,
      "site": "0044e258",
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
            "const:dc9:8"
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
      "00450460",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450468",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450480",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450460",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450468",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450480",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e208.md#insn-0044e258) · [`0044e290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e208.md#insn-0044e290) · [`0044e220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e208.md#insn-0044e220)
- 新版 [`00450488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450438.md#insn-00450488) · [`004504c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450438.md#insn-004504c0) · [`00450450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450438.md#insn-00450450)

~~~diff
- 0044e258 ["INT_ADD", "register:40f0:8", ["const:44e258:8", "const:4:8"]]
- 0044e258 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450488 ["INT_ADD", "register:40f0:8", ["const:450488:8", "const:4:8"]]
+ 00450488 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e258 bytes 122c2094
+ 00450488 bytes ce312094
- 0044e290 ["INT_ADD", "register:40f0:8", ["const:44e290:8", "const:4:8"]]
- 0044e290 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004504c0 ["INT_ADD", "register:40f0:8", ["const:4504c0:8", "const:4:8"]]
+ 004504c0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e290 bytes 042c2094
+ 004504c0 bytes c0312094
- 0044e220 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450450 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e220 bytes 89f3ffb0
+ 00450450 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ed14c4fa4d0c0ead11e128a827aaefc"></a>

### [`0044e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e320.md) → [`00450550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450550.md) FUN_00450550

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450578",
      "incomplete_value": true,
      "site": "00450588",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e348",
      "incomplete_value": true,
      "site": "0044e358",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0045058c",
      "incomplete_value": true,
      "site": "0045058c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e35c",
      "incomplete_value": true,
      "site": "0044e35c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450598",
      "incomplete_value": false,
      "site": "004505a0",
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
    "old": {
      "definition_site": "0044e368",
      "incomplete_value": false,
      "site": "0044e370",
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
            "const:dc9:8"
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
      "00450578",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450580",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450598",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450578",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450580",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450598",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e320.md#insn-0044e370) · [`0044e3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e320.md#insn-0044e3a8) · [`0044e338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e320.md#insn-0044e338)
- 新版 [`004505a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450550.md#insn-004505a0) · [`004505d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450550.md#insn-004505d8) · [`00450568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450550.md#insn-00450568)

~~~diff
- 0044e370 ["INT_ADD", "register:40f0:8", ["const:44e370:8", "const:4:8"]]
- 0044e370 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004505a0 ["INT_ADD", "register:40f0:8", ["const:4505a0:8", "const:4:8"]]
+ 004505a0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e370 bytes cc2b2094
+ 004505a0 bytes 88312094
- 0044e3a8 ["INT_ADD", "register:40f0:8", ["const:44e3a8:8", "const:4:8"]]
- 0044e3a8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004505d8 ["INT_ADD", "register:40f0:8", ["const:4505d8:8", "const:4:8"]]
+ 004505d8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e3a8 bytes be2b2094
+ 004505d8 bytes 7a312094
- 0044e338 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450568 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e338 bytes 89f3ffb0
+ 00450568 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6df1cc745f9e9228d4e990a6b6ed623e"></a>

### [`0044e438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e438.md) → [`00450668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450668.md) FUN_00450668

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450690",
      "incomplete_value": true,
      "site": "004506a0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e460",
      "incomplete_value": true,
      "site": "0044e470",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004506a4",
      "incomplete_value": true,
      "site": "004506a4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e474",
      "incomplete_value": true,
      "site": "0044e474",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004506b0",
      "incomplete_value": false,
      "site": "004506b8",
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
    "old": {
      "definition_site": "0044e480",
      "incomplete_value": false,
      "site": "0044e488",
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
            "const:dc9:8"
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
      "00450690",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450698",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004506b0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450690",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450698",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004506b0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e438.md#insn-0044e488) · [`0044e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e438.md#insn-0044e4c0) · [`0044e450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e438.md#insn-0044e450)
- 新版 [`004506b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450668.md#insn-004506b8) · [`004506f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450668.md#insn-004506f0) · [`00450680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450668.md#insn-00450680)

~~~diff
- 0044e488 ["INT_ADD", "register:40f0:8", ["const:44e488:8", "const:4:8"]]
- 0044e488 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004506b8 ["INT_ADD", "register:40f0:8", ["const:4506b8:8", "const:4:8"]]
+ 004506b8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e488 bytes 862b2094
+ 004506b8 bytes 42312094
- 0044e4c0 ["INT_ADD", "register:40f0:8", ["const:44e4c0:8", "const:4:8"]]
- 0044e4c0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004506f0 ["INT_ADD", "register:40f0:8", ["const:4506f0:8", "const:4:8"]]
+ 004506f0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e4c0 bytes 782b2094
+ 004506f0 bytes 34312094
- 0044e450 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450680 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e450 bytes 89f3ffb0
+ 00450680 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ea8e6ea60d0f463aa1b8d501755a612"></a>

### [`0044e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md) → [`00450780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450780.md) FUN_00450780

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004507a8",
      "incomplete_value": true,
      "site": "004507b8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e578",
      "incomplete_value": true,
      "site": "0044e588",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004507bc",
      "incomplete_value": true,
      "site": "004507bc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e58c",
      "incomplete_value": true,
      "site": "0044e58c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004507c8",
      "incomplete_value": false,
      "site": "004507d0",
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
    "old": {
      "definition_site": "0044e598",
      "incomplete_value": false,
      "site": "0044e5a0",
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
            "const:dc9:8"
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
      "004507a8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004507b0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004507c8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004507a8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004507b0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004507c8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e5a0) · [`0044e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e5d8) · [`0044e568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e568)
- 新版 [`004507d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450780.md#insn-004507d0) · [`00450808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450780.md#insn-00450808) · [`00450798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450780.md#insn-00450798)

~~~diff
- 0044e5a0 ["INT_ADD", "register:40f0:8", ["const:44e5a0:8", "const:4:8"]]
- 0044e5a0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004507d0 ["INT_ADD", "register:40f0:8", ["const:4507d0:8", "const:4:8"]]
+ 004507d0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e5a0 bytes 402b2094
+ 004507d0 bytes fc302094
- 0044e5d8 ["INT_ADD", "register:40f0:8", ["const:44e5d8:8", "const:4:8"]]
- 0044e5d8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450808 ["INT_ADD", "register:40f0:8", ["const:450808:8", "const:4:8"]]
+ 00450808 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e5d8 bytes 322b2094
+ 00450808 bytes ee302094
- 0044e568 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450798 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e568 bytes 89f3ffb0
+ 00450798 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16659086530abf1139f77801daa42a11"></a>

### [`0044e668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md) → [`00450898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450898.md) FUN_00450898

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004508c0",
      "incomplete_value": true,
      "site": "004508d0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e690",
      "incomplete_value": true,
      "site": "0044e6a0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004508d4",
      "incomplete_value": true,
      "site": "004508d4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e6a4",
      "incomplete_value": true,
      "site": "0044e6a4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004508e0",
      "incomplete_value": false,
      "site": "004508e8",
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
    "old": {
      "definition_site": "0044e6b0",
      "incomplete_value": false,
      "site": "0044e6b8",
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
            "const:dc9:8"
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
      "004508c0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004508c8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004508e0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004508c0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004508c8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004508e0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e6b8) · [`0044e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e6f0) · [`0044e680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e680)
- 新版 [`004508e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450898.md#insn-004508e8) · [`00450920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450898.md#insn-00450920) · [`004508b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450898.md#insn-004508b0)

~~~diff
- 0044e6b8 ["INT_ADD", "register:40f0:8", ["const:44e6b8:8", "const:4:8"]]
- 0044e6b8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004508e8 ["INT_ADD", "register:40f0:8", ["const:4508e8:8", "const:4:8"]]
+ 004508e8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e6b8 bytes fa2a2094
+ 004508e8 bytes b6302094
- 0044e6f0 ["INT_ADD", "register:40f0:8", ["const:44e6f0:8", "const:4:8"]]
- 0044e6f0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450920 ["INT_ADD", "register:40f0:8", ["const:450920:8", "const:4:8"]]
+ 00450920 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e6f0 bytes ec2a2094
+ 00450920 bytes a8302094
- 0044e680 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004508b0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e680 bytes 89f3ffb0
+ 004508b0 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2aa783b64aeb8bb266529ff810256aab"></a>

### [`0044e780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e780.md) → [`004509b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004509b0.md) FUN_004509b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004509d8",
      "incomplete_value": true,
      "site": "004509e8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e7a8",
      "incomplete_value": true,
      "site": "0044e7b8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004509ec",
      "incomplete_value": true,
      "site": "004509ec",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e7bc",
      "incomplete_value": true,
      "site": "0044e7bc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004509f8",
      "incomplete_value": false,
      "site": "00450a00",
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
    "old": {
      "definition_site": "0044e7c8",
      "incomplete_value": false,
      "site": "0044e7d0",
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
            "const:dc9:8"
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
      "004509d8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004509e0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004509f8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004509d8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004509e0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004509f8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e780.md#insn-0044e7d0) · [`0044e808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e780.md#insn-0044e808) · [`0044e798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e780.md#insn-0044e798)
- 新版 [`00450a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004509b0.md#insn-00450a00) · [`00450a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004509b0.md#insn-00450a38) · [`004509c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/004509b0.md#insn-004509c8)

~~~diff
- 0044e7d0 ["INT_ADD", "register:40f0:8", ["const:44e7d0:8", "const:4:8"]]
- 0044e7d0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450a00 ["INT_ADD", "register:40f0:8", ["const:450a00:8", "const:4:8"]]
+ 00450a00 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e7d0 bytes b42a2094
+ 00450a00 bytes 70302094
- 0044e808 ["INT_ADD", "register:40f0:8", ["const:44e808:8", "const:4:8"]]
- 0044e808 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450a38 ["INT_ADD", "register:40f0:8", ["const:450a38:8", "const:4:8"]]
+ 00450a38 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e808 bytes a62a2094
+ 00450a38 bytes 62302094
- 0044e798 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004509c8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e798 bytes 89f3ffb0
+ 004509c8 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fdad5da20d53f5b7834e9b6220850c3"></a>

### [`0044e898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e898.md) → [`00450ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450ac8.md) FUN_00450ac8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450af0",
      "incomplete_value": true,
      "site": "00450b00",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e8c0",
      "incomplete_value": true,
      "site": "0044e8d0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450b04",
      "incomplete_value": true,
      "site": "00450b04",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e8d4",
      "incomplete_value": true,
      "site": "0044e8d4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450b10",
      "incomplete_value": false,
      "site": "00450b18",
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
    "old": {
      "definition_site": "0044e8e0",
      "incomplete_value": false,
      "site": "0044e8e8",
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
            "const:dc9:8"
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
      "00450af0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450af8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450b10",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450af0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450af8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450b10",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044e8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e898.md#insn-0044e8e8) · [`0044e920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e898.md#insn-0044e920) · [`0044e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e898.md#insn-0044e8b0)
- 新版 [`00450b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450ac8.md#insn-00450b18) · [`00450b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450ac8.md#insn-00450b50) · [`00450ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450ac8.md#insn-00450ae0)

~~~diff
- 0044e8e8 ["INT_ADD", "register:40f0:8", ["const:44e8e8:8", "const:4:8"]]
- 0044e8e8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450b18 ["INT_ADD", "register:40f0:8", ["const:450b18:8", "const:4:8"]]
+ 00450b18 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e8e8 bytes 6e2a2094
+ 00450b18 bytes 2a302094
- 0044e920 ["INT_ADD", "register:40f0:8", ["const:44e920:8", "const:4:8"]]
- 0044e920 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450b50 ["INT_ADD", "register:40f0:8", ["const:450b50:8", "const:4:8"]]
+ 00450b50 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044e920 bytes 602a2094
+ 00450b50 bytes 1c302094
- 0044e8b0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450ae0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e8b0 bytes 89f3ffb0
+ 00450ae0 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fe3fca10ab90fa366ee0b221dc9342e"></a>

### [`0044e9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e9b0.md) → [`00450be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450be0.md) FUN_00450be0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00ac1be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac1/00ac1be4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00ac4f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac4/00ac4f20.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450c08",
      "incomplete_value": true,
      "site": "00450c18",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e9d8",
      "incomplete_value": true,
      "site": "0044e9e8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450c1c",
      "incomplete_value": true,
      "site": "00450c1c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044e9ec",
      "incomplete_value": true,
      "site": "0044e9ec",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450c28",
      "incomplete_value": false,
      "site": "00450c30",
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
    "old": {
      "definition_site": "0044e9f8",
      "incomplete_value": false,
      "site": "0044ea00",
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
            "const:dc9:8"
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
      "00450c08",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450c10",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450c28",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450c08",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450c10",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450c28",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044ea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e9b0.md#insn-0044ea00) · [`0044ea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e9b0.md#insn-0044ea38) · [`0044e9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e9b0.md#insn-0044e9c8)
- 新版 [`00450c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450be0.md#insn-00450c30) · [`00450c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450be0.md#insn-00450c68) · [`00450bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450be0.md#insn-00450bf8)

~~~diff
- 0044ea00 ["INT_ADD", "register:40f0:8", ["const:44ea00:8", "const:4:8"]]
- 0044ea00 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450c30 ["INT_ADD", "register:40f0:8", ["const:450c30:8", "const:4:8"]]
+ 00450c30 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ea00 bytes 282a2094
+ 00450c30 bytes e42f2094
- 0044ea38 ["INT_ADD", "register:40f0:8", ["const:44ea38:8", "const:4:8"]]
- 0044ea38 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450c68 ["INT_ADD", "register:40f0:8", ["const:450c68:8", "const:4:8"]]
+ 00450c68 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ea38 bytes 1a2a2094
+ 00450c68 bytes d62f2094
- 0044e9c8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450bf8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044e9c8 bytes 89f3ffb0
+ 00450bf8 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb7657a9e4c907f443e51e5d66672d68"></a>

### [`0044eac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044eac8.md) → [`00450cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450cf8.md) FUN_00450cf8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450d20",
      "incomplete_value": true,
      "site": "00450d30",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044eaf0",
      "incomplete_value": true,
      "site": "0044eb00",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450d34",
      "incomplete_value": true,
      "site": "00450d34",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044eb04",
      "incomplete_value": true,
      "site": "0044eb04",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450d40",
      "incomplete_value": false,
      "site": "00450d48",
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
    "old": {
      "definition_site": "0044eb10",
      "incomplete_value": false,
      "site": "0044eb18",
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
            "const:dc9:8"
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
      "00450d20",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450d28",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450d40",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450d20",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450d28",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450d40",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044eb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044eac8.md#insn-0044eb18) · [`0044eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044eac8.md#insn-0044eb50) · [`0044eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044eac8.md#insn-0044eae0)
- 新版 [`00450d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450cf8.md#insn-00450d48) · [`00450d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450cf8.md#insn-00450d80) · [`00450d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450cf8.md#insn-00450d10)

~~~diff
- 0044eb18 ["INT_ADD", "register:40f0:8", ["const:44eb18:8", "const:4:8"]]
- 0044eb18 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450d48 ["INT_ADD", "register:40f0:8", ["const:450d48:8", "const:4:8"]]
+ 00450d48 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044eb18 bytes e2292094
+ 00450d48 bytes 9e2f2094
- 0044eb50 ["INT_ADD", "register:40f0:8", ["const:44eb50:8", "const:4:8"]]
- 0044eb50 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450d80 ["INT_ADD", "register:40f0:8", ["const:450d80:8", "const:4:8"]]
+ 00450d80 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044eb50 bytes d4292094
+ 00450d80 bytes 902f2094
- 0044eae0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450d10 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044eae0 bytes 89f3ffb0
+ 00450d10 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58778d716becb76ad66c1243ffa648a8"></a>

### [`0044ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ebe0.md) → [`00450e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450e10.md) FUN_00450e10

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450e38",
      "incomplete_value": true,
      "site": "00450e48",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ec08",
      "incomplete_value": true,
      "site": "0044ec18",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450e4c",
      "incomplete_value": true,
      "site": "00450e4c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ec1c",
      "incomplete_value": true,
      "site": "0044ec1c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450e58",
      "incomplete_value": false,
      "site": "00450e60",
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
    "old": {
      "definition_site": "0044ec28",
      "incomplete_value": false,
      "site": "0044ec30",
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
            "const:dc9:8"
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
      "00450e38",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450e40",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450e58",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450e38",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450e40",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450e58",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ebe0.md#insn-0044ec30) · [`0044ec68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ebe0.md#insn-0044ec68) · [`0044ebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ebe0.md#insn-0044ebf8)
- 新版 [`00450e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450e10.md#insn-00450e60) · [`00450e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450e10.md#insn-00450e98) · [`00450e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450e10.md#insn-00450e28)

~~~diff
- 0044ec30 ["INT_ADD", "register:40f0:8", ["const:44ec30:8", "const:4:8"]]
- 0044ec30 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450e60 ["INT_ADD", "register:40f0:8", ["const:450e60:8", "const:4:8"]]
+ 00450e60 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ec30 bytes 9c292094
+ 00450e60 bytes 582f2094
- 0044ec68 ["INT_ADD", "register:40f0:8", ["const:44ec68:8", "const:4:8"]]
- 0044ec68 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450e98 ["INT_ADD", "register:40f0:8", ["const:450e98:8", "const:4:8"]]
+ 00450e98 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ec68 bytes 8e292094
+ 00450e98 bytes 4a2f2094
- 0044ebf8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450e28 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ebf8 bytes 89f3ffb0
+ 00450e28 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef7c204d80b10265aced959cea8ecc6c"></a>

### [`0044ecf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md) → [`00450f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450f28.md) FUN_00450f28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008e7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e7a14.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`008ea1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008ea1f0.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00450f50",
      "incomplete_value": true,
      "site": "00450f60",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ed20",
      "incomplete_value": true,
      "site": "0044ed30",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00450f64",
      "incomplete_value": true,
      "site": "00450f64",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ed34",
      "incomplete_value": true,
      "site": "0044ed34",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00450f70",
      "incomplete_value": false,
      "site": "00450f78",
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
    "old": {
      "definition_site": "0044ed40",
      "incomplete_value": false,
      "site": "0044ed48",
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
            "const:dc9:8"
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
      "00450f50",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00450f58",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00450f70",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00450f50",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00450f58",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00450f70",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed48) · [`0044ed80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed80) · [`0044ed10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed10)
- 新版 [`00450f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450f28.md#insn-00450f78) · [`00450fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450f28.md#insn-00450fb0) · [`00450f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00450/00450f28.md#insn-00450f40)

~~~diff
- 0044ed48 ["INT_ADD", "register:40f0:8", ["const:44ed48:8", "const:4:8"]]
- 0044ed48 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450f78 ["INT_ADD", "register:40f0:8", ["const:450f78:8", "const:4:8"]]
+ 00450f78 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ed48 bytes 56292094
+ 00450f78 bytes 122f2094
- 0044ed80 ["INT_ADD", "register:40f0:8", ["const:44ed80:8", "const:4:8"]]
- 0044ed80 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00450fb0 ["INT_ADD", "register:40f0:8", ["const:450fb0:8", "const:4:8"]]
+ 00450fb0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044ed80 bytes 48292094
+ 00450fb0 bytes 042f2094
- 0044ed10 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00450f40 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ed10 bytes 89f3ffb0
+ 00450f40 bytes 89f3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8776f96abfb3c5bc33317c87d561ed0"></a>

### [`0044ee60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md) → [`00451090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451090.md) FUN_00451090

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004510b8",
      "incomplete_value": true,
      "site": "004510c8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ee88",
      "incomplete_value": true,
      "site": "0044ee98",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004510cc",
      "incomplete_value": true,
      "site": "004510cc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044ee9c",
      "incomplete_value": true,
      "site": "0044ee9c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004510d8",
      "incomplete_value": false,
      "site": "004510e0",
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
    "old": {
      "definition_site": "0044eea8",
      "incomplete_value": false,
      "site": "0044eeb0",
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
            "const:dc9:8"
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
      "004510b8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004510c0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004510d8",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004510b8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004510c0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004510d8",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044eeb0) · [`0044eee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044eee8) · [`0044ee78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044ee78)
- 新版 [`004510e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451090.md#insn-004510e0) · [`00451118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451090.md#insn-00451118) · [`004510a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451090.md#insn-004510a8)

~~~diff
- 0044eeb0 ["INT_ADD", "register:40f0:8", ["const:44eeb0:8", "const:4:8"]]
- 0044eeb0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004510e0 ["INT_ADD", "register:40f0:8", ["const:4510e0:8", "const:4:8"]]
+ 004510e0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044eeb0 bytes fc282094
+ 004510e0 bytes b82e2094
- 0044eee8 ["INT_ADD", "register:40f0:8", ["const:44eee8:8", "const:4:8"]]
- 0044eee8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451118 ["INT_ADD", "register:40f0:8", ["const:451118:8", "const:4:8"]]
+ 00451118 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044eee8 bytes ee282094
+ 00451118 bytes aa2e2094
- 0044ee78 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004510a8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ee78 bytes 89f3ffb0
+ 004510a8 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80dfd0cf285241823552734ee8513719"></a>

### [`0044ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ef78.md) → [`004511a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004511a8.md) FUN_004511a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004511d0",
      "incomplete_value": true,
      "site": "004511e0",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044efa0",
      "incomplete_value": true,
      "site": "0044efb0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004511e4",
      "incomplete_value": true,
      "site": "004511e4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044efb4",
      "incomplete_value": true,
      "site": "0044efb4",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004511f0",
      "incomplete_value": false,
      "site": "004511f8",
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
    "old": {
      "definition_site": "0044efc0",
      "incomplete_value": false,
      "site": "0044efc8",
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
            "const:dc9:8"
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
      "004511d0",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004511d8",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "004511f0",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004511d0",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004511d8",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "004511f0",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044efc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ef78.md#insn-0044efc8) · [`0044f000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ef78.md#insn-0044f000) · [`0044ef90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ef78.md#insn-0044ef90)
- 新版 [`004511f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004511a8.md#insn-004511f8) · [`00451230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004511a8.md#insn-00451230) · [`004511c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004511a8.md#insn-004511c0)

~~~diff
- 0044efc8 ["INT_ADD", "register:40f0:8", ["const:44efc8:8", "const:4:8"]]
- 0044efc8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004511f8 ["INT_ADD", "register:40f0:8", ["const:4511f8:8", "const:4:8"]]
+ 004511f8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044efc8 bytes b6282094
+ 004511f8 bytes 722e2094
- 0044f000 ["INT_ADD", "register:40f0:8", ["const:44f000:8", "const:4:8"]]
- 0044f000 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451230 ["INT_ADD", "register:40f0:8", ["const:451230:8", "const:4:8"]]
+ 00451230 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f000 bytes a8282094
+ 00451230 bytes 642e2094
- 0044ef90 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004511c0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044ef90 bytes 89f3ffb0
+ 004511c0 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e739f411c425308af914b2f028763b4"></a>

### [`0044f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f090.md) → [`004512c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004512c0.md) FUN_004512c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008a5fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a5/008a5fbc.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`008a879c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a8/008a879c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004512e8",
      "incomplete_value": true,
      "site": "004512f8",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f0b8",
      "incomplete_value": true,
      "site": "0044f0c8",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "004512fc",
      "incomplete_value": true,
      "site": "004512fc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f0cc",
      "incomplete_value": true,
      "site": "0044f0cc",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451308",
      "incomplete_value": false,
      "site": "00451310",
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
    "old": {
      "definition_site": "0044f0d8",
      "incomplete_value": false,
      "site": "0044f0e0",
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
            "const:dc9:8"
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
      "004512e8",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "004512f0",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00451308",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004512e8",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "004512f0",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00451308",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f090.md#insn-0044f0e0) · [`0044f118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f090.md#insn-0044f118) · [`0044f0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f090.md#insn-0044f0a8)
- 新版 [`00451310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004512c0.md#insn-00451310) · [`00451348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004512c0.md#insn-00451348) · [`004512d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004512c0.md#insn-004512d8)

~~~diff
- 0044f0e0 ["INT_ADD", "register:40f0:8", ["const:44f0e0:8", "const:4:8"]]
- 0044f0e0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451310 ["INT_ADD", "register:40f0:8", ["const:451310:8", "const:4:8"]]
+ 00451310 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f0e0 bytes 70282094
+ 00451310 bytes 2c2e2094
- 0044f118 ["INT_ADD", "register:40f0:8", ["const:44f118:8", "const:4:8"]]
- 0044f118 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451348 ["INT_ADD", "register:40f0:8", ["const:451348:8", "const:4:8"]]
+ 00451348 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f118 bytes 62282094
+ 00451348 bytes 1e2e2094
- 0044f0a8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004512d8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044f0a8 bytes 89f3ff90
+ 004512d8 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4abf381bf870298d19a5b788f4736663"></a>

### [`0044f1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md) → [`004513dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004513dc.md) FUN_004513dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007838f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007838f0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00785b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00785/00785b48.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00451404",
      "incomplete_value": true,
      "site": "00451414",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f1d4",
      "incomplete_value": true,
      "site": "0044f1e4",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00451418",
      "incomplete_value": true,
      "site": "00451418",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f1e8",
      "incomplete_value": true,
      "site": "0044f1e8",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451424",
      "incomplete_value": false,
      "site": "0045142c",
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
    "old": {
      "definition_site": "0044f1f4",
      "incomplete_value": false,
      "site": "0044f1fc",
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
            "const:dc9:8"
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
      "00451404",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0045140c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00451424",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00451404",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0045140c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00451424",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f1fc) · [`0044f234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f234) · [`0044f1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f1c4)
- 新版 [`0045142c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004513dc.md#insn-0045142c) · [`00451464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004513dc.md#insn-00451464) · [`004513f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004513dc.md#insn-004513f4)

~~~diff
- 0044f1fc ["INT_ADD", "register:40f0:8", ["const:44f1fc:8", "const:4:8"]]
- 0044f1fc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045142c ["INT_ADD", "register:40f0:8", ["const:45142c:8", "const:4:8"]]
+ 0045142c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f1fc bytes 29282094
+ 0045142c bytes e52d2094
- 0044f234 ["INT_ADD", "register:40f0:8", ["const:44f234:8", "const:4:8"]]
- 0044f234 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451464 ["INT_ADD", "register:40f0:8", ["const:451464:8", "const:4:8"]]
+ 00451464 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f234 bytes 1b282094
+ 00451464 bytes d72d2094
- 0044f1c4 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004513f4 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044f1c4 bytes 89f3ff90
+ 004513f4 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17c466dbf623eaaa0b7b329beb718117"></a>

### [`0044f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f2c4.md) → [`004514f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004514f4.md) FUN_004514f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`008a8c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8c10.md) [`008a8ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8ea8.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 3件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`008ab3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ab/008ab3f0.md) [`008ab688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ab/008ab688.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00451520",
      "incomplete_value": true,
      "site": "00451534",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f2f0",
      "incomplete_value": true,
      "site": "0044f304",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
              ]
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
    "kind": "store_value",
    "new": {
      "definition_site": "00451538",
      "incomplete_value": true,
      "site": "00451538",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f308",
      "incomplete_value": true,
      "site": "0044f308",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451544",
      "incomplete_value": false,
      "site": "0045154c",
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
    "old": {
      "definition_site": "0044f314",
      "incomplete_value": false,
      "site": "0044f31c",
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
            "const:dc9:8"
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
      "00451520",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "0045152c",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00451544",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00451520",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "0045152c",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00451544",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f2c4.md#insn-0044f31c) · [`0044f354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f2c4.md#insn-0044f354) · [`0044f3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f2c4.md#insn-0044f3b4)
- 新版 [`0045154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004514f4.md#insn-0045154c) · [`00451584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004514f4.md#insn-00451584) · [`004515e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004514f4.md#insn-004515e4)

~~~diff
- 0044f31c ["INT_ADD", "register:40f0:8", ["const:44f31c:8", "const:4:8"]]
- 0044f31c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045154c ["INT_ADD", "register:40f0:8", ["const:45154c:8", "const:4:8"]]
+ 0045154c ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f31c bytes e1272094
+ 0045154c bytes 9d2d2094
- 0044f354 ["INT_ADD", "register:40f0:8", ["const:44f354:8", "const:4:8"]]
- 0044f354 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451584 ["INT_ADD", "register:40f0:8", ["const:451584:8", "const:4:8"]]
+ 00451584 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f354 bytes d3272094
+ 00451584 bytes 8f2d2094
- 0044f3b4 ["INT_ADD", "register:40f0:8", ["const:44f3b4:8", "const:4:8"]]
- 0044f3b4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004515e4 ["INT_ADD", "register:40f0:8", ["const:4515e4:8", "const:4:8"]]
+ 004515e4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f3b4 bytes bb272094
+ 004515e4 bytes 772d2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1aeed3d0f4adfcff03f9babfde83cdfe"></a>

### [`0044f4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md) → [`00451700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451700.md) FUN_00451700

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00451728",
      "incomplete_value": true,
      "site": "00451738",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f4f8",
      "incomplete_value": true,
      "site": "0044f508",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0045173c",
      "incomplete_value": true,
      "site": "0045173c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f50c",
      "incomplete_value": true,
      "site": "0044f50c",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451748",
      "incomplete_value": false,
      "site": "00451750",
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
    "old": {
      "definition_site": "0044f518",
      "incomplete_value": false,
      "site": "0044f520",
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
            "const:dc9:8"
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
      "00451728",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00451730",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00451748",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00451728",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00451730",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00451748",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f520) · [`0044f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f558) · [`0044f4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f4e8)
- 新版 [`00451750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451700.md#insn-00451750) · [`00451788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451700.md#insn-00451788) · [`00451718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451700.md#insn-00451718)

~~~diff
- 0044f520 ["INT_ADD", "register:40f0:8", ["const:44f520:8", "const:4:8"]]
- 0044f520 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451750 ["INT_ADD", "register:40f0:8", ["const:451750:8", "const:4:8"]]
+ 00451750 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f520 bytes 60272094
+ 00451750 bytes 1c2d2094
- 0044f558 ["INT_ADD", "register:40f0:8", ["const:44f558:8", "const:4:8"]]
- 0044f558 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451788 ["INT_ADD", "register:40f0:8", ["const:451788:8", "const:4:8"]]
+ 00451788 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f558 bytes 52272094
+ 00451788 bytes 0e2d2094
- 0044f4e8 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00451718 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044f4e8 bytes 89f3ff90
+ 00451718 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2594065117f29a606eae8ad9294a39c6"></a>

### [`0044f5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f5e8.md) → [`00451818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451818.md) FUN_00451818

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00451840",
      "incomplete_value": true,
      "site": "00451850",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:911:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f610",
      "incomplete_value": true,
      "site": "0044f620",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:c24:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00451854",
      "incomplete_value": true,
      "site": "00451854",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f624",
      "incomplete_value": true,
      "site": "0044f624",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451860",
      "incomplete_value": false,
      "site": "00451868",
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
    "old": {
      "definition_site": "0044f630",
      "incomplete_value": false,
      "site": "0044f638",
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
            "const:dc9:8"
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
      "00451840",
      "READ",
      [
        "storage",
        "002bfc24",
        null,
        "string"
      ]
    ],
    [
      "00451848",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "00451860",
      "PARAM",
      [
        "storage",
        "002a1dc9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00451840",
      "READ",
      [
        "storage",
        "002c0911",
        null,
        "string"
      ]
    ],
    [
      "00451848",
      "READ",
      [
        "storage",
        "002c091f",
        null,
        "string"
      ]
    ],
    [
      "00451860",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f5e8.md#insn-0044f638) · [`0044f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f5e8.md#insn-0044f670) · [`0044f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f5e8.md#insn-0044f600)
- 新版 [`00451868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451818.md#insn-00451868) · [`004518a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451818.md#insn-004518a0) · [`00451830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451818.md#insn-00451830)

~~~diff
- 0044f638 ["INT_ADD", "register:40f0:8", ["const:44f638:8", "const:4:8"]]
- 0044f638 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451868 ["INT_ADD", "register:40f0:8", ["const:451868:8", "const:4:8"]]
+ 00451868 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f638 bytes 1a272094
+ 00451868 bytes d62c2094
- 0044f670 ["INT_ADD", "register:40f0:8", ["const:44f670:8", "const:4:8"]]
- 0044f670 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004518a0 ["INT_ADD", "register:40f0:8", ["const:4518a0:8", "const:4:8"]]
+ 004518a0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044f670 bytes 0c272094
+ 004518a0 bytes c82c2094
- 0044f600 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00451830 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 0044f600 bytes 89f3ff90
+ 00451830 bytes 69f3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78c0d912d9275440874d6dd5dbcd6dd2"></a>

### [`0044f700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f700.md) → [`00451930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451930.md) FUN_00451930

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00877d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877d7c.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0087a564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087a564.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045195c",
      "incomplete_value": false,
      "site": "00451964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:f3b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f72c",
      "incomplete_value": false,
      "site": "0044f734",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:2bb:8"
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
      "definition_site": "0045196c",
      "incomplete_value": false,
      "site": "00451978",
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
            "const:93c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f73c",
      "incomplete_value": false,
      "site": "0044f748",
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
            "const:c4f:8"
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
      "0045195c",
      "PARAM",
      [
        "storage",
        "002ab2bb",
        null,
        "string"
      ]
    ],
    [
      "0045196c",
      "PARAM",
      [
        "storage",
        "002bfc4f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045195c",
      "PARAM",
      [
        "storage",
        "002abf3b",
        null,
        "string"
      ]
    ],
    [
      "0045196c",
      "PARAM",
      [
        "storage",
        "002c093c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f700.md#insn-0044f734) · [`0044f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f700.md#insn-0044f748) · [`0044f72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f700.md#insn-0044f72c)
- 新版 [`00451964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451930.md#insn-00451964) · [`00451978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451930.md#insn-00451978) · [`0045195c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451930.md#insn-0045195c)

~~~diff
- 0044f734 ["INT_ADD", "register:40f0:8", ["const:44f734:8", "const:4:8"]]
- 0044f734 ["CALL", null, ["callee:00c5cde0:8"]]
+ 00451964 ["INT_ADD", "register:40f0:8", ["const:451964:8", "const:4:8"]]
+ 00451964 ["CALL", null, ["callee:00c5cde0:8"]]
- 0044f734 bytes 63272094
+ 00451964 bytes 1f2d2094
- 0044f748 ["INT_ADD", "register:40f0:8", ["const:44f748:8", "const:4:8"]]
- 0044f748 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00451978 ["INT_ADD", "register:40f0:8", ["const:451978:8", "const:4:8"]]
+ 00451978 ["CALL", null, ["callee:00c5cd00:8"]]
- 0044f748 bytes 26272094
+ 00451978 bytes e22c2094
- 0044f72c ["COPY", "tmp:0:8", ["const:2bb:8"]]
- 0044f72c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0044f72c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0044f72c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0045195c ["COPY", "tmp:0:8", ["const:f3b:8"]]
+ 0045195c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0045195c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0045195c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0044f72c bytes 21ec0a91
+ 0045195c bytes 21ec3c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-378a23a294523af10c87fb3e576e67be"></a>

### [`0044f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f7ac.md) → [`004519dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004519dc.md) FUN_004519dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00877d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877d7c.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0087a564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087a564.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451a08",
      "incomplete_value": false,
      "site": "00451a10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:f3b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f7d8",
      "incomplete_value": false,
      "site": "0044f7e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:2bb:8"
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
      "definition_site": "00451a18",
      "incomplete_value": false,
      "site": "00451a24",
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
            "const:c94:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044f7e8",
      "incomplete_value": false,
      "site": "0044f7f4",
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
            "const:fc8:8"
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
      "00451a08",
      "PARAM",
      [
        "storage",
        "002ab2bb",
        null,
        "string"
      ]
    ],
    [
      "00451a18",
      "PARAM",
      [
        "storage",
        "002c0fc8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00451a08",
      "PARAM",
      [
        "storage",
        "002abf3b",
        null,
        "string"
      ]
    ],
    [
      "00451a18",
      "PARAM",
      [
        "storage",
        "002c1c94",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f7ac.md#insn-0044f7e0) · [`0044f7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f7ac.md#insn-0044f7f4) · [`0044f7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f7ac.md#insn-0044f7d8)
- 新版 [`00451a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004519dc.md#insn-00451a10) · [`00451a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004519dc.md#insn-00451a24) · [`00451a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/004519dc.md#insn-00451a08)

~~~diff
- 0044f7e0 ["INT_ADD", "register:40f0:8", ["const:44f7e0:8", "const:4:8"]]
- 0044f7e0 ["CALL", null, ["callee:00c5cde0:8"]]
+ 00451a10 ["INT_ADD", "register:40f0:8", ["const:451a10:8", "const:4:8"]]
+ 00451a10 ["CALL", null, ["callee:00c5cde0:8"]]
- 0044f7e0 bytes 38272094
+ 00451a10 bytes f42c2094
- 0044f7f4 ["INT_ADD", "register:40f0:8", ["const:44f7f4:8", "const:4:8"]]
- 0044f7f4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00451a24 ["INT_ADD", "register:40f0:8", ["const:451a24:8", "const:4:8"]]
+ 00451a24 ["CALL", null, ["callee:00c5cd00:8"]]
- 0044f7f4 bytes fb262094
+ 00451a24 bytes b72c2094
- 0044f7d8 ["COPY", "tmp:0:8", ["const:2bb:8"]]
- 0044f7d8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0044f7d8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0044f7d8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00451a08 ["COPY", "tmp:0:8", ["const:f3b:8"]]
+ 00451a08 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00451a08 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00451a08 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0044f7d8 bytes 21ec0a91
+ 00451a08 bytes 21ec3c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47f2845a9825c879fd281f06a72f6d97"></a>

### [`0044f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f858.md) → [`00451a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451a88.md) _INIT_10

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 80.54% / 新版 80.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 4件, `store_value` 8件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00451ac4",
      "incomplete_value": true,
      "site": "00451ae0",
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
      "definition_site": "0044f894",
      "incomplete_value": true,
      "site": "0044f8b0",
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
      "definition_site": "00451ae8",
      "incomplete_value": true,
      "site": "00451b04",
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
      "definition_site": "0044f8b8",
      "incomplete_value": true,
      "site": "0044f8d4",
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
      "definition_site": "00451b08",
      "incomplete_value": true,
      "site": "00451b24",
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
      "definition_site": "0044f8d8",
      "incomplete_value": true,
      "site": "0044f8f4",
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
      "00451ac4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00451ae8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00451b08",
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
      "00451ac4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00451ae8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "00451b08",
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

- 旧版 [`0044f9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f858.md#insn-0044f9b8) · [`0044fa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f858.md#insn-0044fa90) · [`0044faac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f858.md#insn-0044faac)
- 新版 [`00451be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451a88.md#insn-00451be8) · [`00451cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451a88.md#insn-00451cdc)

~~~diff
- 0044f9b8 ["INT_ADD", "register:40f0:8", ["const:44f9b8:8", "const:4:8"]]
- 0044f9b8 ["CALL", null, ["callee:0043dd98:8"]]
+ 00451be8 ["INT_ADD", "register:40f0:8", ["const:451be8:8", "const:4:8"]]
+ 00451be8 ["CALL", null, ["callee:0043dd98:8"]]
- 0044f9b8 bytes 6cb0ff97
+ 00451be8 bytes 6cb0ff97
- 0044fa90 ["INT_ADD", "register:40f0:8", ["const:44fa90:8", "const:4:8"]]
- 0044fa90 ["CALL", null, ["callee:00c5ca80:8"]]
- 0044fa90 bytes b4252094
- 0044faac ["INT_ADD", "register:40f0:8", ["const:44faac:8", "const:4:8"]]
- 0044faac ["CALL", null, ["callee:00c5ca80:8"]]
+ 00451cdc ["INT_ADD", "register:40f0:8", ["const:451cdc:8", "const:4:8"]]
+ 00451cdc ["CALL", null, ["callee:00c5ca80:8"]]
- 0044faac bytes ad252094
+ 00451cdc bytes 692b2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-674a97b23af37da798fee4780246225f"></a>

### [`0044fc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc08.md) → [`00451e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e38.md) FUN_00451e38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`0086ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086ea88.md) [`0086f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086f/0086f170.md) [`008a81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a81b8.md) [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) [`008a8814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8814.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 6件 [`00871278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871278.md) [`00871960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871960.md) [`008aa998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aa998.md) [`008aadf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aadf4.md) [`008aaff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aaff4.md) · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 77.78% / 新版 77.78%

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
      "definition_site": "00451e64",
      "incomplete_value": false,
      "site": "00451e68",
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
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc34",
      "incomplete_value": false,
      "site": "0044fc38",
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
            "const:de0:8"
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
      "definition_site": "00451e74",
      "incomplete_value": false,
      "site": "00451e78",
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
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc44",
      "incomplete_value": false,
      "site": "0044fc48",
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
            "const:de0:8"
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
      "definition_site": "00451e54",
      "incomplete_value": true,
      "site": "00451e5c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:b18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc24",
      "incomplete_value": true,
      "site": "0044fc2c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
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
      "00451e48",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "00451e54",
      "READ",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00451e64",
      "PARAM",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00451e48",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "00451e54",
      "READ",
      [
        "storage",
        "00ca9b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00451e64",
      "PARAM",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044fc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc08.md#insn-0044fc38) · [`0044fc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc08.md#insn-0044fc48) · [`0044fc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc08.md#insn-0044fc10)
- 新版 [`00451e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e38.md#insn-00451e68) · [`00451e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e38.md#insn-00451e78) · [`00451e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e38.md#insn-00451e40)

~~~diff
- 0044fc38 ["INT_ADD", "register:40f0:8", ["const:44fc38:8", "const:4:8"]]
- 0044fc38 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00451e68 ["INT_ADD", "register:40f0:8", ["const:451e68:8", "const:4:8"]]
+ 00451e68 ["CALL", null, ["callee:00c5caa0:8"]]
- 0044fc38 bytes 52252094
+ 00451e68 bytes 0e2b2094
- 0044fc48 ["INT_ADD", "register:40f0:8", ["const:44fc48:8", "const:4:8"]]
- 0044fc48 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00451e78 ["INT_ADD", "register:40f0:8", ["const:451e78:8", "const:4:8"]]
+ 00451e78 ["CALL", null, ["callee:00c5cac0:8"]]
- 0044fc48 bytes 56252094
+ 00451e78 bytes 122b2094
- 0044fc10 ["COPY", "register:4040:8", ["const:ca5000:8"]]
+ 00451e40 ["COPY", "register:4040:8", ["const:ca9000:8"]]
- 0044fc10 bytes a84200d0
+ 00451e40 bytes c8420090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5717a49d2e9c419a387cc3e02a45b9e"></a>

### [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) → [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) FUN_00451e80

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 23件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0079b628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 23件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`00479f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/00479f6c.md) [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`0079d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d880.md) · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451eac",
      "incomplete_value": false,
      "site": "00451eb0",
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
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc7c",
      "incomplete_value": false,
      "site": "0044fc80",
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
            "const:de0:8"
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
      "definition_site": "00451ebc",
      "incomplete_value": false,
      "site": "00451ec0",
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
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc8c",
      "incomplete_value": false,
      "site": "0044fc90",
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
            "const:de0:8"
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
      "definition_site": "00451e9c",
      "incomplete_value": false,
      "site": "00451ea4",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fc6c",
      "incomplete_value": false,
      "site": "0044fc74",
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
            "const:dd8:8"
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
      "00451e90",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "00451e9c",
      "DATA",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00451eac",
      "PARAM",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00451e90",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "00451e9c",
      "DATA",
      [
        "storage",
        "00ca9b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00451eac",
      "PARAM",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md#insn-0044fc80) · [`0044fc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md#insn-0044fc90) · [`0044fc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md#insn-0044fc58)
- 新版 [`00451eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md#insn-00451eb0) · [`00451ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md#insn-00451ec0) · [`00451e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md#insn-00451e88)

~~~diff
- 0044fc80 ["INT_ADD", "register:40f0:8", ["const:44fc80:8", "const:4:8"]]
- 0044fc80 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00451eb0 ["INT_ADD", "register:40f0:8", ["const:451eb0:8", "const:4:8"]]
+ 00451eb0 ["CALL", null, ["callee:00c5caa0:8"]]
- 0044fc80 bytes 40252094
+ 00451eb0 bytes fc2a2094
- 0044fc90 ["INT_ADD", "register:40f0:8", ["const:44fc90:8", "const:4:8"]]
- 0044fc90 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00451ec0 ["INT_ADD", "register:40f0:8", ["const:451ec0:8", "const:4:8"]]
+ 00451ec0 ["CALL", null, ["callee:00c5cac0:8"]]
- 0044fc90 bytes 44252094
+ 00451ec0 bytes 002b2094
- 0044fc58 ["COPY", "register:4040:8", ["const:ca5000:8"]]
+ 00451e88 ["COPY", "register:4040:8", ["const:ca9000:8"]]
- 0044fc58 bytes a84200d0
+ 00451e88 bytes c8420090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1730473954f552639c5e64270eee4dc8"></a>

### [`0044fcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md) → [`00451ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ee8.md) FUN_00451ee8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00874e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00874/00874e14.md) · 呼出先 10件 [`0044b8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b8a4.md) [`0045a310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a310.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00877600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877600.md) · 呼出先 10件 [`0044dad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dad4.md) [`0045c540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c540.md) [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045203c",
      "incomplete_value": false,
      "site": "0045203c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fe0c",
      "incomplete_value": false,
      "site": "0044fe0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:b50:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00451f1c",
      "incomplete_value": false,
      "site": "00451f24",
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
            "const:c3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fcec",
      "incomplete_value": false,
      "site": "0044fcf4",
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
            "const:e5a:8"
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
      "definition_site": "00451f88",
      "incomplete_value": true,
      "site": "00451f90",
      "value": [
        "LOAD",
        "8",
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0044fd58",
      "incomplete_value": true,
      "site": "0044fd60",
      "value": [
        "LOAD",
        "8",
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
                "const:ef8:8"
              ]
            ]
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
      "00451f1c",
      "PARAM",
      [
        "storage",
        "002b5e5a",
        null,
        "string"
      ]
    ],
    [
      "00451f88",
      "READ",
      [
        "storage",
        "00c9bef8",
        null,
        "pointer"
      ]
    ],
    [
      "00451f88",
      "PARAM",
      [
        "storage",
        "00ca7010",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00451f1c",
      "PARAM",
      [
        "storage",
        "002b6c3a",
        null,
        "string"
      ]
    ],
    [
      "00451f88",
      "READ",
      [
        "storage",
        "00c9fc18",
        null,
        "pointer"
      ]
    ],
    [
      "00451f88",
      "PARAM",
      [
        "storage",
        "00caad50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0044fcf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md#insn-0044fcf4) · [`0044fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md#insn-0044fd60) · [`0044fce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md#insn-0044fce4)
- 新版 [`00451f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ee8.md#insn-00451f24) · [`00451f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ee8.md#insn-00451f90) · [`00451f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ee8.md#insn-00451f14)

~~~diff
- 0044fcf4 ["INT_ADD", "register:40f0:8", ["const:44fcf4:8", "const:4:8"]]
- 0044fcf4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00451f24 ["INT_ADD", "register:40f0:8", ["const:451f24:8", "const:4:8"]]
+ 00451f24 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0044fcf4 bytes 6b252094
+ 00451f24 bytes 272b2094
- 0044fd60 ["INT_ADD", "register:40f0:8", ["const:44fd60:8", "const:4:8"]]
- 0044fd60 ["CALL", null, ["callee:005642d4:8"]]
+ 00451f90 ["INT_ADD", "register:40f0:8", ["const:451f90:8", "const:4:8"]]
+ 00451f90 ["CALL", null, ["callee:005642d4:8"]]
- 0044fd60 bytes d1480494
+ 00451f90 bytes d1480494
- 0044fce4 ["INT_ADD", "register:40f0:8", ["const:44fce4:8", "const:4:8"]]
- 0044fce4 ["CALL", null, ["callee:0044dad4:8"]]
+ 00451f14 ["INT_ADD", "register:40f0:8", ["const:451f14:8", "const:4:8"]]
+ 00451f14 ["CALL", null, ["callee:0044dad4:8"]]
- 0044fce4 bytes f0eeff97
+ 00451f14 bytes f0eeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89880a42533647bf44e82efc78cd0d0d"></a>

### [`0045007c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045007c.md) → [`004522ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004522ac.md) FUN_004522ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 10件 [`0044b8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b8a4.md) [`0045aad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aad8.md) [`0045aadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aadc.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 10件 [`0044dad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dad4.md) [`0045cd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd08.md) [`0045cd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd0c.md) [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00452380",
      "incomplete_value": false,
      "site": "00452380",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450150",
      "incomplete_value": false,
      "site": "00450150",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004522d8",
      "incomplete_value": false,
      "site": "004522e0",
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
            "const:cc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004500a8",
      "incomplete_value": false,
      "site": "004500b0",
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
            "const:ff7:8"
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
      "definition_site": "00452344",
      "incomplete_value": true,
      "site": "0045234c",
      "value": [
        "LOAD",
        "8",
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450114",
      "incomplete_value": true,
      "site": "0045011c",
      "value": [
        "LOAD",
        "8",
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
                "const:ef8:8"
              ]
            ]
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
      "004522d8",
      "PARAM",
      [
        "storage",
        "002c0ff7",
        null,
        "string"
      ]
    ],
    [
      "00452344",
      "READ",
      [
        "storage",
        "00c9bef8",
        null,
        "pointer"
      ]
    ],
    [
      "00452344",
      "PARAM",
      [
        "storage",
        "00ca7010",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004522d8",
      "PARAM",
      [
        "storage",
        "002c1cc3",
        null,
        "string"
      ]
    ],
    [
      "00452344",
      "READ",
      [
        "storage",
        "00c9fc18",
        null,
        "pointer"
      ]
    ],
    [
      "00452344",
      "PARAM",
      [
        "storage",
        "00caad50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004500b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045007c.md#insn-004500b0) · [`0045011c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045007c.md#insn-0045011c) · [`004500a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045007c.md#insn-004500a0)
- 新版 [`004522e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004522ac.md#insn-004522e0) · [`0045234c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004522ac.md#insn-0045234c) · [`004522d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004522ac.md#insn-004522d0)

~~~diff
- 004500b0 ["INT_ADD", "register:40f0:8", ["const:4500b0:8", "const:4:8"]]
- 004500b0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004522e0 ["INT_ADD", "register:40f0:8", ["const:4522e0:8", "const:4:8"]]
+ 004522e0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004500b0 bytes 7c242094
+ 004522e0 bytes 382a2094
- 0045011c ["INT_ADD", "register:40f0:8", ["const:45011c:8", "const:4:8"]]
- 0045011c ["CALL", null, ["callee:005642d4:8"]]
+ 0045234c ["INT_ADD", "register:40f0:8", ["const:45234c:8", "const:4:8"]]
+ 0045234c ["CALL", null, ["callee:005642d4:8"]]
- 0045011c bytes e2470494
+ 0045234c bytes e2470494
- 004500a0 ["INT_ADD", "register:40f0:8", ["const:4500a0:8", "const:4:8"]]
- 004500a0 ["CALL", null, ["callee:0044dad4:8"]]
+ 004522d0 ["INT_ADD", "register:40f0:8", ["const:4522d0:8", "const:4:8"]]
+ 004522d0 ["CALL", null, ["callee:0044dad4:8"]]
- 004500a0 bytes 01eeff97
+ 004522d0 bytes 01eeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10b8b27fa8df2168c51af39796988def"></a>

### [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) → [`00452720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md) FUN_00452720

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 14件 [`0043dec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043dec4.md) [`004468f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468f0.md) [`0044b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b4d0.md) [`00550fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa8.md) [`0055eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eff0.md)
- 新版 呼出元 4件 [`004528fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md) [`00467edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00467/00467edc.md) [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 14件 [`004400f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/004400f4.md) [`00448b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00448/00448b20.md) [`0044d700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d700.md) [`005531d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531d8.md) [`00561220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561220.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 78.12% / 新版 78.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `call_target` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00452788",
      "value": [
        "leaf",
        "ram:561228:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00450558",
      "value": [
        "leaf",
        "ram:55eff8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045277c",
      "incomplete_value": false,
      "site": "00452788",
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
            "const:b48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045054c",
      "incomplete_value": false,
      "site": "00450558",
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
            "const:e08:8"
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
      "definition_site": "004527ec",
      "incomplete_value": false,
      "site": "004527f0",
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
            "const:b40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004505bc",
      "incomplete_value": false,
      "site": "004505c0",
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
            "const:e00:8"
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
      "00452750",
      "READ",
      [
        "storage",
        "00ca5e00",
        null,
        "undefined1"
      ]
    ],
    [
      "00452760",
      "READ",
      [
        "storage",
        "00ca5e18",
        null,
        "undefined1"
      ]
    ],
    [
      "0045277c",
      "PARAM",
      [
        "storage",
        "00ca5e08",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00452750",
      "READ",
      [
        "storage",
        "00ca9b40",
        null,
        "undefined1"
      ]
    ],
    [
      "00452760",
      "READ",
      [
        "storage",
        "00ca9b58",
        null,
        "undefined1"
      ]
    ],
    [
      "0045277c",
      "PARAM",
      [
        "storage",
        "00ca9b48",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00450558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md#insn-00450558) · [`004505c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md#insn-004505c0) · [`004505ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md#insn-004505ec)
- 新版 [`00452788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md#insn-00452788) · [`004527f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md#insn-004527f0) · [`0045281c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md#insn-0045281c)

~~~diff
- 00450558 ["INT_ADD", "register:40f0:8", ["const:450558:8", "const:4:8"]]
- 00450558 ["CALL", null, ["ram:55eff8:8"]]
+ 00452788 ["INT_ADD", "register:40f0:8", ["const:452788:8", "const:4:8"]]
+ 00452788 ["CALL", null, ["ram:561228:8"]]
- 00450558 bytes a83a0494
+ 00452788 bytes a83a0494
- 004505c0 ["INT_ADD", "register:40f0:8", ["const:4505c0:8", "const:4:8"]]
- 004505c0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 004527f0 ["INT_ADD", "register:40f0:8", ["const:4527f0:8", "const:4:8"]]
+ 004527f0 ["CALL", null, ["callee:00c5caa0:8"]]
- 004505c0 bytes f0222094
+ 004527f0 bytes ac282094
- 004505ec ["INT_ADD", "register:40f0:8", ["const:4505ec:8", "const:4:8"]]
- 004505ec ["CALL", null, ["callee:00c5ca80:8"]]
+ 0045281c ["INT_ADD", "register:40f0:8", ["const:45281c:8", "const:4:8"]]
+ 0045281c ["CALL", null, ["callee:00c5ca80:8"]]
- 004505ec bytes dd222094
+ 0045281c bytes 99282094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66bfd4ea623bb3e86ec6ec986d900ab0"></a>

### [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) → [`004528fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md) FUN_004528fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) · 呼出先 9件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00452cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md) · 呼出先 9件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00452720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md) [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.54% / 新版 98.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00452994",
      "incomplete_value": true,
      "site": "00452994",
      "value": [
        "LOAD",
        "8",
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
                "const:f75:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450764",
      "incomplete_value": true,
      "site": "00450764",
      "value": [
        "LOAD",
        "8",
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00452ae4",
      "incomplete_value": true,
      "site": "00452aec",
      "value": [
        "LOAD",
        "8",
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
                "const:2c5000:8"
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
    "old": {
      "definition_site": "004508b4",
      "incomplete_value": true,
      "site": "004508bc",
      "value": [
        "LOAD",
        "8",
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
                "const:380:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00452984",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "00452ae4",
      "READ",
      [
        "storage",
        "002c4380",
        null,
        "undefined8"
      ]
    ],
    [
      "00452b28",
      "READ",
      [
        "storage",
        "002c4160",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00452984",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "00452ae4",
      "READ",
      [
        "storage",
        "002c5028",
        null,
        "undefined8"
      ]
    ],
    [
      "00452b28",
      "READ",
      [
        "storage",
        "002c4e08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00450718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md#insn-00450718) · [`00450724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md#insn-00450724) · [`00450738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md#insn-00450738)
- 新版 [`00452948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md#insn-00452948) · [`00452954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md#insn-00452954) · [`00452968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md#insn-00452968)

~~~diff
- 00450718 ["INT_ADD", "register:40f0:8", ["const:450718:8", "const:4:8"]]
- 00450718 ["CALL", null, ["callee:00c58920:8"]]
+ 00452948 ["INT_ADD", "register:40f0:8", ["const:452948:8", "const:4:8"]]
+ 00452948 ["CALL", null, ["callee:00c58920:8"]]
- 00450718 bytes 36122094
+ 00452948 bytes f6172094
- 00450724 ["INT_ADD", "register:40f0:8", ["const:450724:8", "const:4:8"]]
- 00450724 ["CALL", null, ["callee:005994cc:8"]]
+ 00452954 ["INT_ADD", "register:40f0:8", ["const:452954:8", "const:4:8"]]
+ 00452954 ["CALL", null, ["callee:005994cc:8"]]
- 00450724 bytes de1a0594
+ 00452954 bytes de1a0594
- 00450738 ["INT_ADD", "register:40f0:8", ["const:450738:8", "const:4:8"]]
- 00450738 ["CALL", null, ["callee:00c58950:8"]]
+ 00452968 ["INT_ADD", "register:40f0:8", ["const:452968:8", "const:4:8"]]
+ 00452968 ["CALL", null, ["callee:00c58950:8"]]
- 00450738 bytes 3a122094
+ 00452968 bytes fa172094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d5782bd2766622f251150e644a2cfa2"></a>

### [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) → [`00452cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md) FUN_00452cf0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 3件 [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`0045d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md) [`00467edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00467/00467edc.md) [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 3件 [`004528fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00452d14",
      "incomplete_value": true,
      "site": "00452d34",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:b76:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450ae4",
      "incomplete_value": true,
      "site": "00450b04",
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
                "const:29f000:8"
              ],
              [
                "leaf",
                "const:ef6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00452d14",
      "READ",
      [
        "storage",
        "0029fef6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00452d14",
      "READ",
      [
        "storage",
        "002a0b76",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00450ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450ad8) · [`00450adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450adc) · [`00450b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450b1c)
- 新版 [`00452d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md#insn-00452d08) · [`00452d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md#insn-00452d0c) · [`00452d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md#insn-00452d4c)

~~~diff
- 00450ad8 ["COPY", "register:4050:8", ["const:29f000:8"]]
+ 00452d08 ["COPY", "register:4050:8", ["const:2a0000:8"]]
- 00450ad8 bytes 6af2fff0
+ 00452d08 bytes 6af2ffd0
- 00450adc ["COPY", "tmp:0:8", ["const:ef6:8"]]
- 00450adc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00450adc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00450adc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00452d0c ["COPY", "tmp:0:8", ["const:b76:8"]]
+ 00452d0c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00452d0c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00452d0c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00450adc bytes 4ad93b91
+ 00452d0c bytes 4ad92d91
- 00450b1c ["COPY", "register:0:8", ["register:4048:8"]]
- 00450b1c ["INT_ADD", "register:40f0:8", ["const:450b1c:8", "const:4:8"]]
- 00450b1c ["CALLIND", null, ["register:0:8"]]
+ 00452d4c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00452d4c ["INT_ADD", "register:40f0:8", ["const:452d4c:8", "const:4:8"]]
+ 00452d4c ["CALLIND", null, ["register:0:8"]]
- 00450b1c bytes 20013fd6
+ 00452d4c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c57e426f0ffcabf65f23350b83cd2cb"></a>

### [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) → [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) FUN_00452dec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) [`00454020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 5件 [`00454478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md) [`00454a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`00455858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md) [`00456250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456250.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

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
      "definition_site": "00452e9c",
      "incomplete_value": true,
      "site": "00452eb0",
      "value": [
        "LOAD",
        "8",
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
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450c6c",
      "incomplete_value": true,
      "site": "00450c80",
      "value": [
        "LOAD",
        "8",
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
                "const:f38:8"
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
      "00452e9c",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ],
    [
      "00452e9c",
      "PARAM",
      [
        "storage",
        "00ca7028",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00452e9c",
      "READ",
      [
        "storage",
        "00c9fc58",
        null,
        "pointer"
      ]
    ],
    [
      "00452e9c",
      "PARAM",
      [
        "storage",
        "00caad68",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00450c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md#insn-00450c80) · [`00450c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md#insn-00450c1c) · [`00450c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md#insn-00450c54)
- 新版 [`00452eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md#insn-00452eb0) · [`00452e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md#insn-00452e4c) · [`00452e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md#insn-00452e84)

~~~diff
- 00450c80 ["INT_ADD", "register:40f0:8", ["const:450c80:8", "const:4:8"]]
- 00450c80 ["CALL", null, ["callee:00452f50:8"]]
+ 00452eb0 ["INT_ADD", "register:40f0:8", ["const:452eb0:8", "const:4:8"]]
+ 00452eb0 ["CALL", null, ["callee:00452f50:8"]]
- 00450c80 bytes 28000094
+ 00452eb0 bytes 28000094
- 00450c1c ["INT_ADD", "register:40f0:8", ["const:450c1c:8", "const:4:8"]]
- 00450c1c ["CALL", null, ["callee:0043e0c0:8"]]
+ 00452e4c ["INT_ADD", "register:40f0:8", ["const:452e4c:8", "const:4:8"]]
+ 00452e4c ["CALL", null, ["callee:0043e0c0:8"]]
- 00450c1c bytes 9dacff97
+ 00452e4c bytes 9dacff97
- 00450c54 ["INT_ADD", "register:40f0:8", ["const:450c54:8", "const:4:8"]]
- 00450c54 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00452e84 ["INT_ADD", "register:40f0:8", ["const:452e84:8", "const:4:8"]]
+ 00452e84 ["CALL", null, ["callee:0043e0c0:8"]]
- 00450c54 bytes 8facff97
+ 00452e84 bytes 8facff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91cf30039ffdc29767d49cb2908983ab"></a>

### [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) → [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) FUN_00452f50

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 11件 [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00454bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454bb4.md) [`00455098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455098.md) [`00455668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md) [`00455b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md) · 呼出先 28件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004502cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md)
- 新版 呼出元 11件 [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`00456de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456de4.md) [`004572c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/004572c8.md) [`00457898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md) [`00457d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md) · 呼出先 28件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004524fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004524fc.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 91.65% / 新版 91.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 19件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004530b8",
      "incomplete_value": true,
      "site": "004530c0",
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
      "definition_site": "00450e88",
      "incomplete_value": true,
      "site": "00450e90",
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
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004530c8",
      "incomplete_value": true,
      "site": "004530c8",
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
                "const:180:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450e98",
      "incomplete_value": true,
      "site": "00450e98",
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
                "const:180:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004530c8",
      "incomplete_value": true,
      "site": "004530c8",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00450e98",
      "incomplete_value": true,
      "site": "00450e98",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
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
      "004530b4",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "004530b8",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004530bc",
      "READ",
      [
        "storage",
        "00c94458",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ],
  "added": [
    [
      "004530b4",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "004530b8",
      "READ",
      [
        "storage",
        "00c98138",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004530bc",
      "READ",
      [
        "storage",
        "00c98178",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00450fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md#insn-00450fa4) · [`00450fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md#insn-00450fe0) · [`00451168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md#insn-00451168)
- 新版 [`004531d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md#insn-004531d4) · [`00453210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md#insn-00453210) · [`00453398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md#insn-00453398)

~~~diff
- 00450fa4 ["INT_ADD", "register:40f0:8", ["const:450fa4:8", "const:4:8"]]
- 00450fa4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004531d4 ["INT_ADD", "register:40f0:8", ["const:4531d4:8", "const:4:8"]]
+ 004531d4 ["CALL", null, ["callee:00c5cd00:8"]]
- 00450fa4 bytes 0f212094
+ 004531d4 bytes cb262094
- 00450fe0 ["INT_ADD", "register:40f0:8", ["const:450fe0:8", "const:4:8"]]
- 00450fe0 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00453210 ["INT_ADD", "register:40f0:8", ["const:453210:8", "const:4:8"]]
+ 00453210 ["CALL", null, ["callee:00c5cd00:8"]]
- 00450fe0 bytes 00212094
+ 00453210 bytes bc262094
- 00451168 ["INT_ADD", "register:40f0:8", ["const:451168:8", "const:4:8"]]
- 00451168 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00453398 ["INT_ADD", "register:40f0:8", ["const:453398:8", "const:4:8"]]
+ 00453398 ["CALL", null, ["callee:00c5cd00:8"]]
- 00451168 bytes 9e202094
+ 00453398 bytes 5a262094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0af31cd835cadcf44168d4d632811ac9"></a>

### [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) → [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) FUN_00453d3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 27件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md) [`00459760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00454478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md) [`00454a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`00455858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045b2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b2c8.md) [`0045b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00453d88",
      "incomplete_value": false,
      "site": "00453d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451b58",
      "incomplete_value": false,
      "site": "00451b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:a90:8"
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
      "00453d8c",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "pointer"
      ]
    ],
    [
      "00453dd8",
      "READ",
      [
        "storage",
        "00c64a98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00453d8c",
      "DATA",
      [
        "storage",
        "00c683b0",
        null,
        "pointer"
      ]
    ],
    [
      "00453dd8",
      "READ",
      [
        "storage",
        "00c683b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00451b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md#insn-00451b40) · [`00451b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md#insn-00451b54) · [`00451b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md#insn-00451b58)
- 新版 [`00453d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md#insn-00453d70) · [`00453d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md#insn-00453d84) · [`00453d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md#insn-00453d88)

~~~diff
- 00451b40 ["INT_ADD", "register:40f0:8", ["const:451b40:8", "const:4:8"]]
- 00451b40 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00453d70 ["INT_ADD", "register:40f0:8", ["const:453d70:8", "const:4:8"]]
+ 00453d70 ["CALL", null, ["callee:00c5cae0:8"]]
- 00451b40 bytes a01d2094
+ 00453d70 bytes 5c232094
- 00451b54 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 00453d84 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00451b54 bytes 884000f0
+ 00453d84 bytes a84000b0
- 00451b58 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 00451b58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00451b58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00451b58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00453d88 ["COPY", "tmp:0:8", ["const:3b0:8"]]
+ 00453d88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00453d88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00453d88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00451b58 bytes 08412a91
+ 00453d88 bytes 08c10e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bb7c707d20037b3ee70149d46989348"></a>

### [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) → [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) FUN_00453e50

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 15件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0045726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md) [`00457770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md) [`00457be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md) [`00497730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md) · 呼出先 2件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c59520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59520.md)
- 新版 呼出元 15件 [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`0045949c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md) [`004599a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md) [`00459e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md) [`00499960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md) · 呼出先 2件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) [`00c5ce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce40.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00453e94",
      "incomplete_value": true,
      "site": "00453e94",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451c64",
      "incomplete_value": true,
      "site": "00451c64",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00453e98",
      "incomplete_value": true,
      "site": "00453e98",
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
      "definition_site": "00451c68",
      "incomplete_value": true,
      "site": "00451c68",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00453e90",
      "incomplete_value": true,
      "site": "00453ea0",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451c60",
      "incomplete_value": true,
      "site": "00451c70",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00453e74",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00453e80",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "00453e90",
      "READ",
      [
        "storage",
        "00c94428",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "00453e74",
      "READ",
      [
        "storage",
        "00c9fc68",
        null,
        "pointer"
      ]
    ],
    [
      "00453e80",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "00453e90",
      "READ",
      [
        "storage",
        "00c98148",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00451c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md#insn-00451c38) · [`00451c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md#insn-00451c3c) · [`00451c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md#insn-00451c44)
- 新版 [`00453e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md#insn-00453e68) · [`00453e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md#insn-00453e6c) · [`00453e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md#insn-00453e74)

~~~diff
- 00451c38 ["COPY", "register:40b8:8", ["const:c9b000:8"]]
+ 00453e68 ["COPY", "register:40b8:8", ["const:c9f000:8"]]
- 00451c38 bytes 574200d0
+ 00453e68 bytes 77420090
- 00451c3c ["COPY", "register:40b0:8", ["const:c9b000:8"]]
+ 00453e6c ["COPY", "register:40b0:8", ["const:c9f000:8"]]
- 00451c3c bytes 564200d0
+ 00453e6c bytes 76420090
- 00451c44 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:f48:8"]]
- 00451c44 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00453e74 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:c68:8"]]
+ 00453e74 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 00451c44 bytes f7a647f9
+ 00453e74 bytes f73646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a057a8cec57070f7d694879e962d91a"></a>

### [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) → [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) FUN_00453f78

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 15件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`0045726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md) [`00457770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md) [`00457be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md) · 呼出先 7件 [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59530.md)
- 新版 呼出元 15件 [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`0045949c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md) [`004599a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md) [`00459e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md) · 呼出先 7件 [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ce50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00454024",
      "incomplete_value": false,
      "site": "0045402c",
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
            "const:c5d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451df4",
      "incomplete_value": false,
      "site": "00451dfc",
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
            "const:e7d:8"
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
      "definition_site": "00454070",
      "incomplete_value": false,
      "site": "00454078",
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
            "const:c5d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451e40",
      "incomplete_value": false,
      "site": "00451e48",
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
            "const:e7d:8"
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
      "definition_site": "004540e0",
      "incomplete_value": false,
      "site": "004540e8",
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
            "const:951:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00451eb0",
      "incomplete_value": false,
      "site": "00451eb8",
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
            "const:c64:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00453fec",
      "PARAM",
      [
        "storage",
        "0029ee20",
        null,
        "string"
      ]
    ],
    [
      "00454024",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00454070",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00453fec",
      "PARAM",
      [
        "storage",
        "0029faa0",
        null,
        "string"
      ]
    ],
    [
      "00454024",
      "PARAM",
      [
        "storage",
        "002b6c5d",
        null,
        null
      ]
    ],
    [
      "00454070",
      "PARAM",
      [
        "storage",
        "002b6c5d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00451dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md#insn-00451dfc) · [`00451e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md#insn-00451e48) · [`00451eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md#insn-00451eb8)
- 新版 [`0045402c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md#insn-0045402c) · [`00454078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md#insn-00454078) · [`004540e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md#insn-004540e8)

~~~diff
- 00451dfc ["INT_ADD", "register:40f0:8", ["const:451dfc:8", "const:4:8"]]
- 00451dfc ["CALL", null, ["callee:0045ba70:8"]]
+ 0045402c ["INT_ADD", "register:40f0:8", ["const:45402c:8", "const:4:8"]]
+ 0045402c ["CALL", null, ["callee:0045ba70:8"]]
- 00451dfc bytes 911e0094
+ 0045402c bytes 911e0094
- 00451e48 ["INT_ADD", "register:40f0:8", ["const:451e48:8", "const:4:8"]]
- 00451e48 ["CALL", null, ["callee:0045ba70:8"]]
+ 00454078 ["INT_ADD", "register:40f0:8", ["const:454078:8", "const:4:8"]]
+ 00454078 ["CALL", null, ["callee:0045ba70:8"]]
- 00451e48 bytes 7e1e0094
+ 00454078 bytes 7e1e0094
- 00451eb8 ["INT_ADD", "register:40f0:8", ["const:451eb8:8", "const:4:8"]]
- 00451eb8 ["CALL", null, ["callee:0045ba70:8"]]
+ 004540e8 ["INT_ADD", "register:40f0:8", ["const:4540e8:8", "const:4:8"]]
+ 004540e8 ["CALL", null, ["callee:0045ba70:8"]]
- 00451eb8 bytes 621e0094
+ 004540e8 bytes 621e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b840869dc14bb57cdb51f749dd3d6112"></a>

### [`004520bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/004520bc.md) → [`004542ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/004542ec.md) FUN_004542ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592f0.md) [`00c594f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc10.md) [`00c5ce10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce10.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 65.62% / 新版 65.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00454310",
      "incomplete_value": true,
      "site": "00454318",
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
      "definition_site": "004520e0",
      "incomplete_value": true,
      "site": "004520e8",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00454324",
      "incomplete_value": true,
      "site": "00454324",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004520f4",
      "incomplete_value": true,
      "site": "004520f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00454324",
      "incomplete_value": true,
      "site": "00454324",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004520f4",
      "incomplete_value": true,
      "site": "004520f4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
              ]
            ]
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
      "00454308",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "00454310",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00454314",
      "READ",
      [
        "storage",
        "00c94458",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ],
  "added": [
    [
      "00454308",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "00454310",
      "READ",
      [
        "storage",
        "00c98138",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00454314",
      "READ",
      [
        "storage",
        "00c98178",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004520cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/004520bc.md#insn-004520cc) · [`004520d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/004520bc.md#insn-004520d0) · [`004520d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/004520bc.md#insn-004520d8)
- 新版 [`004542fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/004542ec.md#insn-004542fc) · [`00454300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/004542ec.md#insn-00454300) · [`00454308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/004542ec.md#insn-00454308)

~~~diff
- 004520cc ["COPY", "register:40a8:8", ["const:c9b000:8"]]
+ 004542fc ["COPY", "register:40a8:8", ["const:c9f000:8"]]
- 004520cc bytes 554200b0
+ 004542fc bytes 554200f0
- 004520d0 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 00454300 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004520d0 bytes 494200b0
+ 00454300 bytes 494200f0
- 004520d8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f40:8"]]
- 004520d8 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00454308 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c60:8"]]
+ 00454308 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
- 004520d8 bytes b5a247f9
+ 00454308 bytes b53246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-032d558073586b7d37b8e73e92a06e96"></a>

### [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) → [`00454478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md) FUN_00454478

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00881a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881a14.md) · 呼出先 16件 [`0044b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b764.md) [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`0045c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c13c.md)
- 新版 呼出元 1件 [`008841fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/008841fc.md) · 呼出先 16件 [`0044d994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d994.md) [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`0045e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e36c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.21% / 新版 93.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 7件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00454500",
      "incomplete_value": false,
      "site": "00454508",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004522d0",
      "incomplete_value": false,
      "site": "004522d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00454528",
      "incomplete_value": false,
      "site": "00454528",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004522f8",
      "incomplete_value": false,
      "site": "004522f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "00454564",
      "incomplete_value": true,
      "site": "00454564",
      "value": [
        "LOAD",
        "8",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:ba0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00452334",
      "incomplete_value": true,
      "site": "00452334",
      "value": [
        "LOAD",
        "8",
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
                "const:29f000:8"
              ],
              [
                "leaf",
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004544c0",
      "PARAM",
      [
        "storage",
        "002b800d",
        null,
        "string"
      ]
    ],
    [
      "00454508",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00454528",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004544c0",
      "PARAM",
      [
        "storage",
        "002b8d62",
        null,
        "string"
      ]
    ],
    [
      "00454508",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "00454528",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00452298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md#insn-00452298) · [`00452288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md#insn-00452288) · [`00452290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md#insn-00452290)
- 新版 [`004544c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md#insn-004544c8) · [`004544b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md#insn-004544b8) · [`004544c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md#insn-004544c0)

~~~diff
- 00452298 ["INT_ADD", "register:40f0:8", ["const:452298:8", "const:4:8"]]
- 00452298 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004544c8 ["INT_ADD", "register:40f0:8", ["const:4544c8:8", "const:4:8"]]
+ 004544c8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00452298 bytes 021c2094
+ 004544c8 bytes be212094
- 00452288 ["INT_ADD", "register:40f0:8", ["const:452288:8", "const:4:8"]]
- 00452288 ["CALL", null, ["callee:0044d994:8"]]
+ 004544b8 ["INT_ADD", "register:40f0:8", ["const:4544b8:8", "const:4:8"]]
+ 004544b8 ["CALL", null, ["callee:0044d994:8"]]
- 00452288 bytes 37e5ff97
+ 004544b8 bytes 37e5ff97
- 00452290 ["COPY", "tmp:0:8", ["const:d:8"]]
- 00452290 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00452290 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00452290 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004544c0 ["COPY", "tmp:0:8", ["const:d62:8"]]
+ 004544c0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004544c0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004544c0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00452290 bytes 21340091
+ 004544c0 bytes 21883591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2e8a86f769c748cadc851bc81782f92"></a>

### [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) → [`00454a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md) FUN_00454a88

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00881a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881a14.md) · 呼出先 20件 [`0044b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b764.md) [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00452f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452f34.md) [`0045c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c13c.md)
- 新版 呼出元 1件 [`008841fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/008841fc.md) · 呼出先 20件 [`0044d994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d994.md) [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00455164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455164.md) [`0045e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e36c.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 86.31% / 新版 86.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 13件, `store_destination` 6件, `store_value` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00454b5c",
      "incomplete_value": true,
      "site": "00454b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045292c",
      "incomplete_value": true,
      "site": "0045292c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e58:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00454b64",
      "incomplete_value": true,
      "site": "00454b64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00452934",
      "incomplete_value": true,
      "site": "00452934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e58:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00454b74",
      "incomplete_value": true,
      "site": "00454b74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00452944",
      "incomplete_value": true,
      "site": "00452944",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00454acc",
      "READ",
      [
        "storage",
        "00ca5e48",
        null,
        "undefined1"
      ]
    ],
    [
      "00454adc",
      "READ",
      [
        "storage",
        "00ca5e68",
        null,
        "undefined1"
      ]
    ],
    [
      "00454ae8",
      "PARAM",
      [
        "storage",
        "00ca5e20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00454acc",
      "READ",
      [
        "storage",
        "00ca9b88",
        null,
        "undefined1"
      ]
    ],
    [
      "00454adc",
      "READ",
      [
        "storage",
        "00ca9ba8",
        null,
        "undefined1"
      ]
    ],
    [
      "00454ae8",
      "PARAM",
      [
        "storage",
        "00ca9b60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004528bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md#insn-004528bc) · [`00452908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md#insn-00452908) · [`0045292c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md#insn-0045292c)
- 新版 [`00454aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md#insn-00454aec) · [`00454b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md#insn-00454b38) · [`00454b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454a88.md#insn-00454b5c)

~~~diff
- 004528bc ["INT_ADD", "register:40f0:8", ["const:4528bc:8", "const:4:8"]]
- 004528bc ["CALL", null, ["callee:00c5cd30:8"]]
+ 00454aec ["INT_ADD", "register:40f0:8", ["const:454aec:8", "const:4:8"]]
+ 00454aec ["CALL", null, ["callee:00c5cd30:8"]]
- 004528bc bytes d51a2094
+ 00454aec bytes 91202094
- 00452908 ["INT_ADD", "register:40f0:8", ["const:452908:8", "const:4:8"]]
- 00452908 ["CALL", null, ["callee:0045f038:8"]]
+ 00454b38 ["INT_ADD", "register:40f0:8", ["const:454b38:8", "const:4:8"]]
+ 00454b38 ["CALL", null, ["callee:0045f038:8"]]
- 00452908 bytes 40290094
+ 00454b38 bytes 40290094
- 0045292c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:e58:8"]]
- 0045292c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00454b5c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:b98:8"]]
+ 00454b5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 0045292c bytes c02e07f9
+ 00454b5c bytes c0ce05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d85e5ac78bd3649e73cee0411596a6ff"></a>

### [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) → [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) FUN_004551f4

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 5件 [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) [`0079b628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md) [`00882060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882060.md) [`008a81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a81b8.md) · 呼出先 24件 [`0044b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b764.md) [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00453548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453548.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md)
- 新版 呼出元 5件 [`0045d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md) [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) [`0079d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d880.md) [`00884848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884848.md) [`008aa998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aa998.md) · 呼出先 24件 [`0044d994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d994.md) [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00455778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455778.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.78% / 新版 82.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 13件, `store_destination` 6件, `store_value` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004552c8",
      "incomplete_value": true,
      "site": "004552c8",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00453098",
      "incomplete_value": true,
      "site": "00453098",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004552d0",
      "incomplete_value": true,
      "site": "004552d0",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004530a0",
      "incomplete_value": true,
      "site": "004530a0",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004552e0",
      "incomplete_value": true,
      "site": "004552e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004530b0",
      "incomplete_value": true,
      "site": "004530b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:ec8:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00455238",
      "READ",
      [
        "storage",
        "00ca5ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00455248",
      "READ",
      [
        "storage",
        "00ca5ec0",
        null,
        "undefined1"
      ]
    ],
    [
      "00455254",
      "PARAM",
      [
        "storage",
        "00ca5e74",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00455238",
      "READ",
      [
        "storage",
        "00ca9be0",
        null,
        "undefined1"
      ]
    ],
    [
      "00455248",
      "READ",
      [
        "storage",
        "00ca9c00",
        null,
        "undefined1"
      ]
    ],
    [
      "00455254",
      "PARAM",
      [
        "storage",
        "00ca9bb4",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00453028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md#insn-00453028) · [`00453074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md#insn-00453074) · [`00453098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md#insn-00453098)
- 新版 [`00455258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md#insn-00455258) · [`004552a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md#insn-004552a4) · [`004552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md#insn-004552c8)

~~~diff
- 00453028 ["INT_ADD", "register:40f0:8", ["const:453028:8", "const:4:8"]]
- 00453028 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00455258 ["INT_ADD", "register:40f0:8", ["const:455258:8", "const:4:8"]]
+ 00455258 ["CALL", null, ["callee:00c5cd30:8"]]
- 00453028 bytes fa182094
+ 00455258 bytes b61e2094
- 00453074 ["INT_ADD", "register:40f0:8", ["const:453074:8", "const:4:8"]]
- 00453074 ["CALL", null, ["callee:00460118:8"]]
+ 004552a4 ["INT_ADD", "register:40f0:8", ["const:4552a4:8", "const:4:8"]]
+ 004552a4 ["CALL", null, ["callee:00460118:8"]]
- 00453074 bytes 9d2b0094
+ 004552a4 bytes 9d2b0094
- 00453098 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:eb0:8"]]
- 00453098 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 004552c8 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:bf0:8"]]
+ 004552c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00453098 bytes 005b07f9
+ 004552c8 bytes 00fb05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a2eab413b03314ec1491387655cf274"></a>

### [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) → [`00455858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md) FUN_00455858

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00453d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b7b4.md) [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md)
- 新版 呼出元 1件 [`00455f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md) · 呼出先 16件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044d9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d9e4.md) [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.22% / 新版 93.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 8件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004558f8",
      "incomplete_value": false,
      "site": "00455900",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004536c8",
      "incomplete_value": false,
      "site": "004536d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045590c",
      "incomplete_value": false,
      "site": "0045590c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004536dc",
      "incomplete_value": false,
      "site": "004536dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004559b0",
      "incomplete_value": true,
      "site": "004559c0",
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
                "const:2b4000:8"
              ],
              [
                "leaf",
                "const:6a9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00453780",
      "incomplete_value": true,
      "site": "00453790",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:90b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004558ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0044b7b4"
      ]
    ],
    [
      "004558b4",
      "PARAM",
      [
        "storage",
        "002c1014",
        null,
        "string"
      ]
    ],
    [
      "00455900",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004558ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0044d9e4"
      ]
    ],
    [
      "004558b4",
      "PARAM",
      [
        "storage",
        "002c1ce0",
        null,
        "string"
      ]
    ],
    [
      "00455900",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md#insn-0045367c) · [`0045368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md#insn-0045368c) · [`00453684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md#insn-00453684)
- 新版 [`004558ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md#insn-004558ac) · [`004558bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md#insn-004558bc) · [`004558b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md#insn-004558b4)

~~~diff
- 0045367c ["INT_ADD", "register:40f0:8", ["const:45367c:8", "const:4:8"]]
- 0045367c ["CALL", null, ["ram:44b7b4:8"]]
+ 004558ac ["INT_ADD", "register:40f0:8", ["const:4558ac:8", "const:4:8"]]
+ 004558ac ["CALL", null, ["ram:44d9e4:8"]]
- 0045367c bytes 4ee0ff97
+ 004558ac bytes 4ee0ff97
- 0045368c ["INT_ADD", "register:40f0:8", ["const:45368c:8", "const:4:8"]]
- 0045368c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004558bc ["INT_ADD", "register:40f0:8", ["const:4558bc:8", "const:4:8"]]
+ 004558bc ["CALL", null, ["callee:00c5cbc0:8"]]
- 0045368c bytes 05172094
+ 004558bc bytes c11c2094
- 00453684 ["COPY", "tmp:0:8", ["const:14:8"]]
- 00453684 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00453684 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00453684 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004558b4 ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 004558b4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004558b4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004558b4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00453684 bytes 21500091
+ 004558b4 bytes 21803391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08065c61d5de1a87cc168a86b7bcf8df"></a>

### [`00453d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md) → [`00455f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md) FUN_00455f7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) · 呼出先 12件 [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`0045f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1cc.md) [`0045fdac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fdac.md) [`0045fdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fdfc.md)
- 新版 呼出元 2件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`00479f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/00479f6c.md) · 呼出先 12件 [`00455858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455858.md) [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`004613fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613fc.md) [`00461fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461fdc.md) [`0046202c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/0046202c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00455fd4",
      "incomplete_value": false,
      "site": "00455fe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00453da4",
      "incomplete_value": false,
      "site": "00453db4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00456008",
      "incomplete_value": false,
      "site": "00456010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00453dd8",
      "incomplete_value": false,
      "site": "00453de0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1f0:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045607c",
      "incomplete_value": false,
      "site": "0045607c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00453e4c",
      "incomplete_value": false,
      "site": "00453e4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00455fe4",
      "DATA",
      [
        "storage",
        "00c651a0",
        null,
        "pointer"
      ]
    ],
    [
      "00456010",
      "DATA",
      [
        "storage",
        "00c651f0",
        null,
        "undefined *"
      ]
    ],
    [
      "0045607c",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00455fe4",
      "DATA",
      [
        "storage",
        "00c68ac0",
        null,
        "pointer"
      ]
    ],
    [
      "00456010",
      "DATA",
      [
        "storage",
        "00c68b10",
        null,
        "undefined *"
      ]
    ],
    [
      "0045607c",
      "DATA",
      [
        "storage",
        "00c68c68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00453d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md#insn-00453d98) · [`00453da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md#insn-00453da0) · [`00453da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md#insn-00453da4)
- 新版 [`00455fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md#insn-00455fc8) · [`00455fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md#insn-00455fd0) · [`00455fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md#insn-00455fd4)

~~~diff
- 00453d98 ["INT_ADD", "register:40f0:8", ["const:453d98:8", "const:4:8"]]
- 00453d98 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00455fc8 ["INT_ADD", "register:40f0:8", ["const:455fc8:8", "const:4:8"]]
+ 00455fc8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00453d98 bytes 0a152094
+ 00455fc8 bytes c61a2094
- 00453da0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00455fd0 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00453da0 bytes 884000d0
+ 00455fd0 bytes 884000f0
- 00453da4 ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 00453da4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00453da4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00453da4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00455fd4 ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 00455fd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00455fd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00455fd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00453da4 bytes 08810691
+ 00455fd4 bytes 08012b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-669dbe869b140cc199fd3bac1229d950"></a>

### [`00454020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md) → [`00456250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456250.md) FUN_00456250

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008752ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00875/008752ac.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b804.md) [`00450bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450bbc.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`0045c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c13c.md)
- 新版 呼出元 1件 [`00877a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00877/00877a98.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da34.md) [`00452dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452dec.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`0045e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e36c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.77% / 新版 94.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004562e4",
      "incomplete_value": false,
      "site": "004562ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004540b4",
      "incomplete_value": false,
      "site": "004540bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00456300",
      "incomplete_value": false,
      "site": "00456300",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004540d0",
      "incomplete_value": false,
      "site": "004540d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "00456434",
      "incomplete_value": true,
      "site": "0045643c",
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
      "definition_site": "00454204",
      "incomplete_value": true,
      "site": "0045420c",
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
    "ordinal": 45,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045629c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0044b804"
      ]
    ],
    [
      "004562a4",
      "PARAM",
      [
        "storage",
        "002ac5f4",
        null,
        "string"
      ]
    ],
    [
      "004562ec",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045629c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0044da34"
      ]
    ],
    [
      "004562a4",
      "PARAM",
      [
        "storage",
        "002ad274",
        null,
        "string"
      ]
    ],
    [
      "004562ec",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045406c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md#insn-0045406c) · [`0045407c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md#insn-0045407c) · [`00454070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md#insn-00454070)
- 新版 [`0045629c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456250.md#insn-0045629c) · [`004562ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456250.md#insn-004562ac) · [`004562a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456250.md#insn-004562a0)

~~~diff
- 0045406c ["INT_ADD", "register:40f0:8", ["const:45406c:8", "const:4:8"]]
- 0045406c ["CALL", null, ["ram:44b804:8"]]
+ 0045629c ["INT_ADD", "register:40f0:8", ["const:45629c:8", "const:4:8"]]
+ 0045629c ["CALL", null, ["ram:44da34:8"]]
- 0045406c bytes e6ddff97
+ 0045629c bytes e6ddff97
- 0045407c ["INT_ADD", "register:40f0:8", ["const:45407c:8", "const:4:8"]]
- 0045407c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004562ac ["INT_ADD", "register:40f0:8", ["const:4562ac:8", "const:4:8"]]
+ 004562ac ["CALL", null, ["callee:00c5cbc0:8"]]
- 0045407c bytes 89142094
+ 004562ac bytes 451a2094
- 00454070 ["COPY", "register:4008:8", ["const:2ac000:8"]]
+ 004562a0 ["COPY", "register:4008:8", ["const:2ad000:8"]]
- 00454070 bytes c1f2ff90
+ 004562a0 bytes a1f2fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-326787ad8fde14bd7591a9012ae8aa42"></a>

### [`0045477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md) → [`004569ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md) FUN_004569ac

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) · 呼出先 15件 [`0044b8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b8a4.md) [`00460474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460474.md) [`00460478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460478.md) [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) [`00561424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md)
- 新版 呼出元 1件 [`008852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008852ac.md) · 呼出先 15件 [`0044dad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dad4.md) [`004626a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626a4.md) [`004626a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626a8.md) [`00563604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md) [`00563654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.37% / 新版 93.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00456adc",
      "incomplete_value": true,
      "site": "00456aec",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:ff4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004548ac",
      "incomplete_value": true,
      "site": "004548bc",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:34a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00456ae0",
      "incomplete_value": true,
      "site": "00456af0",
      "value": [
        "LOAD",
        "8",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004548b0",
      "incomplete_value": true,
      "site": "004548c0",
      "value": [
        "LOAD",
        "8",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00456ae4",
      "incomplete_value": true,
      "site": "00456af4",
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
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004548b4",
      "incomplete_value": true,
      "site": "004548c4",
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
                "const:330:8"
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
      "004569e4",
      "PARAM",
      [
        "storage",
        "002b8ded",
        null,
        "string"
      ]
    ],
    [
      "00456a54",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ],
    [
      "00456a54",
      "PARAM",
      [
        "storage",
        "00ca7028",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004569e4",
      "PARAM",
      [
        "storage",
        "002b9b00",
        null,
        "string"
      ]
    ],
    [
      "00456a54",
      "READ",
      [
        "storage",
        "00c9fc58",
        null,
        "pointer"
      ]
    ],
    [
      "00456a54",
      "PARAM",
      [
        "storage",
        "00caad68",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004547bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md#insn-004547bc) · [`0045482c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md#insn-0045482c) · [`004547a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md#insn-004547a4)
- 新版 [`004569ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md#insn-004569ec) · [`00456a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md#insn-00456a5c) · [`004569d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md#insn-004569d4)

~~~diff
- 004547bc ["INT_ADD", "register:40f0:8", ["const:4547bc:8", "const:4:8"]]
- 004547bc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004569ec ["INT_ADD", "register:40f0:8", ["const:4569ec:8", "const:4:8"]]
+ 004569ec ["CALL", null, ["callee:00c5cbc0:8"]]
- 004547bc bytes b9122094
+ 004569ec bytes 75182094
- 0045482c ["INT_ADD", "register:40f0:8", ["const:45482c:8", "const:4:8"]]
- 0045482c ["CALL", null, ["callee:005642d4:8"]]
+ 00456a5c ["INT_ADD", "register:40f0:8", ["const:456a5c:8", "const:4:8"]]
+ 00456a5c ["CALL", null, ["callee:005642d4:8"]]
- 0045482c bytes 1e360494
+ 00456a5c bytes 1e360494
- 004547a4 ["INT_ADD", "register:40f0:8", ["const:4547a4:8", "const:4:8"]]
- 004547a4 ["CALL", null, ["callee:007547a4:8"]]
+ 004569d4 ["INT_ADD", "register:40f0:8", ["const:4569d4:8", "const:4:8"]]
+ 004569d4 ["CALL", null, ["callee:007547a4:8"]]
- 004547a4 bytes bcf70b94
+ 004569d4 bytes 74f70b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4510c7a891c336d0fa63102fe150ead4"></a>

### [`00454bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454bb4.md) → [`00456de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456de4.md) FUN_00456de4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`009beb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009beb54.md) [`009dd4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd4b4.md) [`00aff720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aff/00aff720.md) [`00b00940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b00/00b00940.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044ba70.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00460ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460ab0.md) [`00462574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462574.md)
- 新版 呼出元 1件 [`009c1c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c1/009c1c9c.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dca0.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00462ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462ce0.md) [`004647a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004647a4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.25% / 新版 97.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00456f24",
      "incomplete_value": false,
      "site": "00456f24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00454cf4",
      "incomplete_value": false,
      "site": "00454cf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00456fc4",
      "incomplete_value": false,
      "site": "00456fc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00454d94",
      "incomplete_value": false,
      "site": "00454d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00456e24",
      "incomplete_value": false,
      "site": "00456e2c",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00454bf4",
      "incomplete_value": false,
      "site": "00454bfc",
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
            "const:fe8:8"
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
      "00456e24",
      "PARAM",
      [
        "storage",
        "002b9fe8",
        null,
        "string"
      ]
    ],
    [
      "00456f24",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ],
    [
      "00456fc4",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00456e24",
      "PARAM",
      [
        "storage",
        "002bad1c",
        null,
        "string"
      ]
    ],
    [
      "00456f24",
      "DATA",
      [
        "storage",
        "00c68e68",
        null,
        "undefined *"
      ]
    ],
    [
      "00456fc4",
      "DATA",
      [
        "storage",
        "00c68ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00454bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454bb4.md#insn-00454bfc) · [`00454df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454bb4.md#insn-00454df8) · [`00454bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454bb4.md#insn-00454bec)
- 新版 [`00456e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456de4.md#insn-00456e2c) · [`00457028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456de4.md#insn-00457028) · [`00456e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/00456de4.md#insn-00456e1c)

~~~diff
- 00454bfc ["INT_ADD", "register:40f0:8", ["const:454bfc:8", "const:4:8"]]
- 00454bfc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00456e2c ["INT_ADD", "register:40f0:8", ["const:456e2c:8", "const:4:8"]]
+ 00456e2c ["CALL", null, ["callee:00c5cbc0:8"]]
- 00454bfc bytes a9112094
+ 00456e2c bytes 65172094
- 00454df8 ["INT_ADD", "register:40f0:8", ["const:454df8:8", "const:4:8"]]
- 00454df8 ["CALL", null, ["callee:00452f50:8"]]
+ 00457028 ["INT_ADD", "register:40f0:8", ["const:457028:8", "const:4:8"]]
+ 00457028 ["CALL", null, ["callee:00452f50:8"]]
- 00454df8 bytes caefff97
+ 00457028 bytes caefff97
- 00454bec ["INT_ADD", "register:40f0:8", ["const:454bec:8", "const:4:8"]]
- 00454bec ["CALL", null, ["callee:0044dca0:8"]]
+ 00456e1c ["INT_ADD", "register:40f0:8", ["const:456e1c:8", "const:4:8"]]
+ 00456e1c ["CALL", null, ["callee:0044dca0:8"]]
- 00454bec bytes a1dbff97
+ 00456e1c bytes a1dbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf9e93db46fd6ee8effea24720e1ce83"></a>

### [`00455098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455098.md) → [`004572c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/004572c8.md) FUN_004572c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009bbcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bbcc4.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044ba70.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00462904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462904.md) [`00462bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462bc4.md)
- 新版 呼出元 1件 [`009bee0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009be/009bee0c.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dca0.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00464b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464b34.md) [`00464df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464df4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.27% / 新版 97.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004574a0",
      "incomplete_value": false,
      "site": "004574a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455270",
      "incomplete_value": false,
      "site": "00455270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00457540",
      "incomplete_value": false,
      "site": "00457540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455310",
      "incomplete_value": false,
      "site": "00455310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "ordinal": 46,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045730c",
      "incomplete_value": false,
      "site": "00457314",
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
            "const:2b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004550dc",
      "incomplete_value": false,
      "site": "004550e4",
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
            "const:616:8"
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
      "0045730c",
      "PARAM",
      [
        "storage",
        "002ad616",
        null,
        "string"
      ]
    ],
    [
      "0045736c",
      "PARAM",
      [
        "storage",
        "002a3f55",
        null,
        "string"
      ]
    ],
    [
      "004574a0",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045730c",
      "PARAM",
      [
        "storage",
        "002ae2b7",
        null,
        "string"
      ]
    ],
    [
      "0045736c",
      "PARAM",
      [
        "storage",
        "002a4c20",
        null,
        "string"
      ]
    ],
    [
      "004574a0",
      "DATA",
      [
        "storage",
        "00c68f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004550e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455098.md#insn-004550e4) · [`00455144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455098.md#insn-00455144) · [`00455374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455098.md#insn-00455374)
- 新版 [`00457314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/004572c8.md#insn-00457314) · [`00457374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/004572c8.md#insn-00457374) · [`004575a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/004572c8.md#insn-004575a4)

~~~diff
- 004550e4 ["INT_ADD", "register:40f0:8", ["const:4550e4:8", "const:4:8"]]
- 004550e4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00457314 ["INT_ADD", "register:40f0:8", ["const:457314:8", "const:4:8"]]
+ 00457314 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004550e4 bytes 6f102094
+ 00457314 bytes 2b162094
- 00455144 ["INT_ADD", "register:40f0:8", ["const:455144:8", "const:4:8"]]
- 00455144 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00457374 ["INT_ADD", "register:40f0:8", ["const:457374:8", "const:4:8"]]
+ 00457374 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00455144 bytes 57102094
+ 00457374 bytes 13162094
- 00455374 ["INT_ADD", "register:40f0:8", ["const:455374:8", "const:4:8"]]
- 00455374 ["CALL", null, ["callee:00452f50:8"]]
+ 004575a4 ["INT_ADD", "register:40f0:8", ["const:4575a4:8", "const:4:8"]]
+ 004575a4 ["CALL", null, ["callee:00452f50:8"]]
- 00455374 bytes 6beeff97
+ 004575a4 bytes 6beeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d1b271c816be521d3bdccb6ead0119b"></a>

### [`00455668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md) → [`00457898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md) FUN_00457898

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) [`00a9baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9baec.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044ba70.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00462e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462e84.md) [`00463300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463300.md)
- 新版 呼出元 2件 [`00a8ea7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8e/00a8ea7c.md) [`00a9ee38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ee38.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dca0.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`004650b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004650b4.md) [`00465530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465530.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.25% / 新版 97.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004579d8",
      "incomplete_value": false,
      "site": "004579d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004557a8",
      "incomplete_value": false,
      "site": "004557a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00457a78",
      "incomplete_value": false,
      "site": "00457a78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455848",
      "incomplete_value": false,
      "site": "00455848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004578d8",
      "incomplete_value": false,
      "site": "004578e0",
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
            "const:2c5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004556a8",
      "incomplete_value": false,
      "site": "004556b0",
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
            "const:624:8"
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
      "004578d8",
      "PARAM",
      [
        "storage",
        "002ad624",
        null,
        "string"
      ]
    ],
    [
      "004579d8",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ],
    [
      "00457a78",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004578d8",
      "PARAM",
      [
        "storage",
        "002ae2c5",
        null,
        "string"
      ]
    ],
    [
      "004579d8",
      "DATA",
      [
        "storage",
        "00c69068",
        null,
        "undefined *"
      ]
    ],
    [
      "00457a78",
      "DATA",
      [
        "storage",
        "00c690e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004556b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md#insn-004556b0) · [`004558ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md#insn-004558ac) · [`004556a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md#insn-004556a0)
- 新版 [`004578e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md#insn-004578e0) · [`00457adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md#insn-00457adc) · [`004578d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md#insn-004578d0)

~~~diff
- 004556b0 ["INT_ADD", "register:40f0:8", ["const:4556b0:8", "const:4:8"]]
- 004556b0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004578e0 ["INT_ADD", "register:40f0:8", ["const:4578e0:8", "const:4:8"]]
+ 004578e0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004556b0 bytes fc0e2094
+ 004578e0 bytes b8142094
- 004558ac ["INT_ADD", "register:40f0:8", ["const:4558ac:8", "const:4:8"]]
- 004558ac ["CALL", null, ["callee:00452f50:8"]]
+ 00457adc ["INT_ADD", "register:40f0:8", ["const:457adc:8", "const:4:8"]]
+ 00457adc ["CALL", null, ["callee:00452f50:8"]]
- 004558ac bytes 1dedff97
+ 00457adc bytes 1dedff97
- 004556a0 ["INT_ADD", "register:40f0:8", ["const:4556a0:8", "const:4:8"]]
- 004556a0 ["CALL", null, ["callee:0044dca0:8"]]
+ 004578d0 ["INT_ADD", "register:40f0:8", ["const:4578d0:8", "const:4:8"]]
+ 004578d0 ["CALL", null, ["callee:0044dca0:8"]]
- 004556a0 bytes f4d8ff97
+ 004578d0 bytes f4d8ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32cad5438b477c605737fe0672cad458"></a>

### [`00455b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md) → [`00457d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md) FUN_00457d7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0088756c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b764.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0045c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c13c.md) [`004635c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004635c8.md)
- 新版 呼出元 1件 [`00889d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889d54.md) · 呼出先 12件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044d994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d994.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`0045e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e36c.md) [`004657f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004657f8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00457e08",
      "incomplete_value": false,
      "site": "00457e10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455bd8",
      "incomplete_value": false,
      "site": "00455be0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00457e2c",
      "incomplete_value": false,
      "site": "00457e2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455bfc",
      "incomplete_value": false,
      "site": "00455bfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00457f10",
      "incomplete_value": false,
      "site": "00457f10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00455ce0",
      "incomplete_value": false,
      "site": "00455ce0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00457dc0",
      "PARAM",
      [
        "storage",
        "002ab2d2",
        null,
        "string"
      ]
    ],
    [
      "00457e10",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00457e2c",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00457dc0",
      "PARAM",
      [
        "storage",
        "002abf52",
        null,
        "string"
      ]
    ],
    [
      "00457e10",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "00457e2c",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00455b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md#insn-00455b98) · [`00455de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md#insn-00455de4) · [`00455b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md#insn-00455b88)
- 新版 [`00457dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md#insn-00457dc8) · [`00458014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md#insn-00458014) · [`00457db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md#insn-00457db8)

~~~diff
- 00455b98 ["INT_ADD", "register:40f0:8", ["const:455b98:8", "const:4:8"]]
- 00455b98 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00457dc8 ["INT_ADD", "register:40f0:8", ["const:457dc8:8", "const:4:8"]]
+ 00457dc8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00455b98 bytes c20d2094
+ 00457dc8 bytes 7e132094
- 00455de4 ["INT_ADD", "register:40f0:8", ["const:455de4:8", "const:4:8"]]
- 00455de4 ["CALL", null, ["callee:00452f50:8"]]
+ 00458014 ["INT_ADD", "register:40f0:8", ["const:458014:8", "const:4:8"]]
+ 00458014 ["CALL", null, ["callee:00452f50:8"]]
- 00455de4 bytes cfebff97
+ 00458014 bytes cfebff97
- 00455b88 ["INT_ADD", "register:40f0:8", ["const:455b88:8", "const:4:8"]]
- 00455b88 ["CALL", null, ["callee:0044d994:8"]]
+ 00457db8 ["INT_ADD", "register:40f0:8", ["const:457db8:8", "const:4:8"]]
+ 00457db8 ["CALL", null, ["callee:0044d994:8"]]
- 00455b88 bytes f7d6ff97
+ 00457db8 bytes f7d6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4e8764bd1edb66b3de1ac427095f308"></a>

### [`004560c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/004560c8.md) → [`004582f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004582f8.md) FUN_004582f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b764.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0045c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c13c.md)
- 新版 呼出元 1件 [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) · 呼出先 13件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044d994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044d994.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e36c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.78% / 新版 94.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00458388",
      "incomplete_value": false,
      "site": "00458390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456158",
      "incomplete_value": false,
      "site": "00456160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004583b0",
      "incomplete_value": false,
      "site": "004583b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456180",
      "incomplete_value": false,
      "site": "00456180",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "004583e8",
      "incomplete_value": true,
      "site": "004583e8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:c0e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004561b8",
      "incomplete_value": true,
      "site": "004561b8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:f8e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00458340",
      "PARAM",
      [
        "storage",
        "002b4b91",
        null,
        "string"
      ]
    ],
    [
      "00458390",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "004583b0",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00458340",
      "PARAM",
      [
        "storage",
        "002b5950",
        null,
        "string"
      ]
    ],
    [
      "00458390",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "004583b0",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00456118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/004560c8.md#insn-00456118) · [`004563a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/004560c8.md#insn-004563a0) · [`00456108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/004560c8.md#insn-00456108)
- 新版 [`00458348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004582f8.md#insn-00458348) · [`004585d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004582f8.md#insn-004585d0) · [`00458338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004582f8.md#insn-00458338)

~~~diff
- 00456118 ["INT_ADD", "register:40f0:8", ["const:456118:8", "const:4:8"]]
- 00456118 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00458348 ["INT_ADD", "register:40f0:8", ["const:458348:8", "const:4:8"]]
+ 00458348 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00456118 bytes 620c2094
+ 00458348 bytes 1e122094
- 004563a0 ["INT_ADD", "register:40f0:8", ["const:4563a0:8", "const:4:8"]]
- 004563a0 ["CALL", null, ["callee:00452f50:8"]]
+ 004585d0 ["INT_ADD", "register:40f0:8", ["const:4585d0:8", "const:4:8"]]
+ 004585d0 ["CALL", null, ["callee:00452f50:8"]]
- 004563a0 bytes 60eaff97
+ 004585d0 bytes 60eaff97
- 00456108 ["INT_ADD", "register:40f0:8", ["const:456108:8", "const:4:8"]]
- 00456108 ["CALL", null, ["callee:0044d994:8"]]
+ 00458338 ["INT_ADD", "register:40f0:8", ["const:458338:8", "const:4:8"]]
+ 00458338 ["CALL", null, ["callee:0044d994:8"]]
- 00456108 bytes 97d5ff97
+ 00458338 bytes 97d5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dfc1f3b1058220bc7cc2ee8c72f2602"></a>

### [`00456694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456694.md) → [`004588c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004588c4.md) FUN_004588c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b854.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00464348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00464/00464348.md) [`0046504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/0046504c.md)
- 新版 呼出元 2件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`008852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008852ac.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da84.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00466578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00466/00466578.md) [`0046727c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00467/0046727c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.25% / 新版 97.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00458a04",
      "incomplete_value": false,
      "site": "00458a04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004567d4",
      "incomplete_value": false,
      "site": "004567d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00458aa4",
      "incomplete_value": false,
      "site": "00458aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456874",
      "incomplete_value": false,
      "site": "00456874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00458904",
      "incomplete_value": false,
      "site": "0045890c",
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
            "const:286:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004566d4",
      "incomplete_value": false,
      "site": "004566dc",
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
            "const:606:8"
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
      "00458904",
      "PARAM",
      [
        "storage",
        "002ac606",
        null,
        "string"
      ]
    ],
    [
      "00458a04",
      "DATA",
      [
        "storage",
        "00c65a48",
        null,
        "undefined *"
      ]
    ],
    [
      "00458aa4",
      "DATA",
      [
        "storage",
        "00c65ac8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00458904",
      "PARAM",
      [
        "storage",
        "002ad286",
        null,
        "string"
      ]
    ],
    [
      "00458a04",
      "DATA",
      [
        "storage",
        "00c69368",
        null,
        "undefined *"
      ]
    ],
    [
      "00458aa4",
      "DATA",
      [
        "storage",
        "00c693e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004566dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456694.md#insn-004566dc) · [`004568d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456694.md#insn-004568d8) · [`004566cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456694.md#insn-004566cc)
- 新版 [`0045890c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004588c4.md#insn-0045890c) · [`00458b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004588c4.md#insn-00458b08) · [`004588fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/004588c4.md#insn-004588fc)

~~~diff
- 004566dc ["INT_ADD", "register:40f0:8", ["const:4566dc:8", "const:4:8"]]
- 004566dc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045890c ["INT_ADD", "register:40f0:8", ["const:45890c:8", "const:4:8"]]
+ 0045890c ["CALL", null, ["callee:00c5cbc0:8"]]
- 004566dc bytes f10a2094
+ 0045890c bytes ad102094
- 004568d8 ["INT_ADD", "register:40f0:8", ["const:4568d8:8", "const:4:8"]]
- 004568d8 ["CALL", null, ["callee:00452f50:8"]]
+ 00458b08 ["INT_ADD", "register:40f0:8", ["const:458b08:8", "const:4:8"]]
+ 00458b08 ["CALL", null, ["callee:00452f50:8"]]
- 004568d8 bytes 12e9ff97
+ 00458b08 bytes 12e9ff97
- 004566cc ["INT_ADD", "register:40f0:8", ["const:4566cc:8", "const:4:8"]]
- 004566cc ["CALL", null, ["callee:0044da84:8"]]
+ 004588fc ["INT_ADD", "register:40f0:8", ["const:4588fc:8", "const:4:8"]]
+ 004588fc ["CALL", null, ["callee:0044da84:8"]]
- 004566cc bytes 62d4ff97
+ 004588fc bytes 62d4ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e9ee4be9b41324f8bd88ddca7ded987"></a>

### [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) → [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) FUN_00458da8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0086ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086ea88.md) [`00887e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md) · 呼出先 11件 [`00465354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465354.md) [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) [`00561424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md) [`00561c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c18.md)
- 新版 呼出元 2件 [`00871278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871278.md) [`0088a5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md) · 呼出先 11件 [`00467584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00467/00467584.md) [`005635b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005635b4.md) [`00563604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563604.md) [`00563654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md) [`00563e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e48.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.13% / 新版 91.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00458e34",
      "incomplete_value": true,
      "site": "00458e34",
      "value": [
        "LOAD",
        "8",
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
                "const:d7e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456c04",
      "incomplete_value": true,
      "site": "00456c04",
      "value": [
        "LOAD",
        "8",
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
                "const:29:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00458f00",
      "incomplete_value": true,
      "site": "00458f00",
      "value": [
        "LOAD",
        "8",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:784:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456cd0",
      "incomplete_value": true,
      "site": "00456cd0",
      "value": [
        "LOAD",
        "8",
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
                "const:b25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00458f04",
      "incomplete_value": true,
      "site": "00458f04",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00456cd4",
      "incomplete_value": true,
      "site": "00456cd4",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00458de4",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ],
    [
      "00458de4",
      "PARAM",
      [
        "storage",
        "00ca7028",
        null,
        "undefined1"
      ]
    ],
    [
      "00458e1c",
      "READ",
      [
        "storage",
        "002b8029",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00458de4",
      "READ",
      [
        "storage",
        "00c9fc58",
        null,
        "pointer"
      ]
    ],
    [
      "00458de4",
      "PARAM",
      [
        "storage",
        "00caad68",
        null,
        "undefined1"
      ]
    ],
    [
      "00458e1c",
      "READ",
      [
        "storage",
        "002b8d7e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00456bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md#insn-00456bbc) · [`00456b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md#insn-00456b94) · [`00456bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md#insn-00456bb4)
- 新版 [`00458dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md#insn-00458dec) · [`00458dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md#insn-00458dc4) · [`00458de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md#insn-00458de4)

~~~diff
- 00456bbc ["INT_ADD", "register:40f0:8", ["const:456bbc:8", "const:4:8"]]
- 00456bbc ["CALL", null, ["callee:005642d4:8"]]
+ 00458dec ["INT_ADD", "register:40f0:8", ["const:458dec:8", "const:4:8"]]
+ 00458dec ["CALL", null, ["callee:005642d4:8"]]
- 00456bbc bytes 3a2d0494
+ 00458dec bytes 3a2d0494
- 00456b94 ["COPY", "register:4000:8", ["const:c9b000:8"]]
+ 00458dc4 ["COPY", "register:4000:8", ["const:c9f000:8"]]
- 00456b94 bytes 204200b0
+ 00458dc4 bytes 204200f0
- 00456bb4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:f38:8"]]
- 00456bb4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00458de4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:c58:8"]]
+ 00458de4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00456bb4 bytes 009c47f9
+ 00458de4 bytes 002c46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6d6ce04c80b027b0eadccac5e7ff4d6"></a>

### [`0045726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md) → [`0045949c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md) FUN_0045949c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 22件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b854.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 22件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da84.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 94.47% / 新版 94.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459680",
      "incomplete_value": false,
      "site": "00459680",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457450",
      "incomplete_value": false,
      "site": "00457450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459684",
      "incomplete_value": false,
      "site": "00459684",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:568:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457454",
      "incomplete_value": false,
      "site": "00457454",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00459770",
      "incomplete_value": true,
      "site": "00459778",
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
      "definition_site": "00457540",
      "incomplete_value": true,
      "site": "00457548",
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
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004594e4",
      "PARAM",
      [
        "storage",
        "002b097e",
        null,
        "string"
      ]
    ],
    [
      "00459680",
      "DATA",
      [
        "storage",
        "00c65bc8",
        null,
        "undefined *"
      ]
    ],
    [
      "00459684",
      "DATA",
      [
        "storage",
        "00c65c48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004594e4",
      "PARAM",
      [
        "storage",
        "002b1635",
        null,
        "string"
      ]
    ],
    [
      "00459680",
      "DATA",
      [
        "storage",
        "00c694e8",
        null,
        "undefined *"
      ]
    ],
    [
      "00459684",
      "DATA",
      [
        "storage",
        "00c69568",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004572bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md#insn-004572bc) · [`0045747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md#insn-0045747c) · [`004572ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/0045726c.md#insn-004572ac)
- 新版 [`004594ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md#insn-004594ec) · [`004596ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md#insn-004596ac) · [`004594dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/0045949c.md#insn-004594dc)

~~~diff
- 004572bc ["INT_ADD", "register:40f0:8", ["const:4572bc:8", "const:4:8"]]
- 004572bc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004594ec ["INT_ADD", "register:40f0:8", ["const:4594ec:8", "const:4:8"]]
+ 004594ec ["CALL", null, ["callee:00c5cbc0:8"]]
- 004572bc bytes f9072094
+ 004594ec bytes b50d2094
- 0045747c ["INT_ADD", "register:40f0:8", ["const:45747c:8", "const:4:8"]]
- 0045747c ["CALL", null, ["callee:00452f50:8"]]
+ 004596ac ["INT_ADD", "register:40f0:8", ["const:4596ac:8", "const:4:8"]]
+ 004596ac ["CALL", null, ["callee:00452f50:8"]]
- 0045747c bytes 29e6ff97
+ 004596ac bytes 29e6ff97
- 004572ac ["INT_ADD", "register:40f0:8", ["const:4572ac:8", "const:4:8"]]
- 004572ac ["CALL", null, ["callee:0044da84:8"]]
+ 004594dc ["INT_ADD", "register:40f0:8", ["const:4594dc:8", "const:4:8"]]
+ 004594dc ["CALL", null, ["callee:0044da84:8"]]
- 004572ac bytes 6ad1ff97
+ 004594dc bytes 6ad1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b9b3cda3d5ff4f2e44d857bd9b569dc"></a>

### [`00457770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md) → [`004599a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md) FUN_004599a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008882b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008882b0.md) · 呼出先 20件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b854.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md)
- 新版 呼出元 2件 [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) [`0088aa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa98.md) · 呼出先 20件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da84.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 93.87% / 新版 93.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459b58",
      "incomplete_value": false,
      "site": "00459b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457928",
      "incomplete_value": false,
      "site": "00457928",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459b5c",
      "incomplete_value": false,
      "site": "00459b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045792c",
      "incomplete_value": false,
      "site": "0045792c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00459c18",
      "incomplete_value": true,
      "site": "00459c20",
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
      "definition_site": "004579e8",
      "incomplete_value": true,
      "site": "004579f0",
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
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004599e8",
      "PARAM",
      [
        "storage",
        "002a7654",
        null,
        "string"
      ]
    ],
    [
      "00459b58",
      "DATA",
      [
        "storage",
        "00c65cc8",
        null,
        "undefined *"
      ]
    ],
    [
      "00459b5c",
      "DATA",
      [
        "storage",
        "00c65d48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004599e8",
      "PARAM",
      [
        "storage",
        "002a831f",
        null,
        "string"
      ]
    ],
    [
      "00459b58",
      "DATA",
      [
        "storage",
        "00c695e8",
        null,
        "undefined *"
      ]
    ],
    [
      "00459b5c",
      "DATA",
      [
        "storage",
        "00c69668",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004577c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md#insn-004577c0) · [`00457954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md#insn-00457954) · [`004577b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457770.md#insn-004577b0)
- 新版 [`004599f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md#insn-004599f0) · [`00459b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md#insn-00459b84) · [`004599e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/004599a0.md#insn-004599e0)

~~~diff
- 004577c0 ["INT_ADD", "register:40f0:8", ["const:4577c0:8", "const:4:8"]]
- 004577c0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004599f0 ["INT_ADD", "register:40f0:8", ["const:4599f0:8", "const:4:8"]]
+ 004599f0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004577c0 bytes b8062094
+ 004599f0 bytes 740c2094
- 00457954 ["INT_ADD", "register:40f0:8", ["const:457954:8", "const:4:8"]]
- 00457954 ["CALL", null, ["callee:00452f50:8"]]
+ 00459b84 ["INT_ADD", "register:40f0:8", ["const:459b84:8", "const:4:8"]]
+ 00459b84 ["CALL", null, ["callee:00452f50:8"]]
- 00457954 bytes f3e4ff97
+ 00459b84 bytes f3e4ff97
- 004577b0 ["INT_ADD", "register:40f0:8", ["const:4577b0:8", "const:4:8"]]
- 004577b0 ["CALL", null, ["callee:0044da84:8"]]
+ 004599e0 ["INT_ADD", "register:40f0:8", ["const:4599e0:8", "const:4:8"]]
+ 004599e0 ["CALL", null, ["callee:0044da84:8"]]
- 004577b0 bytes 29d0ff97
+ 004599e0 bytes 29d0ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2a2fbe75ff8b9830cc362cfe44a932c"></a>

### [`00457be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md) → [`00459e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md) FUN_00459e18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) · 呼出先 25件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b854.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md)
- 新版 呼出元 1件 [`00897904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/00897904.md) · 呼出先 25件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da84.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 11件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459e70",
      "incomplete_value": false,
      "site": "00459e78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457c40",
      "incomplete_value": false,
      "site": "00457c48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00459e84",
      "incomplete_value": false,
      "site": "00459e84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457c54",
      "incomplete_value": false,
      "site": "00457c54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "00459f3c",
      "incomplete_value": true,
      "site": "00459f3c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:779:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00457d0c",
      "incomplete_value": true,
      "site": "00457d0c",
      "value": [
        "LOAD",
        "8",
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
                "const:b1a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00459e78",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00459e84",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "00459f2c",
      "READ",
      [
        "storage",
        "002a8b1a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00459e78",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "00459e84",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "00459f2c",
      "READ",
      [
        "storage",
        "002a9779",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00457dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md#insn-00457dd0) · [`00457e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md#insn-00457e30) · [`00457e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md#insn-00457e64)
- 新版 [`0045a000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md#insn-0045a000) · [`0045a060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md#insn-0045a060) · [`0045a094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00459/00459e18.md#insn-0045a094)

~~~diff
- 00457dd0 ["INT_ADD", "register:40f0:8", ["const:457dd0:8", "const:4:8"]]
- 00457dd0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045a000 ["INT_ADD", "register:40f0:8", ["const:45a000:8", "const:4:8"]]
+ 0045a000 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00457dd0 bytes 34052094
+ 0045a000 bytes f00a2094
- 00457e30 ["INT_ADD", "register:40f0:8", ["const:457e30:8", "const:4:8"]]
- 00457e30 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045a060 ["INT_ADD", "register:40f0:8", ["const:45a060:8", "const:4:8"]]
+ 0045a060 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00457e30 bytes 1c052094
+ 0045a060 bytes d80a2094
- 00457e64 ["INT_ADD", "register:40f0:8", ["const:457e64:8", "const:4:8"]]
- 00457e64 ["CALL", null, ["callee:005642d4:8"]]
+ 0045a094 ["INT_ADD", "register:40f0:8", ["const:45a094:8", "const:4:8"]]
+ 0045a094 ["CALL", null, ["callee:005642d4:8"]]
- 00457e64 bytes 90280494
+ 0045a094 bytes 90280494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-484e626c0c99df80efd7f15da19a3f96"></a>

### [`004585a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/004585a0.md) → [`0045a7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045a7d0.md) FUN_0045a7d0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) · 呼出先 18件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b854.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md)
- 新版 呼出元 1件 [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) · 呼出先 18件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044da84.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045a8a8",
      "incomplete_value": false,
      "site": "0045a8b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00458678",
      "incomplete_value": false,
      "site": "00458680",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045a8cc",
      "incomplete_value": false,
      "site": "0045a8cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045869c",
      "incomplete_value": false,
      "site": "0045869c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045a934",
      "incomplete_value": true,
      "site": "0045a934",
      "value": [
        "LOAD",
        "8",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:779:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00458704",
      "incomplete_value": true,
      "site": "00458704",
      "value": [
        "LOAD",
        "8",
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
                "const:b1a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045a814",
      "PARAM",
      [
        "storage",
        "002b391c",
        null,
        "string"
      ]
    ],
    [
      "0045a8b0",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "0045a8cc",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045a814",
      "PARAM",
      [
        "storage",
        "002b46ba",
        null,
        "string"
      ]
    ],
    [
      "0045a8b0",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "0045a8cc",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004585ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/004585a0.md#insn-004585ec) · [`004587f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/004585a0.md#insn-004587f0) · [`004585dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/004585a0.md#insn-004585dc)
- 新版 [`0045a81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045a7d0.md#insn-0045a81c) · [`0045aa20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045a7d0.md#insn-0045aa20) · [`0045a80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045a7d0.md#insn-0045a80c)

~~~diff
- 004585ec ["INT_ADD", "register:40f0:8", ["const:4585ec:8", "const:4:8"]]
- 004585ec ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0045a81c ["INT_ADD", "register:40f0:8", ["const:45a81c:8", "const:4:8"]]
+ 0045a81c ["CALL", null, ["callee:00c5cbc0:8"]]
- 004585ec bytes 2d032094
+ 0045a81c bytes e9082094
- 004587f0 ["INT_ADD", "register:40f0:8", ["const:4587f0:8", "const:4:8"]]
- 004587f0 ["CALL", null, ["callee:00452f50:8"]]
+ 0045aa20 ["INT_ADD", "register:40f0:8", ["const:45aa20:8", "const:4:8"]]
+ 0045aa20 ["CALL", null, ["callee:00452f50:8"]]
- 004587f0 bytes 4ce1ff97
+ 0045aa20 bytes 4ce1ff97
- 004585dc ["INT_ADD", "register:40f0:8", ["const:4585dc:8", "const:4:8"]]
- 004585dc ["CALL", null, ["callee:0044da84:8"]]
+ 0045a80c ["INT_ADD", "register:40f0:8", ["const:45a80c:8", "const:4:8"]]
+ 0045a80c ["CALL", null, ["callee:0044da84:8"]]
- 004585dc bytes 9eccff97
+ 0045a80c bytes 9eccff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19403b5fd1c17d892d6798d27d0343ee"></a>

### [`00458a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458a3c.md) → [`0045ac6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045ac6c.md) FUN_0045ac6c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00458e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md) · 呼出先 11件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0046707c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/0046707c.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0045b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md) · 呼出先 11件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`004692ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/004692ac.md) [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ae74",
      "incomplete_value": false,
      "site": "0045ae74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00458c44",
      "incomplete_value": false,
      "site": "00458c44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:f48:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045ae04",
      "incomplete_value": true,
      "site": "0045ae0c",
      "value": [
        "LOAD",
        "8",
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00458bd4",
      "incomplete_value": true,
      "site": "00458bdc",
      "value": [
        "LOAD",
        "8",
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
                "const:ef8:8"
              ]
            ]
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
      "0045ad94",
      "READ",
      [
        "storage",
        "002a5338",
        null,
        "undefined4"
      ]
    ],
    [
      "0045ad98",
      "READ",
      [
        "storage",
        "002a533c",
        null,
        "undefined1"
      ]
    ],
    [
      "0045ae04",
      "READ",
      [
        "storage",
        "00c9bef8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045ad94",
      "READ",
      [
        "storage",
        "002a5fe2",
        null,
        "undefined4"
      ]
    ],
    [
      "0045ad98",
      "READ",
      [
        "storage",
        "002a5fe6",
        null,
        "undefined1"
      ]
    ],
    [
      "0045ae04",
      "READ",
      [
        "storage",
        "00c9fc18",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00458bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458a3c.md#insn-00458bdc) · [`00458aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458a3c.md#insn-00458aa0) · [`00458adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458a3c.md#insn-00458adc)
- 新版 [`0045ae0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045ac6c.md#insn-0045ae0c) · [`0045acd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045ac6c.md#insn-0045acd0) · [`0045ad0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045ac6c.md#insn-0045ad0c)

~~~diff
- 00458bdc ["INT_ADD", "register:40f0:8", ["const:458bdc:8", "const:4:8"]]
- 00458bdc ["CALL", null, ["callee:005642d4:8"]]
+ 0045ae0c ["INT_ADD", "register:40f0:8", ["const:45ae0c:8", "const:4:8"]]
+ 0045ae0c ["CALL", null, ["callee:005642d4:8"]]
- 00458bdc bytes 32250494
+ 0045ae0c bytes 32250494
- 00458aa0 ["INT_ADD", "register:40f0:8", ["const:458aa0:8", "const:4:8"]]
- 00458aa0 ["CALL", null, ["callee:00c5cc20:8"]]
+ 0045acd0 ["INT_ADD", "register:40f0:8", ["const:45acd0:8", "const:4:8"]]
+ 0045acd0 ["CALL", null, ["callee:00c5cc20:8"]]
- 00458aa0 bytes 18022094
+ 0045acd0 bytes d4072094
- 00458adc ["COPY", "register:40d0:8", ["const:2a8000:8"]]
+ 0045ad0c ["COPY", "register:40d0:8", ["const:2a9000:8"]]
- 00458adc bytes 9af2ff90
+ 0045ad0c bytes 7af2fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0162093985d390568eaa8ea53f82740a"></a>

### [`00458e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md) → [`0045b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md) FUN_0045b090

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 11件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`0044bbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bbb4.md) [`0044bcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bcc8.md) [`00458a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458a3c.md) [`004672b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/004672b0.md)
- 新版 呼出元 1件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 11件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`0044dde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dde4.md) [`0044def8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044def8.md) [`0045ac6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045a/0045ac6c.md) [`004694e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/004694e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.73% / 新版 97.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045b118",
      "incomplete_value": false,
      "site": "0045b120",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:8e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00458ee8",
      "incomplete_value": false,
      "site": "00458ef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
      "0045b120",
      "DATA",
      [
        "storage",
        "00c65fc8",
        null,
        "undefined *"
      ]
    ],
    [
      "0045b180",
      "READ",
      [
        "storage",
        "00c65fe8",
        null,
        "pointer"
      ]
    ],
    [
      "0045b180",
      "READ",
      [
        "storage",
        "00c65ff0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045b120",
      "DATA",
      [
        "storage",
        "00c698e8",
        null,
        "undefined *"
      ]
    ],
    [
      "0045b180",
      "READ",
      [
        "storage",
        "00c69908",
        null,
        "pointer"
      ]
    ],
    [
      "0045b180",
      "READ",
      [
        "storage",
        "00c69910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00458e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md#insn-00458e88) · [`00458e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md#insn-00458e90) · [`00458ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md#insn-00458ea0)
- 新版 [`0045b0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md#insn-0045b0b8) · [`0045b0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md#insn-0045b0c0) · [`0045b0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md#insn-0045b0d0)

~~~diff
- 00458e88 ["INT_ADD", "register:40f0:8", ["const:458e88:8", "const:4:8"]]
- 00458e88 ["CALL", null, ["callee:0044dde4:8"]]
+ 0045b0b8 ["INT_ADD", "register:40f0:8", ["const:45b0b8:8", "const:4:8"]]
+ 0045b0b8 ["CALL", null, ["callee:0044dde4:8"]]
- 00458e88 bytes 4bcbff97
+ 0045b0b8 bytes 4bcbff97
- 00458e90 ["INT_ADD", "register:40f0:8", ["const:458e90:8", "const:4:8"]]
- 00458e90 ["CALL", null, ["callee:0044def8:8"]]
+ 0045b0c0 ["INT_ADD", "register:40f0:8", ["const:45b0c0:8", "const:4:8"]]
+ 0045b0c0 ["CALL", null, ["callee:0044def8:8"]]
- 00458e90 bytes 8ecbff97
+ 0045b0c0 bytes 8ecbff97
- 00458ea0 ["INT_ADD", "register:40f0:8", ["const:458ea0:8", "const:4:8"]]
- 00458ea0 ["CALL", null, ["callee:00440144:8"]]
+ 0045b0d0 ["INT_ADD", "register:40f0:8", ["const:45b0d0:8", "const:4:8"]]
+ 0045b0d0 ["CALL", null, ["callee:00440144:8"]]
- 00458ea0 bytes 1d94ff97
+ 0045b0d0 bytes 1d94ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bdad727232efa47ef202bd34c5ab7c9"></a>

### [`00459740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459740.md) → [`0045b970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b970.md) FUN_0045b970

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045b978",
      "incomplete_value": false,
      "site": "0045b97c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00459748",
      "incomplete_value": false,
      "site": "0045974c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:a90:8"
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
      "0045b97c",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045b97c",
      "DATA",
      [
        "storage",
        "00c683b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00459744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459740.md#insn-00459744) · [`00459748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459740.md#insn-00459748)
- 新版 [`0045b974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b970.md#insn-0045b974) · [`0045b978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b970.md#insn-0045b978)

~~~diff
- 00459744 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045b974 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 00459744 bytes 494000f0
+ 0045b974 bytes 694000b0
- 00459748 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 00459748 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00459748 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00459748 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045b978 ["COPY", "tmp:0:8", ["const:3b0:8"]]
+ 0045b978 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045b978 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045b978 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00459748 bytes 29412a91
+ 0045b978 bytes 29c10e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71bf64ea2ab948609bd587d4250ed8dd"></a>

### [`00459760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md) → [`0045b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md) FUN_0045b990

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 6件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md) [`005a17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md) [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md) [`005a3a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md) [`00768748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768748.md) [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045b998",
      "incomplete_value": false,
      "site": "0045b99c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00459768",
      "incomplete_value": false,
      "site": "0045976c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:a90:8"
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
      "0045b99c",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045b99c",
      "DATA",
      [
        "storage",
        "00c683b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00459764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md#insn-00459764) · [`00459768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md#insn-00459768) · [`0045978c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md#insn-0045978c)
- 新版 [`0045b994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md#insn-0045b994) · [`0045b998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md#insn-0045b998) · [`0045b9bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md#insn-0045b9bc)

~~~diff
- 00459764 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045b994 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 00459764 bytes 494000f0
+ 0045b994 bytes 694000b0
- 00459768 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 00459768 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00459768 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00459768 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045b998 ["COPY", "tmp:0:8", ["const:3b0:8"]]
+ 0045b998 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045b998 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045b998 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00459768 bytes 29412a91
+ 0045b998 bytes 29c10e91
- 0045978c ["INT_ADD", "register:40f0:8", ["const:45978c:8", "const:4:8"]]
- 0045978c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0045b9bc ["INT_ADD", "register:40f0:8", ["const:45b9bc:8", "const:4:8"]]
+ 0045b9bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0045978c bytes 95fe1f94
+ 0045b9bc bytes 51042094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3dc440a814783557d8a81c05d2e8f3d"></a>

### [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) → [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) FUN_0045ba70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 25件 [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`004672b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/004672b8.md) [`00478684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478684.md) [`004888f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004888f4.md) [`0048d2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d8.md) · 呼出先 8件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md)
- 新版 呼出元 25件 [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`004694e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/004694e8.md) [`0047a8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a8b4.md) [`0048ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048ab24.md) [`0048f508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f508.md) · 呼出先 8件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045baf0",
      "incomplete_value": true,
      "site": "0045baf4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004598c0",
      "incomplete_value": true,
      "site": "004598c4",
      "value": [
        "LOAD",
        "8",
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
      "0045baf0",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "0045baf0",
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
      "0045baf0",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "0045baf0",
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

- 旧版 [`004598c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md#insn-004598c4) · [`0045987c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md#insn-0045987c) · [`004598b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md#insn-004598b4)
- 新版 [`0045baf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md#insn-0045baf4) · [`0045baac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md#insn-0045baac) · [`0045bae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md#insn-0045bae4)

~~~diff
- 004598c4 ["INT_ADD", "register:40f0:8", ["const:4598c4:8", "const:4:8"]]
- 004598c4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 0045baf4 ["INT_ADD", "register:40f0:8", ["const:45baf4:8", "const:4:8"]]
+ 0045baf4 ["CALL", null, ["callee:00c5ced0:8"]]
- 004598c4 bytes 3bff1f94
+ 0045baf4 bytes f7042094
- 0045987c ["INT_ADD", "register:40f0:8", ["const:45987c:8", "const:4:8"]]
- 0045987c ["CALL", null, ["callee:00c5ceb0:8"]]
+ 0045baac ["INT_ADD", "register:40f0:8", ["const:45baac:8", "const:4:8"]]
+ 0045baac ["CALL", null, ["callee:00c5ceb0:8"]]
- 0045987c bytes 45ff1f94
+ 0045baac bytes 01052094
- 004598b4 ["INT_ADD", "register:40f0:8", ["const:4598b4:8", "const:4:8"]]
- 004598b4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 0045bae4 ["INT_ADD", "register:40f0:8", ["const:45bae4:8", "const:4:8"]]
+ 0045bae4 ["CALL", null, ["callee:00c5cec0:8"]]
- 004598b4 bytes 3bff1f94
+ 0045bae4 bytes f7042094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44953c1b77731aed803ce3e8a5d48e99"></a>

### [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) → [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) FUN_0045c314

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 208件 [`0045a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md) [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) [`0045bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md) [`0045c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md) [`0045cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md) · 呼出先 3件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 209件 [`0045c590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md) [`0045d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md) [`0045de74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de74.md) [`0045e658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e658.md) [`0045eea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md) · 呼出先 3件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c334",
      "incomplete_value": true,
      "site": "0045c338",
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
      "definition_site": "0045a104",
      "incomplete_value": true,
      "site": "0045a108",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045c33c",
      "incomplete_value": true,
      "site": "0045c344",
      "value": [
        "LOAD",
        "8",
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
                "const:c90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a10c",
      "incomplete_value": true,
      "site": "0045a114",
      "value": [
        "LOAD",
        "8",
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
                "const:f70:8"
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
      "definition_site": "0045c340",
      "incomplete_value": true,
      "site": "0045c344",
      "value": [
        "LOAD",
        "8",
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
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a110",
      "incomplete_value": true,
      "site": "0045a114",
      "value": [
        "LOAD",
        "8",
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
                "const:f78:8"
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
      "0045c330",
      "READ",
      [
        "storage",
        "00c9bf68",
        null,
        "pointer"
      ]
    ],
    [
      "0045c338",
      "DATA",
      [
        "storage",
        "00c64b28",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "0045c33c",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045c330",
      "READ",
      [
        "storage",
        "00c9fc88",
        null,
        "pointer"
      ]
    ],
    [
      "0045c338",
      "DATA",
      [
        "storage",
        "00c68448",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "0045c33c",
      "READ",
      [
        "storage",
        "00c9fc90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md#insn-0045a114) · [`0045a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md#insn-0045a0f0) · [`0045a0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md#insn-0045a0f4)
- 新版 [`0045c344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md#insn-0045c344) · [`0045c320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md#insn-0045c320) · [`0045c324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md#insn-0045c324)

~~~diff
- 0045a114 ["INT_ADD", "register:40f0:8", ["const:45a114:8", "const:4:8"]]
- 0045a114 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0045c344 ["INT_ADD", "register:40f0:8", ["const:45c344:8", "const:4:8"]]
+ 0045c344 ["CALL", null, ["callee:00c5cb60:8"]]
- 0045a114 bytes 4bfc1f94
+ 0045c344 bytes 07022094
- 0045a0f0 ["INT_ADD", "register:40f0:8", ["const:45a0f0:8", "const:4:8"]]
- 0045a0f0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0045c320 ["INT_ADD", "register:40f0:8", ["const:45c320:8", "const:4:8"]]
+ 0045c320 ["CALL", null, ["callee:00c5cb40:8"]]
- 0045a0f0 bytes 4cfc1f94
+ 0045c320 bytes 08022094
- 0045a0f4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 0045c324 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0045a0f4 bytes 084200b0
+ 0045c324 bytes 084200f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18fc4a96f516b6c69fb6e200d65e5684"></a>

### [`0045a13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a13c.md) → [`0045c36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c36c.md) FUN_0045c36c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c378",
      "incomplete_value": false,
      "site": "0045c384",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a148",
      "incomplete_value": false,
      "site": "0045a154",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "0045c384",
      "DATA",
      [
        "storage",
        "00c64b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c384",
      "DATA",
      [
        "storage",
        "00c68470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a13c.md#insn-0045a144) · [`0045a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a13c.md#insn-0045a148)
- 新版 [`0045c374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c36c.md#insn-0045c374) · [`0045c378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c36c.md#insn-0045c378)

~~~diff
- 0045a144 ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045c374 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045a144 bytes 4a4000d0
+ 0045c374 bytes 6a400090
- 0045a148 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 0045a148 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045a148 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045a148 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045c378 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 0045c378 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c378 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c378 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045a148 bytes 4a412d91
+ 0045c378 bytes 4ac11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c0c7a9449e998bd098b430fc7cd94ed"></a>

### [`0045a180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a180.md) → [`0045c3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c3b0.md) FUN_0045c3b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c3c8",
      "incomplete_value": false,
      "site": "0045c3d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a198",
      "incomplete_value": false,
      "site": "0045a1a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "0045c3d4",
      "DATA",
      [
        "storage",
        "00c64b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c3d4",
      "DATA",
      [
        "storage",
        "00c68470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a180.md#insn-0045a194) · [`0045a198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a180.md#insn-0045a198) · [`0045a1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a180.md#insn-0045a1c8)
- 新版 [`0045c3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c3b0.md#insn-0045c3c4) · [`0045c3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c3b0.md#insn-0045c3c8) · [`0045c3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c3b0.md#insn-0045c3f8)

~~~diff
- 0045a194 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045c3c4 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045a194 bytes 484000d0
+ 0045c3c4 bytes 68400090
- 0045a198 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 0045a198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045a198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045a198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c3c8 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 0045c3c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c3c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c3c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045a198 bytes 08412d91
+ 0045c3c8 bytes 08c11191
- 0045a1c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045a1c8 ["INT_ADD", "register:40f0:8", ["const:45a1c8:8", "const:4:8"]]
- 0045a1c8 ["CALLIND", null, ["register:0:8"]]
+ 0045c3f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c3f8 ["INT_ADD", "register:40f0:8", ["const:45c3f8:8", "const:4:8"]]
+ 0045c3f8 ["CALLIND", null, ["register:0:8"]]
- 0045a1c8 bytes 00013fd6
+ 0045c3f8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d49ff5f30b5f1ff2d440a867eba84329"></a>

### [`0045a1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a1dc.md) → [`0045c40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c40c.md) FUN_0045c40c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c438",
      "incomplete_value": false,
      "site": "0045c438",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a208",
      "incomplete_value": false,
      "site": "0045a208",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "0045c438",
      "DATA",
      [
        "storage",
        "00c64b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c438",
      "DATA",
      [
        "storage",
        "00c68470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a1dc.md#insn-0045a1f0) · [`0045a1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a1dc.md#insn-0045a1fc) · [`0045a200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a1dc.md#insn-0045a200)
- 新版 [`0045c420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c40c.md#insn-0045c420) · [`0045c42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c40c.md#insn-0045c42c) · [`0045c430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c40c.md#insn-0045c430)

~~~diff
- 0045a1f0 ["INT_ADD", "register:40f0:8", ["const:45a1f0:8", "const:4:8"]]
- 0045a1f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045c420 ["INT_ADD", "register:40f0:8", ["const:45c420:8", "const:4:8"]]
+ 0045c420 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045a1f0 bytes f4fb1f94
+ 0045c420 bytes b0012094
- 0045a1fc ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045c42c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045a1fc bytes 484000d0
+ 0045c42c bytes 68400090
- 0045a200 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 0045a200 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045a200 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045a200 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c430 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 0045c430 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c430 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c430 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045a200 bytes 08412d91
+ 0045c430 bytes 08c11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-696e0a58058d3908d915e2049b73d161"></a>

### [`0045a264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a264.md) → [`0045c494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c494.md) FUN_0045c494

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c4b0",
      "incomplete_value": false,
      "site": "0045c4b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a280",
      "incomplete_value": false,
      "site": "0045a280",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "0045c4b0",
      "DATA",
      [
        "storage",
        "00c64b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c4b0",
      "DATA",
      [
        "storage",
        "00c68470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a264.md#insn-0045a278) · [`0045a27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a264.md#insn-0045a27c) · [`0045a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a264.md#insn-0045a2a0)
- 新版 [`0045c4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c494.md#insn-0045c4a8) · [`0045c4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c494.md#insn-0045c4ac) · [`0045c4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c494.md#insn-0045c4d0)

~~~diff
- 0045a278 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045c4a8 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045a278 bytes 494000d0
+ 0045c4a8 bytes 69400090
- 0045a27c ["COPY", "tmp:0:8", ["const:b50:8"]]
- 0045a27c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045a27c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045a27c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045c4ac ["COPY", "tmp:0:8", ["const:470:8"]]
+ 0045c4ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c4ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c4ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045a27c bytes 29412d91
+ 0045c4ac bytes 29c11191
- 0045a2a0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045a2a0 ["INT_ADD", "register:40f0:8", ["const:45a2a0:8", "const:4:8"]]
- 0045a2a0 ["CALLIND", null, ["register:0:8"]]
+ 0045c4d0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045c4d0 ["INT_ADD", "register:40f0:8", ["const:45c4d0:8", "const:4:8"]]
+ 0045c4d0 ["CALLIND", null, ["register:0:8"]]
- 0045a2a0 bytes 20013fd6
+ 0045c4d0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d5cabd62fa59976c02d1d1585e5cf0c"></a>

### [`0045a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md) → [`0045c590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md) FUN_0045c590

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.45% / 新版 93.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 4件, `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c6b4",
      "incomplete_value": true,
      "site": "0045c6b4",
      "value": [
        "LOAD",
        "8",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:c5f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a484",
      "incomplete_value": true,
      "site": "0045a484",
      "value": [
        "LOAD",
        "8",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e7f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0045c714",
      "incomplete_value": true,
      "site": "0045c714",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a4e4",
      "incomplete_value": true,
      "site": "0045a4e4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045c704",
      "incomplete_value": true,
      "site": "0045c714",
      "value": [
        "LOAD",
        "8",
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
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:b18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045a4d4",
      "incomplete_value": true,
      "site": "0045a4e4",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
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
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045c6a4",
      "READ",
      [
        "storage",
        "002b5e7f",
        null,
        "string"
      ]
    ],
    [
      "0045c6f8",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0045c704",
      "READ",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0045c6a4",
      "READ",
      [
        "storage",
        "002b6c5f",
        null,
        "string"
      ]
    ],
    [
      "0045c6f8",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "0045c704",
      "READ",
      [
        "storage",
        "00ca9b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md#insn-0045a4e4) · [`0045a524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md#insn-0045a524) · [`0045a5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md#insn-0045a5ac)
- 新版 [`0045c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md#insn-0045c714) · [`0045c754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md#insn-0045c754) · [`0045c7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md#insn-0045c7dc)

~~~diff
- 0045a4e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045a4e4 ["INT_ADD", "register:40f0:8", ["const:45a4e4:8", "const:4:8"]]
- 0045a4e4 ["CALLIND", null, ["register:0:8"]]
+ 0045c714 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c714 ["INT_ADD", "register:40f0:8", ["const:45c714:8", "const:4:8"]]
+ 0045c714 ["CALLIND", null, ["register:0:8"]]
- 0045a4e4 bytes 00013fd6
+ 0045c714 bytes 00013fd6
- 0045a524 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045a524 ["INT_ADD", "register:40f0:8", ["const:45a524:8", "const:4:8"]]
- 0045a524 ["CALLIND", null, ["register:0:8"]]
+ 0045c754 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c754 ["INT_ADD", "register:40f0:8", ["const:45c754:8", "const:4:8"]]
+ 0045c754 ["CALLIND", null, ["register:0:8"]]
- 0045a524 bytes 00013fd6
+ 0045c754 bytes 00013fd6
- 0045a5ac ["COPY", "register:0:8", ["register:4040:8"]]
- 0045a5ac ["INT_ADD", "register:40f0:8", ["const:45a5ac:8", "const:4:8"]]
- 0045a5ac ["CALLIND", null, ["register:0:8"]]
+ 0045c7dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c7dc ["INT_ADD", "register:40f0:8", ["const:45c7dc:8", "const:4:8"]]
+ 0045c7dc ["CALLIND", null, ["register:0:8"]]
- 0045a5ac bytes 00013fd6
+ 0045c7dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9e4bf2676f9c25823e1d63cabfc3190"></a>

### [`0045a8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a8d0.md) → [`0045cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb00.md) FUN_0045cb00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045cb18",
      "incomplete_value": true,
      "site": "0045cb1c",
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
      "definition_site": "0045a8e8",
      "incomplete_value": true,
      "site": "0045a8ec",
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
      "0045cb14",
      "READ",
      [
        "storage",
        "00c9bf30",
        null,
        "pointer"
      ]
    ],
    [
      "0045cb1c",
      "DATA",
      [
        "storage",
        "00c64bd0",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "0045cb14",
      "READ",
      [
        "storage",
        "00c9fc50",
        null,
        "pointer"
      ]
    ],
    [
      "0045cb1c",
      "DATA",
      [
        "storage",
        "00c684f0",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a8d0.md#insn-0045a8dc) · [`0045a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a8d0.md#insn-0045a8e4) · [`0045a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a8d0.md#insn-0045a8f0)
- 新版 [`0045cb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb00.md#insn-0045cb0c) · [`0045cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb00.md#insn-0045cb14) · [`0045cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb00.md#insn-0045cb20)

~~~diff
- 0045a8dc ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 0045cb0c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0045a8dc bytes 084200b0
+ 0045cb0c bytes 084200f0
- 0045a8e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f30:8"]]
- 0045a8e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0045cb14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c50:8"]]
+ 0045cb14 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0045a8e4 bytes 089947f9
+ 0045cb14 bytes 082946f9
- 0045a8f0 ["INT_ADD", "register:40f0:8", ["const:45a8f0:8", "const:4:8"]]
- 0045a8f0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0045cb20 ["INT_ADD", "register:40f0:8", ["const:45cb20:8", "const:4:8"]]
+ 0045cb20 ["CALL", null, ["callee:00c5caf0:8"]]
- 0045a8f0 bytes 38fa1f94
+ 0045cb20 bytes f4ff1f94
~~~


<a id="compare-ac231d2a36c69a5c736d99fcccbdc7f6"></a>

### [`0045a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a910.md) → [`0045cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb40.md) FUN_0045cb40

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0045a904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a904.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`0045cb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb34.md) · 呼出先 12件 [`0045cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc68.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.52% / 新版 94.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045cbe4",
      "incomplete_value": true,
      "site": "0045cbe8",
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
      "definition_site": "0045a9b4",
      "incomplete_value": true,
      "site": "0045a9b8",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045cbc0",
      "incomplete_value": true,
      "site": "0045cbc8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0045a990",
      "incomplete_value": true,
      "site": "0045a998",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045cbbc",
      "incomplete_value": false,
      "site": "0045cbc8",
      "value": [
        "leaf",
        "const:45cc68:8"
      ]
    },
    "old": {
      "definition_site": "0045a98c",
      "incomplete_value": false,
      "site": "0045a998",
      "value": [
        "leaf",
        "const:45aa38:8"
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
      "0045cbbc",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "0045cbc0",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "0045cbc0",
      "PARAM",
      [
        "storage",
        "00c93fe0",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0045cbbc",
      "PARAM",
      [
        "storage",
        "0045cc68",
        null,
        null
      ]
    ],
    [
      "0045cbc0",
      "READ",
      [
        "storage",
        "00c9fca8",
        null,
        "pointer"
      ]
    ],
    [
      "0045cbc0",
      "PARAM",
      [
        "storage",
        "00c97d00",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045a998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a910.md#insn-0045a998) · [`0045a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a910.md#insn-0045a950) · [`0045a968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a910.md#insn-0045a968)
- 新版 [`0045cbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb40.md#insn-0045cbc8) · [`0045cb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb40.md#insn-0045cb80) · [`0045cb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cb40.md#insn-0045cb98)

~~~diff
- 0045a998 ["INT_ADD", "register:40f0:8", ["const:45a998:8", "const:4:8"]]
- 0045a998 ["CALL", null, ["callee:00c5cf80:8"]]
+ 0045cbc8 ["INT_ADD", "register:40f0:8", ["const:45cbc8:8", "const:4:8"]]
+ 0045cbc8 ["CALL", null, ["callee:00c5cf80:8"]]
- 0045a998 bytes 32fb1f94
+ 0045cbc8 bytes ee002094
- 0045a950 ["INT_ADD", "register:40f0:8", ["const:45a950:8", "const:4:8"]]
- 0045a950 ["CALL", null, ["callee:00c5cf40:8"]]
+ 0045cb80 ["INT_ADD", "register:40f0:8", ["const:45cb80:8", "const:4:8"]]
+ 0045cb80 ["CALL", null, ["callee:00c5cf40:8"]]
- 0045a950 bytes 34fb1f94
+ 0045cb80 bytes f0002094
- 0045a968 ["INT_ADD", "register:40f0:8", ["const:45a968:8", "const:4:8"]]
- 0045a968 ["CALL", null, ["callee:00c5cf60:8"]]
+ 0045cb98 ["INT_ADD", "register:40f0:8", ["const:45cb98:8", "const:4:8"]]
+ 0045cb98 ["CALL", null, ["callee:00c5cf60:8"]]
- 0045a968 bytes 36fb1f94
+ 0045cb98 bytes f2002094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ebfdab64ab4b9912cbea45f8677d746"></a>

### [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) → [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) FUN_0045cc74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 20件 [`00453d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453d4c.md) [`0045f3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f3ac.md) [`0045fe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fe4c.md) [`005386b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/005386b0.md) [`00538960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538960.md) · 呼出先 5件 [`00bfa94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa94c.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59640.md) [`00c59650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59650.md)
- 新版 呼出元 20件 [`00455f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/00455f7c.md) [`004615dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004615dc.md) [`0046207c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/0046207c.md) [`0053a8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053a/0053a8e0.md) [`0053ab90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053a/0053ab90.md) · 呼出先 5件 [`00bfe288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfe288.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf60.md) [`00c5cf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045ccb0",
      "incomplete_value": true,
      "site": "0045ccb8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0045aa80",
      "incomplete_value": true,
      "site": "0045aa88",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045ccb4",
      "incomplete_value": true,
      "site": "0045ccb8",
      "value": [
        "LOAD",
        "8",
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
                "const:cb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045aa84",
      "incomplete_value": true,
      "site": "0045aa88",
      "value": [
        "LOAD",
        "8",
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
                "const:f98:8"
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
      "0045ccb0",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "0045ccb0",
      "PARAM",
      [
        "storage",
        "00c93fe0",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0045ccb4",
      "READ",
      [
        "storage",
        "00c9bf98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045ccb0",
      "READ",
      [
        "storage",
        "00c9fca8",
        null,
        "pointer"
      ]
    ],
    [
      "0045ccb0",
      "PARAM",
      [
        "storage",
        "00c97d00",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0045ccb4",
      "READ",
      [
        "storage",
        "00c9fcb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045aa88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md#insn-0045aa88) · [`0045aa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md#insn-0045aa58) · [`0045aa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md#insn-0045aa60)
- 新版 [`0045ccb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md#insn-0045ccb8) · [`0045cc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md#insn-0045cc88) · [`0045cc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md#insn-0045cc90)

~~~diff
- 0045aa88 ["INT_ADD", "register:40f0:8", ["const:45aa88:8", "const:4:8"]]
- 0045aa88 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0045ccb8 ["INT_ADD", "register:40f0:8", ["const:45ccb8:8", "const:4:8"]]
+ 0045ccb8 ["CALL", null, ["callee:00c5cb60:8"]]
- 0045aa88 bytes eef91f94
+ 0045ccb8 bytes aaff1f94
- 0045aa58 ["INT_ADD", "register:40f0:8", ["const:45aa58:8", "const:4:8"]]
- 0045aa58 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0045cc88 ["INT_ADD", "register:40f0:8", ["const:45cc88:8", "const:4:8"]]
+ 0045cc88 ["CALL", null, ["callee:00c5cb40:8"]]
- 0045aa58 bytes f2f91f94
+ 0045cc88 bytes aeff1f94
- 0045aa60 ["INT_ADD", "register:40f0:8", ["const:45aa60:8", "const:4:8"]]
- 0045aa60 ["CALL", null, ["callee:00c5cf60:8"]]
+ 0045cc90 ["INT_ADD", "register:40f0:8", ["const:45cc90:8", "const:4:8"]]
+ 0045cc90 ["CALL", null, ["callee:00c5cf60:8"]]
- 0045aa60 bytes f8fa1f94
+ 0045cc90 bytes b4002094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efe996d88810f218800de0577a71eace"></a>

### [`0045aaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aaa4.md) → [`0045ccd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccd4.md) FUN_0045ccd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0045cce8",
      "incomplete_value": false,
      "site": "0045ccec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045aab8",
      "incomplete_value": false,
      "site": "0045aabc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:c30:8"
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
      "0045ccec",
      "DATA",
      [
        "storage",
        "00c64c30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ccec",
      "DATA",
      [
        "storage",
        "00c68550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045aab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aaa4.md#insn-0045aab0) · [`0045aab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aaa4.md#insn-0045aab4) · [`0045aab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aaa4.md#insn-0045aab8)
- 新版 [`0045cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccd4.md#insn-0045cce0) · [`0045cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccd4.md#insn-0045cce4) · [`0045cce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccd4.md#insn-0045cce8)

~~~diff
- 0045aab0 ["INT_ADD", "register:40f0:8", ["const:45aab0:8", "const:4:8"]]
- 0045aab0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045cce0 ["INT_ADD", "register:40f0:8", ["const:45cce0:8", "const:4:8"]]
+ 0045cce0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045aab0 bytes c4f91f94
+ 0045cce0 bytes 80ff1f94
- 0045aab4 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045cce4 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045aab4 bytes 484000d0
+ 0045cce4 bytes 68400090
- 0045aab8 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0045aab8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045aab8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045aab8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045cce8 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0045cce8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cce8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cce8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045aab8 bytes 08c13091
+ 0045cce8 bytes 08411591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-defa7c85fa1c2e56cc971dada18312b1"></a>

### [`0045aac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aac8.md) → [`0045ccf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccf8.md) FUN_0045ccf8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0045ccfc",
      "incomplete_value": false,
      "site": "0045cd00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045aacc",
      "incomplete_value": false,
      "site": "0045aad0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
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
      "0045cd00",
      "DATA",
      [
        "storage",
        "00c64c30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045cd00",
      "DATA",
      [
        "storage",
        "00c68550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045aac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aac8.md#insn-0045aac8) · [`0045aacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aac8.md#insn-0045aacc)
- 新版 [`0045ccf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccf8.md#insn-0045ccf8) · [`0045ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045ccf8.md#insn-0045ccfc)

~~~diff
- 0045aac8 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045ccf8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045aac8 bytes 484000d0
+ 0045ccf8 bytes 68400090
- 0045aacc ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0045aacc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045aacc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045aacc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ccfc ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0045ccfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ccfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ccfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045aacc bytes 08c13091
+ 0045ccfc bytes 08411591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1f9f00e1d81f9a83b9a80c130e0f7e2"></a>

### [`0045aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md) → [`0045cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd10.md) FUN_0045cd10

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 91.72% / 新版 91.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

アドレスに依存する影響 `call_argument_candidate` 3件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0045ce3c",
      "incomplete_value": true,
      "site": "0045ce3c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ac0c",
      "incomplete_value": true,
      "site": "0045ac0c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045ce30",
      "incomplete_value": true,
      "site": "0045ce3c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:b18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ac00",
      "incomplete_value": true,
      "site": "0045ac0c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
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
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0045ceac",
      "incomplete_value": true,
      "site": "0045ceac",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ac7c",
      "incomplete_value": true,
      "site": "0045ac7c",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045ce20",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0045ce30",
      "READ",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "0045ce4c",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "0045ce20",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "0045ce30",
      "READ",
      [
        "storage",
        "00ca9b18",
        null,
        "undefined8"
      ]
    ],
    [
      "0045ce4c",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ac0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md#insn-0045ac0c) · [`0045ac7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md#insn-0045ac7c) · [`0045ace8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md#insn-0045ace8)
- 新版 [`0045ce3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd10.md#insn-0045ce3c) · [`0045ceac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd10.md#insn-0045ceac) · [`0045cf18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd10.md#insn-0045cf18)

~~~diff
- 0045ac0c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ac0c ["INT_ADD", "register:40f0:8", ["const:45ac0c:8", "const:4:8"]]
- 0045ac0c ["CALLIND", null, ["register:0:8"]]
+ 0045ce3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ce3c ["INT_ADD", "register:40f0:8", ["const:45ce3c:8", "const:4:8"]]
+ 0045ce3c ["CALLIND", null, ["register:0:8"]]
- 0045ac0c bytes 00013fd6
+ 0045ce3c bytes 00013fd6
- 0045ac7c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ac7c ["INT_ADD", "register:40f0:8", ["const:45ac7c:8", "const:4:8"]]
- 0045ac7c ["CALLIND", null, ["register:0:8"]]
+ 0045ceac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ceac ["INT_ADD", "register:40f0:8", ["const:45ceac:8", "const:4:8"]]
+ 0045ceac ["CALLIND", null, ["register:0:8"]]
- 0045ac7c bytes 00013fd6
+ 0045ceac bytes 00013fd6
- 0045ace8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ace8 ["INT_ADD", "register:40f0:8", ["const:45ace8:8", "const:4:8"]]
- 0045ace8 ["CALLIND", null, ["register:0:8"]]
+ 0045cf18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cf18 ["INT_ADD", "register:40f0:8", ["const:45cf18:8", "const:4:8"]]
+ 0045cf18 ["CALLIND", null, ["register:0:8"]]
- 0045ace8 bytes 00013fd6
+ 0045cf18 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0e865cdff21bb7f015037c77c1446dd"></a>

### [`0045adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md) → [`0045d02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d02c.md) FUN_0045d02c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045436c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/0045436c.md)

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
      "definition_site": "0045d034",
      "incomplete_value": false,
      "site": "0045d034",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae04",
      "incomplete_value": false,
      "site": "0045ae04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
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
      "0045d034",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d034",
      "DATA",
      [
        "storage",
        "00c685d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md#insn-0045adfc) · [`0045ae00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md#insn-0045ae00)
- 新版 [`0045d02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d02c.md#insn-0045d02c) · [`0045d030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d02c.md#insn-0045d030)

~~~diff
- 0045adfc ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045d02c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045adfc bytes 484000d0
+ 0045d02c bytes 484000f0
- 0045ae00 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0045ae00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045d030 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0045d030 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d030 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d030 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ae00 bytes 08c13291
+ 0045d030 bytes 08411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (21)

[一覧の目次](README.md)

<a id="compare-bba977e6f5ee052bad7a4a9a1e002843"></a>

### [`005a0358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0358.md) → [`005a2588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2588.md) _INIT_43

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.44% / 新版 86.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a25c4",
      "incomplete_value": true,
      "site": "005a25e0",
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
      "definition_site": "005a0394",
      "incomplete_value": true,
      "site": "005a03b0",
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
      "definition_site": "005a25e8",
      "incomplete_value": true,
      "site": "005a2604",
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
      "definition_site": "005a03b8",
      "incomplete_value": true,
      "site": "005a03d4",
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
      "definition_site": "005a2628",
      "incomplete_value": true,
      "site": "005a2640",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:bb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a03f8",
      "incomplete_value": true,
      "site": "005a0410",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a25c4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a25e8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a2608",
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
      "005a25c4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a25e8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a2608",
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

- 旧版 [`005a058c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0358.md#insn-005a058c) · [`005a0380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0358.md#insn-005a0380) · [`005a0384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0358.md#insn-005a0384)
- 新版 [`005a27bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2588.md#insn-005a27bc) · [`005a25b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2588.md#insn-005a25b0) · [`005a25b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2588.md#insn-005a25b4)

~~~diff
- 005a058c ["INT_ADD", "register:40f0:8", ["const:5a058c:8", "const:4:8"]]
- 005a058c ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a27bc ["INT_ADD", "register:40f0:8", ["const:5a27bc:8", "const:4:8"]]
+ 005a27bc ["CALL", null, ["callee:00c5ca80:8"]]
- 005a058c bytes f5e21a94
+ 005a27bc bytes b1e81a94
- 005a0380 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a25b0 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a0380 bytes 333800f0
+ 005a25b0 bytes 533800b0
- 005a0384 ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 005a0384 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a0384 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a0384 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a25b4 ["COPY", "tmp:0:8", ["const:710:8"]]
+ 005a25b4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a25b4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a25b4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a0384 bytes 73422791
+ 005a25b4 bytes 73421c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96ca611ca23afa69348847b3ad715f69"></a>

### [`005a06e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a06e8.md) → [`005a2918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2918.md) FUN_005a2918

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.59% / 新版 93.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2964",
      "incomplete_value": true,
      "site": "005a2964",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005a0734",
      "incomplete_value": true,
      "site": "005a0734",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2a84",
      "incomplete_value": true,
      "site": "005a2a84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0854",
      "incomplete_value": true,
      "site": "005a0854",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:23b:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2ad8",
      "incomplete_value": false,
      "site": "005a2ae4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a08a8",
      "incomplete_value": false,
      "site": "005a08b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "005a2948",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a2a74",
      "READ",
      [
        "storage",
        "002b623b",
        null,
        "string"
      ]
    ],
    [
      "005a2ae4",
      "DATA",
      [
        "storage",
        "00c6f780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2948",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a2a74",
      "READ",
      [
        "storage",
        "002b701b",
        null,
        "string"
      ]
    ],
    [
      "005a2ae4",
      "DATA",
      [
        "storage",
        "00c730a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a070c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a06e8.md#insn-005a070c) · [`005a0744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a06e8.md#insn-005a0744) · [`005a0760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a06e8.md#insn-005a0760)
- 新版 [`005a293c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2918.md#insn-005a293c) · [`005a2974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2918.md#insn-005a2974) · [`005a2990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2918.md#insn-005a2990)

~~~diff
- 005a070c ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a070c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a070c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a070c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a293c ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a293c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a293c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a293c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a070c bytes 4a550691
+ 005a293c bytes 4ad53d91
- 005a0744 ["INT_ADD", "register:40f0:8", ["const:5a0744:8", "const:4:8"]]
- 005a0744 ["CALL", null, ["callee:0044362c:8"]]
+ 005a2974 ["INT_ADD", "register:40f0:8", ["const:5a2974:8", "const:4:8"]]
+ 005a2974 ["CALL", null, ["callee:0044362c:8"]]
- 005a0744 bytes 2e83fa97
+ 005a2974 bytes 2e83fa97
- 005a0760 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a0760 ["INT_ADD", "register:40f0:8", ["const:5a0760:8", "const:4:8"]]
- 005a0760 ["CALLIND", null, ["register:0:8"]]
+ 005a2990 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a2990 ["INT_ADD", "register:40f0:8", ["const:5a2990:8", "const:4:8"]]
+ 005a2990 ["CALLIND", null, ["register:0:8"]]
- 005a0760 bytes 00013fd6
+ 005a2990 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c072b7a13f2ad44919438e8ad5264a07"></a>

### [`005a09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md) → [`005a2c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md) FUN_005a2c08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2c24",
      "incomplete_value": false,
      "site": "005a2c28",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a09f4",
      "incomplete_value": false,
      "site": "005a09f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "005a2c28",
      "DATA",
      [
        "storage",
        "00c6f6c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2c28",
      "DATA",
      [
        "storage",
        "00c72fe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a09ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md#insn-005a09ec) · [`005a09f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md#insn-005a09f0) · [`005a09f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md#insn-005a09f4)
- 新版 [`005a2c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md#insn-005a2c1c) · [`005a2c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md#insn-005a2c20) · [`005a2c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md#insn-005a2c24)

~~~diff
- 005a09ec ["INT_ADD", "register:40f0:8", ["const:5a09ec:8", "const:4:8"]]
- 005a09ec ["CALL", null, ["callee:0059dea8:8"]]
+ 005a2c1c ["INT_ADD", "register:40f0:8", ["const:5a2c1c:8", "const:4:8"]]
+ 005a2c1c ["CALL", null, ["callee:0059dea8:8"]]
- 005a09ec bytes a3ecff97
+ 005a2c1c bytes a3ecff97
- 005a09f0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a2c20 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a09f0 bytes 683600f0
+ 005a2c20 bytes 88360090
- 005a09f4 ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 005a09f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a09f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a09f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2c24 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 005a2c24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2c24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2c24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a09f4 bytes 08211b91
+ 005a2c24 bytes 08a13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9e42cd092ea41991112aeb8264f245a"></a>

### [`005a0a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0a74.md) → [`005a2ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ca4.md) FUN_005a2ca4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.18% / 新版 82.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2cdc",
      "incomplete_value": false,
      "site": "005a2ce4",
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
      "definition_site": "005a0aac",
      "incomplete_value": false,
      "site": "005a0ab4",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2d04",
      "incomplete_value": false,
      "site": "005a2d04",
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
      "definition_site": "005a0ad4",
      "incomplete_value": false,
      "site": "005a0ad4",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2d38",
      "incomplete_value": true,
      "site": "005a2d38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:69c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0b08",
      "incomplete_value": true,
      "site": "005a0b08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8fe:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a2ce4",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "005a2d04",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "005a2d20",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a2ce4",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "005a2d04",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "005a2d20",
      "READ",
      [
        "storage",
        "002b469c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0a74.md#insn-005a0ba8) · [`005a0aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0a74.md#insn-005a0aa4) · [`005a0aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0a74.md#insn-005a0aa8)
- 新版 [`005a2dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ca4.md#insn-005a2dd8) · [`005a2cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ca4.md#insn-005a2cd4) · [`005a2cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ca4.md#insn-005a2cd8)

~~~diff
- 005a0ba8 ["INT_ADD", "register:40f0:8", ["const:5a0ba8:8", "const:4:8"]]
- 005a0ba8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 005a2dd8 ["INT_ADD", "register:40f0:8", ["const:5a2dd8:8", "const:4:8"]]
+ 005a2dd8 ["CALL", null, ["callee:00c5cd00:8"]]
- 005a0ba8 bytes 0ee21a94
+ 005a2dd8 bytes cae71a94
- 005a0aa4 ["INT_ADD", "register:40f0:8", ["const:5a0aa4:8", "const:4:8"]]
- 005a0aa4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a2cd4 ["INT_ADD", "register:40f0:8", ["const:5a2cd4:8", "const:4:8"]]
+ 005a2cd4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a0aa4 bytes c7e11a94
+ 005a2cd4 bytes 83e71a94
- 005a0aa8 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 005a2cd8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 005a0aa8 bytes 28360090
+ 005a2cd8 bytes 283600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d90429d5d7d4e18d28ae436edfafa34"></a>

### [`005a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0c7c.md) → [`005a2eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2eac.md) FUN_005a2eac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2ec8",
      "incomplete_value": false,
      "site": "005a2ed0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0c98",
      "incomplete_value": false,
      "site": "005a0ca0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:7d0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2ee0",
      "incomplete_value": false,
      "site": "005a2ee0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0cb0",
      "incomplete_value": false,
      "site": "005a0cb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:720:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a2ed0",
      "DATA",
      [
        "storage",
        "00c6f7d0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2ee0",
      "DATA",
      [
        "storage",
        "00c6f720",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a2ed0",
      "DATA",
      [
        "storage",
        "00c730f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2ee0",
      "DATA",
      [
        "storage",
        "00c73040",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0c7c.md#insn-005a0c90) · [`005a0c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0c7c.md#insn-005a0c94) · [`005a0c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0c7c.md#insn-005a0c98)
- 新版 [`005a2ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2eac.md#insn-005a2ec0) · [`005a2ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2eac.md#insn-005a2ec4) · [`005a2ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2eac.md#insn-005a2ec8)

~~~diff
- 005a0c90 ["INT_ADD", "register:40f0:8", ["const:5a0c90:8", "const:4:8"]]
- 005a0c90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a2ec0 ["INT_ADD", "register:40f0:8", ["const:5a2ec0:8", "const:4:8"]]
+ 005a2ec0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a0c90 bytes 4ce11a94
+ 005a2ec0 bytes 08e71a94
- 005a0c94 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a2ec4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a0c94 bytes 683600f0
+ 005a2ec4 bytes 883600b0
- 005a0c98 ["COPY", "tmp:0:8", ["const:7d0:8"]]
- 005a0c98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0c98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0c98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2ec8 ["COPY", "tmp:0:8", ["const:f0:8"]]
+ 005a2ec8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2ec8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2ec8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0c98 bytes 08411f91
+ 005a2ec8 bytes 08c10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd982ee3fe421cf25e050bc759f03327"></a>

### [`005a0cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0cc4.md) → [`005a2ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ef4.md) FUN_005a2ef4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2f20",
      "incomplete_value": false,
      "site": "005a2f24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a0cf0",
      "incomplete_value": false,
      "site": "005a0cf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005a2f24",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2f24",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0cc4.md#insn-005a0ce0) · [`005a0ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0cc4.md#insn-005a0ce4) · [`005a0ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0cc4.md#insn-005a0ce8)
- 新版 [`005a2f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ef4.md#insn-005a2f10) · [`005a2f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ef4.md#insn-005a2f14) · [`005a2f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ef4.md#insn-005a2f18)

~~~diff
- 005a0ce0 ["INT_ADD", "register:40f0:8", ["const:5a0ce0:8", "const:4:8"]]
- 005a0ce0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a2f10 ["INT_ADD", "register:40f0:8", ["const:5a2f10:8", "const:4:8"]]
+ 005a2f10 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a0ce0 bytes 40e11a94
+ 005a2f10 bytes fce61a94
- 005a0ce4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a2f14 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a0ce4 bytes 683600d0
+ 005a2f14 bytes 88360090
- 005a0ce8 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a0ce8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0ce8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0ce8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2f18 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a2f18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2f18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2f18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0ce8 bytes 08013591
+ 005a2f18 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d32942f82ea26e1c5b60086ac968af8"></a>

### [`005a0d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d28.md) → [`005a2f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2f58.md) FUN_005a2f58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a2f84",
      "incomplete_value": false,
      "site": "005a2f88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a0d54",
      "incomplete_value": false,
      "site": "005a0d58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005a2f88",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2f88",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d28.md#insn-005a0d44) · [`005a0d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d28.md#insn-005a0d48) · [`005a0d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d28.md#insn-005a0d4c)
- 新版 [`005a2f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2f58.md#insn-005a2f74) · [`005a2f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2f58.md#insn-005a2f78) · [`005a2f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2f58.md#insn-005a2f7c)

~~~diff
- 005a0d44 ["INT_ADD", "register:40f0:8", ["const:5a0d44:8", "const:4:8"]]
- 005a0d44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a2f74 ["INT_ADD", "register:40f0:8", ["const:5a2f74:8", "const:4:8"]]
+ 005a2f74 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a0d44 bytes 27e11a94
+ 005a2f74 bytes e3e61a94
- 005a0d48 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a2f78 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a0d48 bytes 683600d0
+ 005a2f78 bytes 88360090
- 005a0d4c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a0d4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0d4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0d4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2f7c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a2f7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2f7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2f7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0d4c bytes 08013591
+ 005a2f7c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-635e256e37545350156bbe394c1acde7"></a>

### [`005a0d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d88.md) → [`005a2fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2fb8.md) FUN_005a2fb8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a2fc0",
      "incomplete_value": false,
      "site": "005a2fc4",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0d90",
      "incomplete_value": false,
      "site": "005a0d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a2fc4",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a2fc4",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d88.md#insn-005a0d8c) · [`005a0d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d88.md#insn-005a0d90) · [`005a0db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0d88.md#insn-005a0db4)
- 新版 [`005a2fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2fb8.md#insn-005a2fbc) · [`005a2fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2fb8.md#insn-005a2fc0) · [`005a2fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2fb8.md#insn-005a2fe4)

~~~diff
- 005a0d8c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a2fbc ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a0d8c bytes 693600d0
+ 005a2fbc bytes 89360090
- 005a0d90 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a0d90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a0d90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a0d90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a2fc0 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a2fc0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a2fc0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a2fc0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a0d90 bytes 29c13491
+ 005a2fc0 bytes 29411991
- 005a0db4 ["INT_ADD", "register:40f0:8", ["const:5a0db4:8", "const:4:8"]]
- 005a0db4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a2fe4 ["INT_ADD", "register:40f0:8", ["const:5a2fe4:8", "const:4:8"]]
+ 005a2fe4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a0db4 bytes 0be11a94
+ 005a2fe4 bytes c7e61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9609e5e654d3edc723373ef9507180cc"></a>

### [`005a0dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dc8.md) → [`005a2ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ff8.md) FUN_005a2ff8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a2ffc",
      "incomplete_value": false,
      "site": "005a3000",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0dcc",
      "incomplete_value": false,
      "site": "005a0dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "005a3000",
      "DATA",
      [
        "storage",
        "00c6f780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3000",
      "DATA",
      [
        "storage",
        "00c730a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dc8.md#insn-005a0dc8) · [`005a0dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dc8.md#insn-005a0dcc)
- 新版 [`005a2ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ff8.md#insn-005a2ff8) · [`005a2ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2ff8.md#insn-005a2ffc)

~~~diff
- 005a0dc8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a2ff8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a0dc8 bytes 683600f0
+ 005a2ff8 bytes 883600b0
- 005a0dcc ["COPY", "tmp:0:8", ["const:780:8"]]
- 005a0dcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0dcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0dcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2ffc ["COPY", "tmp:0:8", ["const:a0:8"]]
+ 005a2ffc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2ffc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2ffc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0dcc bytes 08011e91
+ 005a2ffc bytes 08810291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41b4fcb559f83139539eba7b6a874ea4"></a>

### [`005a0dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dd8.md) → [`005a3008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3008.md) FUN_005a3008

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3018",
      "incomplete_value": false,
      "site": "005a3020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0de8",
      "incomplete_value": false,
      "site": "005a0df0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "005a3020",
      "DATA",
      [
        "storage",
        "00c6f780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3020",
      "DATA",
      [
        "storage",
        "00c730a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dd8.md#insn-005a0de4) · [`005a0de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dd8.md#insn-005a0de8) · [`005a0df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0dd8.md#insn-005a0df4)
- 新版 [`005a3014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3008.md#insn-005a3014) · [`005a3018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3008.md#insn-005a3018) · [`005a3024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3008.md#insn-005a3024)

~~~diff
- 005a0de4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a3014 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a0de4 bytes 683600f0
+ 005a3014 bytes 88360090
- 005a0de8 ["COPY", "tmp:0:8", ["const:780:8"]]
- 005a0de8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0de8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0de8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a3018 ["COPY", "tmp:0:8", ["const:a0:8"]]
+ 005a3018 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3018 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3018 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0de8 bytes 08011e91
+ 005a3018 bytes 08810291
- 005a0df4 ["INT_ADD", "register:40f0:8", ["const:5a0df4:8", "const:4:8"]]
- 005a0df4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a3024 ["INT_ADD", "register:40f0:8", ["const:5a3024:8", "const:4:8"]]
+ 005a3024 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a0df4 bytes f7e01a94
+ 005a3024 bytes b3e61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c096a3896eddf7dbc6d45f8066cb472"></a>

### [`005a0e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e08.md) → [`005a3038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3038.md) FUN_005a3038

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
      "definition_site": "005a3040",
      "incomplete_value": false,
      "site": "005a3044",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0e10",
      "incomplete_value": false,
      "site": "005a0e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a3044",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a3044",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e08.md#insn-005a0e0c) · [`005a0e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e08.md#insn-005a0e10)
- 新版 [`005a303c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3038.md#insn-005a303c) · [`005a3040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3038.md#insn-005a3040)

~~~diff
- 005a0e0c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a303c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a0e0c bytes 693600d0
+ 005a303c bytes 693600f0
- 005a0e10 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a0e10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a0e10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a0e10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a3040 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a3040 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a3040 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a3040 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a0e10 bytes 29c13491
+ 005a3040 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bd4766f92094e43165d21336ad97c43"></a>

### [`005a0e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e2c.md) → [`005a305c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a305c.md) FUN_005a305c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a3060",
      "incomplete_value": false,
      "site": "005a3064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0e30",
      "incomplete_value": false,
      "site": "005a0e34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:7d0:8"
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
      "005a3064",
      "DATA",
      [
        "storage",
        "00c6f7d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3064",
      "DATA",
      [
        "storage",
        "00c730f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e2c.md#insn-005a0e2c) · [`005a0e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e2c.md#insn-005a0e30)
- 新版 [`005a305c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a305c.md#insn-005a305c) · [`005a3060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a305c.md#insn-005a3060)

~~~diff
- 005a0e2c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a305c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a0e2c bytes 683600f0
+ 005a305c bytes 88360090
- 005a0e30 ["COPY", "tmp:0:8", ["const:7d0:8"]]
- 005a0e30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0e30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0e30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a3060 ["COPY", "tmp:0:8", ["const:f0:8"]]
+ 005a3060 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3060 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3060 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0e30 bytes 08411f91
+ 005a3060 bytes 08c10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66e2b98d39d56e07078c551fb5167364"></a>

### [`005a0e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e3c.md) → [`005a306c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a306c.md) FUN_005a306c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a307c",
      "incomplete_value": false,
      "site": "005a3084",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0e4c",
      "incomplete_value": false,
      "site": "005a0e54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:7d0:8"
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
      "005a3084",
      "DATA",
      [
        "storage",
        "00c6f7d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3084",
      "DATA",
      [
        "storage",
        "00c730f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e3c.md#insn-005a0e48) · [`005a0e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e3c.md#insn-005a0e4c) · [`005a0e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e3c.md#insn-005a0e58)
- 新版 [`005a3078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a306c.md#insn-005a3078) · [`005a307c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a306c.md#insn-005a307c) · [`005a3088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a306c.md#insn-005a3088)

~~~diff
- 005a0e48 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a3078 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a0e48 bytes 683600f0
+ 005a3078 bytes 88360090
- 005a0e4c ["COPY", "tmp:0:8", ["const:7d0:8"]]
- 005a0e4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0e4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0e4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a307c ["COPY", "tmp:0:8", ["const:f0:8"]]
+ 005a307c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a307c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a307c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0e4c bytes 08411f91
+ 005a307c bytes 08c10391
- 005a0e58 ["INT_ADD", "register:40f0:8", ["const:5a0e58:8", "const:4:8"]]
- 005a0e58 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a3088 ["INT_ADD", "register:40f0:8", ["const:5a3088:8", "const:4:8"]]
+ 005a3088 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a0e58 bytes dee01a94
+ 005a3088 bytes 9ae61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8403ef2a99b92ca8baee6125c981c60e"></a>

### [`005a0e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e74.md) → [`005a30a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a30a4.md) _INIT_44

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.75% / 新版 84.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a30e0",
      "incomplete_value": true,
      "site": "005a30fc",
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
      "definition_site": "005a0eb0",
      "incomplete_value": true,
      "site": "005a0ecc",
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
      "definition_site": "005a3104",
      "incomplete_value": true,
      "site": "005a3120",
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
      "definition_site": "005a0ed4",
      "incomplete_value": true,
      "site": "005a0ef0",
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
      "definition_site": "005a3124",
      "incomplete_value": true,
      "site": "005a3140",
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
      "definition_site": "005a0ef4",
      "incomplete_value": true,
      "site": "005a0f10",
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
      "005a30e0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a3104",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a3124",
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
      "005a30e0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a3104",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a3124",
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

- 旧版 [`005a10a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e74.md#insn-005a10a8) · [`005a0e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e74.md#insn-005a0e9c) · [`005a0ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0e74.md#insn-005a0ea0)
- 新版 [`005a32d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a30a4.md#insn-005a32d8) · [`005a30cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a30a4.md#insn-005a30cc) · [`005a30d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a30a4.md#insn-005a30d0)

~~~diff
- 005a10a8 ["INT_ADD", "register:40f0:8", ["const:5a10a8:8", "const:4:8"]]
- 005a10a8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a32d8 ["INT_ADD", "register:40f0:8", ["const:5a32d8:8", "const:4:8"]]
+ 005a32d8 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a10a8 bytes 2ee01a94
+ 005a32d8 bytes eae51a94
- 005a0e9c ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a30cc ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a0e9c bytes 333800f0
+ 005a30cc bytes 53380090
- 005a0ea0 ["COPY", "tmp:0:8", ["const:9e8:8"]]
- 005a0ea0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a0ea0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a0ea0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a30d0 ["COPY", "tmp:0:8", ["const:728:8"]]
+ 005a30d0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a30d0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a30d0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a0ea0 bytes 73a22791
+ 005a30d0 bytes 73a21c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-338df1576755e5c4fc2e24546d6c97e9"></a>

### [`005a1204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md) → [`005a3434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md) FUN_005a3434

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a1ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md) [`005a2150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005a4120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md) [`005a4380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.66% / 新版 97.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3488",
      "incomplete_value": true,
      "site": "005a3488",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005a1258",
      "incomplete_value": true,
      "site": "005a1258",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a35a4",
      "incomplete_value": true,
      "site": "005a35b0",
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
                "const:2c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1374",
      "incomplete_value": true,
      "site": "005a1380",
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
                "const:56b:8"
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
      "005a346c",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a35a4",
      "READ",
      [
        "storage",
        "002b756b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a346c",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a35a4",
      "READ",
      [
        "storage",
        "002b82c0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md#insn-005a1230) · [`005a1268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md#insn-005a1268) · [`005a1284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md#insn-005a1284)
- 新版 [`005a3460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md#insn-005a3460) · [`005a3498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md#insn-005a3498) · [`005a34b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md#insn-005a34b4)

~~~diff
- 005a1230 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a1230 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a1230 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a1230 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a3460 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a3460 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a3460 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a3460 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a1230 bytes 4a550691
+ 005a3460 bytes 4ad53d91
- 005a1268 ["INT_ADD", "register:40f0:8", ["const:5a1268:8", "const:4:8"]]
- 005a1268 ["CALL", null, ["callee:0044362c:8"]]
+ 005a3498 ["INT_ADD", "register:40f0:8", ["const:5a3498:8", "const:4:8"]]
+ 005a3498 ["CALL", null, ["callee:0044362c:8"]]
- 005a1268 bytes 6580fa97
+ 005a3498 bytes 6580fa97
- 005a1284 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a1284 ["INT_ADD", "register:40f0:8", ["const:5a1284:8", "const:4:8"]]
- 005a1284 ["CALLIND", null, ["register:0:8"]]
+ 005a34b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a34b4 ["INT_ADD", "register:40f0:8", ["const:5a34b4:8", "const:4:8"]]
+ 005a34b4 ["CALLIND", null, ["register:0:8"]]
- 005a1284 bytes 00013fd6
+ 005a34b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8c60d43a3cda087d520b3228c968af7"></a>

### [`005a173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a173c.md) → [`005a396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a396c.md) FUN_005a396c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0079cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079cdbc.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`0079f014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f014.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a398c",
      "incomplete_value": false,
      "site": "005a3998",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:160:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a175c",
      "incomplete_value": false,
      "site": "005a1768",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a3998",
      "DATA",
      [
        "storage",
        "00c6f840",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3998",
      "DATA",
      [
        "storage",
        "00c73160",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a173c.md#insn-005a1750) · [`005a1758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a173c.md#insn-005a1758) · [`005a175c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a173c.md#insn-005a175c)
- 新版 [`005a3980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a396c.md#insn-005a3980) · [`005a3988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a396c.md#insn-005a3988) · [`005a398c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a396c.md#insn-005a398c)

~~~diff
- 005a1750 ["INT_ADD", "register:40f0:8", ["const:5a1750:8", "const:4:8"]]
- 005a1750 ["CALL", null, ["callee:0059dea8:8"]]
+ 005a3980 ["INT_ADD", "register:40f0:8", ["const:5a3980:8", "const:4:8"]]
+ 005a3980 ["CALL", null, ["callee:0059dea8:8"]]
- 005a1750 bytes 4ae9ff97
+ 005a3980 bytes 4ae9ff97
- 005a1758 ["COPY", "register:4048:8", ["const:c6f000:8"]]
+ 005a3988 ["COPY", "register:4048:8", ["const:c73000:8"]]
- 005a1758 bytes 693600d0
+ 005a3988 bytes 89360090
- 005a175c ["COPY", "tmp:0:8", ["const:840:8"]]
- 005a175c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a175c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a175c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a398c ["COPY", "tmp:0:8", ["const:160:8"]]
+ 005a398c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a398c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a398c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a175c bytes 29012191
+ 005a398c bytes 29810591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e989d594df3339519b6c575b6230add3"></a>

### [`005a17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md) → [`005a3a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md) FUN_005a3a10

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) [`0059750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059750c.md) [`00597874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md) [`0059973c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059973c.md) [`00599aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.27% / 新版 97.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3a60",
      "incomplete_value": false,
      "site": "005a3a64",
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
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1830",
      "incomplete_value": false,
      "site": "005a1834",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a3a64",
      "DATA",
      [
        "storage",
        "00c6e9a8",
        null,
        "pointer"
      ]
    ],
    [
      "005a3ad4",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "pointer"
      ]
    ],
    [
      "005a3b1c",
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
      "005a3a64",
      "DATA",
      [
        "storage",
        "00c722c8",
        null,
        "pointer"
      ]
    ],
    [
      "005a3ad4",
      "DATA",
      [
        "storage",
        "00c683b0",
        null,
        "pointer"
      ]
    ],
    [
      "005a3b1c",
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

- 旧版 [`005a1814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md#insn-005a1814) · [`005a181c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md#insn-005a181c) · [`005a182c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md#insn-005a182c)
- 新版 [`005a3a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md#insn-005a3a44) · [`005a3a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md#insn-005a3a4c) · [`005a3a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md#insn-005a3a5c)

~~~diff
- 005a1814 ["INT_ADD", "register:40f0:8", ["const:5a1814:8", "const:4:8"]]
- 005a1814 ["CALL", null, ["callee:0059e4e4:8"]]
+ 005a3a44 ["INT_ADD", "register:40f0:8", ["const:5a3a44:8", "const:4:8"]]
+ 005a3a44 ["CALL", null, ["callee:0059e4e4:8"]]
- 005a1814 bytes a8eaff97
+ 005a3a44 bytes a8eaff97
- 005a181c ["INT_ADD", "register:40f0:8", ["const:5a181c:8", "const:4:8"]]
- 005a181c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a3a4c ["INT_ADD", "register:40f0:8", ["const:5a3a4c:8", "const:4:8"]]
+ 005a3a4c ["CALL", null, ["callee:00c5cae0:8"]]
- 005a181c bytes 69de1a94
+ 005a3a4c bytes 25e41a94
- 005a182c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a3a5c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a182c bytes 693600b0
+ 005a3a5c bytes 693600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef3e1b9b7b98509ebaf7079157e67441"></a>

### [`005a1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a50.md) → [`005a3c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3c80.md) FUN_005a3c80

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3c9c",
      "incomplete_value": false,
      "site": "005a3ca4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1a6c",
      "incomplete_value": false,
      "site": "005a1a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:948:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3cb4",
      "incomplete_value": false,
      "site": "005a3cb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:1b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1a84",
      "incomplete_value": false,
      "site": "005a1a84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:898:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a3ca4",
      "DATA",
      [
        "storage",
        "00c6f948",
        null,
        "undefined *"
      ]
    ],
    [
      "005a3cb4",
      "DATA",
      [
        "storage",
        "00c6f898",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a3ca4",
      "DATA",
      [
        "storage",
        "00c73268",
        null,
        "undefined *"
      ]
    ],
    [
      "005a3cb4",
      "DATA",
      [
        "storage",
        "00c731b8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a50.md#insn-005a1a64) · [`005a1a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a50.md#insn-005a1a68) · [`005a1a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a50.md#insn-005a1a6c)
- 新版 [`005a3c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3c80.md#insn-005a3c94) · [`005a3c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3c80.md#insn-005a3c98) · [`005a3c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3c80.md#insn-005a3c9c)

~~~diff
- 005a1a64 ["INT_ADD", "register:40f0:8", ["const:5a1a64:8", "const:4:8"]]
- 005a1a64 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a3c94 ["INT_ADD", "register:40f0:8", ["const:5a3c94:8", "const:4:8"]]
+ 005a3c94 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a1a64 bytes d7dd1a94
+ 005a3c94 bytes 93e31a94
- 005a1a68 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a3c98 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a1a68 bytes 683600d0
+ 005a3c98 bytes 88360090
- 005a1a6c ["COPY", "tmp:0:8", ["const:948:8"]]
- 005a1a6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a1a6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a1a6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a3c9c ["COPY", "tmp:0:8", ["const:268:8"]]
+ 005a3c9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3c9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a3c9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a1a6c bytes 08212591
+ 005a3c9c bytes 08a10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ab1f3f12c6f36817a535dca3119c89c"></a>

### [`005a1a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md) → [`005a3cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md) FUN_005a3cc8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`005a1b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b44.md) [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) [`0079ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079ced0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`005a3d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d74.md) [`0079e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md) [`0079f128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f128.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3d34",
      "incomplete_value": false,
      "site": "005a3d38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a1b04",
      "incomplete_value": false,
      "site": "005a1b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005a3d38",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a3d38",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md#insn-005a1ae4) · [`005a1af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md#insn-005a1af4) · [`005a1af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md#insn-005a1af8)
- 新版 [`005a3d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md#insn-005a3d14) · [`005a3d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md#insn-005a3d24) · [`005a3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md#insn-005a3d28)

~~~diff
- 005a1ae4 ["INT_ADD", "register:40f0:8", ["const:5a1ae4:8", "const:4:8"]]
- 005a1ae4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3d14 ["INT_ADD", "register:40f0:8", ["const:5a3d14:8", "const:4:8"]]
+ 005a3d14 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1ae4 bytes bfdd1a94
+ 005a3d14 bytes 7be31a94
- 005a1af4 ["INT_ADD", "register:40f0:8", ["const:5a1af4:8", "const:4:8"]]
- 005a1af4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3d24 ["INT_ADD", "register:40f0:8", ["const:5a3d24:8", "const:4:8"]]
+ 005a3d24 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1af4 bytes bbdd1a94
+ 005a3d24 bytes 77e31a94
- 005a1af8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a3d28 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a1af8 bytes 683600b0
+ 005a3d28 bytes 683600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1197f40c3caa5abdd9f7f044b2df881d"></a>

### [`005a1b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b68.md) → [`005a3d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d98.md) FUN_005a3d98

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3e00",
      "incomplete_value": false,
      "site": "005a3e04",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1bd0",
      "incomplete_value": false,
      "site": "005a1bd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a3e04",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a3e04",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b68.md#insn-005a1bb4) · [`005a1bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b68.md#insn-005a1bc4) · [`005a1bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b68.md#insn-005a1bcc)
- 新版 [`005a3de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d98.md#insn-005a3de4) · [`005a3df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d98.md#insn-005a3df4) · [`005a3dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d98.md#insn-005a3dfc)

~~~diff
- 005a1bb4 ["INT_ADD", "register:40f0:8", ["const:5a1bb4:8", "const:4:8"]]
- 005a1bb4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3de4 ["INT_ADD", "register:40f0:8", ["const:5a3de4:8", "const:4:8"]]
+ 005a3de4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1bb4 bytes 8bdd1a94
+ 005a3de4 bytes 47e31a94
- 005a1bc4 ["INT_ADD", "register:40f0:8", ["const:5a1bc4:8", "const:4:8"]]
- 005a1bc4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3df4 ["INT_ADD", "register:40f0:8", ["const:5a3df4:8", "const:4:8"]]
+ 005a3df4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1bc4 bytes 87dd1a94
+ 005a3df4 bytes 43e31a94
- 005a1bcc ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a3dfc ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a1bcc bytes 693600b0
+ 005a3dfc bytes 693600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-991400fd1f9e44bfda89381bed21f064"></a>

### [`005a1c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c00.md) → [`005a3e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3e30.md) FUN_005a3e30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a3e98",
      "incomplete_value": false,
      "site": "005a3e9c",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a1c68",
      "incomplete_value": false,
      "site": "005a1c6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a3e9c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a3e9c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a1c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c00.md#insn-005a1c4c) · [`005a1c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c00.md#insn-005a1c5c) · [`005a1c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c00.md#insn-005a1c64)
- 新版 [`005a3e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3e30.md#insn-005a3e7c) · [`005a3e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3e30.md#insn-005a3e8c) · [`005a3e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3e30.md#insn-005a3e94)

~~~diff
- 005a1c4c ["INT_ADD", "register:40f0:8", ["const:5a1c4c:8", "const:4:8"]]
- 005a1c4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3e7c ["INT_ADD", "register:40f0:8", ["const:5a3e7c:8", "const:4:8"]]
+ 005a3e7c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1c4c bytes 65dd1a94
+ 005a3e7c bytes 21e31a94
- 005a1c5c ["INT_ADD", "register:40f0:8", ["const:5a1c5c:8", "const:4:8"]]
- 005a1c5c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a3e8c ["INT_ADD", "register:40f0:8", ["const:5a3e8c:8", "const:4:8"]]
+ 005a3e8c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1c5c bytes 61dd1a94
+ 005a3e8c bytes 1de31a94
- 005a1c64 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a3e94 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a1c64 bytes 693600b0
+ 005a3e94 bytes 693600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7575da30cd63425e4bed64a979bdfb9f"></a>

### [`005a1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md) → [`005a40ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md) FUN_005a40ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) [`005a1ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`005a3ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md) [`005a4120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005a40b8",
      "incomplete_value": false,
      "site": "005a40bc",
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
      "definition_site": "005a1e88",
      "incomplete_value": false,
      "site": "005a1e8c",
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
      "005a40b8",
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
      "005a40b8",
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

- 旧版 [`005a1e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md#insn-005a1e8c) · [`005a1e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md#insn-005a1e84) · [`005a1e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md#insn-005a1e88)
- 新版 [`005a40bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md#insn-005a40bc) · [`005a40b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md#insn-005a40b4) · [`005a40b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md#insn-005a40b8)

~~~diff
- 005a1e8c ["INT_ADD", "register:40f0:8", ["const:5a1e8c:8", "const:4:8"]]
- 005a1e8c ["CALL", null, ["callee:0043dd18:8"]]
+ 005a40bc ["INT_ADD", "register:40f0:8", ["const:5a40bc:8", "const:4:8"]]
+ 005a40bc ["CALL", null, ["callee:0043dd18:8"]]
- 005a1e8c bytes 1767fa97
+ 005a40bc bytes 1767fa97
- 005a1e84 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005a40b4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005a1e84 bytes a0e8ffd0
+ 005a40b4 bytes a0e8ff90
- 005a1e88 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005a1e88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a1e88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a1e88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a40b8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005a40b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a40b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a40b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a1e88 bytes 001c3f91
+ 005a40b8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f67a4e339d02c9e3a19aa22a0d7d64d7"></a>

### [`005a2150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md) → [`005a4380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md) FUN_005a4380

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a1204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md) · 呼出先 3件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005a3434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md) · 呼出先 3件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`005a3ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a43b8",
      "incomplete_value": false,
      "site": "005a43c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2188",
      "incomplete_value": false,
      "site": "005a2194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4400",
      "incomplete_value": false,
      "site": "005a4400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a21d0",
      "incomplete_value": false,
      "site": "005a21d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:820:8"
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
      "005a43c4",
      "DATA",
      [
        "storage",
        "00c6f8f8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a4400",
      "DATA",
      [
        "storage",
        "00c6f820",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a43c4",
      "DATA",
      [
        "storage",
        "00c73218",
        null,
        "undefined *"
      ]
    ],
    [
      "005a4400",
      "DATA",
      [
        "storage",
        "00c73140",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md#insn-005a2178) · [`005a2184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md#insn-005a2184) · [`005a2188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md#insn-005a2188)
- 新版 [`005a43a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md#insn-005a43a8) · [`005a43b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md#insn-005a43b4) · [`005a43b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md#insn-005a43b8)

~~~diff
- 005a2178 ["INT_ADD", "register:40f0:8", ["const:5a2178:8", "const:4:8"]]
- 005a2178 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a43a8 ["INT_ADD", "register:40f0:8", ["const:5a43a8:8", "const:4:8"]]
+ 005a43a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a2178 bytes 12dc1a94
+ 005a43a8 bytes cee11a94
- 005a2184 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a43b4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2184 bytes 683600b0
+ 005a43b4 bytes 683600f0
- 005a2188 ["COPY", "tmp:0:8", ["const:8f8:8"]]
- 005a2188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a43b8 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a43b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a43b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a43b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2188 bytes 08e12391
+ 005a43b8 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d419a5ed4eb07c0a7ab38e035f0632db"></a>

### [`005a2230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2230.md) → [`005a4460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4460.md) FUN_005a4460

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a4464",
      "incomplete_value": false,
      "site": "005a4468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2234",
      "incomplete_value": false,
      "site": "005a2238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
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
      "005a4468",
      "DATA",
      [
        "storage",
        "00c6f8f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4468",
      "DATA",
      [
        "storage",
        "00c73218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2230.md#insn-005a2230) · [`005a2234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2230.md#insn-005a2234)
- 新版 [`005a4460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4460.md#insn-005a4460) · [`005a4464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4460.md#insn-005a4464)

~~~diff
- 005a2230 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a4460 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2230 bytes 683600b0
+ 005a4460 bytes 683600f0
- 005a2234 ["COPY", "tmp:0:8", ["const:8f8:8"]]
- 005a2234 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2234 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2234 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4464 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a4464 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4464 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4464 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2234 bytes 08e12391
+ 005a4464 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8dc20884b052c7d42fae8f9f17863702"></a>

### [`005a2240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2240.md) → [`005a4470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4470.md) FUN_005a4470

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4480",
      "incomplete_value": false,
      "site": "005a4488",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2250",
      "incomplete_value": false,
      "site": "005a2258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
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
      "005a4488",
      "DATA",
      [
        "storage",
        "00c6f8f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4488",
      "DATA",
      [
        "storage",
        "00c73218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a224c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2240.md#insn-005a224c) · [`005a2250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2240.md#insn-005a2250) · [`005a225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2240.md#insn-005a225c)
- 新版 [`005a447c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4470.md#insn-005a447c) · [`005a4480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4470.md#insn-005a4480) · [`005a448c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4470.md#insn-005a448c)

~~~diff
- 005a224c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a447c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a224c bytes 683600b0
+ 005a447c bytes 683600f0
- 005a2250 ["COPY", "tmp:0:8", ["const:8f8:8"]]
- 005a2250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4480 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a4480 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4480 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4480 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2250 bytes 08e12391
+ 005a4480 bytes 08610891
- 005a225c ["INT_ADD", "register:40f0:8", ["const:5a225c:8", "const:4:8"]]
- 005a225c ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a448c ["INT_ADD", "register:40f0:8", ["const:5a448c:8", "const:4:8"]]
+ 005a448c ["CALL", null, ["callee:00c5caf0:8"]]
- 005a225c bytes dddb1a94
+ 005a448c bytes 99e11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-185e3ea3ee50fcacbdf83210c36bd6e3"></a>

### [`005a2270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2270.md) → [`005a44a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a44a0.md) FUN_005a44a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4508",
      "incomplete_value": false,
      "site": "005a450c",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a22d8",
      "incomplete_value": false,
      "site": "005a22dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a450c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a450c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2270.md#insn-005a22bc) · [`005a22cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2270.md#insn-005a22cc) · [`005a22d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2270.md#insn-005a22d4)
- 新版 [`005a44ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a44a0.md#insn-005a44ec) · [`005a44fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a44a0.md#insn-005a44fc) · [`005a4504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a44a0.md#insn-005a4504)

~~~diff
- 005a22bc ["INT_ADD", "register:40f0:8", ["const:5a22bc:8", "const:4:8"]]
- 005a22bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a44ec ["INT_ADD", "register:40f0:8", ["const:5a44ec:8", "const:4:8"]]
+ 005a44ec ["CALL", null, ["callee:00c5cb00:8"]]
- 005a22bc bytes c9db1a94
+ 005a44ec bytes 85e11a94
- 005a22cc ["INT_ADD", "register:40f0:8", ["const:5a22cc:8", "const:4:8"]]
- 005a22cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a44fc ["INT_ADD", "register:40f0:8", ["const:5a44fc:8", "const:4:8"]]
+ 005a44fc ["CALL", null, ["callee:00c5cb00:8"]]
- 005a22cc bytes c5db1a94
+ 005a44fc bytes 81e11a94
- 005a22d4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a4504 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a22d4 bytes 69360090
+ 005a4504 bytes 693600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a19d4772a0ecd888b7815d668c60243"></a>

### [`005a230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a230c.md) → [`005a453c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a453c.md) FUN_005a453c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a4540",
      "incomplete_value": false,
      "site": "005a4544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2310",
      "incomplete_value": false,
      "site": "005a2314",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:948:8"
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
      "005a4544",
      "DATA",
      [
        "storage",
        "00c6f948",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4544",
      "DATA",
      [
        "storage",
        "00c73268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a230c.md#insn-005a230c) · [`005a2310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a230c.md#insn-005a2310)
- 新版 [`005a453c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a453c.md#insn-005a453c) · [`005a4540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a453c.md#insn-005a4540)

~~~diff
- 005a230c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a453c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a230c bytes 683600b0
+ 005a453c bytes 683600f0
- 005a2310 ["COPY", "tmp:0:8", ["const:948:8"]]
- 005a2310 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2310 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2310 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4540 ["COPY", "tmp:0:8", ["const:268:8"]]
+ 005a4540 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4540 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4540 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2310 bytes 08212591
+ 005a4540 bytes 08a10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fcea4bc527b827c1e7f7759c4674e44"></a>

### [`005a231c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a231c.md) → [`005a454c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a454c.md) FUN_005a454c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a455c",
      "incomplete_value": false,
      "site": "005a4564",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a232c",
      "incomplete_value": false,
      "site": "005a2334",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:948:8"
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
      "005a4564",
      "DATA",
      [
        "storage",
        "00c6f948",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4564",
      "DATA",
      [
        "storage",
        "00c73268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a231c.md#insn-005a2328) · [`005a232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a231c.md#insn-005a232c) · [`005a2338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a231c.md#insn-005a2338)
- 新版 [`005a4558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a454c.md#insn-005a4558) · [`005a455c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a454c.md#insn-005a455c) · [`005a4568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a454c.md#insn-005a4568)

~~~diff
- 005a2328 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a4558 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2328 bytes 683600b0
+ 005a4558 bytes 683600f0
- 005a232c ["COPY", "tmp:0:8", ["const:948:8"]]
- 005a232c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a232c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a232c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a455c ["COPY", "tmp:0:8", ["const:268:8"]]
+ 005a455c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a455c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a455c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a232c bytes 08212591
+ 005a455c bytes 08a10991
- 005a2338 ["INT_ADD", "register:40f0:8", ["const:5a2338:8", "const:4:8"]]
- 005a2338 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a4568 ["INT_ADD", "register:40f0:8", ["const:5a4568:8", "const:4:8"]]
+ 005a4568 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a2338 bytes a6db1a94
+ 005a4568 bytes 62e11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dae816bcce6f6a17e40694d581df12c0"></a>

### [`005a2354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2354.md) → [`005a4584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4584.md) _INIT_45

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.70% / 新版 88.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4624",
      "incomplete_value": true,
      "site": "005a463c",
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
                "live",
                "register:4050:8"
              ],
              [
                "leaf",
                "const:bb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a23f4",
      "incomplete_value": true,
      "site": "005a240c",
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
                "live",
                "register:4050:8"
              ],
              [
                "leaf",
                "const:f55:8"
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
      "definition_site": "005a4660",
      "incomplete_value": true,
      "site": "005a467c",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:bd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2430",
      "incomplete_value": true,
      "site": "005a244c",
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
                "const:f50:8"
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
      "definition_site": "005a4680",
      "incomplete_value": true,
      "site": "005a46c4",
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
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:bc7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2450",
      "incomplete_value": true,
      "site": "005a2494",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:efc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a45c0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a45e4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a4604",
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
      "005a45c0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a45e4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a4604",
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

- 旧版 [`005a2588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2354.md#insn-005a2588) · [`005a237c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2354.md#insn-005a237c) · [`005a2380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2354.md#insn-005a2380)
- 新版 [`005a47b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4584.md#insn-005a47b8) · [`005a45ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4584.md#insn-005a45ac) · [`005a45b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4584.md#insn-005a45b0)

~~~diff
- 005a2588 ["INT_ADD", "register:40f0:8", ["const:5a2588:8", "const:4:8"]]
- 005a2588 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a47b8 ["INT_ADD", "register:40f0:8", ["const:5a47b8:8", "const:4:8"]]
+ 005a47b8 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a2588 bytes f6da1a94
+ 005a47b8 bytes b2e01a94
- 005a237c ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a45ac ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a237c bytes 333800b0
+ 005a45ac bytes 333800f0
- 005a2380 ["COPY", "tmp:0:8", ["const:a00:8"]]
- 005a2380 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a2380 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a2380 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a45b0 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 005a45b0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a45b0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a45b0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a2380 bytes 73022891
+ 005a45b0 bytes 73021d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ab6f1d9117c3395f70dce37b019380a"></a>

### [`005a26e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a26e4.md) → [`005a4914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4914.md) FUN_005a4914

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.90% / 新版 94.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4a84",
      "incomplete_value": true,
      "site": "005a4a84",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:270:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2854",
      "incomplete_value": true,
      "site": "005a2854",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:55d:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4b3c",
      "incomplete_value": false,
      "site": "005a4b44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a290c",
      "incomplete_value": false,
      "site": "005a2914",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:998:8"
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
      "005a4944",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a4a70",
      "READ",
      [
        "storage",
        "002bb55d",
        null,
        "string"
      ]
    ],
    [
      "005a4b24",
      "DATA",
      [
        "storage",
        "00c6fa70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4944",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a4a70",
      "READ",
      [
        "storage",
        "002bc270",
        null,
        "string"
      ]
    ],
    [
      "005a4b24",
      "DATA",
      [
        "storage",
        "00c73390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a26e4.md#insn-005a2708) · [`005a2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a26e4.md#insn-005a2740) · [`005a275c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a26e4.md#insn-005a275c)
- 新版 [`005a4938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4914.md#insn-005a4938) · [`005a4970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4914.md#insn-005a4970) · [`005a498c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4914.md#insn-005a498c)

~~~diff
- 005a2708 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a2708 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a2708 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a2708 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a4938 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a4938 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a4938 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a4938 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a2708 bytes 4a550691
+ 005a4938 bytes 4ad53d91
- 005a2740 ["INT_ADD", "register:40f0:8", ["const:5a2740:8", "const:4:8"]]
- 005a2740 ["CALL", null, ["callee:0044362c:8"]]
+ 005a4970 ["INT_ADD", "register:40f0:8", ["const:5a4970:8", "const:4:8"]]
+ 005a4970 ["CALL", null, ["callee:0044362c:8"]]
- 005a2740 bytes 2f7bfa97
+ 005a4970 bytes 2f7bfa97
- 005a275c ["COPY", "register:0:8", ["register:4040:8"]]
- 005a275c ["INT_ADD", "register:40f0:8", ["const:5a275c:8", "const:4:8"]]
- 005a275c ["CALLIND", null, ["register:0:8"]]
+ 005a498c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a498c ["INT_ADD", "register:40f0:8", ["const:5a498c:8", "const:4:8"]]
+ 005a498c ["CALLIND", null, ["register:0:8"]]
- 005a275c bytes 00013fd6
+ 005a498c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10d238fadf9d5e88106be7a0f8ba196a"></a>

### [`005a2aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2aa4.md) → [`005a4cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4cd4.md) FUN_005a4cd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4cf0",
      "incomplete_value": true,
      "site": "005a4cf4",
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
      "definition_site": "005a2ac0",
      "incomplete_value": true,
      "site": "005a2ac4",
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
      "005a4ce8",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a4cf4",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4ce8",
      "READ",
      [
        "storage",
        "00ca0370",
        null,
        "pointer"
      ]
    ],
    [
      "005a4cf4",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2aa4.md#insn-005a2ab0) · [`005a2ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2aa4.md#insn-005a2ab8) · [`005a2ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2aa4.md#insn-005a2ad0)
- 新版 [`005a4ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4cd4.md#insn-005a4ce0) · [`005a4ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4cd4.md#insn-005a4ce8) · [`005a4d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4cd4.md#insn-005a4d00)

~~~diff
- 005a2ab0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005a4ce0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005a2ab0 bytes c83700d0
+ 005a4ce0 bytes e8370090
- 005a2ab8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
- 005a2ab8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a4ce8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:370:8"]]
+ 005a4ce8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005a2ab8 bytes 082943f9
+ 005a4ce8 bytes 08b941f9
- 005a2ad0 ["INT_ADD", "register:40f0:8", ["const:5a2ad0:8", "const:4:8"]]
- 005a2ad0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a4d00 ["INT_ADD", "register:40f0:8", ["const:5a4d00:8", "const:4:8"]]
+ 005a4d00 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a2ad0 bytes c4d91a94
+ 005a4d00 bytes 80df1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-282d71728da90df3154a342c2f667f38"></a>

### [`005a2af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2af4.md) → [`005a4d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d24.md) FUN_005a4d24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a4d2c",
      "incomplete_value": false,
      "site": "005a4d30",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2afc",
      "incomplete_value": false,
      "site": "005a2b00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a4d30",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a4d30",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2af4.md#insn-005a2af8) · [`005a2afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2af4.md#insn-005a2afc) · [`005a2b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2af4.md#insn-005a2b20)
- 新版 [`005a4d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d24.md#insn-005a4d28) · [`005a4d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d24.md#insn-005a4d2c) · [`005a4d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d24.md#insn-005a4d50)

~~~diff
- 005a2af8 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a4d28 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a2af8 bytes 69360090
+ 005a4d28 bytes 693600d0
- 005a2afc ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a2afc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a2afc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a2afc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a4d2c ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a4d2c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4d2c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4d2c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a2afc bytes 29c13491
+ 005a4d2c bytes 29411991
- 005a2b20 ["INT_ADD", "register:40f0:8", ["const:5a2b20:8", "const:4:8"]]
- 005a2b20 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a4d50 ["INT_ADD", "register:40f0:8", ["const:5a4d50:8", "const:4:8"]]
+ 005a4d50 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a2b20 bytes b0d91a94
+ 005a4d50 bytes 6cdf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a74988863bb56d1d7f84b9df9f3e358"></a>

### [`005a2b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b44.md) → [`005a4d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d74.md) FUN_005a4d74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4d84",
      "incomplete_value": false,
      "site": "005a4d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2b54",
      "incomplete_value": false,
      "site": "005a2b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "005a4d8c",
      "DATA",
      [
        "storage",
        "00c6fa70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4d8c",
      "DATA",
      [
        "storage",
        "00c73390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b44.md#insn-005a2b50) · [`005a2b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b44.md#insn-005a2b54) · [`005a2b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b44.md#insn-005a2b60)
- 新版 [`005a4d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d74.md#insn-005a4d80) · [`005a4d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d74.md#insn-005a4d84) · [`005a4d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4d74.md#insn-005a4d90)

~~~diff
- 005a2b50 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a4d80 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2b50 bytes 683600b0
+ 005a4d80 bytes 683600f0
- 005a2b54 ["COPY", "tmp:0:8", ["const:a70:8"]]
- 005a2b54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2b54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2b54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4d84 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005a4d84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4d84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4d84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2b54 bytes 08c12991
+ 005a4d84 bytes 08410e91
- 005a2b60 ["INT_ADD", "register:40f0:8", ["const:5a2b60:8", "const:4:8"]]
- 005a2b60 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a4d90 ["INT_ADD", "register:40f0:8", ["const:5a4d90:8", "const:4:8"]]
+ 005a4d90 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a2b60 bytes 9cd91a94
+ 005a4d90 bytes 58df1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-458a13ef0241352794c59de3bc1c7da3"></a>

### [`005a2b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b74.md) → [`005a4da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4da4.md) FUN_005a4da4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4dac",
      "incomplete_value": true,
      "site": "005a4db0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2b7c",
      "incomplete_value": true,
      "site": "005a2b80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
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
      "005a4db0",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a4db0",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b74.md#insn-005a2b78) · [`005a2b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b74.md#insn-005a2b7c)
- 新版 [`005a4da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4da4.md#insn-005a4da8) · [`005a4dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4da4.md#insn-005a4dac)

~~~diff
- 005a2b78 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a4da8 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a2b78 bytes 69360090
+ 005a4da8 bytes 693600d0
- 005a2b7c ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a2b7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a2b7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a2b7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a4dac ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a4dac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4dac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4dac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a2b7c bytes 29c13491
+ 005a4dac bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b2101f87526261fc967d60f1d5110a8"></a>

### [`005a2b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b98.md) → [`005a4dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dc8.md) FUN_005a4dc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a4dcc",
      "incomplete_value": false,
      "site": "005a4dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2b9c",
      "incomplete_value": false,
      "site": "005a2ba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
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
      "005a4dd0",
      "DATA",
      [
        "storage",
        "00c6fac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4dd0",
      "DATA",
      [
        "storage",
        "00c733e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b98.md#insn-005a2b98) · [`005a2b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2b98.md#insn-005a2b9c)
- 新版 [`005a4dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dc8.md#insn-005a4dc8) · [`005a4dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dc8.md#insn-005a4dcc)

~~~diff
- 005a2b98 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a4dc8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2b98 bytes 683600b0
+ 005a4dc8 bytes 683600f0
- 005a2b9c ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 005a2b9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2b9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2b9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4dcc ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 005a4dcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4dcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4dcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2b9c bytes 08012b91
+ 005a4dcc bytes 08810f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f09719f76a12feb8497ff932a22899cd"></a>

### [`005a2ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2ba8.md) → [`005a4dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dd8.md) FUN_005a4dd8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4de8",
      "incomplete_value": false,
      "site": "005a4df0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2bb8",
      "incomplete_value": false,
      "site": "005a2bc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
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
      "005a4df0",
      "DATA",
      [
        "storage",
        "00c6fac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4df0",
      "DATA",
      [
        "storage",
        "00c733e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2ba8.md#insn-005a2bb4) · [`005a2bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2ba8.md#insn-005a2bb8) · [`005a2bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2ba8.md#insn-005a2bc4)
- 新版 [`005a4de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dd8.md#insn-005a4de4) · [`005a4de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dd8.md#insn-005a4de8) · [`005a4df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4dd8.md#insn-005a4df4)

~~~diff
- 005a2bb4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a4de4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a2bb4 bytes 683600b0
+ 005a4de4 bytes 683600f0
- 005a2bb8 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 005a2bb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a2bb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a2bb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4de8 ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 005a4de8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4de8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4de8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a2bb8 bytes 08012b91
+ 005a4de8 bytes 08810f91
- 005a2bc4 ["INT_ADD", "register:40f0:8", ["const:5a2bc4:8", "const:4:8"]]
- 005a2bc4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a4df4 ["INT_ADD", "register:40f0:8", ["const:5a4df4:8", "const:4:8"]]
+ 005a4df4 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a2bc4 bytes 83d91a94
+ 005a4df4 bytes 3fdf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95868090171779c7a966578b4dce1f29"></a>

### [`005a2be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2be0.md) → [`005a4e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4e10.md) _INIT_46

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4e4c",
      "incomplete_value": true,
      "site": "005a4e68",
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
                "live",
                "register:4048:8"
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
      "definition_site": "005a2c1c",
      "incomplete_value": true,
      "site": "005a2c38",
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
                "live",
                "register:4048:8"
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
      "definition_site": "005a4eec",
      "incomplete_value": true,
      "site": "005a4f08",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:bd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a2cbc",
      "incomplete_value": true,
      "site": "005a2cd8",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:f50:8"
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
      "005a4e4c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a4e70",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a4e90",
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
      "005a4e4c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a4e70",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a4e90",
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

- 旧版 [`005a2c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2be0.md#insn-005a2c08) · [`005a2c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2be0.md#insn-005a2c0c) · [`005a2c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2be0.md#insn-005a2c14)
- 新版 [`005a4e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4e10.md#insn-005a4e38) · [`005a4e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4e10.md#insn-005a4e3c) · [`005a4e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4e10.md#insn-005a4e44)

~~~diff
- 005a2c08 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a4e38 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a2c08 bytes 333800b0
+ 005a4e38 bytes 333800f0
- 005a2c0c ["COPY", "tmp:0:8", ["const:a18:8"]]
- 005a2c0c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a2c0c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a2c0c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a4e3c ["COPY", "tmp:0:8", ["const:758:8"]]
+ 005a4e3c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a4e3c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a4e3c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a2c0c bytes 73622891
+ 005a4e3c bytes 73621d91
- 005a2c14 ["COPY", "register:4048:8", ["const:2b7000:8"]]
+ 005a4e44 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a2c14 bytes a9e8ffb0
+ 005a4e44 bytes a9e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ab56ed5fc1e1f54588ddf49e327944f"></a>

### [`005a2f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2f70.md) → [`005a51a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a51a0.md) _INIT_47

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a53c8",
      "incomplete_value": false,
      "site": "005a53d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:cab000:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a3198",
      "incomplete_value": false,
      "site": "005a31a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:a30:8"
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
      "definition_site": "005a53d0",
      "incomplete_value": false,
      "site": "005a53d4",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a31a0",
      "incomplete_value": false,
      "site": "005a31a4",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a51dc",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a5200",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a5220",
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
      "005a51dc",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a5200",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a5220",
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

- 旧版 [`005a31a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2f70.md#insn-005a31a4) · [`005a2f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2f70.md#insn-005a2f98) · [`005a2f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2f70.md#insn-005a2f9c)
- 新版 [`005a53d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a51a0.md#insn-005a53d4) · [`005a51c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a51a0.md#insn-005a51c8) · [`005a51cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a51a0.md#insn-005a51cc)

~~~diff
- 005a31a4 ["INT_ADD", "register:40f0:8", ["const:5a31a4:8", "const:4:8"]]
- 005a31a4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a53d4 ["INT_ADD", "register:40f0:8", ["const:5a53d4:8", "const:4:8"]]
+ 005a53d4 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a31a4 bytes efd71a94
+ 005a53d4 bytes abdd1a94
- 005a2f98 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a51c8 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a2f98 bytes 333800b0
+ 005a51c8 bytes 333800d0
- 005a2f9c ["COPY", "tmp:0:8", ["const:a30:8"]]
- 005a2f9c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a2f9c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a2f9c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a51cc ["COPY", "tmp:0:8", ["const:770:8"]]
+ 005a51cc ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a51cc ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a51cc ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a2f9c bytes 73c22891
+ 005a51cc bytes 73c21d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a00b4237a53ff71d2df14f1cfe0e25f4"></a>

### [`005a3300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3300.md) → [`005a5530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a5530.md) _INIT_48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a556c",
      "incomplete_value": true,
      "site": "005a5588",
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
      "definition_site": "005a333c",
      "incomplete_value": true,
      "site": "005a3358",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a5760",
      "incomplete_value": true,
      "site": "005a5764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a3530",
      "incomplete_value": true,
      "site": "005a3534",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a556c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a5590",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a55b0",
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
      "005a556c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a5590",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a55b0",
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

- 旧版 [`005a3534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3300.md#insn-005a3534) · [`005a3328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3300.md#insn-005a3328) · [`005a332c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3300.md#insn-005a332c)
- 新版 [`005a5764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a5530.md#insn-005a5764) · [`005a5558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a5530.md#insn-005a5558) · [`005a555c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a5530.md#insn-005a555c)

~~~diff
- 005a3534 ["INT_ADD", "register:40f0:8", ["const:5a3534:8", "const:4:8"]]
- 005a3534 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a5764 ["INT_ADD", "register:40f0:8", ["const:5a5764:8", "const:4:8"]]
+ 005a5764 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a3534 bytes 0bd71a94
+ 005a5764 bytes c7dc1a94
- 005a3328 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a5558 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a3328 bytes 33380090
+ 005a5558 bytes 333800d0
- 005a332c ["COPY", "tmp:0:8", ["const:a48:8"]]
- 005a332c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a332c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a332c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a555c ["COPY", "tmp:0:8", ["const:788:8"]]
+ 005a555c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a555c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a555c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a332c bytes 73222991
+ 005a555c bytes 73221e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7090b5e46e63499b9907bdc913e1f40c"></a>

### [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) → [`005a58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md) FUN_005a58c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`005a6b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.87% / 新版 97.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5ccc",
      "incomplete_value": true,
      "site": "005a5cd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:87:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a3a9c",
      "incomplete_value": true,
      "site": "005a3aa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:332:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 74,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a58f8",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a5a60",
      "READ",
      [
        "storage",
        "002a9e38",
        null,
        "string"
      ]
    ],
    [
      "005a5bcc",
      "READ",
      [
        "storage",
        "002b71a8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a58f8",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a5a60",
      "READ",
      [
        "storage",
        "002aaa97",
        null,
        "string"
      ]
    ],
    [
      "005a5bcc",
      "READ",
      [
        "storage",
        "002b7f88",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a36bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md#insn-005a36bc) · [`005a36f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md#insn-005a36f4) · [`005a3710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md#insn-005a3710)
- 新版 [`005a58ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md#insn-005a58ec) · [`005a5924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md#insn-005a5924) · [`005a5940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md#insn-005a5940)

~~~diff
- 005a36bc ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a36bc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a36bc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a36bc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a58ec ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a58ec ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a58ec ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a58ec ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a36bc bytes 4a550691
+ 005a58ec bytes 4ad53d91
- 005a36f4 ["INT_ADD", "register:40f0:8", ["const:5a36f4:8", "const:4:8"]]
- 005a36f4 ["CALL", null, ["callee:0044362c:8"]]
+ 005a5924 ["INT_ADD", "register:40f0:8", ["const:5a5924:8", "const:4:8"]]
+ 005a5924 ["CALL", null, ["callee:0044362c:8"]]
- 005a36f4 bytes 4277fa97
+ 005a5924 bytes 4277fa97
- 005a3710 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a3710 ["INT_ADD", "register:40f0:8", ["const:5a3710:8", "const:4:8"]]
- 005a3710 ["CALLIND", null, ["register:0:8"]]
+ 005a5940 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a5940 ["INT_ADD", "register:40f0:8", ["const:5a5940:8", "const:4:8"]]
+ 005a5940 ["CALLIND", null, ["register:0:8"]]
- 005a3710 bytes 00013fd6
+ 005a5940 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdfa5e7e848f6b293220d282fe671644"></a>

### [`005a4308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md) → [`005a6538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6538.md) FUN_005a6538

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6554",
      "incomplete_value": false,
      "site": "005a655c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4324",
      "incomplete_value": false,
      "site": "005a432c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c38:8"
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
      "definition_site": "005a656c",
      "incomplete_value": true,
      "site": "005a656c",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a433c",
      "incomplete_value": true,
      "site": "005a433c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a655c",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ],
    [
      "005a656c",
      "DATA",
      [
        "storage",
        "00c6fb30",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a655c",
      "DATA",
      [
        "storage",
        "00c73558",
        null,
        "undefined *"
      ]
    ],
    [
      "005a656c",
      "DATA",
      [
        "storage",
        "00c73450",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md#insn-005a431c) · [`005a4320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md#insn-005a4320) · [`005a4324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md#insn-005a4324)
- 新版 [`005a654c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6538.md#insn-005a654c) · [`005a6550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6538.md#insn-005a6550) · [`005a6554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6538.md#insn-005a6554)

~~~diff
- 005a431c ["INT_ADD", "register:40f0:8", ["const:5a431c:8", "const:4:8"]]
- 005a431c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a654c ["INT_ADD", "register:40f0:8", ["const:5a654c:8", "const:4:8"]]
+ 005a654c ["CALL", null, ["callee:00c5cae0:8"]]
- 005a431c bytes a9d31a94
+ 005a654c bytes 65d91a94
- 005a4320 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6550 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a4320 bytes 483600f0
+ 005a6550 bytes 683600b0
- 005a4324 ["COPY", "tmp:0:8", ["const:c38:8"]]
- 005a4324 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4324 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4324 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6554 ["COPY", "tmp:0:8", ["const:558:8"]]
+ 005a6554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4324 bytes 08e13091
+ 005a6554 bytes 08611591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-671d34ae49cf7468a373b5da38ffb706"></a>

### [`005a43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md) → [`005a65d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a65d0.md) FUN_005a65d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a6604",
      "incomplete_value": false,
      "site": "005a6608",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a43d4",
      "incomplete_value": false,
      "site": "005a43d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a6608",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6608",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a43c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43c0) · [`005a43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43c8) · [`005a43d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43d0)
- 新版 [`005a65f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a65d0.md#insn-005a65f0) · [`005a65f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a65d0.md#insn-005a65f8) · [`005a6600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a65d0.md#insn-005a6600)

~~~diff
- 005a43c0 ["INT_ADD", "register:40f0:8", ["const:5a43c0:8", "const:4:8"]]
- 005a43c0 ["CALL", null, ["callee:005a6aa8:8"]]
+ 005a65f0 ["INT_ADD", "register:40f0:8", ["const:5a65f0:8", "const:4:8"]]
+ 005a65f0 ["CALL", null, ["callee:005a6aa8:8"]]
- 005a43c0 bytes 2e010094
+ 005a65f0 bytes 2e010094
- 005a43c8 ["INT_ADD", "register:40f0:8", ["const:5a43c8:8", "const:4:8"]]
- 005a43c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a65f8 ["INT_ADD", "register:40f0:8", ["const:5a65f8:8", "const:4:8"]]
+ 005a65f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a43c8 bytes 86d31a94
+ 005a65f8 bytes 42d91a94
- 005a43d0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a6600 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a43d0 bytes 493600d0
+ 005a6600 bytes 69360090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22b4d2a5bccfa3cd28145852db574e7b"></a>

### [`005a43fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md) → [`005a662c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a662c.md) FUN_005a662c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6660",
      "incomplete_value": false,
      "site": "005a6664",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4430",
      "incomplete_value": false,
      "site": "005a4434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a6664",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6664",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a441c) · [`005a4424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a4424) · [`005a442c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a442c)
- 新版 [`005a664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a662c.md#insn-005a664c) · [`005a6654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a662c.md#insn-005a6654) · [`005a665c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a662c.md#insn-005a665c)

~~~diff
- 005a441c ["INT_ADD", "register:40f0:8", ["const:5a441c:8", "const:4:8"]]
- 005a441c ["CALL", null, ["callee:005a6aa8:8"]]
+ 005a664c ["INT_ADD", "register:40f0:8", ["const:5a664c:8", "const:4:8"]]
+ 005a664c ["CALL", null, ["callee:005a6aa8:8"]]
- 005a441c bytes 17010094
+ 005a664c bytes 17010094
- 005a4424 ["INT_ADD", "register:40f0:8", ["const:5a4424:8", "const:4:8"]]
- 005a4424 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6654 ["INT_ADD", "register:40f0:8", ["const:5a6654:8", "const:4:8"]]
+ 005a6654 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4424 bytes 6fd31a94
+ 005a6654 bytes 2bd91a94
- 005a442c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a665c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a442c bytes 493600d0
+ 005a665c bytes 69360090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-284bbc06875c0e32506c36d16bbea3bd"></a>

### [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) → [`005a680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md) FUN_005a680c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) [`005a6b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md) [`0079f3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f3b8.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005a6818",
      "incomplete_value": false,
      "site": "005a681c",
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
      "definition_site": "005a45e8",
      "incomplete_value": false,
      "site": "005a45ec",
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
      "005a6818",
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
      "005a6818",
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

- 旧版 [`005a45ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45ec) · [`005a45e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45e4) · [`005a45e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45e8)
- 新版 [`005a681c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md#insn-005a681c) · [`005a6814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md#insn-005a6814) · [`005a6818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md#insn-005a6818)

~~~diff
- 005a45ec ["INT_ADD", "register:40f0:8", ["const:5a45ec:8", "const:4:8"]]
- 005a45ec ["CALL", null, ["callee:0043dd18:8"]]
+ 005a681c ["INT_ADD", "register:40f0:8", ["const:5a681c:8", "const:4:8"]]
+ 005a681c ["CALL", null, ["callee:0043dd18:8"]]
- 005a45ec bytes 3f5dfa97
+ 005a681c bytes 3f5dfa97
- 005a45e4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005a6814 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005a45e4 bytes 80e8fff0
+ 005a6814 bytes 80e8ffd0
- 005a45e8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005a45e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a45e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a45e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a6818 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005a6818 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a6818 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a6818 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a45e8 bytes 001c3f91
+ 005a6818 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a132d73f3b1fe85f33e25dd38f6b22d"></a>

### [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) → [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) FUN_005a69f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 19件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) [`0079db1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079db1c.md) [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 19件 [`005a58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) [`0079f71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f71c.md) [`0079fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fd74.md) [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005a6a04",
      "incomplete_value": false,
      "site": "005a6a08",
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
      "definition_site": "005a47d4",
      "incomplete_value": false,
      "site": "005a47d8",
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
      "005a6a04",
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
      "005a6a04",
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

- 旧版 [`005a47d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d8) · [`005a47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d0) · [`005a47d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d4)
- 新版 [`005a6a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md#insn-005a6a08) · [`005a6a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md#insn-005a6a00) · [`005a6a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md#insn-005a6a04)

~~~diff
- 005a47d8 ["INT_ADD", "register:40f0:8", ["const:5a47d8:8", "const:4:8"]]
- 005a47d8 ["CALL", null, ["callee:0043dd18:8"]]
+ 005a6a08 ["INT_ADD", "register:40f0:8", ["const:5a6a08:8", "const:4:8"]]
+ 005a6a08 ["CALL", null, ["callee:0043dd18:8"]]
- 005a47d8 bytes c45cfa97
+ 005a6a08 bytes c45cfa97
- 005a47d0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005a6a00 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005a47d0 bytes 80e8fff0
+ 005a6a00 bytes 80e8ffd0
- 005a47d4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005a47d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a47d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a47d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a6a04 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005a6a04 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a6a04 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a6a04 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a47d4 bytes 001c3f91
+ 005a6a04 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97638a0a12fd859b2ff71bb55fbdb234"></a>

### [`005a4c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md) → [`005a6ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6ebc.md) FUN_005a6ebc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) · 呼出先 3件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005a58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md) · 呼出先 3件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6f3c",
      "incomplete_value": false,
      "site": "005a6f3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:430:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4d0c",
      "incomplete_value": false,
      "site": "005a4d0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b10:8"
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
      "005a6f00",
      "DATA",
      [
        "storage",
        "00c6fbe8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6f3c",
      "DATA",
      [
        "storage",
        "00c6fb10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6f00",
      "DATA",
      [
        "storage",
        "00c73508",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6f3c",
      "DATA",
      [
        "storage",
        "00c73430",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cb4) · [`005a4cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cc0) · [`005a4cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cc4)
- 新版 [`005a6ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6ebc.md#insn-005a6ee4) · [`005a6ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6ebc.md#insn-005a6ef0) · [`005a6ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6ebc.md#insn-005a6ef4)

~~~diff
- 005a4cb4 ["INT_ADD", "register:40f0:8", ["const:5a4cb4:8", "const:4:8"]]
- 005a4cb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a6ee4 ["INT_ADD", "register:40f0:8", ["const:5a6ee4:8", "const:4:8"]]
+ 005a6ee4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a4cb4 bytes 43d11a94
+ 005a6ee4 bytes ffd61a94
- 005a4cc0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6ef0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a4cc0 bytes 483600f0
+ 005a6ef0 bytes 683600b0
- 005a4cc4 ["COPY", "tmp:0:8", ["const:be8:8"]]
- 005a4cc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4cc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4cc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6ef4 ["COPY", "tmp:0:8", ["const:508:8"]]
+ 005a6ef4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6ef4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6ef4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4cc4 bytes 08a12f91
+ 005a6ef4 bytes 08211491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45c7c58275d47ba8528ae582383c5382"></a>

### [`005a4d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4d6c.md) → [`005a6f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6f9c.md) FUN_005a6f9c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a6fa0",
      "incomplete_value": false,
      "site": "005a6fa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:508:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4d70",
      "incomplete_value": false,
      "site": "005a4d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:be8:8"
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
      "005a6fa4",
      "DATA",
      [
        "storage",
        "00c6fbe8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6fa4",
      "DATA",
      [
        "storage",
        "00c73508",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4d6c.md#insn-005a4d6c) · [`005a4d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4d6c.md#insn-005a4d70)
- 新版 [`005a6f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6f9c.md#insn-005a6f9c) · [`005a6fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6f9c.md#insn-005a6fa0)

~~~diff
- 005a4d6c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6f9c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a4d6c bytes 483600f0
+ 005a6f9c bytes 683600b0
- 005a4d70 ["COPY", "tmp:0:8", ["const:be8:8"]]
- 005a4d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6fa0 ["COPY", "tmp:0:8", ["const:508:8"]]
+ 005a6fa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6fa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6fa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4d70 bytes 08a12f91
+ 005a6fa0 bytes 08211491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d30ef2e65650048df331c9d4e4990a5"></a>

### [`005a4dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md) → [`005a6fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6fdc.md) FUN_005a6fdc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a7010",
      "incomplete_value": false,
      "site": "005a7014",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4de0",
      "incomplete_value": false,
      "site": "005a4de4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a7014",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a7014",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4dcc) · [`005a4dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4dd4) · [`005a4ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4ddc)
- 新版 [`005a6ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6fdc.md#insn-005a6ffc) · [`005a7004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6fdc.md#insn-005a7004) · [`005a700c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6fdc.md#insn-005a700c)

~~~diff
- 005a4dcc ["INT_ADD", "register:40f0:8", ["const:5a4dcc:8", "const:4:8"]]
- 005a4dcc ["CALL", null, ["callee:005a6aa8:8"]]
+ 005a6ffc ["INT_ADD", "register:40f0:8", ["const:5a6ffc:8", "const:4:8"]]
+ 005a6ffc ["CALL", null, ["callee:005a6aa8:8"]]
- 005a4dcc bytes abfeff97
+ 005a6ffc bytes abfeff97
- 005a4dd4 ["INT_ADD", "register:40f0:8", ["const:5a4dd4:8", "const:4:8"]]
- 005a4dd4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a7004 ["INT_ADD", "register:40f0:8", ["const:5a7004:8", "const:4:8"]]
+ 005a7004 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4dd4 bytes 03d11a94
+ 005a7004 bytes bfd61a94
- 005a4ddc ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a700c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a4ddc bytes 493600d0
+ 005a700c bytes 493600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e2abe078a16392ed92c74b947e7a7bd"></a>

### [`005a4e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e0c.md) → [`005a703c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a703c.md) FUN_005a703c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a7040",
      "incomplete_value": false,
      "site": "005a7044",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4e10",
      "incomplete_value": false,
      "site": "005a4e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c38:8"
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
      "005a7044",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7044",
      "DATA",
      [
        "storage",
        "00c73558",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e0c.md#insn-005a4e0c) · [`005a4e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e0c.md#insn-005a4e10)
- 新版 [`005a703c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a703c.md#insn-005a703c) · [`005a7040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a703c.md#insn-005a7040)

~~~diff
- 005a4e0c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a703c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a4e0c bytes 483600f0
+ 005a703c bytes 68360090
- 005a4e10 ["COPY", "tmp:0:8", ["const:c38:8"]]
- 005a4e10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7040 ["COPY", "tmp:0:8", ["const:558:8"]]
+ 005a7040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4e10 bytes 08e13091
+ 005a7040 bytes 08611591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c80df1c3f796350662bc2e4919e766b"></a>

### [`005a4e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md) → [`005a704c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a704c.md) FUN_005a704c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a705c",
      "incomplete_value": true,
      "site": "005a7064",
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
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4e2c",
      "incomplete_value": true,
      "site": "005a4e34",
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
            "const:c38:8"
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
      "005a7064",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7064",
      "DATA",
      [
        "storage",
        "00c73558",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md#insn-005a4e28) · [`005a4e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md#insn-005a4e2c) · [`005a4e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md#insn-005a4e38)
- 新版 [`005a7058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a704c.md#insn-005a7058) · [`005a705c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a704c.md#insn-005a705c) · [`005a7068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a704c.md#insn-005a7068)

~~~diff
- 005a4e28 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a7058 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a4e28 bytes 483600f0
+ 005a7058 bytes 68360090
- 005a4e2c ["COPY", "tmp:0:8", ["const:c38:8"]]
- 005a4e2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a705c ["COPY", "tmp:0:8", ["const:558:8"]]
+ 005a705c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a705c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a705c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4e2c bytes 08e13091
+ 005a705c bytes 08611591
- 005a4e38 ["INT_ADD", "register:40f0:8", ["const:5a4e38:8", "const:4:8"]]
- 005a4e38 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a7068 ["INT_ADD", "register:40f0:8", ["const:5a7068:8", "const:4:8"]]
+ 005a7068 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a4e38 bytes e6d01a94
+ 005a7068 bytes a2d61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdd4e3182c20fde005b319c3d4988243"></a>

### [`005a4e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md) → [`005a7084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7084.md) _INIT_49

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7140",
      "incomplete_value": true,
      "site": "005a715c",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:238:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4f10",
      "incomplete_value": true,
      "site": "005a4f2c",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:5b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a70c0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a70e4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a7104",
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
      "005a70c0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a70e4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a7104",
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

- 旧版 [`005a4e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md#insn-005a4e7c) · [`005a4e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md#insn-005a4e80) · [`005a4e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md#insn-005a4e88)
- 新版 [`005a70ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7084.md#insn-005a70ac) · [`005a70b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7084.md#insn-005a70b0)

~~~diff
- 005a4e7c ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a70ac ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a4e7c bytes 133800f0
+ 005a70ac bytes 33380090
- 005a4e80 ["COPY", "tmp:0:8", ["const:a60:8"]]
- 005a4e80 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a4e80 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a4e80 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a70b0 ["COPY", "tmp:0:8", ["const:7a0:8"]]
+ 005a70b0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a70b0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a70b0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a4e80 bytes 73822991
+ 005a70b0 bytes 73821e91
- 005a4e88 ["COPY", "register:4048:8", ["const:2b7000:8"]]
- 005a4e88 bytes 89e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20b0f952c42a70c6e00cdf5703f5d3b3"></a>

### [`005a5388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md) → [`005a75b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a75b8.md) FUN_005a75b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`007b0b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a75d4",
      "incomplete_value": false,
      "site": "005a75d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a53a4",
      "incomplete_value": false,
      "site": "005a53a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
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
      "005a75d8",
      "DATA",
      [
        "storage",
        "00c6fca8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a75d8",
      "DATA",
      [
        "storage",
        "00c735c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a539c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md#insn-005a539c) · [`005a53a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md#insn-005a53a0) · [`005a53a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md#insn-005a53a4)
- 新版 [`005a75cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a75b8.md#insn-005a75cc) · [`005a75d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a75b8.md#insn-005a75d0) · [`005a75d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a75b8.md#insn-005a75d4)

~~~diff
- 005a539c ["INT_ADD", "register:40f0:8", ["const:5a539c:8", "const:4:8"]]
- 005a539c ["CALL", null, ["callee:0059dea8:8"]]
+ 005a75cc ["INT_ADD", "register:40f0:8", ["const:5a75cc:8", "const:4:8"]]
+ 005a75cc ["CALL", null, ["callee:0059dea8:8"]]
- 005a539c bytes 37daff97
+ 005a75cc bytes 37daff97
- 005a53a0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a75d0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a53a0 bytes 483600d0
+ 005a75d0 bytes 68360090
- 005a53a4 ["COPY", "tmp:0:8", ["const:ca8:8"]]
- 005a53a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a53a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a53a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a75d4 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 005a75d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a75d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a75d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a53a4 bytes 08a13291
+ 005a75d4 bytes 08211791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c36097cf350e959c7debc421945e7a5f"></a>

### [`005a53d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md) → [`005a7604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7604.md) FUN_005a7604

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7610",
      "incomplete_value": true,
      "site": "005a7620",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:da1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a53e0",
      "incomplete_value": true,
      "site": "005a53f0",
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
                "const:fe2:8"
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
      "005a7610",
      "READ",
      [
        "storage",
        "002b4fe2",
        null,
        "string"
      ]
    ],
    [
      "005a7618",
      "READ",
      [
        "storage",
        "002b4ff0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a7610",
      "READ",
      [
        "storage",
        "002b5da1",
        null,
        "string"
      ]
    ],
    [
      "005a7618",
      "READ",
      [
        "storage",
        "002b5daf",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a53d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md#insn-005a53d8) · [`005a53dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md#insn-005a53dc)
- 新版 [`005a7608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7604.md#insn-005a7608) · [`005a760c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7604.md#insn-005a760c)

~~~diff
- 005a53d8 ["COPY", "register:4050:8", ["const:2b4000:8"]]
+ 005a7608 ["COPY", "register:4050:8", ["const:2b5000:8"]]
- 005a53d8 bytes 6ae8fff0
+ 005a7608 bytes 6ae8ffd0
- 005a53dc ["COPY", "tmp:0:8", ["const:fe2:8"]]
- 005a53dc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a53dc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a53dc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a760c ["COPY", "tmp:0:8", ["const:da1:8"]]
+ 005a760c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a760c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a760c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a53dc bytes 4a893f91
+ 005a760c bytes 4a853691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8506f6667bc30dea450c171ff6547466"></a>

### [`005a5500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md) → [`005a7730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7730.md) FUN_005a7730

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a774c",
      "incomplete_value": false,
      "site": "005a7754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a551c",
      "incomplete_value": false,
      "site": "005a5524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7764",
      "incomplete_value": false,
      "site": "005a7764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:620:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5534",
      "incomplete_value": false,
      "site": "005a5534",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a7754",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7764",
      "DATA",
      [
        "storage",
        "00c6fd00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a7754",
      "DATA",
      [
        "storage",
        "00c736d0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7764",
      "DATA",
      [
        "storage",
        "00c73620",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md#insn-005a5514) · [`005a5518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md#insn-005a5518) · [`005a551c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md#insn-005a551c)
- 新版 [`005a7744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7730.md#insn-005a7744) · [`005a7748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7730.md#insn-005a7748) · [`005a774c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7730.md#insn-005a774c)

~~~diff
- 005a5514 ["INT_ADD", "register:40f0:8", ["const:5a5514:8", "const:4:8"]]
- 005a5514 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a7744 ["INT_ADD", "register:40f0:8", ["const:5a7744:8", "const:4:8"]]
+ 005a7744 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a5514 bytes 2bcf1a94
+ 005a7744 bytes e7d41a94
- 005a5518 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a7748 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a5518 bytes 483600d0
+ 005a7748 bytes 68360090
- 005a551c ["COPY", "tmp:0:8", ["const:db0:8"]]
- 005a551c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a551c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a551c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a774c ["COPY", "tmp:0:8", ["const:6d0:8"]]
+ 005a774c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a774c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a774c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a551c bytes 08c13691
+ 005a774c bytes 08411b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9fd83df0f17f004e5a8399d349e7311"></a>

### [`005a5548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md) → [`005a7778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7778.md) FUN_005a7778

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a77a4",
      "incomplete_value": false,
      "site": "005a77a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a5574",
      "incomplete_value": false,
      "site": "005a5578",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005a77a8",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a77a8",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a5564) · [`005a5568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a5568) · [`005a556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a556c)
- 新版 [`005a7794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7778.md#insn-005a7794) · [`005a7798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7778.md#insn-005a7798) · [`005a779c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7778.md#insn-005a779c)

~~~diff
- 005a5564 ["INT_ADD", "register:40f0:8", ["const:5a5564:8", "const:4:8"]]
- 005a5564 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a7794 ["INT_ADD", "register:40f0:8", ["const:5a7794:8", "const:4:8"]]
+ 005a7794 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a5564 bytes 1fcf1a94
+ 005a7794 bytes dbd41a94
- 005a5568 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a7798 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a5568 bytes 483600b0
+ 005a7798 bytes 483600f0
- 005a556c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a556c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a556c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a556c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a779c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a779c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a779c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a779c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a556c bytes 08013591
+ 005a779c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c3730c3241bf789822b86f3d16b64e8"></a>

### [`005a55ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md) → [`005a77dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a77dc.md) FUN_005a77dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a7808",
      "incomplete_value": false,
      "site": "005a780c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a55d8",
      "incomplete_value": false,
      "site": "005a55dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005a780c",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a780c",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a55c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55c8) · [`005a55cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55cc) · [`005a55d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55d0)
- 新版 [`005a77f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a77dc.md#insn-005a77f8) · [`005a77fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a77dc.md#insn-005a77fc) · [`005a7800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a77dc.md#insn-005a7800)

~~~diff
- 005a55c8 ["INT_ADD", "register:40f0:8", ["const:5a55c8:8", "const:4:8"]]
- 005a55c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a77f8 ["INT_ADD", "register:40f0:8", ["const:5a77f8:8", "const:4:8"]]
+ 005a77f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a55c8 bytes 06cf1a94
+ 005a77f8 bytes c2d41a94
- 005a55cc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a77fc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a55cc bytes 483600b0
+ 005a77fc bytes 483600f0
- 005a55d0 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a55d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a55d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a55d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7800 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a7800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a55d0 bytes 08013591
+ 005a7800 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d14310d8fc13daff6a024bf67465b059"></a>

### [`005a560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md) → [`005a783c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a783c.md) FUN_005a783c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a7844",
      "incomplete_value": false,
      "site": "005a7848",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5614",
      "incomplete_value": false,
      "site": "005a5618",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a7848",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a7848",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md#insn-005a5610) · [`005a5614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md#insn-005a5614) · [`005a5638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md#insn-005a5638)
- 新版 [`005a7840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a783c.md#insn-005a7840) · [`005a7844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a783c.md#insn-005a7844) · [`005a7868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a783c.md#insn-005a7868)

~~~diff
- 005a5610 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a7840 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a5610 bytes 493600b0
+ 005a7840 bytes 493600f0
- 005a5614 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a5614 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5614 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5614 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a7844 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a7844 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a7844 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a7844 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5614 bytes 29c13491
+ 005a7844 bytes 29411991
- 005a5638 ["INT_ADD", "register:40f0:8", ["const:5a5638:8", "const:4:8"]]
- 005a5638 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a7868 ["INT_ADD", "register:40f0:8", ["const:5a7868:8", "const:4:8"]]
+ 005a7868 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a5638 bytes eace1a94
+ 005a7868 bytes a6d41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a32a310ca2a0df493ec97b652a144a8d"></a>

### [`005a564c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md) → [`005a787c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a787c.md) FUN_005a787c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a51e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a51e4.md) · 呼出先 4件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005a7414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7414.md) · 呼出先 4件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a78b8",
      "incomplete_value": false,
      "site": "005a78c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5688",
      "incomplete_value": false,
      "site": "005a5690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a78fc",
      "incomplete_value": false,
      "site": "005a7900",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:5a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a56cc",
      "incomplete_value": false,
      "site": "005a56d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a78c0",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7900",
      "DATA",
      [
        "storage",
        "00c6fc88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a78c0",
      "DATA",
      [
        "storage",
        "00c73680",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7900",
      "DATA",
      [
        "storage",
        "00c735a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a5680) · [`005a5684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a5684) · [`005a5688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a5688)
- 新版 [`005a78b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a787c.md#insn-005a78b0) · [`005a78b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a787c.md#insn-005a78b4) · [`005a78b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a787c.md#insn-005a78b8)

~~~diff
- 005a5680 ["INT_ADD", "register:40f0:8", ["const:5a5680:8", "const:4:8"]]
- 005a5680 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a78b0 ["INT_ADD", "register:40f0:8", ["const:5a78b0:8", "const:4:8"]]
+ 005a78b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a5680 bytes d0ce1a94
+ 005a78b0 bytes 8cd41a94
- 005a5684 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a78b4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a5684 bytes 483600d0
+ 005a78b4 bytes 68360090
- 005a5688 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005a5688 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5688 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5688 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a78b8 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005a78b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a78b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a78b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5688 bytes 08813591
+ 005a78b8 bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb30f1235fb9ca64a164b202f2bb31c4"></a>

### [`005a574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a574c.md) → [`005a797c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a797c.md) FUN_005a797c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a7980",
      "incomplete_value": false,
      "site": "005a7984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5750",
      "incomplete_value": false,
      "site": "005a5754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "005a7984",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7984",
      "DATA",
      [
        "storage",
        "00c73680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a574c.md#insn-005a574c) · [`005a5750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a574c.md#insn-005a5750)
- 新版 [`005a797c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a797c.md#insn-005a797c) · [`005a7980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a797c.md#insn-005a7980)

~~~diff
- 005a574c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a797c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a574c bytes 483600d0
+ 005a797c bytes 68360090
- 005a5750 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005a5750 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5750 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5750 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7980 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005a7980 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7980 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7980 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5750 bytes 08813591
+ 005a7980 bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df06f5f4ee6ea44b501bfdf4dd5b1d98"></a>

### [`005a575c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md) → [`005a798c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a798c.md) FUN_005a798c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a799c",
      "incomplete_value": false,
      "site": "005a79a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a576c",
      "incomplete_value": false,
      "site": "005a5774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "005a79a4",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a79a4",
      "DATA",
      [
        "storage",
        "00c73680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md#insn-005a5768) · [`005a576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md#insn-005a576c) · [`005a5778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md#insn-005a5778)
- 新版 [`005a7998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a798c.md#insn-005a7998) · [`005a799c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a798c.md#insn-005a799c) · [`005a79a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a798c.md#insn-005a79a8)

~~~diff
- 005a5768 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a7998 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a5768 bytes 483600d0
+ 005a7998 bytes 68360090
- 005a576c ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005a576c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a576c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a576c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a799c ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005a799c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a799c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a799c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a576c bytes 08813591
+ 005a799c bytes 08011a91
- 005a5778 ["INT_ADD", "register:40f0:8", ["const:5a5778:8", "const:4:8"]]
- 005a5778 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a79a8 ["INT_ADD", "register:40f0:8", ["const:5a79a8:8", "const:4:8"]]
+ 005a79a8 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a5778 bytes 96ce1a94
+ 005a79a8 bytes 52d41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07bc0bfb8bffd69c516ba56ffec3cc38"></a>

### [`005a578c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a578c.md) → [`005a79bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79bc.md) FUN_005a79bc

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
      "definition_site": "005a79c4",
      "incomplete_value": false,
      "site": "005a79c8",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5794",
      "incomplete_value": false,
      "site": "005a5798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a79c8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a79c8",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a578c.md#insn-005a5790) · [`005a5794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a578c.md#insn-005a5794)
- 新版 [`005a79c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79bc.md#insn-005a79c0) · [`005a79c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79bc.md#insn-005a79c4)

~~~diff
- 005a5790 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a79c0 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a5790 bytes 493600b0
+ 005a79c0 bytes 493600f0
- 005a5794 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a5794 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5794 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5794 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a79c4 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a79c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a79c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a79c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5794 bytes 29c13491
+ 005a79c4 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce43ac971aa4bef619e1578feba6c681"></a>

### [`005a57b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57b0.md) → [`005a79e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79e0.md) FUN_005a79e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a79e4",
      "incomplete_value": false,
      "site": "005a79e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a57b4",
      "incomplete_value": false,
      "site": "005a57b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:db0:8"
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
      "005a79e8",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a79e8",
      "DATA",
      [
        "storage",
        "00c736d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a57b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57b0.md#insn-005a57b0) · [`005a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57b0.md#insn-005a57b4)
- 新版 [`005a79e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79e0.md#insn-005a79e0) · [`005a79e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79e0.md#insn-005a79e4)

~~~diff
- 005a57b0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a79e0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a57b0 bytes 483600d0
+ 005a79e0 bytes 68360090
- 005a57b4 ["COPY", "tmp:0:8", ["const:db0:8"]]
- 005a57b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a57b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a57b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a79e4 ["COPY", "tmp:0:8", ["const:6d0:8"]]
+ 005a79e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a79e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a79e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a57b4 bytes 08c13691
+ 005a79e4 bytes 08411b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3b536964ff416c6e3e503946ced6eed"></a>

### [`005a57c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md) → [`005a79f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79f0.md) FUN_005a79f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7a00",
      "incomplete_value": true,
      "site": "005a7a08",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a57d0",
      "incomplete_value": true,
      "site": "005a57d8",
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
            "const:db0:8"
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
      "005a7a08",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7a08",
      "DATA",
      [
        "storage",
        "00c736d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a57cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md#insn-005a57cc) · [`005a57d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md#insn-005a57d0) · [`005a57dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md#insn-005a57dc)
- 新版 [`005a79fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79f0.md#insn-005a79fc) · [`005a7a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79f0.md#insn-005a7a00) · [`005a7a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a79f0.md#insn-005a7a0c)

~~~diff
- 005a57cc ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a79fc ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a57cc bytes 483600d0
+ 005a79fc bytes 68360090
- 005a57d0 ["COPY", "tmp:0:8", ["const:db0:8"]]
- 005a57d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a57d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a57d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7a00 ["COPY", "tmp:0:8", ["const:6d0:8"]]
+ 005a7a00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7a00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7a00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a57d0 bytes 08c13691
+ 005a7a00 bytes 08411b91
- 005a57dc ["INT_ADD", "register:40f0:8", ["const:5a57dc:8", "const:4:8"]]
- 005a57dc ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a7a0c ["INT_ADD", "register:40f0:8", ["const:5a7a0c:8", "const:4:8"]]
+ 005a7a0c ["CALL", null, ["callee:00c5caf0:8"]]
- 005a57dc bytes 7dce1a94
+ 005a7a0c bytes 39d41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d16195a5f776ce9fd14d92f756dc3ce"></a>

### [`005a57f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md) → [`005a7a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7a28.md) _INIT_50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7a64",
      "incomplete_value": true,
      "site": "005a7a80",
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
      "definition_site": "005a5834",
      "incomplete_value": true,
      "site": "005a5850",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a7c48",
      "incomplete_value": false,
      "site": "005a7c5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5a18",
      "incomplete_value": false,
      "site": "005a5a2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a7c50",
      "incomplete_value": false,
      "site": "005a7c5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:cab000:8"
          ],
          [
            "leaf",
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5a20",
      "incomplete_value": false,
      "site": "005a5a2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:a78:8"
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
      "005a7a64",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a7a88",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a7aa8",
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
      "005a7a64",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a7a88",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a7aa8",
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

- 旧版 [`005a5a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md#insn-005a5a2c) · [`005a5820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md#insn-005a5820) · [`005a5824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md#insn-005a5824)
- 新版 [`005a7c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7a28.md#insn-005a7c5c) · [`005a7a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7a28.md#insn-005a7a50) · [`005a7a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7a28.md#insn-005a7a54)

~~~diff
- 005a5a2c ["INT_ADD", "register:40f0:8", ["const:5a5a2c:8", "const:4:8"]]
- 005a5a2c ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a7c5c ["INT_ADD", "register:40f0:8", ["const:5a7c5c:8", "const:4:8"]]
+ 005a7c5c ["CALL", null, ["callee:00c5ca80:8"]]
- 005a5a2c bytes cdcd1a94
+ 005a7c5c bytes 89d31a94
- 005a5820 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a7a50 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a5820 bytes 133800d0
+ 005a7a50 bytes 33380090
- 005a5824 ["COPY", "tmp:0:8", ["const:a78:8"]]
- 005a5824 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a5824 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a5824 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a7a54 ["COPY", "tmp:0:8", ["const:7b8:8"]]
+ 005a7a54 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a7a54 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a7a54 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a5824 bytes 73e22991
+ 005a7a54 bytes 73e21e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47bc193d715ca3c8a5666c850b8ebf6f"></a>

### [`005a5d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md) → [`005a7f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7f5c.md) FUN_005a7f5c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`007ad8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`007aff18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007aff18.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7f78",
      "incomplete_value": false,
      "site": "005a7f7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d48",
      "incomplete_value": false,
      "site": "005a5d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "005a7f7c",
      "DATA",
      [
        "storage",
        "00c6fe20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7f7c",
      "DATA",
      [
        "storage",
        "00c73740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md#insn-005a5d40) · [`005a5d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md#insn-005a5d44) · [`005a5d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md#insn-005a5d48)
- 新版 [`005a7f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7f5c.md#insn-005a7f70) · [`005a7f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7f5c.md#insn-005a7f74) · [`005a7f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7f5c.md#insn-005a7f78)

~~~diff
- 005a5d40 ["INT_ADD", "register:40f0:8", ["const:5a5d40:8", "const:4:8"]]
- 005a5d40 ["CALL", null, ["callee:0059dea8:8"]]
+ 005a7f70 ["INT_ADD", "register:40f0:8", ["const:5a7f70:8", "const:4:8"]]
+ 005a7f70 ["CALL", null, ["callee:0059dea8:8"]]
- 005a5d40 bytes ced7ff97
+ 005a7f70 bytes ced7ff97
- 005a5d44 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a7f74 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a5d44 bytes 483600d0
+ 005a7f74 bytes 68360090
- 005a5d48 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 005a5d48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5d48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5d48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7f78 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 005a7f78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7f78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7f78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5d48 bytes 08813891
+ 005a7f78 bytes 08011d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85590284b31411121e42f6be491d2e17"></a>

### [`005a5d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d78.md) → [`005a7fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7fa8.md) FUN_005a7fa8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7fc4",
      "incomplete_value": true,
      "site": "005a7fc4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:3a2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d94",
      "incomplete_value": true,
      "site": "005a5d94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6f8:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005a7fc8",
      "incomplete_value": true,
      "site": "005a7fc8",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d98",
      "incomplete_value": true,
      "site": "005a5d98",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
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
      "005a7fb4",
      "READ",
      [
        "storage",
        "002a56f8",
        null,
        "string"
      ]
    ],
    [
      "005a7fbc",
      "READ",
      [
        "storage",
        "002a56fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a7fb4",
      "READ",
      [
        "storage",
        "002a63a2",
        null,
        "string"
      ]
    ],
    [
      "005a7fbc",
      "READ",
      [
        "storage",
        "002a63a7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d78.md#insn-005a5d7c) · [`005a5d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d78.md#insn-005a5d80)
- 新版 [`005a7fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7fa8.md#insn-005a7fac) · [`005a7fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7fa8.md#insn-005a7fb0)

~~~diff
- 005a5d7c ["COPY", "register:4050:8", ["const:2a5000:8"]]
+ 005a7fac ["COPY", "register:4050:8", ["const:2a6000:8"]]
- 005a5d7c bytes 0ae8ff90
+ 005a7fac bytes eae7fff0
- 005a5d80 ["COPY", "tmp:0:8", ["const:6f8:8"]]
- 005a5d80 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a5d80 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a5d80 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a7fb0 ["COPY", "tmp:0:8", ["const:3a2:8"]]
+ 005a7fb0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a7fb0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a7fb0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a5d80 bytes 4ae11b91
+ 005a7fb0 bytes 4a890e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21216a02520c7b9744e69c7d7b04ed87"></a>

### [`005a5dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md) → [`005a8000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8000.md) FUN_005a8000

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8050",
      "incomplete_value": true,
      "site": "005a8050",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:82f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5e20",
      "incomplete_value": true,
      "site": "005a5e20",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b78:8"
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
      "005a803c",
      "READ",
      [
        "storage",
        "002afb78",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a803c",
      "READ",
      [
        "storage",
        "002b082f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5dfc) · [`005a5e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5e00) · [`005a5e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5e04)
- 新版 [`005a802c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8000.md#insn-005a802c) · [`005a8030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8000.md#insn-005a8030) · [`005a8034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8000.md#insn-005a8034)

~~~diff
- 005a5dfc ["INT_ADD", "register:40f0:8", ["const:5a5dfc:8", "const:4:8"]]
- 005a5dfc ["CALL", null, ["callee:0059e4e4:8"]]
+ 005a802c ["INT_ADD", "register:40f0:8", ["const:5a802c:8", "const:4:8"]]
+ 005a802c ["CALL", null, ["callee:0059e4e4:8"]]
- 005a5dfc bytes 2ed9ff97
+ 005a802c bytes 2ed9ff97
- 005a5e00 ["COPY", "register:4048:8", ["const:2af000:8"]]
+ 005a8030 ["COPY", "register:4048:8", ["const:2b0000:8"]]
- 005a5e00 bytes 49e8ffd0
+ 005a8030 bytes 49e8ff90
- 005a5e04 ["COPY", "tmp:0:8", ["const:b78:8"]]
- 005a5e04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5e04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5e04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8034 ["COPY", "tmp:0:8", ["const:82f:8"]]
+ 005a8034 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8034 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8034 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5e04 bytes 29e12d91
+ 005a8034 bytes 29bd2091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21e9cbd5edcb002da593cbdd291c525b"></a>

### [`005a5ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md) → [`005a80d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a80d0.md) FUN_005a80d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a80ec",
      "incomplete_value": false,
      "site": "005a80f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5ebc",
      "incomplete_value": false,
      "site": "005a5ec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8104",
      "incomplete_value": false,
      "site": "005a8104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:798:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5ed4",
      "incomplete_value": false,
      "site": "005a5ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e78:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a80f4",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8104",
      "DATA",
      [
        "storage",
        "00c6fe78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a80f4",
      "DATA",
      [
        "storage",
        "00c73848",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8104",
      "DATA",
      [
        "storage",
        "00c73798",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5eb4) · [`005a5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5eb8) · [`005a5ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5ebc)
- 新版 [`005a80e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a80d0.md#insn-005a80e4) · [`005a80e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a80d0.md#insn-005a80e8) · [`005a80ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a80d0.md#insn-005a80ec)

~~~diff
- 005a5eb4 ["INT_ADD", "register:40f0:8", ["const:5a5eb4:8", "const:4:8"]]
- 005a5eb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a80e4 ["INT_ADD", "register:40f0:8", ["const:5a80e4:8", "const:4:8"]]
+ 005a80e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a5eb4 bytes c3cc1a94
+ 005a80e4 bytes 7fd21a94
- 005a5eb8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a80e8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a5eb8 bytes 483600d0
+ 005a80e8 bytes 483600f0
- 005a5ebc ["COPY", "tmp:0:8", ["const:f28:8"]]
- 005a5ebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a80ec ["COPY", "tmp:0:8", ["const:848:8"]]
+ 005a80ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a80ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a80ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc bytes 08a13c91
+ 005a80ec bytes 08212191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d38b85f18136a963bbfeb8ed76e4d8f6"></a>

### [`005a5fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md) → [`005a81dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a81dc.md) FUN_005a81dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a81e4",
      "incomplete_value": false,
      "site": "005a81e8",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5fb4",
      "incomplete_value": false,
      "site": "005a5fb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a81e8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a81e8",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md#insn-005a5fb0) · [`005a5fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md#insn-005a5fb4) · [`005a5fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md#insn-005a5fd8)
- 新版 [`005a81e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a81dc.md#insn-005a81e0) · [`005a81e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a81dc.md#insn-005a81e4) · [`005a8208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a81dc.md#insn-005a8208)

~~~diff
- 005a5fb0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a81e0 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a5fb0 bytes 493600b0
+ 005a81e0 bytes 493600d0
- 005a5fb4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a5fb4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5fb4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5fb4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a81e4 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a81e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a81e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a81e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5fb4 bytes 29c13491
+ 005a81e4 bytes 29411991
- 005a5fd8 ["INT_ADD", "register:40f0:8", ["const:5a5fd8:8", "const:4:8"]]
- 005a5fd8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a8208 ["INT_ADD", "register:40f0:8", ["const:5a8208:8", "const:4:8"]]
+ 005a8208 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a5fd8 bytes 82cc1a94
+ 005a8208 bytes 3ed21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89f2aea2d366a5336f5fd2195ec484c1"></a>

### [`005a5fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md) → [`005a821c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a821c.md) FUN_005a821c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a5b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5b88.md) · 呼出先 4件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005a7db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7db8.md) · 呼出先 4件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8258",
      "incomplete_value": false,
      "site": "005a8260",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:7f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6028",
      "incomplete_value": false,
      "site": "005a6030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a829c",
      "incomplete_value": false,
      "site": "005a82a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:720:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a606c",
      "incomplete_value": false,
      "site": "005a6070",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e00:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a8260",
      "DATA",
      [
        "storage",
        "00c6fed8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a82a0",
      "DATA",
      [
        "storage",
        "00c6fe00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8260",
      "DATA",
      [
        "storage",
        "00c737f8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a82a0",
      "DATA",
      [
        "storage",
        "00c73720",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6020) · [`005a6024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6024) · [`005a6028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6028)
- 新版 [`005a8250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a821c.md#insn-005a8250) · [`005a8254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a821c.md#insn-005a8254) · [`005a8258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a821c.md#insn-005a8258)

~~~diff
- 005a6020 ["INT_ADD", "register:40f0:8", ["const:5a6020:8", "const:4:8"]]
- 005a6020 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a8250 ["INT_ADD", "register:40f0:8", ["const:5a8250:8", "const:4:8"]]
+ 005a8250 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a6020 bytes 68cc1a94
+ 005a8250 bytes 24d21a94
- 005a6024 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8254 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a6024 bytes 483600b0
+ 005a8254 bytes 483600f0
- 005a6028 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 005a6028 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6028 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6028 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8258 ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 005a8258 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8258 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8258 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6028 bytes 08613b91
+ 005a8258 bytes 08e11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-966e2ec7e1c85c3ebcff245ac1417d54"></a>

### [`005a60ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a60ec.md) → [`005a831c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a831c.md) FUN_005a831c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a8320",
      "incomplete_value": false,
      "site": "005a8324",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:7f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a60f0",
      "incomplete_value": false,
      "site": "005a60f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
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
      "005a8324",
      "DATA",
      [
        "storage",
        "00c6fed8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8324",
      "DATA",
      [
        "storage",
        "00c737f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a60ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a60ec.md#insn-005a60ec) · [`005a60f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a60ec.md#insn-005a60f0)
- 新版 [`005a831c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a831c.md#insn-005a831c) · [`005a8320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a831c.md#insn-005a8320)

~~~diff
- 005a60ec ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a831c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a60ec bytes 483600b0
+ 005a831c bytes 483600f0
- 005a60f0 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 005a60f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a60f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a60f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8320 ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 005a8320 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8320 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8320 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a60f0 bytes 08613b91
+ 005a8320 bytes 08e11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39a87afb68f0e5881374365455029c01"></a>

### [`005a612c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a612c.md) → [`005a835c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a835c.md) FUN_005a835c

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
      "definition_site": "005a8364",
      "incomplete_value": false,
      "site": "005a8368",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6134",
      "incomplete_value": false,
      "site": "005a6138",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a8368",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8368",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a612c.md#insn-005a6130) · [`005a6134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a612c.md#insn-005a6134)
- 新版 [`005a8360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a835c.md#insn-005a8360) · [`005a8364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a835c.md#insn-005a8364)

~~~diff
- 005a6130 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a8360 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a6130 bytes 49360090
+ 005a8360 bytes 493600d0
- 005a6134 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a6134 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6134 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6134 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8364 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a8364 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8364 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8364 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6134 bytes 29c13491
+ 005a8364 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96dc6ab6af870d89296eb3a7970bc415"></a>

### [`005a6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6150.md) → [`005a8380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8380.md) FUN_005a8380

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a8384",
      "incomplete_value": false,
      "site": "005a8388",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6154",
      "incomplete_value": false,
      "site": "005a6158",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "005a8388",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8388",
      "DATA",
      [
        "storage",
        "00c73848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6150.md#insn-005a6150) · [`005a6154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6150.md#insn-005a6154)
- 新版 [`005a8380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8380.md#insn-005a8380) · [`005a8384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8380.md#insn-005a8384)

~~~diff
- 005a6150 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8380 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a6150 bytes 483600b0
+ 005a8380 bytes 483600f0
- 005a6154 ["COPY", "tmp:0:8", ["const:f28:8"]]
- 005a6154 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6154 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6154 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8384 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 005a8384 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8384 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8384 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6154 bytes 08a13c91
+ 005a8384 bytes 08212191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ae7ee4f5bbd197bcf0979bf1c1c03fe"></a>

### [`005a6160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md) → [`005a8390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8390.md) FUN_005a8390

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a83a0",
      "incomplete_value": false,
      "site": "005a83a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6170",
      "incomplete_value": false,
      "site": "005a6178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "005a83a8",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a83a8",
      "DATA",
      [
        "storage",
        "00c73848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a616c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md#insn-005a616c) · [`005a6170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md#insn-005a6170) · [`005a617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md#insn-005a617c)
- 新版 [`005a839c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8390.md#insn-005a839c) · [`005a83a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8390.md#insn-005a83a0) · [`005a83ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8390.md#insn-005a83ac)

~~~diff
- 005a616c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a839c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a616c bytes 483600b0
+ 005a839c bytes 483600f0
- 005a6170 ["COPY", "tmp:0:8", ["const:f28:8"]]
- 005a6170 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6170 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6170 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a83a0 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 005a83a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a83a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a83a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6170 bytes 08a13c91
+ 005a83a0 bytes 08212191
- 005a617c ["INT_ADD", "register:40f0:8", ["const:5a617c:8", "const:4:8"]]
- 005a617c ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a83ac ["INT_ADD", "register:40f0:8", ["const:5a83ac:8", "const:4:8"]]
+ 005a83ac ["CALL", null, ["callee:00c5caf0:8"]]
- 005a617c bytes 15cc1a94
+ 005a83ac bytes d1d11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-705d23401fb89cfc470309513e19c83c"></a>

### [`005a6198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md) → [`005a83c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a83c8.md) _INIT_51

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.88% / 新版 85.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8428",
      "incomplete_value": true,
      "site": "005a8444",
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
                "live",
                "register:4050:8"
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
      "definition_site": "005a61f8",
      "incomplete_value": true,
      "site": "005a6214",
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
                "live",
                "register:4050:8"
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
      "definition_site": "005a8448",
      "incomplete_value": true,
      "site": "005a8464",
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
      "definition_site": "005a6218",
      "incomplete_value": true,
      "site": "005a6234",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8468",
      "incomplete_value": true,
      "site": "005a8480",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:bb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6238",
      "incomplete_value": true,
      "site": "005a6250",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a8404",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a8428",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a8448",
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
      "005a8404",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a8428",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a8448",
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

- 旧版 [`005a63cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md#insn-005a63cc) · [`005a61c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md#insn-005a61c0) · [`005a61c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md#insn-005a61c4)
- 新版 [`005a85fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a83c8.md#insn-005a85fc) · [`005a83f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a83c8.md#insn-005a83f0) · [`005a83f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a83c8.md#insn-005a83f4)

~~~diff
- 005a63cc ["INT_ADD", "register:40f0:8", ["const:5a63cc:8", "const:4:8"]]
- 005a63cc ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a85fc ["INT_ADD", "register:40f0:8", ["const:5a85fc:8", "const:4:8"]]
+ 005a85fc ["CALL", null, ["callee:00c5ca80:8"]]
- 005a63cc bytes 65cb1a94
+ 005a85fc bytes 21d11a94
- 005a61c0 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a83f0 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a61c0 bytes 133800b0
+ 005a83f0 bytes 133800f0
- 005a61c4 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 005a61c4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a61c4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a61c4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a83f4 ["COPY", "tmp:0:8", ["const:7d0:8"]]
+ 005a83f4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a83f4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a83f4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a61c4 bytes 73422a91
+ 005a83f4 bytes 73421f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae29aefaf94237b87e712890aab37e3a"></a>

### [`005a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md) → [`005a8758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8758.md) FUN_005a8758

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a6a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md) [`005a6e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6e00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005a8cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8cac.md) [`005a9030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9030.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.55% / 新版 95.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a87a4",
      "incomplete_value": true,
      "site": "005a87a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005a6574",
      "incomplete_value": true,
      "site": "005a6574",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a88e0",
      "incomplete_value": true,
      "site": "005a88e0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:82f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a66b0",
      "incomplete_value": true,
      "site": "005a66b0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8964",
      "incomplete_value": true,
      "site": "005a8964",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:335:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6734",
      "incomplete_value": true,
      "site": "005a6734",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:66a:8"
              ]
            ]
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
      "005a8788",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a88d0",
      "READ",
      [
        "storage",
        "002afb78",
        null,
        "string"
      ]
    ],
    [
      "005a8954",
      "READ",
      [
        "storage",
        "002a766a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a8788",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a88d0",
      "READ",
      [
        "storage",
        "002b082f",
        null,
        "string"
      ]
    ],
    [
      "005a8954",
      "READ",
      [
        "storage",
        "002a8335",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a654c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a654c) · [`005a6584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a6584) · [`005a65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a65a0)
- 新版 [`005a877c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8758.md#insn-005a877c) · [`005a87b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8758.md#insn-005a87b4) · [`005a87d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8758.md#insn-005a87d0)

~~~diff
- 005a654c ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a654c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a654c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a654c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a877c ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a877c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a877c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a877c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a654c bytes 4a550691
+ 005a877c bytes 4ad53d91
- 005a6584 ["INT_ADD", "register:40f0:8", ["const:5a6584:8", "const:4:8"]]
- 005a6584 ["CALL", null, ["callee:0044362c:8"]]
+ 005a87b4 ["INT_ADD", "register:40f0:8", ["const:5a87b4:8", "const:4:8"]]
+ 005a87b4 ["CALL", null, ["callee:0044362c:8"]]
- 005a6584 bytes 9e6bfa97
+ 005a87b4 bytes 9e6bfa97
- 005a65a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a65a0 ["INT_ADD", "register:40f0:8", ["const:5a65a0:8", "const:4:8"]]
- 005a65a0 ["CALLIND", null, ["register:0:8"]]
+ 005a87d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a87d0 ["INT_ADD", "register:40f0:8", ["const:5a87d0:8", "const:4:8"]]
+ 005a87d0 ["CALLIND", null, ["register:0:8"]]
- 005a65a0 bytes 00013fd6
+ 005a87d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-155b231d467d1540c4fb993caa08a154"></a>

### [`005a6a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md) → [`005a8cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8cac.md) FUN_005a8cac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md) · 呼出先 3件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005a8758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8758.md) · 呼出先 3件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.81% / 新版 94.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8d50",
      "incomplete_value": true,
      "site": "005a8d50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:15a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6b20",
      "incomplete_value": true,
      "site": "005a6b20",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:48f:8"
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
      "005a8cd0",
      "READ",
      [
        "storage",
        "002c136b",
        null,
        "string"
      ]
    ],
    [
      "005a8ce0",
      "READ",
      [
        "storage",
        "002c1370",
        null,
        "string"
      ]
    ],
    [
      "005a8d3c",
      "READ",
      [
        "storage",
        "002a448f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a8cd0",
      "READ",
      [
        "storage",
        "002c2037",
        null,
        "string"
      ]
    ],
    [
      "005a8ce0",
      "READ",
      [
        "storage",
        "002c203c",
        null,
        "string"
      ]
    ],
    [
      "005a8d3c",
      "READ",
      [
        "storage",
        "002a515a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6a94) · [`005a6a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6a98) · [`005a6acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6acc)
- 新版 [`005a8cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8cac.md#insn-005a8cc4) · [`005a8cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8cac.md#insn-005a8cc8) · [`005a8cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8cac.md#insn-005a8cfc)

~~~diff
- 005a6a94 ["COPY", "register:4048:8", ["const:2c1000:8"]]
+ 005a8cc4 ["COPY", "register:4048:8", ["const:2c2000:8"]]
- 005a6a94 bytes c9e8fff0
+ 005a8cc4 bytes c9e8ffd0
- 005a6a98 ["COPY", "tmp:0:8", ["const:36b:8"]]
- 005a6a98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6a98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6a98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8cc8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 005a8cc8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8cc8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8cc8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6a98 bytes 29ad0d91
+ 005a8cc8 bytes 29dd0091
- 005a6acc ["INT_ADD", "register:40f0:8", ["const:5a6acc:8", "const:4:8"]]
- 005a6acc ["CALL", null, ["callee:0044362c:8"]]
+ 005a8cfc ["INT_ADD", "register:40f0:8", ["const:5a8cfc:8", "const:4:8"]]
+ 005a8cfc ["CALL", null, ["callee:0044362c:8"]]
- 005a6acc bytes 4c6afa97
+ 005a8cfc bytes 4c6afa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7905e989d38f620ba88ab5a64102bbf9"></a>

### [`005a6c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md) → [`005a8e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8e68.md) FUN_005a8e68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8e84",
      "incomplete_value": false,
      "site": "005a8e8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6c54",
      "incomplete_value": false,
      "site": "005a6c5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8e9c",
      "incomplete_value": false,
      "site": "005a8e9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:8b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6c6c",
      "incomplete_value": false,
      "site": "005a6c6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f98:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a8e8c",
      "DATA",
      [
        "storage",
        "00c700a0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8e9c",
      "DATA",
      [
        "storage",
        "00c6ff98",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a8e8c",
      "DATA",
      [
        "storage",
        "00c739c0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8e9c",
      "DATA",
      [
        "storage",
        "00c738b8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c4c) · [`005a6c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c50) · [`005a6c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c54)
- 新版 [`005a8e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8e68.md#insn-005a8e7c) · [`005a8e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8e68.md#insn-005a8e80) · [`005a8e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8e68.md#insn-005a8e84)

~~~diff
- 005a6c4c ["INT_ADD", "register:40f0:8", ["const:5a6c4c:8", "const:4:8"]]
- 005a6c4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a8e7c ["INT_ADD", "register:40f0:8", ["const:5a8e7c:8", "const:4:8"]]
+ 005a8e7c ["CALL", null, ["callee:00c5cae0:8"]]
- 005a6c4c bytes 5dc91a94
+ 005a8e7c bytes 19cf1a94
- 005a6c50 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005a8e80 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a6c50 bytes 483600d0
+ 005a8e80 bytes 483600f0
- 005a6c54 ["COPY", "tmp:0:8", ["const:a0:8"]]
- 005a6c54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6c54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6c54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8e84 ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 005a8e84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8e84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8e84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6c54 bytes 08810291
+ 005a8e84 bytes 08012791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83114822af65aa20bca9558a6079deb0"></a>

### [`005a6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md) → [`005a8eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8eb0.md) FUN_005a8eb0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8ecc",
      "incomplete_value": true,
      "site": "005a8ed0",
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
      "definition_site": "005a6c9c",
      "incomplete_value": true,
      "site": "005a6ca0",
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
      "005a8ec4",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a8ed0",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8ec4",
      "READ",
      [
        "storage",
        "00ca0370",
        null,
        "pointer"
      ]
    ],
    [
      "005a8ed0",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6c8c) · [`005a6c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6c94) · [`005a6cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6cac)
- 新版 [`005a8ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8eb0.md#insn-005a8ebc) · [`005a8ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8eb0.md#insn-005a8ec4) · [`005a8edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8eb0.md#insn-005a8edc)

~~~diff
- 005a6c8c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005a8ebc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005a6c8c bytes a83700d0
+ 005a8ebc bytes c8370090
- 005a6c94 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
- 005a6c94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a8ec4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:370:8"]]
+ 005a8ec4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005a6c94 bytes 082943f9
+ 005a8ec4 bytes 08b941f9
- 005a6cac ["INT_ADD", "register:40f0:8", ["const:5a6cac:8", "const:4:8"]]
- 005a6cac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a8edc ["INT_ADD", "register:40f0:8", ["const:5a8edc:8", "const:4:8"]]
+ 005a8edc ["CALL", null, ["callee:00c5cb00:8"]]
- 005a6cac bytes 4dc91a94
+ 005a8edc bytes 09cf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8537c75179144e3a34d0c9c1d369e1ae"></a>

### [`005a6cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md) → [`005a8f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f00.md) FUN_005a8f00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8f28",
      "incomplete_value": false,
      "site": "005a8f2c",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6cf8",
      "incomplete_value": false,
      "site": "005a6cfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a8f2c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8f2c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md#insn-005a6cec) · [`005a6cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md#insn-005a6cf4) · [`005a6cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md#insn-005a6cf8)
- 新版 [`005a8f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f00.md#insn-005a8f1c) · [`005a8f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f00.md#insn-005a8f24) · [`005a8f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f00.md#insn-005a8f28)

~~~diff
- 005a6cec ["INT_ADD", "register:40f0:8", ["const:5a6cec:8", "const:4:8"]]
- 005a6cec ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a8f1c ["INT_ADD", "register:40f0:8", ["const:5a8f1c:8", "const:4:8"]]
+ 005a8f1c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a6cec bytes 3dc91a94
+ 005a8f1c bytes f9ce1a94
- 005a6cf4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a8f24 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a6cf4 bytes 49360090
+ 005a8f24 bytes 493600d0
- 005a6cf8 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a6cf8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6cf8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6cf8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8f28 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a8f28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8f28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8f28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6cf8 bytes 29c13491
+ 005a8f28 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c358ecba76eaba72c5fda339a5919eb"></a>

### [`005a6d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md) → [`005a8f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f50.md) FUN_005a8f50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8f78",
      "incomplete_value": false,
      "site": "005a8f7c",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d48",
      "incomplete_value": false,
      "site": "005a6d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a8f7c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8f7c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d3c) · [`005a6d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d44) · [`005a6d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d48)
- 新版 [`005a8f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f50.md#insn-005a8f6c) · [`005a8f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f50.md#insn-005a8f74) · [`005a8f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f50.md#insn-005a8f78)

~~~diff
- 005a6d3c ["INT_ADD", "register:40f0:8", ["const:5a6d3c:8", "const:4:8"]]
- 005a6d3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a8f6c ["INT_ADD", "register:40f0:8", ["const:5a8f6c:8", "const:4:8"]]
+ 005a8f6c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a6d3c bytes 29c91a94
+ 005a8f6c bytes e5ce1a94
- 005a6d44 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a8f74 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a6d44 bytes 49360090
+ 005a8f74 bytes 493600d0
- 005a6d48 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a6d48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6d48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6d48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8f78 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a8f78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8f78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8f78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6d48 bytes 29c13491
+ 005a8f78 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbb483eaed8a876f1d84a65bf81afc31"></a>

### [`005a6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md) → [`005a8f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f9c.md) FUN_005a8f9c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005a8fa0",
      "incomplete_value": false,
      "site": "005a8fa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d70",
      "incomplete_value": false,
      "site": "005a6d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "005a8fa4",
      "DATA",
      [
        "storage",
        "00c70050",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8fa4",
      "DATA",
      [
        "storage",
        "00c73970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md#insn-005a6d6c) · [`005a6d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md#insn-005a6d70)
- 新版 [`005a8f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f9c.md#insn-005a8f9c) · [`005a8fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8f9c.md#insn-005a8fa0)

~~~diff
- 005a6d6c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005a8f9c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a6d6c bytes 483600d0
+ 005a8f9c bytes 483600f0
- 005a6d70 ["COPY", "tmp:0:8", ["const:50:8"]]
- 005a6d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8fa0 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 005a8fa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8fa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8fa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6d70 bytes 08410191
+ 005a8fa0 bytes 08c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-885a9fa010a06a389f9db584b3960d1b"></a>

### [`005a6d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md) → [`005a8fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fac.md) FUN_005a8fac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8fbc",
      "incomplete_value": false,
      "site": "005a8fc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d8c",
      "incomplete_value": false,
      "site": "005a6d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "005a8fc4",
      "DATA",
      [
        "storage",
        "00c70050",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8fc4",
      "DATA",
      [
        "storage",
        "00c73970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d88) · [`005a6d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d8c) · [`005a6d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d98)
- 新版 [`005a8fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fac.md#insn-005a8fb8) · [`005a8fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fac.md#insn-005a8fbc) · [`005a8fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fac.md#insn-005a8fc8)

~~~diff
- 005a6d88 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005a8fb8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a6d88 bytes 483600d0
+ 005a8fb8 bytes 483600f0
- 005a6d8c ["COPY", "tmp:0:8", ["const:50:8"]]
- 005a6d8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8fbc ["COPY", "tmp:0:8", ["const:970:8"]]
+ 005a8fbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8fbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8fbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6d8c bytes 08410191
+ 005a8fbc bytes 08c12591
- 005a6d98 ["INT_ADD", "register:40f0:8", ["const:5a6d98:8", "const:4:8"]]
- 005a6d98 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a8fc8 ["INT_ADD", "register:40f0:8", ["const:5a8fc8:8", "const:4:8"]]
+ 005a8fc8 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a6d98 bytes 0ec91a94
+ 005a8fc8 bytes cace1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d6406566c543c32d1769f94148f554e"></a>

### [`005a6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md) → [`005a8fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fdc.md) FUN_005a8fdc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9004",
      "incomplete_value": false,
      "site": "005a9008",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6dd4",
      "incomplete_value": false,
      "site": "005a6dd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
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
      "005a9008",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a9008",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md#insn-005a6dc8) · [`005a6dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md#insn-005a6dd0) · [`005a6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md#insn-005a6dd4)
- 新版 [`005a8ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fdc.md#insn-005a8ff8) · [`005a9000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fdc.md#insn-005a9000) · [`005a9004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a8/005a8fdc.md#insn-005a9004)

~~~diff
- 005a6dc8 ["INT_ADD", "register:40f0:8", ["const:5a6dc8:8", "const:4:8"]]
- 005a6dc8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a8ff8 ["INT_ADD", "register:40f0:8", ["const:5a8ff8:8", "const:4:8"]]
+ 005a8ff8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a6dc8 bytes 06c91a94
+ 005a8ff8 bytes c2ce1a94
- 005a6dd0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a9000 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a6dd0 bytes 49360090
+ 005a9000 bytes 493600b0
- 005a6dd4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a6dd4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6dd4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6dd4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a9004 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a9004 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9004 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9004 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6dd4 bytes 29c13491
+ 005a9004 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-930f221df83329b2cd58f57fa24adbf4"></a>

### [`005a6f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md) → [`005a91ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a91ac.md) _INIT_52

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.57% / 新版 87.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a920c",
      "incomplete_value": true,
      "site": "005a9228",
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
      "definition_site": "005a6fdc",
      "incomplete_value": true,
      "site": "005a6ff8",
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
      "definition_site": "005a922c",
      "incomplete_value": true,
      "site": "005a9248",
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
      "definition_site": "005a6ffc",
      "incomplete_value": true,
      "site": "005a7018",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9288",
      "incomplete_value": true,
      "site": "005a92a4",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:bd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7058",
      "incomplete_value": true,
      "site": "005a7074",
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
                "const:f50:8"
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
      "005a91e8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a920c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a922c",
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
      "005a91e8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a920c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a922c",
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

- 旧版 [`005a71b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md#insn-005a71b0) · [`005a6fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md#insn-005a6fa4) · [`005a6fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md#insn-005a6fa8)
- 新版 [`005a93e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a91ac.md#insn-005a93e0) · [`005a91d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a91ac.md#insn-005a91d4) · [`005a91d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a91ac.md#insn-005a91d8)

~~~diff
- 005a71b0 ["INT_ADD", "register:40f0:8", ["const:5a71b0:8", "const:4:8"]]
- 005a71b0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a93e0 ["INT_ADD", "register:40f0:8", ["const:5a93e0:8", "const:4:8"]]
+ 005a93e0 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a71b0 bytes ecc71a94
+ 005a93e0 bytes a8cd1a94
- 005a6fa4 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a91d4 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a6fa4 bytes 133800b0
+ 005a91d4 bytes 133800d0
- 005a6fa8 ["COPY", "tmp:0:8", ["const:aa8:8"]]
- 005a6fa8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a6fa8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a6fa8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a91d8 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 005a91d8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a91d8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a91d8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a6fa8 bytes 73a22a91
+ 005a91d8 bytes 73a21f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7b819075b3f238a24c4039f3067f788"></a>

### [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) → [`005a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md) FUN_005a953c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005aa088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md) [`005aa2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.03% / 新版 99.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9590",
      "incomplete_value": true,
      "site": "005a9590",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005a7360",
      "incomplete_value": true,
      "site": "005a7360",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "005a9574",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a9574",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a7338) · [`005a7370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a7370) · [`005a738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a738c)
- 新版 [`005a9568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md#insn-005a9568) · [`005a95a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md#insn-005a95a0) · [`005a95bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md#insn-005a95bc)

~~~diff
- 005a7338 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a7338 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a7338 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a7338 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a9568 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a9568 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a9568 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a9568 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a7338 bytes 4a550691
+ 005a9568 bytes 4ad53d91
- 005a7370 ["INT_ADD", "register:40f0:8", ["const:5a7370:8", "const:4:8"]]
- 005a7370 ["CALL", null, ["callee:0044362c:8"]]
+ 005a95a0 ["INT_ADD", "register:40f0:8", ["const:5a95a0:8", "const:4:8"]]
+ 005a95a0 ["CALL", null, ["callee:0044362c:8"]]
- 005a7370 bytes 2368fa97
+ 005a95a0 bytes 2368fa97
- 005a738c ["COPY", "register:0:8", ["register:4040:8"]]
- 005a738c ["INT_ADD", "register:40f0:8", ["const:5a738c:8", "const:4:8"]]
- 005a738c ["CALLIND", null, ["register:0:8"]]
+ 005a95bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a95bc ["INT_ADD", "register:40f0:8", ["const:5a95bc:8", "const:4:8"]]
+ 005a95bc ["CALLIND", null, ["register:0:8"]]
- 005a738c bytes 00013fd6
+ 005a95bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd7956b6c9904dc9cc416a088bdb09a5"></a>

### [`005a796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md) → [`005a9b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9b9c.md) FUN_005a9b9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5ce20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce20.md)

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
      "definition_site": "005a9bcc",
      "incomplete_value": true,
      "site": "005a9bd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a799c",
      "incomplete_value": true,
      "site": "005a79a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:5b:8"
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
      "005a9bcc",
      "PARAM",
      [
        "storage",
        "002c005b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a9bcc",
      "PARAM",
      [
        "storage",
        "002c0d48",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a79a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a79a8) · [`005a7994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a7994) · [`005a799c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a799c)
- 新版 [`005a9bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9b9c.md#insn-005a9bd8) · [`005a9bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9b9c.md#insn-005a9bc4) · [`005a9bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9b9c.md#insn-005a9bcc)

~~~diff
- 005a79a8 ["INT_ADD", "register:40f0:8", ["const:5a79a8:8", "const:4:8"]]
- 005a79a8 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005a9bd8 ["INT_ADD", "register:40f0:8", ["const:5a9bd8:8", "const:4:8"]]
+ 005a9bd8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005a79a8 bytes 3ac61a94
+ 005a9bd8 bytes f6cb1a94
- 005a7994 ["INT_ADD", "register:40f0:8", ["const:5a7994:8", "const:4:8"]]
- 005a7994 ["CALL", null, ["callee:00c5ce20:8"]]
+ 005a9bc4 ["INT_ADD", "register:40f0:8", ["const:5a9bc4:8", "const:4:8"]]
+ 005a9bc4 ["CALL", null, ["callee:00c5ce20:8"]]
- 005a7994 bytes dbc61a94
+ 005a9bc4 bytes 97cc1a94
- 005a799c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005a799c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005a799c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005a799c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005a9bcc ["COPY", "tmp:0:8", ["const:d48:8"]]
+ 005a9bcc ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005a9bcc ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005a9bcc ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005a799c bytes 426c0191
+ 005a9bcc bytes 42203591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26499f9a9f3366ec0eb516f849fbf143"></a>

### [`005a7a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md) → [`005a9c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9c84.md) FUN_005a9c84

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9ca0",
      "incomplete_value": false,
      "site": "005a9ca8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7a70",
      "incomplete_value": false,
      "site": "005a7a78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9cb8",
      "incomplete_value": false,
      "site": "005a9cb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:a88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7a88",
      "incomplete_value": false,
      "site": "005a7a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a9ca8",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ],
    [
      "005a9cb8",
      "DATA",
      [
        "storage",
        "00c70168",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a9ca8",
      "DATA",
      [
        "storage",
        "00c73b38",
        null,
        "undefined *"
      ]
    ],
    [
      "005a9cb8",
      "DATA",
      [
        "storage",
        "00c73a88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a68) · [`005a7a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a6c) · [`005a7a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a70)
- 新版 [`005a9c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9c84.md#insn-005a9c98) · [`005a9c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9c84.md#insn-005a9c9c) · [`005a9ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9c84.md#insn-005a9ca0)

~~~diff
- 005a7a68 ["INT_ADD", "register:40f0:8", ["const:5a7a68:8", "const:4:8"]]
- 005a7a68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a9c98 ["INT_ADD", "register:40f0:8", ["const:5a9c98:8", "const:4:8"]]
+ 005a9c98 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a7a68 bytes d6c51a94
+ 005a9c98 bytes 92cb1a94
- 005a7a6c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005a9c9c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a7a6c bytes 483600b0
+ 005a9c9c bytes 483600d0
- 005a7a70 ["COPY", "tmp:0:8", ["const:218:8"]]
- 005a7a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a7a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a7a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9ca0 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 005a9ca0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9ca0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9ca0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a7a70 bytes 08610891
+ 005a9ca0 bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f63add244e04195b1a7df484ff75111"></a>

### [`005a7a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md) → [`005a9ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9ccc.md) FUN_005a9ccc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9ce8",
      "incomplete_value": true,
      "site": "005a9cec",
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
      "definition_site": "005a7ab8",
      "incomplete_value": true,
      "site": "005a7abc",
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
      "005a9ce0",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a9cec",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a9ce0",
      "READ",
      [
        "storage",
        "00ca0370",
        null,
        "pointer"
      ]
    ],
    [
      "005a9cec",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7aa8) · [`005a7ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7ab0) · [`005a7ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7ac8)
- 新版 [`005a9cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9ccc.md#insn-005a9cd8) · [`005a9ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9ccc.md#insn-005a9ce0) · [`005a9cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9ccc.md#insn-005a9cf8)

~~~diff
- 005a7aa8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005a9cd8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005a7aa8 bytes a83700b0
+ 005a9cd8 bytes a83700f0
- 005a7ab0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
- 005a7ab0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a9ce0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:370:8"]]
+ 005a9ce0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005a7ab0 bytes 082943f9
+ 005a9ce0 bytes 08b941f9
- 005a7ac8 ["INT_ADD", "register:40f0:8", ["const:5a7ac8:8", "const:4:8"]]
- 005a7ac8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a9cf8 ["INT_ADD", "register:40f0:8", ["const:5a9cf8:8", "const:4:8"]]
+ 005a9cf8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7ac8 bytes c6c51a94
+ 005a9cf8 bytes 82cb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dd41a9f58fbde827820ec2ac1a30773"></a>

### [`005a7b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md) → [`005a9db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9db0.md) FUN_005a9db0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9e14",
      "incomplete_value": false,
      "site": "005a9e18",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7be4",
      "incomplete_value": false,
      "site": "005a7be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005a9e18",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a9e18",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7bc8) · [`005a7bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7bd8) · [`005a7be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7be0)
- 新版 [`005a9df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9db0.md#insn-005a9df8) · [`005a9e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9db0.md#insn-005a9e08) · [`005a9e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9db0.md#insn-005a9e10)

~~~diff
- 005a7bc8 ["INT_ADD", "register:40f0:8", ["const:5a7bc8:8", "const:4:8"]]
- 005a7bc8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a9df8 ["INT_ADD", "register:40f0:8", ["const:5a9df8:8", "const:4:8"]]
+ 005a9df8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7bc8 bytes 86c51a94
+ 005a9df8 bytes 42cb1a94
- 005a7bd8 ["INT_ADD", "register:40f0:8", ["const:5a7bd8:8", "const:4:8"]]
- 005a7bd8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a9e08 ["INT_ADD", "register:40f0:8", ["const:5a9e08:8", "const:4:8"]]
+ 005a9e08 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7bd8 bytes 82c51a94
+ 005a9e08 bytes 3ecb1a94
- 005a7be0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a9e10 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a7be0 bytes 293600f0
+ 005a9e10 bytes 493600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08103f892a37c16d557a4e293cb065b3"></a>

### [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) → [`005aa020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md) FUN_005aa020

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`005a9e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md) [`005aa088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005aa02c",
      "incomplete_value": false,
      "site": "005aa030",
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
      "definition_site": "005a7dfc",
      "incomplete_value": false,
      "site": "005a7e00",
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
      "005aa02c",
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
      "005aa02c",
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

- 旧版 [`005a7e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7e00) · [`005a7df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7df8) · [`005a7dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7dfc)
- 新版 [`005aa030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md#insn-005aa030) · [`005aa028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md#insn-005aa028) · [`005aa02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md#insn-005aa02c)

~~~diff
- 005a7e00 ["INT_ADD", "register:40f0:8", ["const:5a7e00:8", "const:4:8"]]
- 005a7e00 ["CALL", null, ["callee:0043dd18:8"]]
+ 005aa030 ["INT_ADD", "register:40f0:8", ["const:5aa030:8", "const:4:8"]]
+ 005aa030 ["CALL", null, ["callee:0043dd18:8"]]
- 005a7e00 bytes 3a4ffa97
+ 005aa030 bytes 3a4ffa97
- 005a7df8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005aa028 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005a7df8 bytes 80e8ff90
+ 005aa028 bytes 60e8ffd0
- 005a7dfc ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005a7dfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a7dfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a7dfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005aa02c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005aa02c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005aa02c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005aa02c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a7dfc bytes 001c3f91
+ 005aa02c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5738cce8b0586b03f20b46e55ccc62b"></a>

### [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) → [`005aa2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md) FUN_005aa2e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) · 呼出先 3件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md) · 呼出先 3件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`005a9e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa354",
      "incomplete_value": false,
      "site": "005aa354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8124",
      "incomplete_value": false,
      "site": "005a8124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005aa330",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ],
    [
      "005aa354",
      "DATA",
      [
        "storage",
        "00c700f0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aa330",
      "DATA",
      [
        "storage",
        "00c73ae8",
        null,
        "undefined *"
      ]
    ],
    [
      "005aa354",
      "DATA",
      [
        "storage",
        "00c73a10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a80e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a80e0) · [`005a80f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a80f0) · [`005a80f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a80f4)
- 新版 [`005aa310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md#insn-005aa310) · [`005aa320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md#insn-005aa320) · [`005aa324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md#insn-005aa324)

~~~diff
- 005a80e0 ["INT_ADD", "register:40f0:8", ["const:5a80e0:8", "const:4:8"]]
- 005a80e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005aa310 ["INT_ADD", "register:40f0:8", ["const:5aa310:8", "const:4:8"]]
+ 005aa310 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a80e0 bytes 38c41a94
+ 005aa310 bytes f4c91a94
- 005a80f0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aa320 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a80f0 bytes 48360090
+ 005aa320 bytes 483600b0
- 005a80f4 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 005a80f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a80f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a80f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa324 ["COPY", "tmp:0:8", ["const:ae8:8"]]
+ 005aa324 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa324 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa324 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a80f4 bytes 08210791
+ 005aa324 bytes 08a12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76e15d8c45a25b114653ab72c0b66a34"></a>

### [`005a8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md) → [`005aa3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3c4.md) FUN_005aa3c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa3c8",
      "incomplete_value": true,
      "site": "005aa3cc",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8198",
      "incomplete_value": true,
      "site": "005a819c",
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
            "const:1c8:8"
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
      "005aa3cc",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa3cc",
      "DATA",
      [
        "storage",
        "00c73ae8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md#insn-005a8194) · [`005a8198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md#insn-005a8198)
- 新版 [`005aa3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3c4.md#insn-005aa3c4) · [`005aa3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3c4.md#insn-005aa3c8)

~~~diff
- 005a8194 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aa3c4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8194 bytes 48360090
+ 005aa3c4 bytes 483600b0
- 005a8198 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 005a8198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa3c8 ["COPY", "tmp:0:8", ["const:ae8:8"]]
+ 005aa3c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa3c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa3c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8198 bytes 08210791
+ 005aa3c8 bytes 08a12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30fdb42d1207780a6a81326f3ae33c3c"></a>

### [`005a81a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md) → [`005aa3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3d4.md) FUN_005aa3d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa3e4",
      "incomplete_value": false,
      "site": "005aa3ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a81b4",
      "incomplete_value": false,
      "site": "005a81bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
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
      "005aa3ec",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa3ec",
      "DATA",
      [
        "storage",
        "00c73ae8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a81b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81b0) · [`005a81b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81b4) · [`005a81c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81c0)
- 新版 [`005aa3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3d4.md#insn-005aa3e0) · [`005aa3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3d4.md#insn-005aa3e4) · [`005aa3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa3d4.md#insn-005aa3f0)

~~~diff
- 005a81b0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aa3e0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a81b0 bytes 48360090
+ 005aa3e0 bytes 483600b0
- 005a81b4 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 005a81b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a81b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a81b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa3e4 ["COPY", "tmp:0:8", ["const:ae8:8"]]
+ 005aa3e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa3e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa3e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a81b4 bytes 08210791
+ 005aa3e4 bytes 08a12b91
- 005a81c0 ["INT_ADD", "register:40f0:8", ["const:5a81c0:8", "const:4:8"]]
- 005a81c0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aa3f0 ["INT_ADD", "register:40f0:8", ["const:5aa3f0:8", "const:4:8"]]
+ 005aa3f0 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a81c0 bytes 04c41a94
+ 005aa3f0 bytes c0c91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4380fd3d6b8675cd422077544521ae2"></a>

### [`005a81d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md) → [`005aa404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa404.md) FUN_005aa404

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa468",
      "incomplete_value": false,
      "site": "005aa46c",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8238",
      "incomplete_value": false,
      "site": "005a823c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005aa46c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aa46c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a821c) · [`005a822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a822c) · [`005a8234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a8234)
- 新版 [`005aa44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa404.md#insn-005aa44c) · [`005aa45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa404.md#insn-005aa45c) · [`005aa464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa404.md#insn-005aa464)

~~~diff
- 005a821c ["INT_ADD", "register:40f0:8", ["const:5a821c:8", "const:4:8"]]
- 005a821c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aa44c ["INT_ADD", "register:40f0:8", ["const:5aa44c:8", "const:4:8"]]
+ 005aa44c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a821c bytes f1c31a94
+ 005aa44c bytes adc91a94
- 005a822c ["INT_ADD", "register:40f0:8", ["const:5a822c:8", "const:4:8"]]
- 005a822c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aa45c ["INT_ADD", "register:40f0:8", ["const:5aa45c:8", "const:4:8"]]
+ 005aa45c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a822c bytes edc31a94
+ 005aa45c bytes a9c91a94
- 005a8234 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005aa464 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a8234 bytes 293600d0
+ 005aa464 bytes 49360090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d692997571ae6e65a9a1aec95e55b12d"></a>

### [`005a826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md) → [`005aa49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa49c.md) FUN_005aa49c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005aa4a0",
      "incomplete_value": false,
      "site": "005aa4a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8270",
      "incomplete_value": false,
      "site": "005a8274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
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
      "005aa4a4",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa4a4",
      "DATA",
      [
        "storage",
        "00c73b38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md#insn-005a826c) · [`005a8270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md#insn-005a8270)
- 新版 [`005aa49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa49c.md#insn-005aa49c) · [`005aa4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa49c.md#insn-005aa4a0)

~~~diff
- 005a826c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aa49c ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a826c bytes 48360090
+ 005aa49c bytes 483600b0
- 005a8270 ["COPY", "tmp:0:8", ["const:218:8"]]
- 005a8270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa4a0 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 005aa4a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa4a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa4a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8270 bytes 08610891
+ 005aa4a0 bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cfa6c685e61d5bdf08aa5add1db83e4"></a>

### [`005a827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md) → [`005aa4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4ac.md) FUN_005aa4ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa4bc",
      "incomplete_value": false,
      "site": "005aa4c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a828c",
      "incomplete_value": false,
      "site": "005a8294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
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
      "005aa4c4",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa4c4",
      "DATA",
      [
        "storage",
        "00c73b38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a8288) · [`005a828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a828c) · [`005a8298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a8298)
- 新版 [`005aa4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4ac.md#insn-005aa4b8) · [`005aa4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4ac.md#insn-005aa4bc) · [`005aa4c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4ac.md#insn-005aa4c8)

~~~diff
- 005a8288 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aa4b8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8288 bytes 48360090
+ 005aa4b8 bytes 483600b0
- 005a828c ["COPY", "tmp:0:8", ["const:218:8"]]
- 005a828c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a828c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a828c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa4bc ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 005aa4bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa4bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa4bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a828c bytes 08610891
+ 005aa4bc bytes 08e12c91
- 005a8298 ["INT_ADD", "register:40f0:8", ["const:5a8298:8", "const:4:8"]]
- 005a8298 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aa4c8 ["INT_ADD", "register:40f0:8", ["const:5aa4c8:8", "const:4:8"]]
+ 005aa4c8 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a8298 bytes cec31a94
+ 005aa4c8 bytes 8ac91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e68ca20e2e2cdddb09d30adafb98156f"></a>

### [`005a82b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md) → [`005aa4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4e4.md) _INIT_53

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.88% / 新版 85.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa520",
      "incomplete_value": true,
      "site": "005aa53c",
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
      "definition_site": "005a82f0",
      "incomplete_value": true,
      "site": "005a830c",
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
      "definition_site": "005aa564",
      "incomplete_value": true,
      "site": "005aa580",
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
      "definition_site": "005a8334",
      "incomplete_value": true,
      "site": "005a8350",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa584",
      "incomplete_value": true,
      "site": "005aa59c",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:bb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8354",
      "incomplete_value": true,
      "site": "005a836c",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005aa520",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005aa544",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005aa564",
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
      "005aa520",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005aa544",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005aa564",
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

- 旧版 [`005a84e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md#insn-005a84e8) · [`005a82dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md#insn-005a82dc) · [`005a82e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md#insn-005a82e0)
- 新版 [`005aa718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4e4.md#insn-005aa718) · [`005aa50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4e4.md#insn-005aa50c) · [`005aa510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa4e4.md#insn-005aa510)

~~~diff
- 005a84e8 ["INT_ADD", "register:40f0:8", ["const:5a84e8:8", "const:4:8"]]
- 005a84e8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005aa718 ["INT_ADD", "register:40f0:8", ["const:5aa718:8", "const:4:8"]]
+ 005aa718 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a84e8 bytes 1ec31a94
+ 005aa718 bytes dac81a94
- 005a82dc ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005aa50c ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a82dc bytes f33700f0
+ 005aa50c bytes 133800b0
- 005a82e0 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 005a82e0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a82e0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a82e0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005aa510 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 005aa510 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005aa510 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005aa510 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a82e0 bytes 73022b91
+ 005aa510 bytes 73022091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cc7be4f36af932e4204d692ec8fcf48"></a>

### [`005a8644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md) → [`005aa874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa874.md) FUN_005aa874

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.82% / 新版 96.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aaa78",
      "incomplete_value": false,
      "site": "005aaa84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8848",
      "incomplete_value": false,
      "site": "005a8854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aaa9c",
      "incomplete_value": false,
      "site": "005aaaa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a886c",
      "incomplete_value": false,
      "site": "005a8874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:268:8"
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
      "005aa8a4",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005aaa84",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ],
    [
      "005aaaa4",
      "DATA",
      [
        "storage",
        "00c70268",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aa8a4",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005aaa84",
      "DATA",
      [
        "storage",
        "00c73c60",
        null,
        "undefined *"
      ]
    ],
    [
      "005aaaa4",
      "DATA",
      [
        "storage",
        "00c73b88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a8668) · [`005a86a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a86a0) · [`005a86bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a86bc)
- 新版 [`005aa898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa874.md#insn-005aa898) · [`005aa8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa874.md#insn-005aa8d0) · [`005aa8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa874.md#insn-005aa8ec)

~~~diff
- 005a8668 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a8668 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a8668 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a8668 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005aa898 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005aa898 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005aa898 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005aa898 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a8668 bytes 4a550691
+ 005aa898 bytes 4ad53d91
- 005a86a0 ["INT_ADD", "register:40f0:8", ["const:5a86a0:8", "const:4:8"]]
- 005a86a0 ["CALL", null, ["callee:0044362c:8"]]
+ 005aa8d0 ["INT_ADD", "register:40f0:8", ["const:5aa8d0:8", "const:4:8"]]
+ 005aa8d0 ["CALL", null, ["callee:0044362c:8"]]
- 005a86a0 bytes 5763fa97
+ 005aa8d0 bytes 5763fa97
- 005a86bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005a86bc ["INT_ADD", "register:40f0:8", ["const:5a86bc:8", "const:4:8"]]
- 005a86bc ["CALLIND", null, ["register:0:8"]]
+ 005aa8ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005aa8ec ["INT_ADD", "register:40f0:8", ["const:5aa8ec:8", "const:4:8"]]
+ 005aa8ec ["CALLIND", null, ["register:0:8"]]
- 005a86bc bytes 00013fd6
+ 005aa8ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1efd57ef4b751eb5fcb22fd29d00fa6"></a>

### [`005a8938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md) → [`005aab68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aab68.md) FUN_005aab68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`009a9c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009a9/009a9c60.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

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
      "definition_site": "005aab8c",
      "incomplete_value": false,
      "site": "005aab90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:ba8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a895c",
      "incomplete_value": false,
      "site": "005a8960",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:288:8"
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
      "005aab90",
      "DATA",
      [
        "storage",
        "00c70288",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aab90",
      "DATA",
      [
        "storage",
        "00c73ba8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a8954) · [`005a8958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a8958) · [`005a895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a895c)
- 新版 [`005aab84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aab68.md#insn-005aab84) · [`005aab88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aab68.md#insn-005aab88) · [`005aab8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aab68.md#insn-005aab8c)

~~~diff
- 005a8954 ["INT_ADD", "register:40f0:8", ["const:5a8954:8", "const:4:8"]]
- 005a8954 ["CALL", null, ["callee:0059dea8:8"]]
+ 005aab84 ["INT_ADD", "register:40f0:8", ["const:5aab84:8", "const:4:8"]]
+ 005aab84 ["CALL", null, ["callee:0059dea8:8"]]
- 005a8954 bytes c9ccff97
+ 005aab84 bytes c9ccff97
- 005a8958 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aab88 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8958 bytes 48360090
+ 005aab88 bytes 483600b0
- 005a895c ["COPY", "tmp:0:8", ["const:288:8"]]
- 005a895c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a895c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a895c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aab8c ["COPY", "tmp:0:8", ["const:ba8:8"]]
+ 005aab8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aab8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aab8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a895c bytes 08210a91
+ 005aab8c bytes 08a12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


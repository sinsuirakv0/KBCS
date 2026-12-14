# v16.0.4 → v16.1.0 · 最優先の変更候補 (85)

[一覧の目次](README.md)

<a id="compare-696bcf37ef8a9d54efc3755adbd4ea7b"></a>

### [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) → [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) FUN_00c5af70

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) · 呼出先 5件 [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 6件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c59220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md) [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) [`00c5c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md) [`00c5c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md) · 呼出先 5件 [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 84.58% / 新版 84.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 28件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5b198",
      "incomplete_value": true,
      "site": "00c5b19c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57868",
      "incomplete_value": true,
      "site": "00c5786c",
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
            "const:130:8"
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
      "definition_site": "00c5b180",
      "incomplete_value": false,
      "site": "00c5b19c",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57850",
      "incomplete_value": false,
      "site": "00c5786c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:f04:8"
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
      "definition_site": "00c5b18c",
      "incomplete_value": false,
      "site": "00c5b19c",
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
            "const:5ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5785c",
      "incomplete_value": false,
      "site": "00c5786c",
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
            "const:84f:8"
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
      "00c5b180",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5b184",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5b18c",
      "PARAM",
      [
        "storage",
        "002b384f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5b180",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5b184",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5b18c",
      "PARAM",
      [
        "storage",
        "002b45ed",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5786c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c5786c) · [`00c578b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c578b0) · [`00c578ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c578ec)
- 新版 [`00c5b19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md#insn-00c5b19c) · [`00c5b1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md#insn-00c5b1e0) · [`00c5b21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md#insn-00c5b21c)

~~~diff
- 00c5786c ["INT_ADD", "register:40f0:8", ["const:c5786c:8", "const:4:8"]]
- 00c5786c ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5b19c ["INT_ADD", "register:40f0:8", ["const:c5b19c:8", "const:4:8"]]
+ 00c5b19c ["CALL", null, ["callee:00c63b90:8"]]
- 00c5786c bytes 81220094
+ 00c5b19c bytes 7d220094
- 00c578b0 ["INT_ADD", "register:40f0:8", ["const:c578b0:8", "const:4:8"]]
- 00c578b0 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5b1e0 ["INT_ADD", "register:40f0:8", ["const:c5b1e0:8", "const:4:8"]]
+ 00c5b1e0 ["CALL", null, ["callee:00c63b90:8"]]
- 00c578b0 bytes 70220094
+ 00c5b1e0 bytes 6c220094
- 00c578ec ["INT_ADD", "register:40f0:8", ["const:c578ec:8", "const:4:8"]]
- 00c578ec ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5b21c ["INT_ADD", "register:40f0:8", ["const:c5b21c:8", "const:4:8"]]
+ 00c5b21c ["CALL", null, ["callee:00c63b90:8"]]
- 00c578ec bytes 61220094
+ 00c5b21c bytes 5d220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f58262e20ace0967f1cc3f3ba83fbec"></a>

### [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) → [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md) FUN_00c5b2fc

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 6件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c59220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md) [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md) · 呼出先 4件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.23% / 新版 91.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5b47c",
      "incomplete_value": true,
      "site": "00c5b480",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57b4c",
      "incomplete_value": true,
      "site": "00c57b50",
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
            "const:130:8"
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
      "definition_site": "00c5b464",
      "incomplete_value": false,
      "site": "00c5b480",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57b34",
      "incomplete_value": false,
      "site": "00c57b50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:f04:8"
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
      "definition_site": "00c5b470",
      "incomplete_value": false,
      "site": "00c5b480",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57b40",
      "incomplete_value": false,
      "site": "00c57b50",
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
            "const:3bd:8"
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
      "00c5b464",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5b468",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5b470",
      "PARAM",
      [
        "storage",
        "002a63bd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5b464",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5b468",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5b470",
      "PARAM",
      [
        "storage",
        "002a7088",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c57b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b50) · [`00c57b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b84) · [`00c57b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b2c)
- 新版 [`00c5b480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md#insn-00c5b480) · [`00c5b4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md#insn-00c5b4b4) · [`00c5b45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md#insn-00c5b45c)

~~~diff
- 00c57b50 ["INT_ADD", "register:40f0:8", ["const:c57b50:8", "const:4:8"]]
- 00c57b50 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5b480 ["INT_ADD", "register:40f0:8", ["const:c5b480:8", "const:4:8"]]
+ 00c5b480 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57b50 bytes c8210094
+ 00c5b480 bytes c4210094
- 00c57b84 ["INT_ADD", "register:40f0:8", ["const:c57b84:8", "const:4:8"]]
- 00c57b84 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5b4b4 ["INT_ADD", "register:40f0:8", ["const:c5b4b4:8", "const:4:8"]]
+ 00c5b4b4 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57b84 bytes bb210094
+ 00c5b4b4 bytes b7210094
- 00c57b2c ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00c5b45c ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00c57b2c bytes 330200b0
+ 00c5b45c bytes 330200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a59694cf03279b113e8d8b95aa05a82d"></a>

### [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) → [`00c5b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md) FUN_00c5b4c4

採用 · 移動量 `+0x3930` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) · 呼出先 5件 [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 3件 [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) [`00c5ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md) [`00c5ad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md) · 呼出先 5件 [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 40件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5bc94",
      "incomplete_value": true,
      "site": "00c5bc98",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58364",
      "incomplete_value": true,
      "site": "00c58368",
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
            "const:130:8"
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
      "definition_site": "00c5bc7c",
      "incomplete_value": false,
      "site": "00c5bc98",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5834c",
      "incomplete_value": false,
      "site": "00c58368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:f04:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5bc88",
      "incomplete_value": false,
      "site": "00c5bc98",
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
            "const:5ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58358",
      "incomplete_value": false,
      "site": "00c58368",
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
            "const:84f:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5b570",
      "DATA",
      [
        "storage",
        "00313ef0",
        "switchD_00c57c48::switchdataD_00313ef0",
        "ushort"
      ]
    ],
    [
      "00c5bc7c",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5bc80",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c5b570",
      "DATA",
      [
        "storage",
        "00315448",
        "switchD_00c5b578::switchdataD_00315448",
        "ushort"
      ]
    ],
    [
      "00c5bc7c",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5bc80",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c58368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c58368) · [`00c5839c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c5839c) · [`00c583d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c583d0)
- 新版 [`00c5bc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md#insn-00c5bc98) · [`00c5bccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md#insn-00c5bccc) · [`00c5bd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md#insn-00c5bd00)

~~~diff
- 00c58368 ["INT_ADD", "register:40f0:8", ["const:c58368:8", "const:4:8"]]
- 00c58368 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5bc98 ["INT_ADD", "register:40f0:8", ["const:c5bc98:8", "const:4:8"]]
+ 00c5bc98 ["CALL", null, ["callee:00c63b90:8"]]
- 00c58368 bytes c21f0094
+ 00c5bc98 bytes be1f0094
- 00c5839c ["INT_ADD", "register:40f0:8", ["const:c5839c:8", "const:4:8"]]
- 00c5839c ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5bccc ["INT_ADD", "register:40f0:8", ["const:c5bccc:8", "const:4:8"]]
+ 00c5bccc ["CALL", null, ["callee:00c63b90:8"]]
- 00c5839c bytes b51f0094
+ 00c5bccc bytes b11f0094
- 00c583d0 ["INT_ADD", "register:40f0:8", ["const:c583d0:8", "const:4:8"]]
- 00c583d0 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5bd00 ["INT_ADD", "register:40f0:8", ["const:c5bd00:8", "const:4:8"]]
+ 00c5bd00 ["CALL", null, ["callee:00c63b90:8"]]
- 00c583d0 bytes a81f0094
+ 00c5bd00 bytes a41f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87b8a366a0d54face8decb9d0577713d"></a>

### [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) → [`00c5be88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md) FUN_00c5be88

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) · 呼出先 10件 [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c598b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md) · 呼出先 10件 [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) [`00c5c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md) [`00c5c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.50% / 新版 89.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 3件, `call_argument_candidate` 5件, `store_destination` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c5c100",
      "incomplete_value": true,
      "site": "00c5c100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d8:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c587d0",
      "incomplete_value": true,
      "site": "00c587d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d8:8"
          ],
          [
            "leaf",
            "const:bd8:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c5c104",
      "incomplete_value": true,
      "site": "00c5c104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d0:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c587d4",
      "incomplete_value": true,
      "site": "00c587d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d0:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c5c124",
      "incomplete_value": true,
      "site": "00c5c124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c8:8"
          ],
          [
            "leaf",
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c587f4",
      "incomplete_value": true,
      "site": "00c587f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c8:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5bf0c",
      "PARAM",
      [
        "storage",
        "0112a034",
        null,
        null
      ]
    ],
    [
      "00c5bf1c",
      "READ",
      [
        "storage",
        "00ca5bd8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5bf20",
      "READ",
      [
        "storage",
        "00ca5be0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c5bf0c",
      "PARAM",
      [
        "storage",
        "01158ea4",
        null,
        null
      ]
    ],
    [
      "00c5bf1c",
      "READ",
      [
        "storage",
        "00ca98f8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5bf20",
      "READ",
      [
        "storage",
        "00ca9900",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c585e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c585e0) · [`00c5866c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c5866c) · [`00c586a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c586a4)
- 新版 [`00c5bf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md#insn-00c5bf10) · [`00c5bf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md#insn-00c5bf9c) · [`00c5bfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md#insn-00c5bfd4)

~~~diff
- 00c585e0 ["INT_ADD", "register:40f0:8", ["const:c585e0:8", "const:4:8"]]
- 00c585e0 ["CALL", null, ["callee:00c63bd0:8"]]
+ 00c5bf10 ["INT_ADD", "register:40f0:8", ["const:c5bf10:8", "const:4:8"]]
+ 00c5bf10 ["CALL", null, ["callee:00c63bd0:8"]]
- 00c585e0 bytes 341f0094
+ 00c5bf10 bytes 301f0094
- 00c5866c ["INT_ADD", "register:40f0:8", ["const:c5866c:8", "const:4:8"]]
- 00c5866c ["CALL", null, ["callee:00c63bb0:8"]]
+ 00c5bf9c ["INT_ADD", "register:40f0:8", ["const:c5bf9c:8", "const:4:8"]]
+ 00c5bf9c ["CALL", null, ["callee:00c63bb0:8"]]
- 00c5866c bytes 091f0094
+ 00c5bf9c bytes 051f0094
- 00c586a4 ["INT_ADD", "register:40f0:8", ["const:c586a4:8", "const:4:8"]]
- 00c586a4 ["CALL", null, ["callee:00c63bb0:8"]]
+ 00c5bfd4 ["INT_ADD", "register:40f0:8", ["const:c5bfd4:8", "const:4:8"]]
+ 00c5bfd4 ["CALL", null, ["callee:00c63bb0:8"]]
- 00c586a4 bytes fb1e0094
+ 00c5bfd4 bytes f71e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d872a28e2d52a8af9d993fedcec13bf5"></a>

### [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) → [`00c5c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md) FUN_00c5c28c

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) · 呼出先 4件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 2件 [`00c5c15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c15c.md) [`00c5c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md) · 呼出先 4件 [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5c2d4",
      "incomplete_value": true,
      "site": "00c5c2d8",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c589a4",
      "incomplete_value": true,
      "site": "00c589a8",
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
            "const:130:8"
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
      "definition_site": "00c5c2c8",
      "incomplete_value": false,
      "site": "00c5c2d8",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58998",
      "incomplete_value": false,
      "site": "00c589a8",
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
            "const:b21:8"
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
      "definition_site": "00c5c358",
      "incomplete_value": true,
      "site": "00c5c35c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58a28",
      "incomplete_value": true,
      "site": "00c58a2c",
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
            "const:130:8"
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
      "00c5c2c8",
      "PARAM",
      [
        "storage",
        "002b4b21",
        null,
        "string"
      ]
    ],
    [
      "00c5c2cc",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c2d4",
      "PARAM",
      [
        "storage",
        "0112b8f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c5c2c8",
      "PARAM",
      [
        "storage",
        "002b58e0",
        null,
        "string"
      ]
    ],
    [
      "00c5c2cc",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c2d4",
      "PARAM",
      [
        "storage",
        "0115a8f0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c589a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c589a8) · [`00c58a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c58a2c) · [`00c58990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c58990)
- 新版 [`00c5c2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md#insn-00c5c2d8) · [`00c5c35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md#insn-00c5c35c) · [`00c5c2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c28c.md#insn-00c5c2c0)

~~~diff
- 00c589a8 ["INT_ADD", "register:40f0:8", ["const:c589a8:8", "const:4:8"]]
- 00c589a8 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5c2d8 ["INT_ADD", "register:40f0:8", ["const:c5c2d8:8", "const:4:8"]]
+ 00c5c2d8 ["CALL", null, ["callee:00c63b90:8"]]
- 00c589a8 bytes 321e0094
+ 00c5c2d8 bytes 2e1e0094
- 00c58a2c ["INT_ADD", "register:40f0:8", ["const:c58a2c:8", "const:4:8"]]
- 00c58a2c ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5c35c ["INT_ADD", "register:40f0:8", ["const:c5c35c:8", "const:4:8"]]
+ 00c5c35c ["CALL", null, ["callee:00c63b90:8"]]
- 00c58a2c bytes 111e0094
+ 00c5c35c bytes 0d1e0094
- 00c58990 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c5c2c0 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c58990 bytes 34020090
+ 00c5c2c0 bytes 34020090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84df359ec8fc33b095902ec838a6978a"></a>

### [`00c58dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md) → [`00c5c6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c6dc.md) FUN_00c5c6dc

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c5c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c574.md) · 呼出先 4件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 84.13% / 新版 84.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5c784",
      "incomplete_value": true,
      "site": "00c5c788",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58e54",
      "incomplete_value": true,
      "site": "00c58e58",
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
            "const:130:8"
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
      "definition_site": "00c5c76c",
      "incomplete_value": false,
      "site": "00c5c788",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58e3c",
      "incomplete_value": false,
      "site": "00c58e58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:f04:8"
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
      "definition_site": "00c5c778",
      "incomplete_value": false,
      "site": "00c5c788",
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
            "const:705:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58e48",
      "incomplete_value": false,
      "site": "00c58e58",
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
            "const:aa6:8"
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
      "00c5c76c",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5c770",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c778",
      "PARAM",
      [
        "storage",
        "002a9aa6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5c76c",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5c770",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c778",
      "PARAM",
      [
        "storage",
        "002aa705",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c58e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e58) · [`00c58e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e98) · [`00c58e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e34)
- 新版 [`00c5c788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c6dc.md#insn-00c5c788) · [`00c5c7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c6dc.md#insn-00c5c7c8) · [`00c5c764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c6dc.md#insn-00c5c764)

~~~diff
- 00c58e58 ["INT_ADD", "register:40f0:8", ["const:c58e58:8", "const:4:8"]]
- 00c58e58 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5c788 ["INT_ADD", "register:40f0:8", ["const:c5c788:8", "const:4:8"]]
+ 00c5c788 ["CALL", null, ["callee:00c63b90:8"]]
- 00c58e58 bytes 061d0094
+ 00c5c788 bytes 021d0094
- 00c58e98 ["INT_ADD", "register:40f0:8", ["const:c58e98:8", "const:4:8"]]
- 00c58e98 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5c7c8 ["INT_ADD", "register:40f0:8", ["const:c5c7c8:8", "const:4:8"]]
+ 00c5c7c8 ["CALL", null, ["callee:00c63b90:8"]]
- 00c58e98 bytes f61c0094
+ 00c5c7c8 bytes f21c0094
- 00c58e34 ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00c5c764 ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00c58e34 bytes 33020090
+ 00c5c764 bytes 33020090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ad14f8e192faa37fd825f89894ece24"></a>

### [`00c5901c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md) → [`00c5c93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c93c.md) _Znwm

採用 · 移動量 `+0x3920` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) · 呼出先 6件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d690.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5c99c",
      "incomplete_value": true,
      "site": "00c5c9a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5907c",
      "incomplete_value": true,
      "site": "00c59084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5c9a0",
      "incomplete_value": true,
      "site": "00c5c9a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c59080",
      "incomplete_value": true,
      "site": "00c59084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5c99c",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c99c",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c5c9a0",
      "READ",
      [
        "storage",
        "00c9c120",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c5c99c",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "00c5c99c",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c5c9a0",
      "READ",
      [
        "storage",
        "00c9fe40",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c59084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59084) · [`00c59038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59038) · [`00c59040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59040)
- 新版 [`00c5c9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c93c.md#insn-00c5c9a4) · [`00c5c958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c93c.md#insn-00c5c958) · [`00c5c960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c93c.md#insn-00c5c960)

~~~diff
- 00c59084 ["INT_ADD", "register:40f0:8", ["const:c59084:8", "const:4:8"]]
- 00c59084 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c5c9a4 ["INT_ADD", "register:40f0:8", ["const:c5c9a4:8", "const:4:8"]]
+ 00c5c9a4 ["CALL", null, ["callee:00c5cb60:8"]]
- 00c59084 bytes 6f000094
+ 00c5c9a4 bytes 6f000094
- 00c59038 ["INT_ADD", "register:40f0:8", ["const:c59038:8", "const:4:8"]]
- 00c59038 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c5c958 ["INT_ADD", "register:40f0:8", ["const:c5c958:8", "const:4:8"]]
+ 00c5c958 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c59038 bytes c6080094
+ 00c5c958 bytes c6080094
- 00c59040 ["INT_ADD", "register:40f0:8", ["const:c59040:8", "const:4:8"]]
- 00c59040 ["CALL", null, ["callee:00c63a30:8"]]
+ 00c5c960 ["INT_ADD", "register:40f0:8", ["const:c5c960:8", "const:4:8"]]
+ 00c5c960 ["CALL", null, ["callee:00c63a30:8"]]
- 00c59040 bytes 341c0094
+ 00c5c960 bytes 341c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b4e72ca9021d2755bb0f591c1f15afc"></a>

### [`00c59090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md) → [`00c5c9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c9b0.md) _ZnwmSt11align_val_t

採用 · 移動量 `+0x3920` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c601f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601f0.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md) [`00c60110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60110.md)
- 新版 呼出元 1件 [`00c63b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b10.md) · 呼出先 6件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d690.md) [`00c63a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5ca34",
      "incomplete_value": true,
      "site": "00c5ca3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c59114",
      "incomplete_value": true,
      "site": "00c5911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5ca38",
      "incomplete_value": true,
      "site": "00c5ca3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c59118",
      "incomplete_value": true,
      "site": "00c5911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5ca34",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00c5ca34",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c5ca38",
      "READ",
      [
        "storage",
        "00c9c120",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c5ca34",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "00c5ca34",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c5ca38",
      "READ",
      [
        "storage",
        "00c9fe40",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c5911c) · [`00c590c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c590c8) · [`00c590d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c590d4)
- 新版 [`00c5ca3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c9b0.md#insn-00c5ca3c) · [`00c5c9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c9b0.md#insn-00c5c9e8) · [`00c5c9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c9b0.md#insn-00c5c9f4)

~~~diff
- 00c5911c ["INT_ADD", "register:40f0:8", ["const:c5911c:8", "const:4:8"]]
- 00c5911c ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c5ca3c ["INT_ADD", "register:40f0:8", ["const:c5ca3c:8", "const:4:8"]]
+ 00c5ca3c ["CALL", null, ["callee:00c5cb60:8"]]
- 00c5911c bytes 49000094
+ 00c5ca3c bytes 49000094
- 00c590c8 ["INT_ADD", "register:40f0:8", ["const:c590c8:8", "const:4:8"]]
- 00c590c8 ["CALL", null, ["callee:00c63b20:8"]]
+ 00c5c9e8 ["INT_ADD", "register:40f0:8", ["const:c5c9e8:8", "const:4:8"]]
+ 00c5c9e8 ["CALL", null, ["callee:00c63b20:8"]]
- 00c590c8 bytes 4e1c0094
+ 00c5c9e8 bytes 4e1c0094
- 00c590d4 ["INT_ADD", "register:40f0:8", ["const:c590d4:8", "const:4:8"]]
- 00c590d4 ["CALL", null, ["callee:00c63a30:8"]]
+ 00c5c9f4 ["INT_ADD", "register:40f0:8", ["const:c5c9f4:8", "const:4:8"]]
+ 00c5c9f4 ["CALL", null, ["callee:00c63a30:8"]]
- 00c590d4 bytes 0f1c0094
+ 00c5c9f4 bytes 0f1c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


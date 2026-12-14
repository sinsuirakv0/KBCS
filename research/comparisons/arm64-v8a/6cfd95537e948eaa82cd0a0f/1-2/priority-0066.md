# v16.0.4 → v16.1.0 · 最優先の変更候補 (66)

[一覧の目次](README.md)

<a id="compare-56b8e6864a0df7e7f6dd2972a37e747b"></a>

### [`00b4e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md) → [`00b51abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51abc.md) _ZN8firebase4util22parcel_file_descriptor11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b51ad8",
      "incomplete_value": false,
      "site": "00b51adc",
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
      "definition_site": "00b4e19c",
      "incomplete_value": false,
      "site": "00b4e1a0",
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
      "definition_site": "00b51ae8",
      "incomplete_value": true,
      "site": "00b51af4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e1ac",
      "incomplete_value": true,
      "site": "00b4e1b8",
      "value": [
        "LOAD",
        "8",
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
      "00b51ad8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b51ae8",
      "DATA",
      [
        "storage",
        "01126fb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b51ad8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b51ae8",
      "DATA",
      [
        "storage",
        "01155e28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e1a0) · [`00b4e198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e198) · [`00b4e19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e19c)
- 新版 [`00b51adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51abc.md#insn-00b51adc) · [`00b51ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51abc.md#insn-00b51ad4) · [`00b51ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51abc.md#insn-00b51ad8)

~~~diff
- 00b4e1a0 ["INT_ADD", "register:40f0:8", ["const:b4e1a0:8", "const:4:8"]]
- 00b4e1a0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51adc ["INT_ADD", "register:40f0:8", ["const:b51adc:8", "const:4:8"]]
+ 00b51adc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e1a0 bytes 64380494
+ 00b51adc bytes 5d380494
- 00b4e198 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b51ad4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4e198 bytes c0baffd0
+ 00b51ad4 bytes c0baff90
- 00b4e19c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4e19c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e19c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e19c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51ad8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b51ad8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51ad8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51ad8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e19c bytes 00600f91
+ 00b51ad8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-925f7310db3e59c103079ab7e1191a96"></a>

### [`00b4e1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md) → [`00b51af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51af8.md) _ZN8firebase4util22parcel_file_descriptor13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b51b38",
      "incomplete_value": true,
      "site": "00b51b38",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e1fc",
      "incomplete_value": true,
      "site": "00b4e1fc",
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
            "const:fa8:8"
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
      "definition_site": "00b51b14",
      "incomplete_value": true,
      "site": "00b51b14",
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
      "definition_site": "00b4e1d8",
      "incomplete_value": true,
      "site": "00b4e1d8",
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
      "definition_site": "00b51b1c",
      "incomplete_value": false,
      "site": "00b51b30",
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
            "const:7ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e1e0",
      "incomplete_value": false,
      "site": "00b4e1f4",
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
            "const:b22:8"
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
      "00b51b0c",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51b1c",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b51b38",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51b0c",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51b1c",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b51b38",
      "WRITE",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1f4) · [`00b4e1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1fc) · [`00b4e1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1c8)
- 新版 [`00b51b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51af8.md#insn-00b51b30) · [`00b51b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51af8.md#insn-00b51b38) · [`00b51b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51af8.md#insn-00b51b04)

~~~diff
- 00b4e1f4 ["INT_ADD", "register:40f0:8", ["const:b4e1f4:8", "const:4:8"]]
- 00b4e1f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51b30 ["INT_ADD", "register:40f0:8", ["const:b51b30:8", "const:4:8"]]
+ 00b51b30 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e1f4 bytes 13380494
+ 00b51b30 bytes 0c380494
- 00b4e1fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00b4e1fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51b38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e18:8"]]
+ 00b51b38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e1fc bytes 80d607f9
+ 00b51b38 bytes 800e07f9
- 00b4e1c8 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b51b04 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e1c8 bytes d42e0090
+ 00b51b04 bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e143824ff639dc61b015a7efaa1162c7"></a>

### [`00b4e22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md) → [`00b51b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51b68.md) _ZN8firebase4util22parcel_file_descriptor10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b51b84",
      "incomplete_value": false,
      "site": "00b51b88",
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
      "definition_site": "00b4e248",
      "incomplete_value": false,
      "site": "00b4e24c",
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
      "definition_site": "00b51b94",
      "incomplete_value": true,
      "site": "00b51ba0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e258",
      "incomplete_value": true,
      "site": "00b4e264",
      "value": [
        "LOAD",
        "8",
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
      "00b51b84",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b51b94",
      "DATA",
      [
        "storage",
        "01126fc0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b51b84",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b51b94",
      "DATA",
      [
        "storage",
        "01155e30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e24c) · [`00b4e244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e244) · [`00b4e248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e248)
- 新版 [`00b51b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51b68.md#insn-00b51b88) · [`00b51b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51b68.md#insn-00b51b80) · [`00b51b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51b68.md#insn-00b51b84)

~~~diff
- 00b4e24c ["INT_ADD", "register:40f0:8", ["const:b4e24c:8", "const:4:8"]]
- 00b4e24c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51b88 ["INT_ADD", "register:40f0:8", ["const:b51b88:8", "const:4:8"]]
+ 00b51b88 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e24c bytes 39380494
+ 00b51b88 bytes 32380494
- 00b4e244 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b51b80 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4e244 bytes c0bafff0
+ 00b51b80 bytes c0baffb0
- 00b4e248 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4e248 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e248 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e248 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51b84 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b51b84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51b84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51b84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e248 bytes 003c1691
+ 00b51b84 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0c162c29f2247bf926952739c6a3767"></a>

### [`00b4e268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md) → [`00b51ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ba4.md) _ZN8firebase4util3set19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b51bd0",
      "incomplete_value": true,
      "site": "00b51bd0",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e294",
      "incomplete_value": true,
      "site": "00b4e294",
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
            "const:fc8:8"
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
      "definition_site": "00b51bb8",
      "incomplete_value": true,
      "site": "00b51bb8",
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
      "definition_site": "00b4e27c",
      "incomplete_value": true,
      "site": "00b4e27c",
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
      "definition_site": "00b51bc4",
      "incomplete_value": false,
      "site": "00b51bc8",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e288",
      "incomplete_value": false,
      "site": "00b4e28c",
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
            "const:577:8"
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
      "00b51bb4",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51bc4",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51bd0",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51bb4",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51bc4",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51bd0",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e28c) · [`00b4e294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e294) · [`00b4e274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e274)
- 新版 [`00b51bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ba4.md#insn-00b51bc8) · [`00b51bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ba4.md#insn-00b51bd0) · [`00b51bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ba4.md#insn-00b51bb0)

~~~diff
- 00b4e28c ["INT_ADD", "register:40f0:8", ["const:b4e28c:8", "const:4:8"]]
- 00b4e28c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51bc8 ["INT_ADD", "register:40f0:8", ["const:b51bc8:8", "const:4:8"]]
+ 00b51bc8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e28c bytes ed370494
+ 00b51bc8 bytes e6370494
- 00b4e294 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00b4e294 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51bd0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00b51bd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e294 bytes 60e607f9
+ 00b51bd0 bytes 601e07f9
- 00b4e274 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51bb0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e274 bytes d32e0090
+ 00b51bb0 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-548ab30bd3fc4a12b34aacc7ac5b2e23"></a>

### [`00b4e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md) → [`00b51be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51be4.md) _ZN8firebase4util3set19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b51c10",
      "incomplete_value": true,
      "site": "00b51c10",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e2d4",
      "incomplete_value": true,
      "site": "00b4e2d4",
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
            "const:fc8:8"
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
      "definition_site": "00b51bf8",
      "incomplete_value": true,
      "site": "00b51bf8",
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
      "definition_site": "00b4e2bc",
      "incomplete_value": true,
      "site": "00b4e2bc",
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
      "definition_site": "00b51c00",
      "incomplete_value": false,
      "site": "00b51c08",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e2c4",
      "incomplete_value": false,
      "site": "00b4e2cc",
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
            "const:577:8"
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
      "00b51bf4",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c00",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51c10",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51bf4",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c00",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51c10",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2cc) · [`00b4e2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2d4) · [`00b4e2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2b4)
- 新版 [`00b51c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51be4.md#insn-00b51c08) · [`00b51c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51be4.md#insn-00b51c10) · [`00b51bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51be4.md#insn-00b51bf0)

~~~diff
- 00b4e2cc ["INT_ADD", "register:40f0:8", ["const:b4e2cc:8", "const:4:8"]]
- 00b4e2cc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51c08 ["INT_ADD", "register:40f0:8", ["const:b51c08:8", "const:4:8"]]
+ 00b51c08 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e2cc bytes dd370494
+ 00b51c08 bytes d6370494
- 00b4e2d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00b4e2d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51c10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00b51c10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e2d4 bytes 60e607f9
+ 00b51c10 bytes 601e07f9
- 00b4e2b4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51bf0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e2b4 bytes d32e0090
+ 00b51bf0 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8840e8027c6c1ec42fa2ea4c8f32ea9d"></a>

### [`00b4e2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md) → [`00b51c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c24.md) _ZN8firebase4util3set10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b51c54",
      "incomplete_value": true,
      "site": "00b51c54",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e318",
      "incomplete_value": true,
      "site": "00b4e318",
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
            "const:fc8:8"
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
      "definition_site": "00b51c38",
      "incomplete_value": true,
      "site": "00b51c38",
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
      "definition_site": "00b4e2fc",
      "incomplete_value": true,
      "site": "00b4e2fc",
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
      "definition_site": "00b51c44",
      "incomplete_value": false,
      "site": "00b51c4c",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e308",
      "incomplete_value": false,
      "site": "00b4e310",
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
            "const:577:8"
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
      "00b51c34",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c44",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51c54",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51c34",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c44",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51c54",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e310) · [`00b4e318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e318) · [`00b4e2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e2f4)
- 新版 [`00b51c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c24.md#insn-00b51c4c) · [`00b51c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c24.md#insn-00b51c54) · [`00b51c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c24.md#insn-00b51c30)

~~~diff
- 00b4e310 ["INT_ADD", "register:40f0:8", ["const:b4e310:8", "const:4:8"]]
- 00b4e310 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51c4c ["INT_ADD", "register:40f0:8", ["const:b51c4c:8", "const:4:8"]]
+ 00b51c4c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e310 bytes cc370494
+ 00b51c4c bytes c5370494
- 00b4e318 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00b4e318 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51c54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00b51c54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e318 bytes 60e607f9
+ 00b51c54 bytes 601e07f9
- 00b4e2f4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51c30 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e2f4 bytes d32e0090
+ 00b51c30 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c8910ad2aba019594822516e8b8667f"></a>

### [`00b4e32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md) → [`00b51c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c68.md) _ZN8firebase4util3set10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b51c98",
      "incomplete_value": true,
      "site": "00b51c98",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e35c",
      "incomplete_value": true,
      "site": "00b4e35c",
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
            "const:fc8:8"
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
      "definition_site": "00b51c7c",
      "incomplete_value": true,
      "site": "00b51c7c",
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
      "definition_site": "00b4e340",
      "incomplete_value": true,
      "site": "00b4e340",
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
      "definition_site": "00b51c84",
      "incomplete_value": false,
      "site": "00b51c90",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e348",
      "incomplete_value": false,
      "site": "00b4e354",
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
            "const:577:8"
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
      "00b51c78",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c84",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51c98",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51c78",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51c84",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51c98",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e354) · [`00b4e35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e35c) · [`00b4e338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e338)
- 新版 [`00b51c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c68.md#insn-00b51c90) · [`00b51c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c68.md#insn-00b51c98) · [`00b51c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51c68.md#insn-00b51c74)

~~~diff
- 00b4e354 ["INT_ADD", "register:40f0:8", ["const:b4e354:8", "const:4:8"]]
- 00b4e354 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51c90 ["INT_ADD", "register:40f0:8", ["const:b51c90:8", "const:4:8"]]
+ 00b51c90 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e354 bytes bb370494
+ 00b51c90 bytes b4370494
- 00b4e35c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
- 00b4e35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51c98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e38:8"]]
+ 00b51c98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e35c bytes 60e607f9
+ 00b51c98 bytes 601e07f9
- 00b4e338 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51c74 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e338 bytes d32e0090
+ 00b51c74 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4adf895fc8f2a0b7ac431b9896686a2"></a>

### [`00b4e37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md) → [`00b51cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51cb8.md) _ZN8firebase4util3set15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b51d40",
      "incomplete_value": true,
      "site": "00b51d40",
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
            "const:e40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e404",
      "incomplete_value": true,
      "site": "00b4e404",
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
            "const:fd0:8"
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
      "definition_site": "00b51cec",
      "incomplete_value": true,
      "site": "00b51cf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3b0",
      "incomplete_value": true,
      "site": "00b4e3bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fc8:8"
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
      "00b51ccc",
      "READ",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51cec",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51d40",
      "WRITE",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b51ccc",
      "READ",
      [
        "storage",
        "01155e40",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51cec",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51d40",
      "WRITE",
      [
        "storage",
        "01155e40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e3bc) · [`00b4e404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e404) · [`00b4e38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e38c)
- 新版 [`00b51cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51cb8.md#insn-00b51cf8) · [`00b51d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51cb8.md#insn-00b51d40) · [`00b51cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51cb8.md#insn-00b51cc8)

~~~diff
- 00b4e3bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e3bc ["INT_ADD", "register:40f0:8", ["const:b4e3bc:8", "const:4:8"]]
- 00b4e3bc ["CALLIND", null, ["register:0:8"]]
+ 00b51cf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b51cf8 ["INT_ADD", "register:40f0:8", ["const:b51cf8:8", "const:4:8"]]
+ 00b51cf8 ["CALLIND", null, ["register:0:8"]]
- 00b4e3bc bytes 00013fd6
+ 00b51cf8 bytes 00013fd6
- 00b4e404 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e404 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fd0:8"]]
- 00b4e404 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b51d40 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b51d40 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e40:8"]]
+ 00b51d40 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e404 bytes a0423f39
+ 00b51d40 bytes a0023939
- 00b4e38c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b51cc8 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4e38c bytes d52e0090
+ 00b51cc8 bytes 35300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cefe37a072d5f8b14341866969a1653d"></a>

### [`00b4e418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md) → [`00b51d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51d54.md) _ZN8firebase4util3set12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b51d90",
      "incomplete_value": true,
      "site": "00b51d90",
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
            "const:e40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e454",
      "incomplete_value": true,
      "site": "00b4e454",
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
            "const:fd0:8"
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
      "definition_site": "00b51de0",
      "incomplete_value": true,
      "site": "00b51de0",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e4a4",
      "incomplete_value": true,
      "site": "00b4e4a4",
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
            "const:fc8:8"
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
      "definition_site": "00b51d6c",
      "incomplete_value": true,
      "site": "00b51d6c",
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
      "definition_site": "00b4e430",
      "incomplete_value": true,
      "site": "00b4e430",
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
      "00b51d68",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51d74",
      "READ",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51d90",
      "WRITE",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b51d68",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51d74",
      "READ",
      [
        "storage",
        "01155e40",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51d90",
      "WRITE",
      [
        "storage",
        "01155e40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e454) · [`00b4e4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e4a0) · [`00b4e4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e4a4)
- 新版 [`00b51d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51d54.md#insn-00b51d90) · [`00b51ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51d54.md#insn-00b51ddc) · [`00b51de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51d54.md#insn-00b51de0)

~~~diff
- 00b4e454 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e454 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e454 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fd0:8"]]
- 00b4e454 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b51d90 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b51d90 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b51d90 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e40:8"]]
+ 00b51d90 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e454 bytes bf423f39
+ 00b51d90 bytes bf023939
- 00b4e4a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e4a0 ["INT_ADD", "register:40f0:8", ["const:b4e4a0:8", "const:4:8"]]
- 00b4e4a0 ["CALLIND", null, ["register:0:8"]]
+ 00b51ddc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b51ddc ["INT_ADD", "register:40f0:8", ["const:b51ddc:8", "const:4:8"]]
+ 00b51ddc ["CALLIND", null, ["register:0:8"]]
- 00b4e4a0 bytes 00013fd6
+ 00b51ddc bytes 00013fd6
- 00b4e4a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
- 00b4e4a4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e4a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b51de0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
+ 00b51de0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b51de0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e4a4 bytes 9fe607f9
+ 00b51de0 bytes 9f1e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b120c645d68ae57d13fa72a4eadae697"></a>

### [`00b4e4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md) → [`00b51df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51df4.md) _ZN8firebase4util3set14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b51e34",
      "incomplete_value": true,
      "site": "00b51e34",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e4f8",
      "incomplete_value": true,
      "site": "00b4e4f8",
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
            "const:fc8:8"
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
      "definition_site": "00b51e10",
      "incomplete_value": true,
      "site": "00b51e10",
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
      "definition_site": "00b4e4d4",
      "incomplete_value": true,
      "site": "00b4e4d4",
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
      "definition_site": "00b51e18",
      "incomplete_value": false,
      "site": "00b51e2c",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e4dc",
      "incomplete_value": false,
      "site": "00b4e4f0",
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
            "const:577:8"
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
      "00b51e08",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51e18",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51e34",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51e08",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51e18",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51e34",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4f0) · [`00b4e4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4f8) · [`00b4e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4c4)
- 新版 [`00b51e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51df4.md#insn-00b51e2c) · [`00b51e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51df4.md#insn-00b51e34) · [`00b51e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51df4.md#insn-00b51e00)

~~~diff
- 00b4e4f0 ["INT_ADD", "register:40f0:8", ["const:b4e4f0:8", "const:4:8"]]
- 00b4e4f0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51e2c ["INT_ADD", "register:40f0:8", ["const:b51e2c:8", "const:4:8"]]
+ 00b51e2c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e4f0 bytes 54370494
+ 00b51e2c bytes 4d370494
- 00b4e4f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
- 00b4e4f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51e34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
+ 00b51e34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e4f8 bytes 80e607f9
+ 00b51e34 bytes 801e07f9
- 00b4e4c4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b51e00 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e4c4 bytes d42e0090
+ 00b51e00 bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e51e4de2fb10e6c1623f7bcebf69666"></a>

### [`00b4e528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md) → [`00b51e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51e64.md) _ZN8firebase4util3set11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c830.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60150.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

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
      "definition_site": "00b51e80",
      "incomplete_value": false,
      "site": "00b51e84",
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
      "definition_site": "00b4e544",
      "incomplete_value": false,
      "site": "00b4e548",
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
      "definition_site": "00b51e90",
      "incomplete_value": true,
      "site": "00b51e9c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e554",
      "incomplete_value": true,
      "site": "00b4e560",
      "value": [
        "LOAD",
        "8",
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
      "00b51e80",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b51e90",
      "DATA",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51e80",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b51e90",
      "DATA",
      [
        "storage",
        "01155e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e548) · [`00b4e540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e540) · [`00b4e544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e544)
- 新版 [`00b51e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51e64.md#insn-00b51e84) · [`00b51e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51e64.md#insn-00b51e7c) · [`00b51e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51e64.md#insn-00b51e80)

~~~diff
- 00b4e548 ["INT_ADD", "register:40f0:8", ["const:b4e548:8", "const:4:8"]]
- 00b4e548 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51e84 ["INT_ADD", "register:40f0:8", ["const:b51e84:8", "const:4:8"]]
+ 00b51e84 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e548 bytes 7a370494
+ 00b51e84 bytes 73370494
- 00b4e540 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b51e7c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4e540 bytes c0baffd0
+ 00b51e7c bytes c0baff90
- 00b4e544 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4e544 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e544 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e544 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51e80 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b51e80 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51e80 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51e80 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e544 bytes 00600f91
+ 00b51e80 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57f01861e4453b0f2823c859d1e0c398"></a>

### [`00b4e564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md) → [`00b51ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ea0.md) _ZN8firebase4util3set13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b51ee0",
      "incomplete_value": true,
      "site": "00b51ee0",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e5a4",
      "incomplete_value": true,
      "site": "00b4e5a4",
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
            "const:fc8:8"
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
      "definition_site": "00b51ebc",
      "incomplete_value": true,
      "site": "00b51ebc",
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
      "definition_site": "00b4e580",
      "incomplete_value": true,
      "site": "00b4e580",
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
      "definition_site": "00b51ec4",
      "incomplete_value": false,
      "site": "00b51ed8",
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
            "const:22e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e588",
      "incomplete_value": false,
      "site": "00b4e59c",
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
            "const:577:8"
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
      "00b51eb4",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51ec4",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b51ee0",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51eb4",
      "READ",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51ec4",
      "PARAM",
      [
        "storage",
        "002b122e",
        null,
        "string"
      ]
    ],
    [
      "00b51ee0",
      "WRITE",
      [
        "storage",
        "01155e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e59c) · [`00b4e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e5a4) · [`00b4e570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e570)
- 新版 [`00b51ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ea0.md#insn-00b51ed8) · [`00b51ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ea0.md#insn-00b51ee0) · [`00b51eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51ea0.md#insn-00b51eac)

~~~diff
- 00b4e59c ["INT_ADD", "register:40f0:8", ["const:b4e59c:8", "const:4:8"]]
- 00b4e59c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51ed8 ["INT_ADD", "register:40f0:8", ["const:b51ed8:8", "const:4:8"]]
+ 00b51ed8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e59c bytes 29370494
+ 00b51ed8 bytes 22370494
- 00b4e5a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
- 00b4e5a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51ee0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
+ 00b51ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e5a4 bytes 80e607f9
+ 00b51ee0 bytes 801e07f9
- 00b4e570 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b51eac ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e570 bytes d42e0090
+ 00b51eac bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d0ac9a9f388d9f8ebe7f6eaf8eb978a"></a>

### [`00b4e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md) → [`00b51f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f10.md) _ZN8firebase4util3set10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b51f2c",
      "incomplete_value": false,
      "site": "00b51f30",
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
      "definition_site": "00b4e5f0",
      "incomplete_value": false,
      "site": "00b4e5f4",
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
      "definition_site": "00b51f3c",
      "incomplete_value": true,
      "site": "00b51f48",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e600",
      "incomplete_value": true,
      "site": "00b4e60c",
      "value": [
        "LOAD",
        "8",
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
      "00b51f2c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b51f3c",
      "DATA",
      [
        "storage",
        "01126fe0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b51f2c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b51f3c",
      "DATA",
      [
        "storage",
        "01155e50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5f4) · [`00b4e5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5ec) · [`00b4e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5f0)
- 新版 [`00b51f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f10.md#insn-00b51f30) · [`00b51f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f10.md#insn-00b51f28) · [`00b51f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f10.md#insn-00b51f2c)

~~~diff
- 00b4e5f4 ["INT_ADD", "register:40f0:8", ["const:b4e5f4:8", "const:4:8"]]
- 00b4e5f4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51f30 ["INT_ADD", "register:40f0:8", ["const:b51f30:8", "const:4:8"]]
+ 00b51f30 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e5f4 bytes 4f370494
+ 00b51f30 bytes 48370494
- 00b4e5ec ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b51f28 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4e5ec bytes c0bafff0
+ 00b51f28 bytes c0baffb0
- 00b4e5f0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4e5f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e5f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e5f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51f2c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b51f2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51f2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51f2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e5f0 bytes 003c1691
+ 00b51f2c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9deb058f0c69e9d857e402c8bb39dd0f"></a>

### [`00b4e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md) → [`00b51f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f4c.md) _ZN8firebase4util11short_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b51f78",
      "incomplete_value": true,
      "site": "00b51f78",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e63c",
      "incomplete_value": true,
      "site": "00b4e63c",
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
            "const:fe8:8"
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
      "definition_site": "00b51f60",
      "incomplete_value": true,
      "site": "00b51f60",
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
      "definition_site": "00b4e624",
      "incomplete_value": true,
      "site": "00b4e624",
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
      "definition_site": "00b51f6c",
      "incomplete_value": false,
      "site": "00b51f70",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e630",
      "incomplete_value": false,
      "site": "00b4e634",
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
            "const:8a4:8"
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
      "00b51f5c",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51f6c",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b51f78",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51f5c",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51f6c",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b51f78",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e634) · [`00b4e63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e63c) · [`00b4e61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e61c)
- 新版 [`00b51f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f4c.md#insn-00b51f70) · [`00b51f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f4c.md#insn-00b51f78) · [`00b51f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f4c.md#insn-00b51f58)

~~~diff
- 00b4e634 ["INT_ADD", "register:40f0:8", ["const:b4e634:8", "const:4:8"]]
- 00b4e634 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51f70 ["INT_ADD", "register:40f0:8", ["const:b51f70:8", "const:4:8"]]
+ 00b51f70 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e634 bytes 03370494
+ 00b51f70 bytes fc360494
- 00b4e63c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
- 00b4e63c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51f78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e58:8"]]
+ 00b51f78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e63c bytes 60f607f9
+ 00b51f78 bytes 602e07f9
- 00b4e61c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51f58 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e61c bytes d32e0090
+ 00b51f58 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30791d65de9018bd2f7e7ed61fcd9ec7"></a>

### [`00b4e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md) → [`00b51f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f8c.md) _ZN8firebase4util11short_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b51fb8",
      "incomplete_value": true,
      "site": "00b51fb8",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e67c",
      "incomplete_value": true,
      "site": "00b4e67c",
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
            "const:fe8:8"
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
      "definition_site": "00b51fa0",
      "incomplete_value": true,
      "site": "00b51fa0",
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
      "definition_site": "00b4e664",
      "incomplete_value": true,
      "site": "00b4e664",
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
      "definition_site": "00b51fa8",
      "incomplete_value": false,
      "site": "00b51fb0",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e66c",
      "incomplete_value": false,
      "site": "00b4e674",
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
            "const:8a4:8"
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
      "00b51f9c",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51fa8",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b51fb8",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51f9c",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51fa8",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b51fb8",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e674) · [`00b4e67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e67c) · [`00b4e65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e65c)
- 新版 [`00b51fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f8c.md#insn-00b51fb0) · [`00b51fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f8c.md#insn-00b51fb8) · [`00b51f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51f8c.md#insn-00b51f98)

~~~diff
- 00b4e674 ["INT_ADD", "register:40f0:8", ["const:b4e674:8", "const:4:8"]]
- 00b4e674 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51fb0 ["INT_ADD", "register:40f0:8", ["const:b51fb0:8", "const:4:8"]]
+ 00b51fb0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e674 bytes f3360494
+ 00b51fb0 bytes ec360494
- 00b4e67c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
- 00b4e67c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51fb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e58:8"]]
+ 00b51fb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e67c bytes 60f607f9
+ 00b51fb8 bytes 602e07f9
- 00b4e65c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51f98 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e65c bytes d32e0090
+ 00b51f98 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bdac054fedf7043389e550012947fd9"></a>

### [`00b4e690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md) → [`00b51fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51fcc.md) _ZN8firebase4util11short_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b51ffc",
      "incomplete_value": true,
      "site": "00b51ffc",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6c0",
      "incomplete_value": true,
      "site": "00b4e6c0",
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
            "const:fe8:8"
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
      "definition_site": "00b51fe0",
      "incomplete_value": true,
      "site": "00b51fe0",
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
      "definition_site": "00b4e6a4",
      "incomplete_value": true,
      "site": "00b4e6a4",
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
      "definition_site": "00b51fec",
      "incomplete_value": false,
      "site": "00b51ff4",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6b0",
      "incomplete_value": false,
      "site": "00b4e6b8",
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
            "const:8a4:8"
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
      "00b51fdc",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51fec",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b51ffc",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51fdc",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51fec",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b51ffc",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e6b8) · [`00b4e6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e6c0) · [`00b4e69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e69c)
- 新版 [`00b51ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51fcc.md#insn-00b51ff4) · [`00b51ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51fcc.md#insn-00b51ffc) · [`00b51fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51fcc.md#insn-00b51fd8)

~~~diff
- 00b4e6b8 ["INT_ADD", "register:40f0:8", ["const:b4e6b8:8", "const:4:8"]]
- 00b4e6b8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51ff4 ["INT_ADD", "register:40f0:8", ["const:b51ff4:8", "const:4:8"]]
+ 00b51ff4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e6b8 bytes e2360494
+ 00b51ff4 bytes db360494
- 00b4e6c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
- 00b4e6c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51ffc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e58:8"]]
+ 00b51ffc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e6c0 bytes 60f607f9
+ 00b51ffc bytes 602e07f9
- 00b4e69c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51fd8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e69c bytes d32e0090
+ 00b51fd8 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-922be6d81720ceb87d729e651f937916"></a>

### [`00b4e6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md) → [`00b52010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52010.md) _ZN8firebase4util11short_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52040",
      "incomplete_value": true,
      "site": "00b52040",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e704",
      "incomplete_value": true,
      "site": "00b4e704",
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
            "const:fe8:8"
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
      "definition_site": "00b52024",
      "incomplete_value": true,
      "site": "00b52024",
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
      "definition_site": "00b4e6e8",
      "incomplete_value": true,
      "site": "00b4e6e8",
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
      "definition_site": "00b5202c",
      "incomplete_value": false,
      "site": "00b52038",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6f0",
      "incomplete_value": false,
      "site": "00b4e6fc",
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
            "const:8a4:8"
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
      "00b52020",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5202c",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b52040",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52020",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5202c",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b52040",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e6fc) · [`00b4e704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e704) · [`00b4e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e6e0)
- 新版 [`00b52038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52010.md#insn-00b52038) · [`00b52040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52010.md#insn-00b52040) · [`00b5201c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52010.md#insn-00b5201c)

~~~diff
- 00b4e6fc ["INT_ADD", "register:40f0:8", ["const:b4e6fc:8", "const:4:8"]]
- 00b4e6fc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52038 ["INT_ADD", "register:40f0:8", ["const:b52038:8", "const:4:8"]]
+ 00b52038 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e6fc bytes d1360494
+ 00b52038 bytes ca360494
- 00b4e704 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
- 00b4e704 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52040 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e58:8"]]
+ 00b52040 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e704 bytes 60f607f9
+ 00b52040 bytes 602e07f9
- 00b4e6e0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b5201c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e6e0 bytes d32e0090
+ 00b5201c bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-991fb8f78d413532d175c0cd5a0397ef"></a>

### [`00b4e724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md) → [`00b52060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52060.md) _ZN8firebase4util11short_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b520e8",
      "incomplete_value": true,
      "site": "00b520e8",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7ac",
      "incomplete_value": true,
      "site": "00b4e7ac",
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
            "const:ff0:8"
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
      "definition_site": "00b52094",
      "incomplete_value": true,
      "site": "00b520a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e758",
      "incomplete_value": true,
      "site": "00b4e764",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fe8:8"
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
      "00b52074",
      "READ",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52094",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b520e8",
      "WRITE",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b52074",
      "READ",
      [
        "storage",
        "01155e60",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52094",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b520e8",
      "WRITE",
      [
        "storage",
        "01155e60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e764) · [`00b4e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e7ac) · [`00b4e734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e734)
- 新版 [`00b520a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52060.md#insn-00b520a0) · [`00b520e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52060.md#insn-00b520e8) · [`00b52070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52060.md#insn-00b52070)

~~~diff
- 00b4e764 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e764 ["INT_ADD", "register:40f0:8", ["const:b4e764:8", "const:4:8"]]
- 00b4e764 ["CALLIND", null, ["register:0:8"]]
+ 00b520a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b520a0 ["INT_ADD", "register:40f0:8", ["const:b520a0:8", "const:4:8"]]
+ 00b520a0 ["CALLIND", null, ["register:0:8"]]
- 00b4e764 bytes 00013fd6
+ 00b520a0 bytes 00013fd6
- 00b4e7ac ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e7ac ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ff0:8"]]
- 00b4e7ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b520e8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b520e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e60:8"]]
+ 00b520e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e7ac bytes a0c23f39
+ 00b520e8 bytes a0823939
- 00b4e734 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b52070 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4e734 bytes d52e0090
+ 00b52070 bytes 153000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f3ea2d188b942eaed3fa9f7a888155b"></a>

### [`00b4e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md) → [`00b520fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b520fc.md) _ZN8firebase4util11short_class12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b52138",
      "incomplete_value": true,
      "site": "00b52138",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7fc",
      "incomplete_value": true,
      "site": "00b4e7fc",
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
            "const:ff0:8"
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
      "definition_site": "00b52188",
      "incomplete_value": true,
      "site": "00b52188",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e84c",
      "incomplete_value": true,
      "site": "00b4e84c",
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
            "const:fe8:8"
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
      "definition_site": "00b52114",
      "incomplete_value": true,
      "site": "00b52114",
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
      "definition_site": "00b4e7d8",
      "incomplete_value": true,
      "site": "00b4e7d8",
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
      "00b52110",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5211c",
      "READ",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52138",
      "WRITE",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b52110",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5211c",
      "READ",
      [
        "storage",
        "01155e60",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52138",
      "WRITE",
      [
        "storage",
        "01155e60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e7fc) · [`00b4e848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e848) · [`00b4e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e84c)
- 新版 [`00b52138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b520fc.md#insn-00b52138) · [`00b52184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b520fc.md#insn-00b52184) · [`00b52188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b520fc.md#insn-00b52188)

~~~diff
- 00b4e7fc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e7fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e7fc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ff0:8"]]
- 00b4e7fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b52138 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b52138 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b52138 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e60:8"]]
+ 00b52138 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e7fc bytes bfc23f39
+ 00b52138 bytes bf823939
- 00b4e848 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e848 ["INT_ADD", "register:40f0:8", ["const:b4e848:8", "const:4:8"]]
- 00b4e848 ["CALLIND", null, ["register:0:8"]]
+ 00b52184 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b52184 ["INT_ADD", "register:40f0:8", ["const:b52184:8", "const:4:8"]]
+ 00b52184 ["CALLIND", null, ["register:0:8"]]
- 00b4e848 bytes 00013fd6
+ 00b52184 bytes 00013fd6
- 00b4e84c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
- 00b4e84c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e84c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b52188 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e58:8"]]
+ 00b52188 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b52188 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e84c bytes 9ff607f9
+ 00b52188 bytes 9f2e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9604435c3b36fbccef6a0fc0f4931073"></a>

### [`00b4e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md) → [`00b5219c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5219c.md) _ZN8firebase4util11short_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b521dc",
      "incomplete_value": true,
      "site": "00b521dc",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e8a0",
      "incomplete_value": true,
      "site": "00b4e8a0",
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
            "const:fe8:8"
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
      "definition_site": "00b521b8",
      "incomplete_value": true,
      "site": "00b521b8",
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
      "definition_site": "00b4e87c",
      "incomplete_value": true,
      "site": "00b4e87c",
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
      "definition_site": "00b521c0",
      "incomplete_value": false,
      "site": "00b521d4",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e884",
      "incomplete_value": false,
      "site": "00b4e898",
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
            "const:8a4:8"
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
      "00b521b0",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b521c0",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b521dc",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b521b0",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b521c0",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b521dc",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e898) · [`00b4e8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e8a0) · [`00b4e86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e86c)
- 新版 [`00b521d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5219c.md#insn-00b521d4) · [`00b521dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5219c.md#insn-00b521dc) · [`00b521a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5219c.md#insn-00b521a8)

~~~diff
- 00b4e898 ["INT_ADD", "register:40f0:8", ["const:b4e898:8", "const:4:8"]]
- 00b4e898 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b521d4 ["INT_ADD", "register:40f0:8", ["const:b521d4:8", "const:4:8"]]
+ 00b521d4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e898 bytes 6a360494
+ 00b521d4 bytes 63360494
- 00b4e8a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
- 00b4e8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b521dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e58:8"]]
+ 00b521dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e8a0 bytes 80f607f9
+ 00b521dc bytes 802e07f9
- 00b4e86c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b521a8 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e86c bytes d42e0090
+ 00b521a8 bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f37d9b9aa8bc1d64d8bcd6402362ab"></a>

### [`00b4e8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md) → [`00b5220c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5220c.md) _ZN8firebase4util11short_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b52228",
      "incomplete_value": false,
      "site": "00b5222c",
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
      "definition_site": "00b4e8ec",
      "incomplete_value": false,
      "site": "00b4e8f0",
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
      "definition_site": "00b52238",
      "incomplete_value": true,
      "site": "00b52244",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e8fc",
      "incomplete_value": true,
      "site": "00b4e908",
      "value": [
        "LOAD",
        "8",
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
      "00b52228",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b52238",
      "DATA",
      [
        "storage",
        "01126ff8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b52228",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b52238",
      "DATA",
      [
        "storage",
        "01155e68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8f0) · [`00b4e8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8e8) · [`00b4e8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8ec)
- 新版 [`00b5222c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5220c.md#insn-00b5222c) · [`00b52224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5220c.md#insn-00b52224) · [`00b52228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5220c.md#insn-00b52228)

~~~diff
- 00b4e8f0 ["INT_ADD", "register:40f0:8", ["const:b4e8f0:8", "const:4:8"]]
- 00b4e8f0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b5222c ["INT_ADD", "register:40f0:8", ["const:b5222c:8", "const:4:8"]]
+ 00b5222c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e8f0 bytes 90360494
+ 00b5222c bytes 89360494
- 00b4e8e8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b52224 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4e8e8 bytes c0baffd0
+ 00b52224 bytes a0bafff0
- 00b4e8ec ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4e8ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e8ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e8ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b52228 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b52228 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52228 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52228 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e8ec bytes 00600f91
+ 00b52228 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f95365ff89258b257cfba6610578d8f5"></a>

### [`00b4e90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md) → [`00b52248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52248.md) _ZN8firebase4util11short_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52288",
      "incomplete_value": true,
      "site": "00b52288",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e94c",
      "incomplete_value": true,
      "site": "00b4e94c",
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
            "const:fe8:8"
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
      "definition_site": "00b52264",
      "incomplete_value": true,
      "site": "00b52264",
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
      "definition_site": "00b4e928",
      "incomplete_value": true,
      "site": "00b4e928",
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
      "definition_site": "00b5226c",
      "incomplete_value": false,
      "site": "00b52280",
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
            "const:591:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e930",
      "incomplete_value": false,
      "site": "00b4e944",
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
            "const:8a4:8"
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
      "00b5225c",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5226c",
      "PARAM",
      [
        "storage",
        "002bf8a4",
        null,
        "string"
      ]
    ],
    [
      "00b52288",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5225c",
      "READ",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5226c",
      "PARAM",
      [
        "storage",
        "002c0591",
        null,
        "string"
      ]
    ],
    [
      "00b52288",
      "WRITE",
      [
        "storage",
        "01155e58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e944) · [`00b4e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e94c) · [`00b4e918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e918)
- 新版 [`00b52280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52248.md#insn-00b52280) · [`00b52288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52248.md#insn-00b52288) · [`00b52254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52248.md#insn-00b52254)

~~~diff
- 00b4e944 ["INT_ADD", "register:40f0:8", ["const:b4e944:8", "const:4:8"]]
- 00b4e944 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52280 ["INT_ADD", "register:40f0:8", ["const:b52280:8", "const:4:8"]]
+ 00b52280 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e944 bytes 3f360494
+ 00b52280 bytes 38360494
- 00b4e94c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
- 00b4e94c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52288 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e58:8"]]
+ 00b52288 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e94c bytes 80f607f9
+ 00b52288 bytes 802e07f9
- 00b4e918 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b52254 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e918 bytes d42e0090
+ 00b52254 bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb6fdd3b72356870fa89e4e52c7473e2"></a>

### [`00b4e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md) → [`00b522b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522b8.md) _ZN8firebase4util11short_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b522d4",
      "incomplete_value": false,
      "site": "00b522d8",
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
      "definition_site": "00b4e998",
      "incomplete_value": false,
      "site": "00b4e99c",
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
      "definition_site": "00b522e4",
      "incomplete_value": true,
      "site": "00b522f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4e9a8",
      "incomplete_value": true,
      "site": "00b4e9b4",
      "value": [
        "LOAD",
        "8",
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
      "00b522d4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b522e4",
      "DATA",
      [
        "storage",
        "01127008",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b522d4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b522e4",
      "DATA",
      [
        "storage",
        "01155e78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e99c) · [`00b4e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e994) · [`00b4e998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e998)
- 新版 [`00b522d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522b8.md#insn-00b522d8) · [`00b522d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522b8.md#insn-00b522d0) · [`00b522d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522b8.md#insn-00b522d4)

~~~diff
- 00b4e99c ["INT_ADD", "register:40f0:8", ["const:b4e99c:8", "const:4:8"]]
- 00b4e99c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b522d8 ["INT_ADD", "register:40f0:8", ["const:b522d8:8", "const:4:8"]]
+ 00b522d8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4e99c bytes 65360494
+ 00b522d8 bytes 5e360494
- 00b4e994 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b522d0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4e994 bytes c0bafff0
+ 00b522d0 bytes c0baff90
- 00b4e998 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4e998 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e998 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e998 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b522d4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b522d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b522d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b522d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e998 bytes 003c1691
+ 00b522d4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60025350afafd159d17d8991f303fd8f"></a>

### [`00b4e9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md) → [`00b522f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522f4.md) _ZN8firebase4util6string19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b52320",
      "incomplete_value": true,
      "site": "00b52320",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e9e4",
      "incomplete_value": true,
      "site": "00b4e9e4",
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
            "const:10:8"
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
      "definition_site": "00b52308",
      "incomplete_value": true,
      "site": "00b52308",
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
      "definition_site": "00b4e9cc",
      "incomplete_value": true,
      "site": "00b4e9cc",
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
      "definition_site": "00b52314",
      "incomplete_value": false,
      "site": "00b52318",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e9d8",
      "incomplete_value": false,
      "site": "00b4e9dc",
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
            "const:a86:8"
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
      "00b52304",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52314",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b52320",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52304",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52314",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b52320",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9dc) · [`00b4e9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9e4) · [`00b4e9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9c4)
- 新版 [`00b52318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522f4.md#insn-00b52318) · [`00b52320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522f4.md#insn-00b52320) · [`00b52300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b522f4.md#insn-00b52300)

~~~diff
- 00b4e9dc ["INT_ADD", "register:40f0:8", ["const:b4e9dc:8", "const:4:8"]]
- 00b4e9dc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52318 ["INT_ADD", "register:40f0:8", ["const:b52318:8", "const:4:8"]]
+ 00b52318 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e9dc bytes 19360494
+ 00b52318 bytes 12360494
- 00b4e9e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00b4e9e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52320 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e80:8"]]
+ 00b52320 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e9e4 bytes 600a00f9
+ 00b52320 bytes 604207f9
- 00b4e9c4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52300 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4e9c4 bytes d32e00b0
+ 00b52300 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba8c9cdf4959e9265f1df55b5bb22c29"></a>

### [`00b4e9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md) → [`00b52334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52334.md) _ZN8firebase4util6string19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b52360",
      "incomplete_value": true,
      "site": "00b52360",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea24",
      "incomplete_value": true,
      "site": "00b4ea24",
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
            "const:10:8"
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
      "definition_site": "00b52348",
      "incomplete_value": true,
      "site": "00b52348",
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
      "definition_site": "00b4ea0c",
      "incomplete_value": true,
      "site": "00b4ea0c",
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
      "definition_site": "00b52350",
      "incomplete_value": false,
      "site": "00b52358",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea14",
      "incomplete_value": false,
      "site": "00b4ea1c",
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
            "const:a86:8"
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
      "00b52344",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52350",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b52360",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52344",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52350",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b52360",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea1c) · [`00b4ea24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea24) · [`00b4ea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea04)
- 新版 [`00b52358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52334.md#insn-00b52358) · [`00b52360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52334.md#insn-00b52360) · [`00b52340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52334.md#insn-00b52340)

~~~diff
- 00b4ea1c ["INT_ADD", "register:40f0:8", ["const:b4ea1c:8", "const:4:8"]]
- 00b4ea1c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52358 ["INT_ADD", "register:40f0:8", ["const:b52358:8", "const:4:8"]]
+ 00b52358 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ea1c bytes 09360494
+ 00b52358 bytes 02360494
- 00b4ea24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00b4ea24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52360 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e80:8"]]
+ 00b52360 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ea24 bytes 600a00f9
+ 00b52360 bytes 604207f9
- 00b4ea04 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52340 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ea04 bytes d32e00b0
+ 00b52340 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90ed570ace4570bf923c8070265ab107"></a>

### [`00b4ea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md) → [`00b52374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52374.md) _ZN8firebase4util6string10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b523a4",
      "incomplete_value": true,
      "site": "00b523a4",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea68",
      "incomplete_value": true,
      "site": "00b4ea68",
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
            "const:10:8"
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
      "definition_site": "00b52388",
      "incomplete_value": true,
      "site": "00b52388",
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
      "definition_site": "00b4ea4c",
      "incomplete_value": true,
      "site": "00b4ea4c",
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
      "definition_site": "00b52394",
      "incomplete_value": false,
      "site": "00b5239c",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea58",
      "incomplete_value": false,
      "site": "00b4ea60",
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
            "const:a86:8"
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
      "00b52384",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52394",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b523a4",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52384",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52394",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b523a4",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ea60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea60) · [`00b4ea68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea68) · [`00b4ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea44)
- 新版 [`00b5239c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52374.md#insn-00b5239c) · [`00b523a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52374.md#insn-00b523a4) · [`00b52380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52374.md#insn-00b52380)

~~~diff
- 00b4ea60 ["INT_ADD", "register:40f0:8", ["const:b4ea60:8", "const:4:8"]]
- 00b4ea60 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b5239c ["INT_ADD", "register:40f0:8", ["const:b5239c:8", "const:4:8"]]
+ 00b5239c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ea60 bytes f8350494
+ 00b5239c bytes f1350494
- 00b4ea68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00b4ea68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b523a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e80:8"]]
+ 00b523a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ea68 bytes 600a00f9
+ 00b523a4 bytes 604207f9
- 00b4ea44 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52380 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ea44 bytes d32e00b0
+ 00b52380 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5835416a524a51c4b45f12a8b939573e"></a>

### [`00b4ea7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md) → [`00b523b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b523b8.md) _ZN8firebase4util6string10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b523e8",
      "incomplete_value": true,
      "site": "00b523e8",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eaac",
      "incomplete_value": true,
      "site": "00b4eaac",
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
            "const:10:8"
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
      "definition_site": "00b523cc",
      "incomplete_value": true,
      "site": "00b523cc",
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
      "definition_site": "00b4ea90",
      "incomplete_value": true,
      "site": "00b4ea90",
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
      "definition_site": "00b523d4",
      "incomplete_value": false,
      "site": "00b523e0",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea98",
      "incomplete_value": false,
      "site": "00b4eaa4",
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
            "const:a86:8"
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
      "00b523c8",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b523d4",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b523e8",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b523c8",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b523d4",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b523e8",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4eaa4) · [`00b4eaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4eaac) · [`00b4ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4ea88)
- 新版 [`00b523e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b523b8.md#insn-00b523e0) · [`00b523e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b523b8.md#insn-00b523e8) · [`00b523c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b523b8.md#insn-00b523c4)

~~~diff
- 00b4eaa4 ["INT_ADD", "register:40f0:8", ["const:b4eaa4:8", "const:4:8"]]
- 00b4eaa4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b523e0 ["INT_ADD", "register:40f0:8", ["const:b523e0:8", "const:4:8"]]
+ 00b523e0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4eaa4 bytes e7350494
+ 00b523e0 bytes e0350494
- 00b4eaac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00b4eaac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b523e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e80:8"]]
+ 00b523e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eaac bytes 600a00f9
+ 00b523e8 bytes 604207f9
- 00b4ea88 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b523c4 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ea88 bytes d32e00b0
+ 00b523c4 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5335da44e68b0ef982f9d78b67b68c7c"></a>

### [`00b4eacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md) → [`00b52408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52408.md) _ZN8firebase4util6string15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b52490",
      "incomplete_value": true,
      "site": "00b52490",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb54",
      "incomplete_value": true,
      "site": "00b4eb54",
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
            "const:18:8"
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
      "definition_site": "00b5243c",
      "incomplete_value": true,
      "site": "00b52448",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb00",
      "incomplete_value": true,
      "site": "00b4eb0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:10:8"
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
      "00b5241c",
      "READ",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5243c",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52490",
      "WRITE",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b5241c",
      "READ",
      [
        "storage",
        "01155e88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5243c",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52490",
      "WRITE",
      [
        "storage",
        "01155e88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eb0c) · [`00b4eb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eb54) · [`00b4eadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eadc)
- 新版 [`00b52448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52408.md#insn-00b52448) · [`00b52490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52408.md#insn-00b52490) · [`00b52418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52408.md#insn-00b52418)

~~~diff
- 00b4eb0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4eb0c ["INT_ADD", "register:40f0:8", ["const:b4eb0c:8", "const:4:8"]]
- 00b4eb0c ["CALLIND", null, ["register:0:8"]]
+ 00b52448 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b52448 ["INT_ADD", "register:40f0:8", ["const:b52448:8", "const:4:8"]]
+ 00b52448 ["CALLIND", null, ["register:0:8"]]
- 00b4eb0c bytes 00013fd6
+ 00b52448 bytes 00013fd6
- 00b4eb54 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4eb54 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:18:8"]]
- 00b4eb54 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b52490 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b52490 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e88:8"]]
+ 00b52490 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4eb54 bytes a0620039
+ 00b52490 bytes a0223a39
- 00b4eadc ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00b52418 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4eadc bytes d52e00b0
+ 00b52418 bytes 153000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0387cded228f2feeb7161f4059215fce"></a>

### [`00b4eb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md) → [`00b524a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b524a4.md) _ZN8firebase4util6string12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b524e0",
      "incomplete_value": true,
      "site": "00b524e0",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eba4",
      "incomplete_value": true,
      "site": "00b4eba4",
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
            "const:18:8"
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
      "definition_site": "00b52530",
      "incomplete_value": true,
      "site": "00b52530",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ebf4",
      "incomplete_value": true,
      "site": "00b4ebf4",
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
            "const:10:8"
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
      "definition_site": "00b524bc",
      "incomplete_value": true,
      "site": "00b524bc",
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
      "definition_site": "00b4eb80",
      "incomplete_value": true,
      "site": "00b4eb80",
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
      "00b524b8",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b524c4",
      "READ",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ],
    [
      "00b524e0",
      "WRITE",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b524b8",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b524c4",
      "READ",
      [
        "storage",
        "01155e88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b524e0",
      "WRITE",
      [
        "storage",
        "01155e88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4eba4) · [`00b4ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4ebf0) · [`00b4ebf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4ebf4)
- 新版 [`00b524e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b524a4.md#insn-00b524e0) · [`00b5252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b524a4.md#insn-00b5252c) · [`00b52530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b524a4.md#insn-00b52530)

~~~diff
- 00b4eba4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4eba4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4eba4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:18:8"]]
- 00b4eba4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b524e0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b524e0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b524e0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e88:8"]]
+ 00b524e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4eba4 bytes bf620039
+ 00b524e0 bytes bf223a39
- 00b4ebf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ebf0 ["INT_ADD", "register:40f0:8", ["const:b4ebf0:8", "const:4:8"]]
- 00b4ebf0 ["CALLIND", null, ["register:0:8"]]
+ 00b5252c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5252c ["INT_ADD", "register:40f0:8", ["const:b5252c:8", "const:4:8"]]
+ 00b5252c ["CALLIND", null, ["register:0:8"]]
- 00b4ebf0 bytes 00013fd6
+ 00b5252c bytes 00013fd6
- 00b4ebf4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
- 00b4ebf4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4ebf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b52530 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e80:8"]]
+ 00b52530 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b52530 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4ebf4 bytes 9f0a00f9
+ 00b52530 bytes 9f4207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e3c02400b62a649c515b82f2fe1d83b"></a>

### [`00b4ec08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md) → [`00b52544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52544.md) _ZN8firebase4util6string14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52584",
      "incomplete_value": true,
      "site": "00b52584",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ec48",
      "incomplete_value": true,
      "site": "00b4ec48",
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
            "const:10:8"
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
      "definition_site": "00b52560",
      "incomplete_value": true,
      "site": "00b52560",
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
      "definition_site": "00b4ec24",
      "incomplete_value": true,
      "site": "00b4ec24",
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
      "definition_site": "00b52568",
      "incomplete_value": false,
      "site": "00b5257c",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ec2c",
      "incomplete_value": false,
      "site": "00b4ec40",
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
            "const:a86:8"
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
      "00b52558",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52568",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b52584",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52558",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52568",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b52584",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ec40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec40) · [`00b4ec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec48) · [`00b4ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec14)
- 新版 [`00b5257c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52544.md#insn-00b5257c) · [`00b52584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52544.md#insn-00b52584) · [`00b52550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52544.md#insn-00b52550)

~~~diff
- 00b4ec40 ["INT_ADD", "register:40f0:8", ["const:b4ec40:8", "const:4:8"]]
- 00b4ec40 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b5257c ["INT_ADD", "register:40f0:8", ["const:b5257c:8", "const:4:8"]]
+ 00b5257c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ec40 bytes 80350494
+ 00b5257c bytes 79350494
- 00b4ec48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
- 00b4ec48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52584 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e80:8"]]
+ 00b52584 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ec48 bytes 800a00f9
+ 00b52584 bytes 804207f9
- 00b4ec14 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b52550 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4ec14 bytes d42e00b0
+ 00b52550 bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a1eb9c54921dc99dae9c8b586d6d9d8"></a>

### [`00b4ec78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md) → [`00b525b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525b4.md) _ZN8firebase4util6string11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b525d0",
      "incomplete_value": false,
      "site": "00b525d4",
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
      "definition_site": "00b4ec94",
      "incomplete_value": false,
      "site": "00b4ec98",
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
      "definition_site": "00b525e0",
      "incomplete_value": true,
      "site": "00b525ec",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4eca4",
      "incomplete_value": true,
      "site": "00b4ecb0",
      "value": [
        "LOAD",
        "8",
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
      "00b525d0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b525e0",
      "DATA",
      [
        "storage",
        "01127020",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b525d0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b525e0",
      "DATA",
      [
        "storage",
        "01155e90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ec98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec98) · [`00b4ec90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec90) · [`00b4ec94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec94)
- 新版 [`00b525d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525b4.md#insn-00b525d4) · [`00b525cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525b4.md#insn-00b525cc) · [`00b525d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525b4.md#insn-00b525d0)

~~~diff
- 00b4ec98 ["INT_ADD", "register:40f0:8", ["const:b4ec98:8", "const:4:8"]]
- 00b4ec98 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b525d4 ["INT_ADD", "register:40f0:8", ["const:b525d4:8", "const:4:8"]]
+ 00b525d4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ec98 bytes a6350494
+ 00b525d4 bytes 9f350494
- 00b4ec90 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b525cc ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4ec90 bytes c0baffd0
+ 00b525cc bytes a0bafff0
- 00b4ec94 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4ec94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ec94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ec94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b525d0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b525d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b525d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b525d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ec94 bytes 00600f91
+ 00b525d0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea3655f05e4d2d5d0e7c28a97339d48a"></a>

### [`00b4ecb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md) → [`00b525f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525f0.md) _ZN8firebase4util6string13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52630",
      "incomplete_value": true,
      "site": "00b52630",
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
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ecf4",
      "incomplete_value": true,
      "site": "00b4ecf4",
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
            "const:10:8"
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
      "definition_site": "00b5260c",
      "incomplete_value": true,
      "site": "00b5260c",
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
      "definition_site": "00b4ecd0",
      "incomplete_value": true,
      "site": "00b4ecd0",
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
      "definition_site": "00b52614",
      "incomplete_value": false,
      "site": "00b52628",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ecd8",
      "incomplete_value": false,
      "site": "00b4ecec",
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
            "const:a86:8"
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
      "00b52604",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52614",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b52630",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52604",
      "READ",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52614",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "00b52630",
      "WRITE",
      [
        "storage",
        "01155e80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ecec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecec) · [`00b4ecf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecf4) · [`00b4ecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecc0)
- 新版 [`00b52628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525f0.md#insn-00b52628) · [`00b52630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525f0.md#insn-00b52630) · [`00b525fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b525f0.md#insn-00b525fc)

~~~diff
- 00b4ecec ["INT_ADD", "register:40f0:8", ["const:b4ecec:8", "const:4:8"]]
- 00b4ecec ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52628 ["INT_ADD", "register:40f0:8", ["const:b52628:8", "const:4:8"]]
+ 00b52628 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ecec bytes 55350494
+ 00b52628 bytes 4e350494
- 00b4ecf4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
- 00b4ecf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52630 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e80:8"]]
+ 00b52630 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ecf4 bytes 800a00f9
+ 00b52630 bytes 804207f9
- 00b4ecc0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b525fc ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4ecc0 bytes d42e00b0
+ 00b525fc bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1b7c700da39aa1be8f2b3e147aeff66"></a>

### [`00b4ed24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md) → [`00b52660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52660.md) _ZN8firebase4util6string10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b5267c",
      "incomplete_value": false,
      "site": "00b52680",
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
      "definition_site": "00b4ed40",
      "incomplete_value": false,
      "site": "00b4ed44",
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
      "definition_site": "00b5268c",
      "incomplete_value": true,
      "site": "00b52698",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4ed50",
      "incomplete_value": true,
      "site": "00b4ed5c",
      "value": [
        "LOAD",
        "8",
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
      "00b5267c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b5268c",
      "DATA",
      [
        "storage",
        "01127028",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5267c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b5268c",
      "DATA",
      [
        "storage",
        "01155e98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ed44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed44) · [`00b4ed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed3c) · [`00b4ed40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed40)
- 新版 [`00b52680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52660.md#insn-00b52680) · [`00b52678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52660.md#insn-00b52678) · [`00b5267c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52660.md#insn-00b5267c)

~~~diff
- 00b4ed44 ["INT_ADD", "register:40f0:8", ["const:b4ed44:8", "const:4:8"]]
- 00b4ed44 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b52680 ["INT_ADD", "register:40f0:8", ["const:b52680:8", "const:4:8"]]
+ 00b52680 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ed44 bytes 7b350494
+ 00b52680 bytes 74350494
- 00b4ed3c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b52678 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4ed3c bytes c0bafff0
+ 00b52678 bytes c0baff90
- 00b4ed40 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4ed40 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ed40 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ed40 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5267c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b5267c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5267c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5267c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ed40 bytes 003c1691
+ 00b5267c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccc3394bb4839bdb7ba8b21336b45a8d"></a>

### [`00b4ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md) → [`00b5269c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5269c.md) _ZN8firebase4util9throwable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0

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
      "definition_site": "00b526c8",
      "incomplete_value": true,
      "site": "00b526c8",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed8c",
      "incomplete_value": true,
      "site": "00b4ed8c",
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
            "const:30:8"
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
      "definition_site": "00b526b0",
      "incomplete_value": true,
      "site": "00b526b0",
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
      "definition_site": "00b4ed74",
      "incomplete_value": true,
      "site": "00b4ed74",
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
      "definition_site": "00b526bc",
      "incomplete_value": false,
      "site": "00b526c0",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed80",
      "incomplete_value": false,
      "site": "00b4ed84",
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
            "const:994:8"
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
      "00b526ac",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526bc",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b526c8",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b526ac",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526bc",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ],
    [
      "00b526c8",
      "WRITE",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ed84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed84) · [`00b4ed8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed8c) · [`00b4ed6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed6c)
- 新版 [`00b526c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5269c.md#insn-00b526c0) · [`00b526c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5269c.md#insn-00b526c8) · [`00b526a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5269c.md#insn-00b526a8)

~~~diff
- 00b4ed84 ["INT_ADD", "register:40f0:8", ["const:b4ed84:8", "const:4:8"]]
- 00b4ed84 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b526c0 ["INT_ADD", "register:40f0:8", ["const:b526c0:8", "const:4:8"]]
+ 00b526c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ed84 bytes 2f350494
+ 00b526c0 bytes 28350494
- 00b4ed8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 00b4ed8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b526c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea0:8"]]
+ 00b526c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ed8c bytes 601a00f9
+ 00b526c8 bytes 605207f9
- 00b4ed6c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b526a8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ed6c bytes d32e00b0
+ 00b526a8 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3a79f9e2e560b60b0bef946352fb24d"></a>

### [`00b4eda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md) → [`00b526dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b526dc.md) _ZN8firebase4util9throwable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b52708",
      "incomplete_value": true,
      "site": "00b52708",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4edcc",
      "incomplete_value": true,
      "site": "00b4edcc",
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
            "const:30:8"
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
      "definition_site": "00b526f0",
      "incomplete_value": true,
      "site": "00b526f0",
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
      "definition_site": "00b4edb4",
      "incomplete_value": true,
      "site": "00b4edb4",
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
      "definition_site": "00b526f8",
      "incomplete_value": false,
      "site": "00b52700",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4edbc",
      "incomplete_value": false,
      "site": "00b4edc4",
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
            "const:994:8"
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
      "00b526ec",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526f8",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b52708",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b526ec",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526f8",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ],
    [
      "00b52708",
      "WRITE",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4edc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edc4) · [`00b4edcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edcc) · [`00b4edac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edac)
- 新版 [`00b52700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b526dc.md#insn-00b52700) · [`00b52708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b526dc.md#insn-00b52708) · [`00b526e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b526dc.md#insn-00b526e8)

~~~diff
- 00b4edc4 ["INT_ADD", "register:40f0:8", ["const:b4edc4:8", "const:4:8"]]
- 00b4edc4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52700 ["INT_ADD", "register:40f0:8", ["const:b52700:8", "const:4:8"]]
+ 00b52700 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4edc4 bytes 1f350494
+ 00b52700 bytes 18350494
- 00b4edcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 00b4edcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52708 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea0:8"]]
+ 00b52708 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4edcc bytes 601a00f9
+ 00b52708 bytes 605207f9
- 00b4edac ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b526e8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4edac bytes d32e00b0
+ 00b526e8 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-021700a4883110feddcd2cce75677729"></a>

### [`00b4ede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md) → [`00b5271c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5271c.md) _ZN8firebase4util9throwable10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b5274c",
      "incomplete_value": true,
      "site": "00b5274c",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ee10",
      "incomplete_value": true,
      "site": "00b4ee10",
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
            "const:30:8"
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
      "definition_site": "00b52730",
      "incomplete_value": true,
      "site": "00b52730",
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
      "definition_site": "00b4edf4",
      "incomplete_value": true,
      "site": "00b4edf4",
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
      "definition_site": "00b5273c",
      "incomplete_value": false,
      "site": "00b52744",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ee00",
      "incomplete_value": false,
      "site": "00b4ee08",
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
            "const:994:8"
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
      "00b5272c",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5273c",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b5274c",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5272c",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5273c",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ],
    [
      "00b5274c",
      "WRITE",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ee08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4ee08) · [`00b4ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4ee10) · [`00b4edec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4edec)
- 新版 [`00b52744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5271c.md#insn-00b52744) · [`00b5274c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5271c.md#insn-00b5274c) · [`00b52728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5271c.md#insn-00b52728)

~~~diff
- 00b4ee08 ["INT_ADD", "register:40f0:8", ["const:b4ee08:8", "const:4:8"]]
- 00b4ee08 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52744 ["INT_ADD", "register:40f0:8", ["const:b52744:8", "const:4:8"]]
+ 00b52744 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ee08 bytes 0e350494
+ 00b52744 bytes 07350494
- 00b4ee10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 00b4ee10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b5274c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea0:8"]]
+ 00b5274c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ee10 bytes 601a00f9
+ 00b5274c bytes 605207f9
- 00b4edec ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52728 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4edec bytes d32e00b0
+ 00b52728 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72c12f696ee844f7462a9847c0c79332"></a>

### [`00b4ee24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md) → [`00b52760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52760.md) _ZN8firebase4util9throwable10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ee54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52790"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b52774",
      "incomplete_value": true,
      "site": "00b52774",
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
      "definition_site": "00b4ee38",
      "incomplete_value": true,
      "site": "00b4ee38",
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
      "00b52770",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4ee40",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4ee54",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52770",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5277c",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ],
    [
      "00b52790",
      "WRITE",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ee38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee38) · [`00b4ee4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee4c) · [`00b4ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee54)
- 新版 [`00b52774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52760.md#insn-00b52774) · [`00b52788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52760.md#insn-00b52788)

~~~diff
- 00b4ee38 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4ee38 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b52774 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b52774 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4ee38 bytes 080100b5
+ 00b52774 bytes 080100b5
- 00b4ee4c ["INT_ADD", "register:40f0:8", ["const:b4ee4c:8", "const:4:8"]]
- 00b4ee4c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52788 ["INT_ADD", "register:40f0:8", ["const:b52788:8", "const:4:8"]]
+ 00b52788 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ee4c bytes fd340494
+ 00b52788 bytes f6340494
- 00b4ee54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 00b4ee54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ee54 bytes 601a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6962ac2d325fc7bb032983d817849e6"></a>

### [`00b4ee74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md) → [`00b527b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b527b0.md) _ZN8firebase4util9throwable15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 42.86% / 新版 30.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b52838",
      "incomplete_value": true,
      "site": "00b52838",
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
            "const:ea8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eefc",
      "incomplete_value": true,
      "site": "00b4eefc",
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
            "const:38:8"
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
      "site": "00b4eeb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4eec8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b527c4",
      "READ",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4eea8",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52838",
      "WRITE",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b527c4",
      "READ",
      [
        "storage",
        "01155ea8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b527e4",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52838",
      "WRITE",
      [
        "storage",
        "01155ea8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4eeb4) · [`00b4eec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4eec8) · [`00b4eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4eefc)
- 新版 [`00b52838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b527b0.md#insn-00b52838)

~~~diff
- 00b4eeb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4eeb4 ["INT_ADD", "register:40f0:8", ["const:b4eeb4:8", "const:4:8"]]
- 00b4eeb4 ["CALLIND", null, ["register:0:8"]]
- 00b4eeb4 bytes 00013fd6
- 00b4eec8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4eec8 ["INT_ADD", "register:40f0:8", ["const:b4eec8:8", "const:4:8"]]
- 00b4eec8 ["CALLIND", null, ["register:0:8"]]
- 00b4eec8 bytes 00013fd6
- 00b4eefc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4eefc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:38:8"]]
- 00b4eefc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b52838 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b52838 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ea8:8"]]
+ 00b52838 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4eefc bytes a0e20039
+ 00b52838 bytes a0a23a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b7d31cbed19e311836769219fe39214"></a>

### [`00b4ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md) → [`00b5284c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5284c.md) _ZN8firebase4util9throwable12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 11.11% / 新版 7.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ef10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ef14"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ef14"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4ef10",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ef14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ef18",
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
      "00b5284c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b52850",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b52854",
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

- 旧版 [`00b4ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef10) · [`00b4ef14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef14) · [`00b4ef18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef18)

~~~diff
- 00b4ef10 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b4ef10 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4ef10 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4ef10 bytes f50f1df8
- 00b4ef14 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4ef14 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4ef14 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4ef14 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4ef14 bytes f44f01a9
- 00b4ef18 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4ef18 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4ef18 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4ef18 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4ef18 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5818454d3d74056ad5edbfcf48a418f"></a>

### [`00b4efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md) → [`00b528ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b528ec.md) _ZN8firebase4util9throwable14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b4eff0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5292c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4efcc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4efc4",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4efcc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52930"
      ]
    ],
    [
      "unmatched:00b4efd4",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b52900",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52908",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52930"
      ]
    ],
    [
      "00b52910",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4efcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4efcc) · [`00b4efe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4efe8) · [`00b4eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4eff0)
- 新版 [`00b52924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b528ec.md#insn-00b52924)

~~~diff
- 00b4efcc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4efcc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4efcc bytes 410100b5
- 00b4efe8 ["INT_ADD", "register:40f0:8", ["const:b4efe8:8", "const:4:8"]]
- 00b4efe8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52924 ["INT_ADD", "register:40f0:8", ["const:b52924:8", "const:4:8"]]
+ 00b52924 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4efe8 bytes 96340494
+ 00b52924 bytes 8f340494
- 00b4eff0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
- 00b4eff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eff0 bytes 801a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b38630d16750746c10a51883f5d67f5b"></a>

### [`00b4f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md) → [`00b52998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52998.md) _ZN8firebase4util9throwable13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b529d8",
      "incomplete_value": true,
      "site": "00b529d8",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f09c",
      "incomplete_value": true,
      "site": "00b4f09c",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b529b4",
      "incomplete_value": true,
      "site": "00b529b4",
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
      "definition_site": "00b4f078",
      "incomplete_value": true,
      "site": "00b4f078",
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
      "definition_site": "00b529bc",
      "incomplete_value": false,
      "site": "00b529d0",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f080",
      "incomplete_value": false,
      "site": "00b4f094",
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
            "const:994:8"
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
      "00b529ac",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b529bc",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b529d8",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b529ac",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b529bc",
      "PARAM",
      [
        "storage",
        "002ba6c8",
        null,
        "string"
      ]
    ],
    [
      "00b529d8",
      "WRITE",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f094) · [`00b4f09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f09c) · [`00b4f068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f068)
- 新版 [`00b529d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52998.md#insn-00b529d0) · [`00b529d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52998.md#insn-00b529d8) · [`00b529a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52998.md#insn-00b529a4)

~~~diff
- 00b4f094 ["INT_ADD", "register:40f0:8", ["const:b4f094:8", "const:4:8"]]
- 00b4f094 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b529d0 ["INT_ADD", "register:40f0:8", ["const:b529d0:8", "const:4:8"]]
+ 00b529d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f094 bytes 6b340494
+ 00b529d0 bytes 64340494
- 00b4f09c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
- 00b4f09c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b529d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ea0:8"]]
+ 00b529d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f09c bytes 801a00f9
+ 00b529d8 bytes 805207f9
- 00b4f068 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b529a4 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4f068 bytes d42e0090
+ 00b529a4 bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95094f9ff9ebbdef842d47f92bd77d6b"></a>

### [`00b4f0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md) → [`00b52a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a08.md) _ZN8firebase4util9throwable10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b52a24",
      "incomplete_value": false,
      "site": "00b52a28",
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
      "definition_site": "00b4f0e8",
      "incomplete_value": false,
      "site": "00b4f0ec",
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
      "definition_site": "00b52a34",
      "incomplete_value": true,
      "site": "00b52a40",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4f0f8",
      "incomplete_value": true,
      "site": "00b4f104",
      "value": [
        "LOAD",
        "8",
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
      "00b52a24",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b52a34",
      "DATA",
      [
        "storage",
        "01127058",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b52a24",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b52a34",
      "DATA",
      [
        "storage",
        "01155ec8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0ec) · [`00b4f0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0e4) · [`00b4f0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0e8)
- 新版 [`00b52a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a08.md#insn-00b52a28) · [`00b52a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a08.md#insn-00b52a20) · [`00b52a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a08.md#insn-00b52a24)

~~~diff
- 00b4f0ec ["INT_ADD", "register:40f0:8", ["const:b4f0ec:8", "const:4:8"]]
- 00b4f0ec ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b52a28 ["INT_ADD", "register:40f0:8", ["const:b52a28:8", "const:4:8"]]
+ 00b52a28 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f0ec bytes 91340494
+ 00b52a28 bytes 8a340494
- 00b4f0e4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b52a20 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4f0e4 bytes c0baffd0
+ 00b52a20 bytes c0baff90
- 00b4f0e8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4f0e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f0e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f0e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b52a24 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b52a24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52a24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52a24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f0e8 bytes 003c1691
+ 00b52a24 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a0086207d904d5d7df84e178f77e8c7"></a>

### [`00b4f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md) → [`00b52a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a44.md) _ZN8firebase4util3uri19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b52a70",
      "incomplete_value": true,
      "site": "00b52a70",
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
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f134",
      "incomplete_value": true,
      "site": "00b4f134",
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
            "const:60:8"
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
      "definition_site": "00b52a58",
      "incomplete_value": true,
      "site": "00b52a58",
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
      "definition_site": "00b4f11c",
      "incomplete_value": true,
      "site": "00b4f11c",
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
      "definition_site": "00b52a64",
      "incomplete_value": false,
      "site": "00b52a68",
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
            "const:e24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f128",
      "incomplete_value": false,
      "site": "00b4f12c",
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
            "const:159:8"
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
      "00b52a54",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52a64",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b52a70",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52a54",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52a64",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ],
    [
      "00b52a70",
      "WRITE",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f12c) · [`00b4f134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f134) · [`00b4f114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f114)
- 新版 [`00b52a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a44.md#insn-00b52a68) · [`00b52a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a44.md#insn-00b52a70) · [`00b52a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a44.md#insn-00b52a50)

~~~diff
- 00b4f12c ["INT_ADD", "register:40f0:8", ["const:b4f12c:8", "const:4:8"]]
- 00b4f12c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52a68 ["INT_ADD", "register:40f0:8", ["const:b52a68:8", "const:4:8"]]
+ 00b52a68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f12c bytes 45340494
+ 00b52a68 bytes 3e340494
- 00b4f134 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00b4f134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52a70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00b52a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f134 bytes 603200f9
+ 00b52a70 bytes 606a07f9
- 00b4f114 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52a50 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4f114 bytes d32e0090
+ 00b52a50 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a0f4e3aa0f95f602fde3c8b0cc75efe"></a>

### [`00b4f188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md) → [`00b52ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52ac4.md) _ZN8firebase4util3uri10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b52af4",
      "incomplete_value": true,
      "site": "00b52af4",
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
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f1b8",
      "incomplete_value": true,
      "site": "00b4f1b8",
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
            "const:60:8"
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
      "definition_site": "00b52ad8",
      "incomplete_value": true,
      "site": "00b52ad8",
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
      "definition_site": "00b4f19c",
      "incomplete_value": true,
      "site": "00b4f19c",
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
      "definition_site": "00b52ae4",
      "incomplete_value": false,
      "site": "00b52aec",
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
            "const:e24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f1a8",
      "incomplete_value": false,
      "site": "00b4f1b0",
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
            "const:159:8"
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
      "00b52ad4",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52ae4",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b52af4",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52ad4",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52ae4",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ],
    [
      "00b52af4",
      "WRITE",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f1b0) · [`00b4f1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f1b8) · [`00b4f194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f194)
- 新版 [`00b52aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52ac4.md#insn-00b52aec) · [`00b52af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52ac4.md#insn-00b52af4) · [`00b52ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52ac4.md#insn-00b52ad0)

~~~diff
- 00b4f1b0 ["INT_ADD", "register:40f0:8", ["const:b4f1b0:8", "const:4:8"]]
- 00b4f1b0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52aec ["INT_ADD", "register:40f0:8", ["const:b52aec:8", "const:4:8"]]
+ 00b52aec ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f1b0 bytes 24340494
+ 00b52aec bytes 1d340494
- 00b4f1b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00b4f1b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52af4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00b52af4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f1b8 bytes 603200f9
+ 00b52af4 bytes 606a07f9
- 00b4f194 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52ad0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4f194 bytes d32e0090
+ 00b52ad0 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-155f85c236b7291bb4b9005e73709a4a"></a>

### [`00b4f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md) → [`00b52b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b08.md) _ZN8firebase4util3uri10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f1fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52b38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b52b1c",
      "incomplete_value": true,
      "site": "00b52b1c",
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
      "definition_site": "00b4f1e0",
      "incomplete_value": true,
      "site": "00b4f1e0",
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
      "00b52b18",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f1e8",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4f1fc",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52b18",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52b24",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ],
    [
      "00b52b38",
      "WRITE",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1e0) · [`00b4f1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1f4) · [`00b4f1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1fc)
- 新版 [`00b52b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b08.md#insn-00b52b1c) · [`00b52b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b08.md#insn-00b52b30)

~~~diff
- 00b4f1e0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4f1e0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b52b1c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b52b1c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4f1e0 bytes 080100b5
+ 00b52b1c bytes 080100b5
- 00b4f1f4 ["INT_ADD", "register:40f0:8", ["const:b4f1f4:8", "const:4:8"]]
- 00b4f1f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52b30 ["INT_ADD", "register:40f0:8", ["const:b52b30:8", "const:4:8"]]
+ 00b52b30 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f1f4 bytes 13340494
+ 00b52b30 bytes 0c340494
- 00b4f1fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00b4f1fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f1fc bytes 603200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03bcede2c3f81043b8ebb5f474543e10"></a>

### [`00b4f21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md) → [`00b52b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b58.md) _ZN8firebase4util3uri15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b52be0",
      "incomplete_value": true,
      "site": "00b52be0",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f2a4",
      "incomplete_value": true,
      "site": "00b4f2a4",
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
            "const:68:8"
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
      "definition_site": "00b52b8c",
      "incomplete_value": true,
      "site": "00b52b98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00b4f250",
      "incomplete_value": true,
      "site": "00b4f25c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:60:8"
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
      "00b52b6c",
      "READ",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52b8c",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52be0",
      "WRITE",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b52b6c",
      "READ",
      [
        "storage",
        "01155ed8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52b8c",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52be0",
      "WRITE",
      [
        "storage",
        "01155ed8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f25c) · [`00b4f2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f2a4) · [`00b4f22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f22c)
- 新版 [`00b52b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b58.md#insn-00b52b98) · [`00b52be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b58.md#insn-00b52be0) · [`00b52b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52b58.md#insn-00b52b68)

~~~diff
- 00b4f25c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f25c ["INT_ADD", "register:40f0:8", ["const:b4f25c:8", "const:4:8"]]
- 00b4f25c ["CALLIND", null, ["register:0:8"]]
+ 00b52b98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b52b98 ["INT_ADD", "register:40f0:8", ["const:b52b98:8", "const:4:8"]]
+ 00b52b98 ["CALLIND", null, ["register:0:8"]]
- 00b4f25c bytes 00013fd6
+ 00b52b98 bytes 00013fd6
- 00b4f2a4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4f2a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:68:8"]]
- 00b4f2a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b52be0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b52be0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ed8:8"]]
+ 00b52be0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4f2a4 bytes a0a20139
+ 00b52be0 bytes a0623b39
- 00b4f22c ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00b52b68 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4f22c bytes d52e0090
+ 00b52b68 bytes 153000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e98d2b92268d415ccd26c73b71fe9be9"></a>

### [`00b4f2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md) → [`00b52bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52bf4.md) _ZN8firebase4util3uri12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 77.78% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b52c30",
      "incomplete_value": true,
      "site": "00b52c30",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f2f4",
      "incomplete_value": true,
      "site": "00b4f2f4",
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
            "const:68:8"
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
      "definition_site": "00b52c80",
      "incomplete_value": true,
      "site": "00b52c80",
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
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f344",
      "incomplete_value": true,
      "site": "00b4f344",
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
            "const:60:8"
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
      "definition_site": "00b52c0c",
      "incomplete_value": true,
      "site": "00b52c0c",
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
      "definition_site": "00b4f2d0",
      "incomplete_value": true,
      "site": "00b4f2d0",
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
      "00b52c08",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c14",
      "READ",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52c30",
      "WRITE",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b52c08",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c14",
      "READ",
      [
        "storage",
        "01155ed8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52c30",
      "WRITE",
      [
        "storage",
        "01155ed8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f2d0) · [`00b4f2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f2f4) · [`00b4f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f32c)
- 新版 [`00b52c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52bf4.md#insn-00b52c0c) · [`00b52c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52bf4.md#insn-00b52c30)

~~~diff
- 00b4f2d0 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f2d0 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b52c0c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b52c0c ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b4f2d0 bytes c10300b4
+ 00b52c0c bytes c10300b4
- 00b4f2f4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4f2f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4f2f4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:68:8"]]
- 00b4f2f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b52c30 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b52c30 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b52c30 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ed8:8"]]
+ 00b52c30 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4f2f4 bytes bfa20139
+ 00b52c30 bytes bf623b39
- 00b4f32c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f32c ["INT_ADD", "register:40f0:8", ["const:b4f32c:8", "const:4:8"]]
- 00b4f32c ["CALLIND", null, ["register:0:8"]]
- 00b4f32c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27b9d01ff489ecc400dd177771264e75"></a>

### [`00b4f358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md) → [`00b52c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52c94.md) _ZN8firebase4util3uri14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52cd4",
      "incomplete_value": true,
      "site": "00b52cd4",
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
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f398",
      "incomplete_value": true,
      "site": "00b4f398",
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
            "const:60:8"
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
      "definition_site": "00b52cb0",
      "incomplete_value": true,
      "site": "00b52cb0",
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
      "definition_site": "00b4f374",
      "incomplete_value": true,
      "site": "00b4f374",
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
      "definition_site": "00b52cb8",
      "incomplete_value": false,
      "site": "00b52ccc",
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
            "const:e24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f37c",
      "incomplete_value": false,
      "site": "00b4f390",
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
            "const:159:8"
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
      "00b52ca8",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52cb8",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b52cd4",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52ca8",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52cb8",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ],
    [
      "00b52cd4",
      "WRITE",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f390) · [`00b4f398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f398) · [`00b4f364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f364)
- 新版 [`00b52ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52c94.md#insn-00b52ccc) · [`00b52cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52c94.md#insn-00b52cd4) · [`00b52ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52c94.md#insn-00b52ca0)

~~~diff
- 00b4f390 ["INT_ADD", "register:40f0:8", ["const:b4f390:8", "const:4:8"]]
- 00b4f390 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52ccc ["INT_ADD", "register:40f0:8", ["const:b52ccc:8", "const:4:8"]]
+ 00b52ccc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f390 bytes ac330494
+ 00b52ccc bytes a5330494
- 00b4f398 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00b4f398 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52cd4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed0:8"]]
+ 00b52cd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f398 bytes 803200f9
+ 00b52cd4 bytes 806a07f9
- 00b4f364 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00b52ca0 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4f364 bytes d42e0090
+ 00b52ca0 bytes 143000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eba7691ad2bfb6a94bfdf34700b1c803"></a>

### [`00b4f3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md) → [`00b52d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d04.md) _ZN8firebase4util3uri11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b52d20",
      "incomplete_value": false,
      "site": "00b52d24",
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
      "definition_site": "00b4f3e4",
      "incomplete_value": false,
      "site": "00b4f3e8",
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
      "definition_site": "00b52d30",
      "incomplete_value": true,
      "site": "00b52d3c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4f3f4",
      "incomplete_value": true,
      "site": "00b4f400",
      "value": [
        "LOAD",
        "8",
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
      "00b52d20",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b52d30",
      "DATA",
      [
        "storage",
        "01127070",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52d20",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b52d30",
      "DATA",
      [
        "storage",
        "01155ee0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3e8) · [`00b4f3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3e0) · [`00b4f3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3e4)
- 新版 [`00b52d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d04.md#insn-00b52d24) · [`00b52d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d04.md#insn-00b52d1c) · [`00b52d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d04.md#insn-00b52d20)

~~~diff
- 00b4f3e8 ["INT_ADD", "register:40f0:8", ["const:b4f3e8:8", "const:4:8"]]
- 00b4f3e8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b52d24 ["INT_ADD", "register:40f0:8", ["const:b52d24:8", "const:4:8"]]
+ 00b52d24 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f3e8 bytes d2330494
+ 00b52d24 bytes cb330494
- 00b4f3e0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b52d1c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4f3e0 bytes c0baffb0
+ 00b52d1c bytes a0bafff0
- 00b4f3e4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4f3e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f3e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f3e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b52d20 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b52d20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52d20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52d20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f3e4 bytes 00600f91
+ 00b52d20 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c338181d7e173c98ae0108d69f5eec0b"></a>

### [`00b4f404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md) → [`00b52d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d40.md) _ZN8firebase4util3uri13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f444"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52d80"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f420"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f418",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f420",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52d84"
      ]
    ],
    [
      "unmatched:00b4f428",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b52d54",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52d5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52d84"
      ]
    ],
    [
      "00b52d64",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f420) · [`00b4f43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f43c) · [`00b4f444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f444)
- 新版 [`00b52d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52d40.md#insn-00b52d78)

~~~diff
- 00b4f420 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f420 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4f420 bytes 410100b5
- 00b4f43c ["INT_ADD", "register:40f0:8", ["const:b4f43c:8", "const:4:8"]]
- 00b4f43c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52d78 ["INT_ADD", "register:40f0:8", ["const:b52d78:8", "const:4:8"]]
+ 00b52d78 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f43c bytes 81330494
+ 00b52d78 bytes 7a330494
- 00b4f444 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00b4f444 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f444 bytes 803200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-138da4c7744cc10611714229b5c7fd66"></a>

### [`00b4f474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md) → [`00b52db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52db0.md) _ZN8firebase4util3uri10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b52dcc",
      "incomplete_value": false,
      "site": "00b52dd0",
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
      "definition_site": "00b4f490",
      "incomplete_value": false,
      "site": "00b4f494",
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
      "definition_site": "00b52ddc",
      "incomplete_value": true,
      "site": "00b52de8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4f4a0",
      "incomplete_value": true,
      "site": "00b4f4ac",
      "value": [
        "LOAD",
        "8",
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
      "00b52dcc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b52ddc",
      "DATA",
      [
        "storage",
        "01127080",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b52dcc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b52ddc",
      "DATA",
      [
        "storage",
        "01155ef0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f494) · [`00b4f48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f48c) · [`00b4f490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f490)
- 新版 [`00b52dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52db0.md#insn-00b52dd0) · [`00b52dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52db0.md#insn-00b52dc8) · [`00b52dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52db0.md#insn-00b52dcc)

~~~diff
- 00b4f494 ["INT_ADD", "register:40f0:8", ["const:b4f494:8", "const:4:8"]]
- 00b4f494 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b52dd0 ["INT_ADD", "register:40f0:8", ["const:b52dd0:8", "const:4:8"]]
+ 00b52dd0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f494 bytes a7330494
+ 00b52dd0 bytes a0330494
- 00b4f48c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b52dc8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4f48c bytes c0baffd0
+ 00b52dc8 bytes c0baff90
- 00b4f490 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4f490 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f490 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f490 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b52dcc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b52dcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52dcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b52dcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f490 bytes 003c1691
+ 00b52dcc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b990dfbdd9dce04d61fc05def23c93f0"></a>

### [`00b4f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md) → [`00b52dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52dec.md) _ZN8firebase4util6object19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b52e18",
      "incomplete_value": true,
      "site": "00b52e18",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f4dc",
      "incomplete_value": true,
      "site": "00b4f4dc",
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
            "const:88:8"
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
      "definition_site": "00b52e00",
      "incomplete_value": true,
      "site": "00b52e00",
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
      "definition_site": "00b4f4c4",
      "incomplete_value": true,
      "site": "00b4f4c4",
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
      "definition_site": "00b52e0c",
      "incomplete_value": false,
      "site": "00b52e10",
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
            "const:dee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f4d0",
      "incomplete_value": false,
      "site": "00b4f4d4",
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
            "const:137:8"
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
      "00b52dfc",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e0c",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b52e18",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52dfc",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e0c",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ],
    [
      "00b52e18",
      "WRITE",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4d4) · [`00b4f4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4dc) · [`00b4f4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4bc)
- 新版 [`00b52e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52dec.md#insn-00b52e10) · [`00b52e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52dec.md#insn-00b52e18) · [`00b52df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52dec.md#insn-00b52df8)

~~~diff
- 00b4f4d4 ["INT_ADD", "register:40f0:8", ["const:b4f4d4:8", "const:4:8"]]
- 00b4f4d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52e10 ["INT_ADD", "register:40f0:8", ["const:b52e10:8", "const:4:8"]]
+ 00b52e10 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f4d4 bytes 5b330494
+ 00b52e10 bytes 54330494
- 00b4f4dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
- 00b4f4dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52e18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b52e18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f4dc bytes 604600f9
+ 00b52e18 bytes 607e07f9
- 00b4f4bc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52df8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4f4bc bytes d32e0090
+ 00b52df8 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62bc12919565e94f58de6883c9ed2b36"></a>

### [`00b4f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md) → [`00b52e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52e2c.md) _ZN8firebase4util6object19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00b4f51c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52e58"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b52e40",
      "incomplete_value": true,
      "site": "00b52e40",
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
      "definition_site": "00b4f504",
      "incomplete_value": true,
      "site": "00b4f504",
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
      "00b52e3c",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4f520"
      ]
    ],
    [
      "unmatched:00b4f50c",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b52e3c",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52e5c"
      ]
    ],
    [
      "00b52e48",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f514) · [`00b4f51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f51c) · [`00b4f52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f52c)

~~~diff
- 00b4f514 ["INT_ADD", "register:40f0:8", ["const:b4f514:8", "const:4:8"]]
- 00b4f514 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f514 bytes 4b330494
- 00b4f51c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
- 00b4f51c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f51c bytes 604600f9
- 00b4f52c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4f52c ["RETURN", null, ["register:0:8"]]
- 00b4f52c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdaedd117fac8e7b6e7b47543ce11411"></a>

### [`00b4f530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md) → [`00b52e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52e6c.md) _ZN8firebase4util6object10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b52e9c",
      "incomplete_value": true,
      "site": "00b52e9c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f560",
      "incomplete_value": true,
      "site": "00b4f560",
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
            "const:88:8"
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
      "definition_site": "00b52e80",
      "incomplete_value": true,
      "site": "00b52e80",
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
      "definition_site": "00b4f544",
      "incomplete_value": true,
      "site": "00b4f544",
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
      "definition_site": "00b52e8c",
      "incomplete_value": false,
      "site": "00b52e94",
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
            "const:dee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f550",
      "incomplete_value": false,
      "site": "00b4f558",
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
            "const:137:8"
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
      "00b52e7c",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e8c",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b52e9c",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52e7c",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52e8c",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ],
    [
      "00b52e9c",
      "WRITE",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f558) · [`00b4f560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f560) · [`00b4f53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f53c)
- 新版 [`00b52e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52e6c.md#insn-00b52e94) · [`00b52e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52e6c.md#insn-00b52e9c) · [`00b52e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52e6c.md#insn-00b52e78)

~~~diff
- 00b4f558 ["INT_ADD", "register:40f0:8", ["const:b4f558:8", "const:4:8"]]
- 00b4f558 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52e94 ["INT_ADD", "register:40f0:8", ["const:b52e94:8", "const:4:8"]]
+ 00b52e94 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f558 bytes 3a330494
+ 00b52e94 bytes 33330494
- 00b4f560 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
- 00b4f560 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52e9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b52e9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f560 bytes 604600f9
+ 00b52e9c bytes 607e07f9
- 00b4f53c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52e78 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4f53c bytes d32e0090
+ 00b52e78 bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca3e0cc9241f584d431cd4fbd0afc9f4"></a>

### [`00b4f574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md) → [`00b52eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52eb0.md) _ZN8firebase4util6object10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b52ee0",
      "incomplete_value": true,
      "site": "00b52ee0",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f5a4",
      "incomplete_value": true,
      "site": "00b4f5a4",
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
            "const:88:8"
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
      "definition_site": "00b52ec4",
      "incomplete_value": true,
      "site": "00b52ec4",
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
      "definition_site": "00b4f588",
      "incomplete_value": true,
      "site": "00b4f588",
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
      "definition_site": "00b52ecc",
      "incomplete_value": false,
      "site": "00b52ed8",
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
            "const:dee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f590",
      "incomplete_value": false,
      "site": "00b4f59c",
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
            "const:137:8"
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
      "00b52ec0",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52ecc",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b52ee0",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52ec0",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52ecc",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ],
    [
      "00b52ee0",
      "WRITE",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f59c) · [`00b4f5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f5a4) · [`00b4f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f580)
- 新版 [`00b52ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52eb0.md#insn-00b52ed8) · [`00b52ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52eb0.md#insn-00b52ee0) · [`00b52ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52eb0.md#insn-00b52ebc)

~~~diff
- 00b4f59c ["INT_ADD", "register:40f0:8", ["const:b4f59c:8", "const:4:8"]]
- 00b4f59c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b52ed8 ["INT_ADD", "register:40f0:8", ["const:b52ed8:8", "const:4:8"]]
+ 00b52ed8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f59c bytes 29330494
+ 00b52ed8 bytes 22330494
- 00b4f5a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
- 00b4f5a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b52ee0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b52ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f5a4 bytes 604600f9
+ 00b52ee0 bytes 607e07f9
- 00b4f580 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00b52ebc ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4f580 bytes d32e0090
+ 00b52ebc bytes 133000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec209e7d437914e431590940f92873b1"></a>

### [`00b4f700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md) → [`00b5303c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5303c.md) _ZN8firebase4util6object14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4f740"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5307c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f71c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f714",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f71c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b53080"
      ]
    ],
    [
      "unmatched:00b4f724",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b53050",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53058",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b53080"
      ]
    ],
    [
      "00b53060",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md#insn-00b4f71c) · [`00b4f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md#insn-00b4f738) · [`00b4f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md#insn-00b4f740)
- 新版 [`00b53074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5303c.md#insn-00b53074)

~~~diff
- 00b4f71c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f71c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4f71c bytes 410100b5
- 00b4f738 ["INT_ADD", "register:40f0:8", ["const:b4f738:8", "const:4:8"]]
- 00b4f738 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b53074 ["INT_ADD", "register:40f0:8", ["const:b53074:8", "const:4:8"]]
+ 00b53074 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f738 bytes c2320494
+ 00b53074 bytes bb320494
- 00b4f740 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:88:8"]]
- 00b4f740 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f740 bytes 804600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6388de2254faef2b1c20341b3d101bbe"></a>

### [`00b4f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md) → [`00b530e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b530e8.md) _ZN8firebase4util6object13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4f7ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b53128"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f7c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f7c0",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f7c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5312c"
      ]
    ],
    [
      "unmatched:00b4f7d0",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b530fc",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53104",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5312c"
      ]
    ],
    [
      "00b5310c",
      "PARAM",
      [
        "storage",
        "002aedee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md#insn-00b4f7c8) · [`00b4f7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md#insn-00b4f7e4) · [`00b4f7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md#insn-00b4f7ec)
- 新版 [`00b53120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b530e8.md#insn-00b53120)

~~~diff
- 00b4f7c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f7c8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4f7c8 bytes 410100b5
- 00b4f7e4 ["INT_ADD", "register:40f0:8", ["const:b4f7e4:8", "const:4:8"]]
- 00b4f7e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b53120 ["INT_ADD", "register:40f0:8", ["const:b53120:8", "const:4:8"]]
+ 00b53120 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f7e4 bytes 97320494
+ 00b53120 bytes 90320494
- 00b4f7ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:88:8"]]
- 00b4f7ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f7ec bytes 804600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9eea876e6f39c19bcf160194a6842d0"></a>

### [`00b4f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md) → [`00b53194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53194.md) _ZN8firebase4util25InitializeActivityClassesEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c820.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b4fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c60140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60140.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00b53704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53704.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 37.50% / 新版 37.50%

CFGの説明率　旧版 10.00% / 新版 6.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 17件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 19件, `unresolved_store_alignment` 21件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f85c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f858",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4f85c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4f860",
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
      "00b53194",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b53198",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5319c",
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

- 旧版 [`00b4f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f858) · [`00b4f85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f85c) · [`00b4f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f860)

~~~diff
- 00b4f858 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b4f858 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b4f858 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00b4f858 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4f858 bytes fc6fbaa9
- 00b4f85c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b4f85c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b4f85c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4f85c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4f85c bytes fa6701a9
- 00b4f860 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b4f860 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b4f860 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4f860 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4f860 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16442ed455bab778facdee36d16c356f"></a>

### [`00b4fc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md) → [`00b53554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53554.md) _ZN8firebase4util24TerminateActivityClassesEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c810.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60130.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 34.26% / 新版 34.26%

CFGの説明率　旧版 26.32% / 新版 22.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 11件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fc4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fc7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fccc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b53568",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b53570",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4fc48"
      ]
    ],
    [
      "unmatched:00b4fc3c",
      "PARAM",
      [
        "storage",
        "002bd0f4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b53568",
      "READ",
      [
        "storage",
        "01155f18",
        null,
        "undefined4"
      ]
    ],
    [
      "00b53570",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b53584"
      ]
    ],
    [
      "00b53578",
      "PARAM",
      [
        "storage",
        "002bde96",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4fc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc40) · [`00b4fc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc4c) · [`00b4fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc50)

~~~diff
- 00b4fc40 ["INT_ADD", "register:40f0:8", ["const:b4fc40:8", "const:4:8"]]
- 00b4fc40 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4fc40 bytes bc310494
- 00b4fc4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a8:8"]]
- 00b4fc4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b4fc4c bytes 88aa00b9
- 00b4fc50 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b4fc50 ["CBRANCH", null, ["local:b25:8", "tmp:0:1"]]
- 00b4fc50 bytes 410b0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-172dfca2c123b300dd8b7978acbdd8c6"></a>

### [`00b4fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md) → [`00b53704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53704.md) FUN_00b53704

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b4f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b53194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53194.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 73.53% / 新版 73.53%

CFGの説明率　旧版 57.14% / 新版 53.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fdc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fdc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fdcc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4fdc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4fdcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4fdd0",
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
      "00b53704",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b53708",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5370c",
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

- 旧版 [`00b4fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fdc8) · [`00b4fdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fdcc) · [`00b4fdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fdd0)

~~~diff
- 00b4fdc8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b4fdc8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b4fdc8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4fdc8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4fdc8 bytes f657bda9
- 00b4fdcc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4fdcc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4fdcc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4fdcc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4fdcc bytes f44f01a9
- 00b4fdd0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4fdd0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4fdd0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4fdd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4fdd0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-892556b3301fdcab47580687d54c7edc"></a>

### [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) → [`00b5378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5378c.md) _ZN8firebase4util10InitializeEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1d0.md) · 呼出先 13件 [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5faf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faf0.md) · 呼出先 13件 [`00b54810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b54/00b54810.md) [`00b55a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 24.98% / 新版 24.98%

CFGの説明率　旧版 19.06% / 新版 23.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 34件, `store_destination` 9件, `unresolved_branch_alignment` 63件, `unresolved_call_alignment` 65件, `unresolved_store_alignment` 35件

アドレスに依存する影響 `branch_value` 5件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b537c4",
      "incomplete_value": true,
      "site": "00b537c4",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fe88",
      "incomplete_value": true,
      "site": "00b4fe88",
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
            "const:b8:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4fed0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ff28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b537b8",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b537c4",
      "WRITE",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b537e4",
      "READ",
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
      "00b537b8",
      "READ",
      [
        "storage",
        "01155f28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b537c4",
      "WRITE",
      [
        "storage",
        "01155f28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b537e4",
      "READ",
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

- 旧版 [`00b4fe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4fe88) · [`00b4fed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4fed0) · [`00b4ff28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4ff28)
- 新版 [`00b537c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5378c.md#insn-00b537c4)

~~~diff
- 00b4fe88 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b8:8"]]
- 00b4fe88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b537c4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f28:8"]]
+ 00b537c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b4fe88 bytes a8ba00b9
+ 00b537c4 bytes a82a0fb9
- 00b4fed0 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:b70:8"]]
- 00b4fed0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4fed0 bytes c0ba05f9
- 00b4ff28 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:ba0:8"]]
- 00b4ff28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ff28 bytes c0d205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8654cabd8b3bd8af1024297efbb4535b"></a>

### [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) → [`00b54810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b54/00b54810.md) FUN_00b54810

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) · 呼出先 1件 [`00c5c6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6b0.md)
- 新版 呼出元 2件 [`00b5378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5378c.md) [`00b55a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md) · 呼出先 1件 [`00c5ffd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffd0.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 13.26% / 新版 13.26%

CFGの説明率　旧版 10.62% / 新版 10.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 94件, `unresolved_call_alignment` 165件, `unresolved_store_alignment` 67件

アドレスに依存する影響 `branch_value` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50f10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50f60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50f8c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b54824",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5482c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b50f64"
      ]
    ],
    [
      "00b54834",
      "READ",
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
      "00b54824",
      "READ",
      [
        "storage",
        "01155a10",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5482c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b548a0"
      ]
    ],
    [
      "00b54834",
      "READ",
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

- 旧版 [`00b50f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md#insn-00b50f10) · [`00b50f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md#insn-00b50f60) · [`00b50f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md#insn-00b50f8c)

~~~diff
- 00b50f10 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b50f10 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b50f10 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ba8:8"]]
- 00b50f10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b50f10 bytes bfa22e39
- 00b50f60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
- 00b50f60 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b50f60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b50f60 bytes 9fd205f9
- 00b50f8c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b50f8c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b50f8c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b78:8"]]
- 00b50f8c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b50f8c bytes bfe22d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-417c93d61bfc09badad2336bddc9c1f4"></a>

### [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) → [`00b55a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md) _ZN8firebase4util9TerminateEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md) · 呼出先 10件 [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)
- 新版 呼出元 2件 [`00b5378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b5378c.md) [`00c5fc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc20.md) · 呼出先 10件 [`00b54810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b54/00b54810.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb50.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5fe90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe90.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.14% / 新版 87.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b55a68",
      "incomplete_value": true,
      "site": "00b55a68",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5212c",
      "incomplete_value": true,
      "site": "00b5212c",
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
            "const:b8:8"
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
      "definition_site": "00b55acc",
      "incomplete_value": true,
      "site": "00b55acc",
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
            "const:f30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52190",
      "incomplete_value": true,
      "site": "00b52190",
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
            "const:c0:8"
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
      "definition_site": "00b55a88",
      "incomplete_value": true,
      "site": "00b55a88",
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
      "definition_site": "00b5214c",
      "incomplete_value": true,
      "site": "00b5214c",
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
    "ordinal": 2,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b55a48",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b55a58",
      "PARAM",
      [
        "storage",
        "002a0aab",
        null,
        "string"
      ]
    ],
    [
      "00b55a60",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b55a48",
      "READ",
      [
        "storage",
        "01155f28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b55a58",
      "PARAM",
      [
        "storage",
        "002a172b",
        null,
        "string"
      ]
    ],
    [
      "00b55a60",
      "READ",
      [
        "storage",
        "01155f28",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b52120) · [`00b5212c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b5212c) · [`00b52164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b52164)
- 新版 [`00b55a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md#insn-00b55a5c) · [`00b55a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md#insn-00b55a68) · [`00b55aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55a34.md#insn-00b55aa0)

~~~diff
- 00b52120 ["INT_ADD", "register:40f0:8", ["const:b52120:8", "const:4:8"]]
- 00b52120 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b55a5c ["INT_ADD", "register:40f0:8", ["const:b55a5c:8", "const:4:8"]]
+ 00b55a5c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b52120 bytes 84280494
+ 00b55a5c bytes 7d280494
- 00b5212c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b8:8"]]
- 00b5212c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b55a68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f28:8"]]
+ 00b55a68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b5212c bytes 88ba00b9
+ 00b55a68 bytes 882a0fb9
- 00b52164 ["INT_ADD", "register:40f0:8", ["const:b52164:8", "const:4:8"]]
- 00b52164 ["CALL", null, ["callee:00c602f0:8"]]
+ 00b55aa0 ["INT_ADD", "register:40f0:8", ["const:b55aa0:8", "const:4:8"]]
+ 00b55aa0 ["CALL", null, ["callee:00c602f0:8"]]
- 00b52164 bytes 1b2a0494
+ 00b55aa0 bytes 142a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ec3988ced9946c2e9011de1058d75d1"></a>

### [`00b52210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md) → [`00b55b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55b4c.md) _ZN8firebase4util18CacheEmbeddedFilesEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6d0.md) · 呼出先 6件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 1件 [`00c5fff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fff0.md) · 呼出先 6件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 88.85% / 新版 88.85%

CFGの説明率　旧版 75.56% / 新版 72.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 7件

アドレスに依存する影響 `call_argument_candidate` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52258"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b55b94"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b55b70",
      "incomplete_value": true,
      "site": "00b55b78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:990:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52234",
      "incomplete_value": true,
      "site": "00b5223c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b20:8"
              ]
            ]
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
      "unmatched:00b52234",
      "READ",
      [
        "storage",
        "01126b20",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b52258",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b55bb8"
      ]
    ],
    [
      "00b55bd0",
      "PARAM",
      [
        "storage",
        "002b349e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b55b70",
      "READ",
      [
        "storage",
        "01155990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b55b94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b55bb8"
      ]
    ],
    [
      "00b55bd0",
      "PARAM",
      [
        "storage",
        "002b423c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5223c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b5223c) · [`00b52250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b52250) · [`00b52258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b52258)
- 新版 [`00b55b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55b4c.md#insn-00b55b78)

~~~diff
- 00b5223c ["INT_ADD", "register:40f0:8", ["const:b5223c:8", "const:4:8"]]
- 00b5223c ["CALL", null, ["callee:00499dd4:8"]]
+ 00b55b78 ["INT_ADD", "register:40f0:8", ["const:b55b78:8", "const:4:8"]]
+ 00b55b78 ["CALL", null, ["callee:00499dd4:8"]]
- 00b5223c bytes 5a16e597
+ 00b55b78 bytes 9710e597
- 00b52250 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b52250 ["INT_ADD", "register:40f0:8", ["const:b52250:8", "const:4:8"]]
- 00b52250 ["CALLIND", null, ["register:0:8"]]
- 00b52250 bytes 00013fd6
- 00b52258 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
- 00b52258 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c36ff584edd4d82425aee4a3a8eb9409"></a>

### [`00b526b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md) → [`00b55fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55fec.md) _ZN8firebase4util17JavaThreadContext10InitializeEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c680.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 1件 [`00c5ffa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffa0.md) · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 7件, `store_condition` 1件, `store_destination` 3件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b56038",
      "incomplete_value": true,
      "site": "00b56038",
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
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b526fc",
      "incomplete_value": true,
      "site": "00b526fc",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b560d8",
      "incomplete_value": true,
      "site": "00b560d8",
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
            "const:830:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5279c",
      "incomplete_value": true,
      "site": "00b5279c",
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
            "const:9c0:8"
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
      "definition_site": "00b56124",
      "incomplete_value": true,
      "site": "00b56124",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b527e8",
      "incomplete_value": true,
      "site": "00b527e8",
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
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b56008",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5601c",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ],
    [
      "00b56038",
      "WRITE",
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
      "00b56008",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5601c",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ],
    [
      "00b56038",
      "WRITE",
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

- 旧版 [`00b526f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b526f4) · [`00b526fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b526fc) · [`00b52724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b52724)
- 新版 [`00b56030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55fec.md#insn-00b56030) · [`00b56038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55fec.md#insn-00b56038) · [`00b56060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b55/00b55fec.md#insn-00b56060)

~~~diff
- 00b526f4 ["INT_ADD", "register:40f0:8", ["const:b526f4:8", "const:4:8"]]
- 00b526f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b56030 ["INT_ADD", "register:40f0:8", ["const:b56030:8", "const:4:8"]]
+ 00b56030 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b526f4 bytes d3260494
+ 00b56030 bytes cc260494
- 00b526fc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:9b8:8"]]
- 00b526fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b56038 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:828:8"]]
+ 00b56038 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b526fc bytes c0de04f9
+ 00b56038 bytes c01604f9
- 00b52724 ["INT_ADD", "register:40f0:8", ["const:b52724:8", "const:4:8"]]
- 00b52724 ["CALL", null, ["callee:00c5fb80:8"]]
+ 00b56060 ["INT_ADD", "register:40f0:8", ["const:b56060:8", "const:4:8"]]
+ 00b56060 ["CALL", null, ["callee:00c5fb80:8"]]
- 00b52724 bytes cf260494
+ 00b56060 bytes c8260494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3742428c41f4df1efbca26a4a629cdb"></a>

### [`00b52824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md) → [`00b56160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56160.md) _ZN8firebase4util15CancelCallbacksEP7_JNIEnvPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md) · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c930.md)
- 新版 呼出元 1件 [`00c5fb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb50.md) · 呼出先 7件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c60250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60250.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.80% / 新版 92.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b56198",
      "incomplete_value": true,
      "site": "00b5619c",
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
            "const:513:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5285c",
      "incomplete_value": true,
      "site": "00b52860",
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
            "const:826:8"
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
      "definition_site": "00b562e4",
      "incomplete_value": true,
      "site": "00b562f0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c8:8"
              ],
              [
                "leaf",
                "const:818:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b529a8",
      "incomplete_value": true,
      "site": "00b529b4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c8:8"
              ],
              [
                "leaf",
                "const:9a8:8"
              ]
            ]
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
      "00b56194",
      "PARAM",
      [
        "storage",
        "002bd111",
        null,
        "string"
      ]
    ],
    [
      "00b56198",
      "PARAM",
      [
        "storage",
        "002bf826",
        null,
        "string"
      ]
    ],
    [
      "00b561c8",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b56194",
      "PARAM",
      [
        "storage",
        "002bdeb3",
        null,
        "string"
      ]
    ],
    [
      "00b56198",
      "PARAM",
      [
        "storage",
        "002c0513",
        null,
        "string"
      ]
    ],
    [
      "00b561c8",
      "PARAM",
      [
        "storage",
        "01155f38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b52860) · [`00b529b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b529b4) · [`00b52848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b52848)
- 新版 [`00b5619c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56160.md#insn-00b5619c) · [`00b562f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56160.md#insn-00b562f0) · [`00b56184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56160.md#insn-00b56184)

~~~diff
- 00b52860 ["INT_ADD", "register:40f0:8", ["const:b52860:8", "const:4:8"]]
- 00b52860 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00b5619c ["INT_ADD", "register:40f0:8", ["const:b5619c:8", "const:4:8"]]
+ 00b5619c ["CALL", null, ["callee:00c5fd80:8"]]
- 00b52860 bytes 00270494
+ 00b5619c bytes f9260494
- 00b529b4 ["INT_ADD", "register:40f0:8", ["const:b529b4:8", "const:4:8"]]
- 00b529b4 ["CALL", null, ["callee:0057728c:8"]]
+ 00b562f0 ["INT_ADD", "register:40f0:8", ["const:b562f0:8", "const:4:8"]]
+ 00b562f0 ["CALL", null, ["callee:0057728c:8"]]
- 00b529b4 bytes aa89e897
+ 00b562f0 bytes e783e897
- 00b52848 ["COPY", "tmp:0:8", ["const:111:8"]]
- 00b52848 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b52848 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b52848 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b56184 ["COPY", "tmp:0:8", ["const:eb3:8"]]
+ 00b56184 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b56184 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b56184 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b52848 bytes 08450491
+ 00b56184 bytes 08cd3a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6d2b9f358cf969d3148f1b344be84ac"></a>

### [`00b52a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md) → [`00b56354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56354.md) _ZN7_JNIEnv20CallStaticVoidMethodEP7_jclassP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5fe90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe90.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 25.64% / 新版 25.64%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52a1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52a1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52a20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b52a1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b52a20",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b52a28",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b56358",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5635c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b56364",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md#insn-00b52a1c) · [`00b52a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md#insn-00b52a20) · [`00b52a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md#insn-00b52a28)

~~~diff
- 00b52a1c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b52a1c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b52a1c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00b52a1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b52a1c bytes fc4f10a9
- 00b52a20 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b52a20 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b52a20 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00b52a20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b52a20 bytes fd7b11a9
- 00b52a28 ["COPY", "tmp:0:8", ["register:4018:8"]]
- 00b52a28 ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00b52a28 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:88:8"]]
- 00b52a28 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b52a28 bytes e39308a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dca07dbb623e4b8db354094cc6173365"></a>

### [`00b52ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md) → [`00b563f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b563f0.md) FUN_00b563f0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b46058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46058.md) [`00b46370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46370.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c480.md)
- 新版 呼出元 2件 [`00b49994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49994.md) [`00b49cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49cac.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fda0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 65.79% / 新版 65.79%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52af0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52b08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b52b08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b52af0",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b52b08",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b52b0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5642c",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00b56444",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b56448",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md#insn-00b52af0) · [`00b52b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md#insn-00b52b08) · [`00b52b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md#insn-00b52b0c)

~~~diff
- 00b52af0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b52af0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b52af0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b52af0 bytes a9831ef8
- 00b52b08 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b52b08 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b52b08 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00b52b08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b52b08 bytes abab3ca9
- 00b52b0c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b52b0c ["COPY", "tmp:1:8", ["register:4060:8"]]
- 00b52b0c ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 00b52b0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b52b0c bytes a9b33da9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eda640cd558ffac82ab3ee4ad3b201b5"></a>

### [`00b52b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md) → [`00b56488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56488.md) _ZN8firebase4util19StdVectorToJavaListEP7_JNIEnvRKNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c750.md) · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)
- 新版 呼出元 1件 [`00c60070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60070.md) · 呼出先 2件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b564ac",
      "incomplete_value": true,
      "site": "00b564b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00b52b70",
      "incomplete_value": true,
      "site": "00b52b7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b564b0",
      "incomplete_value": true,
      "site": "00b564b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52b74",
      "incomplete_value": true,
      "site": "00b52b7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b80:8"
              ]
            ]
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
      "00b564ac",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b564b0",
      "READ",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b564cc",
      "READ",
      [
        "storage",
        "01126b90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b564ac",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b564b0",
      "READ",
      [
        "storage",
        "011559f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b564cc",
      "READ",
      [
        "storage",
        "01155a00",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b7c) · [`00b52b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b60) · [`00b52b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b64)
- 新版 [`00b564b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56488.md#insn-00b564b8) · [`00b5649c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56488.md#insn-00b5649c) · [`00b564a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56488.md#insn-00b564a0)

~~~diff
- 00b52b7c ["INT_ADD", "register:40f0:8", ["const:b52b7c:8", "const:4:8"]]
- 00b52b7c ["CALL", null, ["callee:0058bc94:8"]]
+ 00b564b8 ["INT_ADD", "register:40f0:8", ["const:b564b8:8", "const:4:8"]]
+ 00b564b8 ["CALL", null, ["callee:0058bc94:8"]]
- 00b52b7c bytes badbe897
+ 00b564b8 bytes f7d5e897
- 00b52b60 ["COPY", "register:40b0:8", ["const:1126000:8"]]
+ 00b5649c ["COPY", "register:40b0:8", ["const:1155000:8"]]
- 00b52b60 bytes b62e0090
+ 00b5649c bytes f62f00f0
- 00b52b64 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b564a0 ["COPY", "register:4040:8", ["const:1155000:8"]]
- 00b52b64 bytes a82e0090
+ 00b564a0 bytes e82f00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71df74af6d77c68a45786ff3a9fda29b"></a>

### [`00b52c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md) → [`00b56590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56590.md) _ZN8firebase4util25StdUnorderedSetToJavaListEP7_JNIEnvRKNSt6__ndk113unordered_setINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b565b4",
      "incomplete_value": true,
      "site": "00b565c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00b52c78",
      "incomplete_value": true,
      "site": "00b52c84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b565b8",
      "incomplete_value": true,
      "site": "00b565c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52c7c",
      "incomplete_value": true,
      "site": "00b52c84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b80:8"
              ]
            ]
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
      "00b565b4",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b565b8",
      "READ",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b565d0",
      "READ",
      [
        "storage",
        "01126b90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b565b4",
      "READ",
      [
        "storage",
        "011559e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b565b8",
      "READ",
      [
        "storage",
        "011559f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b565d0",
      "READ",
      [
        "storage",
        "01155a00",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c84) · [`00b52c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c68) · [`00b52c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c6c)
- 新版 [`00b565c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56590.md#insn-00b565c0) · [`00b565a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56590.md#insn-00b565a4) · [`00b565a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56590.md#insn-00b565a8)

~~~diff
- 00b52c84 ["INT_ADD", "register:40f0:8", ["const:b52c84:8", "const:4:8"]]
- 00b52c84 ["CALL", null, ["callee:0058bc94:8"]]
+ 00b565c0 ["INT_ADD", "register:40f0:8", ["const:b565c0:8", "const:4:8"]]
+ 00b565c0 ["CALL", null, ["callee:0058bc94:8"]]
- 00b52c84 bytes 78dbe897
+ 00b565c0 bytes b5d5e897
- 00b52c68 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b565a4 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b52c68 bytes b52e0090
+ 00b565a4 bytes f52f00f0
- 00b52c6c ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b565a8 ["COPY", "register:4040:8", ["const:1155000:8"]]
- 00b52c6c bytes a82e0090
+ 00b565a8 bytes e82f00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a98b704da7f176d7278eb7e8018dadb5"></a>

### [`00b52d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md) → [`00b56688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56688.md) _ZN8firebase4util19VariantMapToJavaMapEP7_JNIEnvRKNSt6__ndk13mapINS_7VariantES5_NS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S5_EEEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c760.md) · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c770.md)
- 新版 呼出元 1件 [`00c60080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60080.md) · 呼出先 3件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c60090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60090.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.85% / 新版 97.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b566ac",
      "incomplete_value": true,
      "site": "00b566b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52d70",
      "incomplete_value": true,
      "site": "00b52d7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00b566b0",
      "incomplete_value": true,
      "site": "00b566b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52d74",
      "incomplete_value": true,
      "site": "00b52d7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e60:8"
              ]
            ]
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
      "00b566ac",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b566b0",
      "READ",
      [
        "storage",
        "01126e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00b566c0",
      "READ",
      [
        "storage",
        "01126f88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b566ac",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b566b0",
      "READ",
      [
        "storage",
        "01155cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b566c0",
      "READ",
      [
        "storage",
        "01155df8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d7c) · [`00b52d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d64) · [`00b52d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d68)
- 新版 [`00b566b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56688.md#insn-00b566b8) · [`00b566a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56688.md#insn-00b566a0) · [`00b566a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56688.md#insn-00b566a4)

~~~diff
- 00b52d7c ["INT_ADD", "register:40f0:8", ["const:b52d7c:8", "const:4:8"]]
- 00b52d7c ["CALL", null, ["callee:0058bc94:8"]]
+ 00b566b8 ["INT_ADD", "register:40f0:8", ["const:b566b8:8", "const:4:8"]]
+ 00b566b8 ["CALL", null, ["callee:0058bc94:8"]]
- 00b52d7c bytes 3adbe897
+ 00b566b8 bytes 77d5e897
- 00b52d64 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b566a0 ["COPY", "register:4040:8", ["const:1155000:8"]]
- 00b52d64 bytes a82e0090
+ 00b566a0 bytes e82f00f0
- 00b52d68 ["COPY", "register:4048:8", ["const:1126000:8"]]
+ 00b566a4 ["COPY", "register:4048:8", ["const:1155000:8"]]
- 00b52d68 bytes a92e0090
+ 00b566a4 bytes e92f00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca2cdac1a35473f72dfee9fd3076a8de"></a>

### [`00b52ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md) → [`00b567fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b567fc.md) _ZN8firebase4util19VariantToJavaObjectEP7_JNIEnvRKNS_7VariantE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c770.md) · 呼出先 7件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be30.md) [`00c5be50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be50.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c760.md)
- 新版 呼出元 1件 [`00c60090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60090.md) · 呼出先 7件 [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5f750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f750.md) [`00c5f770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f770.md) [`00c5fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa30.md) [`00c60080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60080.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.09% / 新版 92.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b56a08",
      "incomplete_value": false,
      "site": "00b56a0c",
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
            "const:77:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b530cc",
      "incomplete_value": false,
      "site": "00b530d0",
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
            "const:418:8"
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
      "00b5682c",
      "DATA",
      [
        "storage",
        "0030b67a",
        "switchD_00b52efc::switchdataD_0030b67a",
        "byte"
      ]
    ],
    [
      "00b56880",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56884",
      "READ",
      [
        "storage",
        "01126f60",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5682c",
      "DATA",
      [
        "storage",
        "0030cbd2",
        "switchD_00b56838::switchdataD_0030cbd2",
        "byte"
      ]
    ],
    [
      "00b56880",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56884",
      "READ",
      [
        "storage",
        "01155dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b530d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b530d0) · [`00b52ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b52ee4) · [`00b52ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b52ee8)
- 新版 [`00b56a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b567fc.md#insn-00b56a0c) · [`00b56820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b567fc.md#insn-00b56820) · [`00b56824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b567fc.md#insn-00b56824)

~~~diff
- 00b530d0 ["INT_ADD", "register:40f0:8", ["const:b530d0:8", "const:4:8"]]
- 00b530d0 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00b56a0c ["INT_ADD", "register:40f0:8", ["const:b56a0c:8", "const:4:8"]]
+ 00b56a0c ["CALL", null, ["callee:00c5fa30:8"]]
- 00b530d0 bytes 10240494
+ 00b56a0c bytes 09240494
- 00b52ee4 ["COPY", "register:4048:8", ["const:30b000:8"]]
+ 00b56820 ["COPY", "register:4048:8", ["const:30c000:8"]]
- 00b52ee4 bytes c9bdffb0
+ 00b56820 bytes a9bdffd0
- 00b52ee8 ["COPY", "tmp:0:8", ["const:67a:8"]]
- 00b52ee8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b52ee8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b52ee8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00b56824 ["COPY", "tmp:0:8", ["const:bd2:8"]]
+ 00b56824 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00b56824 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00b56824 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b52ee8 bytes 29e91991
+ 00b56824 bytes 29492f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e70babf8e0f3dd76208050c9b6229f87"></a>

### [`00b533ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md) → [`00b56d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56d28.md) _ZN8firebase4util15JavaMapToStdMapEP7_JNIEnvPNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_NS3_4lessISA_EEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.34% / 新版 99.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b56d68",
      "incomplete_value": true,
      "site": "00b56d70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5342c",
      "incomplete_value": true,
      "site": "00b53434",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f98:8"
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
      "definition_site": "00b56db4",
      "incomplete_value": true,
      "site": "00b56dc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53478",
      "incomplete_value": true,
      "site": "00b53484",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b56e04",
      "incomplete_value": true,
      "site": "00b56e14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b534c8",
      "incomplete_value": true,
      "site": "00b534d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f08:8"
              ]
            ]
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
      "00b56d68",
      "READ",
      [
        "storage",
        "01126f98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56db4",
      "READ",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56e04",
      "READ",
      [
        "storage",
        "01126f08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b56d68",
      "READ",
      [
        "storage",
        "01155e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56db4",
      "READ",
      [
        "storage",
        "01155e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56e04",
      "READ",
      [
        "storage",
        "01155d78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b53434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b53434) · [`00b53484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b53484) · [`00b534d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b534d8)
- 新版 [`00b56d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56d28.md#insn-00b56d70) · [`00b56dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56d28.md#insn-00b56dc0) · [`00b56e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56d28.md#insn-00b56e14)

~~~diff
- 00b53434 ["INT_ADD", "register:40f0:8", ["const:b53434:8", "const:4:8"]]
- 00b53434 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b56d70 ["INT_ADD", "register:40f0:8", ["const:b56d70:8", "const:4:8"]]
+ 00b56d70 ["CALL", null, ["callee:00499dd4:8"]]
- 00b53434 bytes dc11e597
+ 00b56d70 bytes 190ce597
- 00b53484 ["INT_ADD", "register:40f0:8", ["const:b53484:8", "const:4:8"]]
- 00b53484 ["CALL", null, ["callee:00499dd4:8"]]
+ 00b56dc0 ["INT_ADD", "register:40f0:8", ["const:b56dc0:8", "const:4:8"]]
+ 00b56dc0 ["CALL", null, ["callee:00499dd4:8"]]
- 00b53484 bytes c811e597
+ 00b56dc0 bytes 050ce597
- 00b534d8 ["INT_ADD", "register:40f0:8", ["const:b534d8:8", "const:4:8"]]
- 00b534d8 ["CALL", null, ["callee:00499fe8:8"]]
+ 00b56e14 ["INT_ADD", "register:40f0:8", ["const:b56e14:8", "const:4:8"]]
+ 00b56e14 ["CALL", null, ["callee:00499fe8:8"]]
- 00b534d8 bytes 3812e597
+ 00b56e14 bytes 750ce597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c86ae7e3c79e700f8fbf88e5fece8b53"></a>

### [`00b539c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md) → [`00b57300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57300.md) FUN_00b57300

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b539c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c0.md) [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md)
- 新版 呼出元 2件 [`00b572fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b572fc.md) [`00b57604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57604.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 60.10% / 新版 60.10%

CFGの説明率　旧版 4.55% / 新版 2.04%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 17件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 16件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53a28"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53a78"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53bf4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b57340",
      "READ",
      [
        "storage",
        "01126f98",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b53a28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b57388"
      ]
    ],
    [
      "00b5738c",
      "READ",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b57340",
      "READ",
      [
        "storage",
        "01155e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57364",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b57388"
      ]
    ],
    [
      "00b5738c",
      "READ",
      [
        "storage",
        "01155e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b53a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53a0c) · [`00b53a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53a20) · [`00b53a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53a28)
- 新版 [`00b57348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57300.md#insn-00b57348)

~~~diff
- 00b53a0c ["INT_ADD", "register:40f0:8", ["const:b53a0c:8", "const:4:8"]]
- 00b53a0c ["CALL", null, ["callee:00499dd4:8"]]
+ 00b57348 ["INT_ADD", "register:40f0:8", ["const:b57348:8", "const:4:8"]]
+ 00b57348 ["CALL", null, ["callee:00499dd4:8"]]
- 00b53a0c bytes 6610e597
+ 00b57348 bytes a30ae597
- 00b53a20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b53a20 ["INT_ADD", "register:40f0:8", ["const:b53a20:8", "const:4:8"]]
- 00b53a20 ["CALLIND", null, ["register:0:8"]]
- 00b53a20 bytes 00013fd6
- 00b53a28 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
- 00b53a28 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf3ecedd11a44a7e21fc79eaa291cd2f"></a>

### [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) → [`00b57604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57604.md) _ZN8firebase4util19JavaObjectToVariantEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c740.md) · 呼出先 19件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md)
- 新版 呼出元 1件 [`00c60060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60060.md) · 呼出先 19件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`0057e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md) [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.17% / 新版 56.17%

CFGの説明率　旧版 5.10% / 新版 3.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 28件, `store_condition` 1件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 31件, `unresolved_store_alignment` 12件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53ccc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53cd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53cd0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b53ccc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b53cd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b53cd4",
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
      "00b57608",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b5760c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b57610",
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

- 旧版 [`00b53ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53ccc) · [`00b53cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53cd0) · [`00b53cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53cd4)

~~~diff
- 00b53ccc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b53ccc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5100:8"]]
- 00b53ccc bytes e81300fd
- 00b53cd0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b53cd0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b53cd0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b53cd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b53cd0 bytes f85f03a9
- 00b53cd4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b53cd4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b53cd4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b53cd4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b53cd4 bytes f65704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-990ff868880199a3f8650ea50b1733df"></a>

### [`00b543e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md) → [`00b57d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57d1c.md) _ZN8firebase4util24JavaSetToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c800.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c60120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60120.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 3.90% / 新版 6.52%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 10件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b543e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b543e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b543e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b543e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b543e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54418",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b57d20",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b57d24",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b57d54",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b543e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b543e4) · [`00b543e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b543e8) · [`00b54418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b54418)

~~~diff
- 00b543e4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b543e4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b543e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b543e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b543e4 bytes fc6f03a9
- 00b543e8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b543e8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b543e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b543e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b543e8 bytes fa6704a9
- 00b54418 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00b54418 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b54418 bytes e91700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66fd758a5f9d0bb485b8c3b080a1e200"></a>

### [`00b54694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54694.md) → [`00b57fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57fd0.md) _ZN8firebase4util23VariantVectorToJavaListEP7_JNIEnvRKNSt6__ndk16vectorINS_7VariantENS3_9allocatorIS5_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7f0.md) · 呼出先 3件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c770.md)
- 新版 呼出元 1件 [`00c60110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60110.md) · 呼出先 3件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c60090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60090.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 65.52% / 新版 65.52%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54694"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54694"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54698"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b54694",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54698",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5469c",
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
      "00b57fd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b57fd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b57fd8",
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

- 旧版 [`00b54694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54694.md#insn-00b54694) · [`00b54698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54694.md#insn-00b54698) · [`00b5469c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54694.md#insn-00b5469c)

~~~diff
- 00b54694 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b54694 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b54694 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b54694 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b54694 bytes f85fbca9
- 00b54698 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b54698 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b54698 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b54698 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54698 bytes f65701a9
- 00b5469c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5469c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5469c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b5469c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5469c bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88b8a509039966c38f3d62df98c7c250"></a>

### [`00b5477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md) → [`00b580b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b580b8.md) _ZN8firebase4util25JavaListToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_IS

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f800.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.81% / 新版 78.81%

CFGの説明率　旧版 20.45% / 新版 26.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5478c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5478c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54790"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5478c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54790",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b580f0",
      "READ",
      [
        "storage",
        "01126f40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b580c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b580cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b580f0",
      "READ",
      [
        "storage",
        "01155db0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5478c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b5478c) · [`00b54790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b54790) · [`00b547bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b547bc)
- 新版 [`00b580f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b580b8.md#insn-00b580f8)

~~~diff
- 00b5478c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b5478c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b5478c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00b5478c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5478c bytes f44f05a9
- 00b54790 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b54790 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b54790 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00b54790 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54790 bytes fd7b06a9
- 00b547bc ["INT_ADD", "register:40f0:8", ["const:b547bc:8", "const:4:8"]]
- 00b547bc ["CALL", null, ["callee:00578858:8"]]
+ 00b580f8 ["INT_ADD", "register:40f0:8", ["const:b580f8:8", "const:4:8"]]
+ 00b580f8 ["CALL", null, ["callee:00578858:8"]]
- 00b547bc bytes 9b87e897
+ 00b580f8 bytes d881e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45ba8aff00128c35dbcb5226f7d4b0f7"></a>

### [`00b54a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md) → [`00b583a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b583a0.md) _ZN8firebase4util31JavaObjectListToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f800.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.76% / 新版 63.76%

CFGの説明率　旧版 13.33% / 新版 12.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 14件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54a68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54a68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54a6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b54a68",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54a6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54a70",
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
      "00b583a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b583a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b583ac",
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

- 旧版 [`00b54a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54a68) · [`00b54a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54a6c) · [`00b54a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54a70)

~~~diff
- 00b54a68 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b54a68 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b54a68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b54a68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54a68 bytes fc6f02a9
- 00b54a6c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b54a6c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b54a6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b54a6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54a6c bytes fa6703a9
- 00b54a70 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b54a70 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b54a70 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b54a70 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54a70 bytes f85f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-218ab772332c98fa8311e82632c82880"></a>

### [`00b54cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54cb8.md) → [`00b585f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b585f4.md) _ZN8firebase4util17JniObjectToStringEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 84.09% / 新版 84.09%

CFGの説明率　旧版 40.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58610",
      "incomplete_value": true,
      "site": "00b58618",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b54cd4",
      "incomplete_value": true,
      "site": "00b54cdc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:98:8"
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
      "site": "00b54d18"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b58654"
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
      "00b58610",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58698",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b54d18",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58610",
      "READ",
      [
        "storage",
        "01155f08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58698",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00b58654",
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

- 旧版 [`00b54cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54cb8.md#insn-00b54cdc) · [`00b54d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54cb8.md#insn-00b54d18)
- 新版 [`00b58618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b585f4.md#insn-00b58618) · [`00b58654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b585f4.md#insn-00b58654)

~~~diff
- 00b54cdc ["INT_ADD", "register:40f0:8", ["const:b54cdc:8", "const:4:8"]]
- 00b54cdc ["CALL", null, ["callee:00499dd4:8"]]
+ 00b58618 ["INT_ADD", "register:40f0:8", ["const:b58618:8", "const:4:8"]]
+ 00b58618 ["CALL", null, ["callee:00499dd4:8"]]
- 00b54cdc bytes b20be597
+ 00b58618 bytes ef05e597
- 00b54d18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b54d18 ["INT_ADD", "register:40f0:8", ["const:b54d18:8", "const:4:8"]]
- 00b54d18 ["CALLIND", null, ["register:0:8"]]
- 00b54d18 bytes 00013fd6
+ 00b58654 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58654 ["INT_ADD", "register:40f0:8", ["const:b58654:8", "const:4:8"]]
+ 00b58654 ["CALLIND", null, ["register:0:8"]]
+ 00b58654 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cfdd5467fd4ebaf464a6a97c97acb12"></a>

### [`00b54d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md) → [`00b586a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b586a4.md) _ZN8firebase4util21JavaListToVariantListEP7_JNIEnvPNSt6__ndk16vectorINS_7VariantENS3_9allocatorIS5_EEEEP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7d0.md) · 呼出先 8件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00c600f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600f0.md) · 呼出先 8件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.28% / 新版 79.28%

CFGの説明率　旧版 40.00% / 新版 38.46%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54d80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54d80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54d9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b54d80",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54d9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b586e0",
      "READ",
      [
        "storage",
        "01126f40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b586bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b586d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b586e0",
      "READ",
      [
        "storage",
        "01155db0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b54d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54d80) · [`00b54d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54d9c) · [`00b54dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54dc8)

~~~diff
- 00b54d80 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b54d80 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b54d80 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00b54d80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54d80 bytes fd7b07a9
- 00b54d9c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00b54d9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b54d9c bytes e80f00f9
- 00b54dc8 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00b54dc8 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d7e7016edf9da816e71379ffce93433"></a>

### [`00b55040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md) → [`00b5897c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b5897c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 55.56% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b550a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b589e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b55094",
      "incomplete_value": true,
      "site": "00b55098",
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
                "register:40a8:8"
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
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b55098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md#insn-00b55098) · [`00b550a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md#insn-00b550a4)
- 新版 [`00b589d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b5897c.md#insn-00b589d4) · [`00b589e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b5897c.md#insn-00b589e0)

~~~diff
- 00b55098 ["INT_ADD", "register:40f0:8", ["const:b55098:8", "const:4:8"]]
- 00b55098 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b589d4 ["INT_ADD", "register:40f0:8", ["const:b589d4:8", "const:4:8"]]
+ 00b589d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b55098 bytes 4a100494
+ 00b589d4 bytes 43100494
- 00b550a4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b550a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b550a4 bytes 680200f9
+ 00b589e0 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 00b589e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00b589e0 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d29e53ecd1e454717c4f4a8c7e5664b0"></a>

### [`00b550d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b550d4.md) → [`00b58a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58a10.md) _ZN8firebase4util8IsJArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 75.61% / 新版 75.61%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55124"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b58a60"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58a3c",
      "incomplete_value": true,
      "site": "00b58a44",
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
      "00b58a34",
      "READ",
      [
        "storage",
        "01126ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b55124",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58a84"
      ]
    ],
    [
      "unmatched:00b5511c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58a34",
      "READ",
      [
        "storage",
        "01155b18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58a60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58a84"
      ]
    ],
    [
      "00b58a58",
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

- 旧版 [`00b55108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b550d4.md#insn-00b55108) · [`00b5511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b550d4.md#insn-00b5511c) · [`00b55124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b550d4.md#insn-00b55124)
- 新版 [`00b58a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58a10.md#insn-00b58a44)

~~~diff
- 00b55108 ["INT_ADD", "register:40f0:8", ["const:b55108:8", "const:4:8"]]
- 00b55108 ["CALL", null, ["callee:00499fe8:8"]]
+ 00b58a44 ["INT_ADD", "register:40f0:8", ["const:b58a44:8", "const:4:8"]]
+ 00b58a44 ["CALL", null, ["callee:00499fe8:8"]]
- 00b55108 bytes 2c0be597
+ 00b58a44 bytes 6905e597
- 00b5511c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5511c ["INT_ADD", "register:40f0:8", ["const:b5511c:8", "const:4:8"]]
- 00b5511c ["CALLIND", null, ["register:0:8"]]
- 00b5511c bytes 00013fd6
- 00b55124 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00b55124 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a17d9ed0b7dd6b5f20a15e457f0231c"></a>

### [`00b55178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55178.md) → [`00b58ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58ab4.md) _ZN8firebase4util16JObjectClassNameEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58adc",
      "incomplete_value": true,
      "site": "00b58ae8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b551a0",
      "incomplete_value": true,
      "site": "00b551ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cb0:8"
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
      "definition_site": "00b58b2c",
      "incomplete_value": true,
      "site": "00b58b34",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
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
      "00b58adc",
      "READ",
      [
        "storage",
        "01126cb0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b58adc",
      "READ",
      [
        "storage",
        "01155b20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b551ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55178.md#insn-00b551ac) · [`00b551f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55178.md#insn-00b551f8) · [`00b55198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55178.md#insn-00b55198)
- 新版 [`00b58ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58ab4.md#insn-00b58ae8) · [`00b58b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58ab4.md#insn-00b58b34) · [`00b58ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58ab4.md#insn-00b58ad4)

~~~diff
- 00b551ac ["INT_ADD", "register:40f0:8", ["const:b551ac:8", "const:4:8"]]
- 00b551ac ["CALL", null, ["callee:00499dd4:8"]]
+ 00b58ae8 ["INT_ADD", "register:40f0:8", ["const:b58ae8:8", "const:4:8"]]
+ 00b58ae8 ["CALL", null, ["callee:00499dd4:8"]]
- 00b551ac bytes 7e0ae597
+ 00b58ae8 bytes bb04e597
- 00b551f8 ["INT_ADD", "register:40f0:8", ["const:b551f8:8", "const:4:8"]]
- 00b551f8 ["CALL", null, ["callee:00c5fb70:8"]]
+ 00b58b34 ["INT_ADD", "register:40f0:8", ["const:b58b34:8", "const:4:8"]]
+ 00b58b34 ["CALL", null, ["callee:00c5fb70:8"]]
- 00b551f8 bytes 161c0494
+ 00b58b34 bytes 0f1c0494
- 00b55198 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b55198 ["INT_ADD", "register:40f0:8", ["const:b55198:8", "const:4:8"]]
- 00b55198 ["CALLIND", null, ["register:0:8"]]
+ 00b58ad4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b58ad4 ["INT_ADD", "register:40f0:8", ["const:b58ad4:8", "const:4:8"]]
+ 00b58ad4 ["CALLIND", null, ["register:0:8"]]
- 00b55198 bytes 20013fd6
+ 00b58ad4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-777de1246464f326641aca22a704266e"></a>

### [`00b5521c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5521c.md) → [`00b58b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58b58.md) _ZN8firebase4util14JBooleanToBoolEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c610.md) · 呼出先 1件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md)
- 新版 呼出元 1件 [`00c5ff30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff30.md) · 呼出先 1件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55250"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b58b8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b5522c",
      "incomplete_value": true,
      "site": "00b55234",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bd8:8"
              ]
            ]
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
      "00b58b68",
      "READ",
      [
        "storage",
        "01126bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b55250",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58bb0"
      ]
    ],
    [
      "unmatched:00b55248",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58b68",
      "READ",
      [
        "storage",
        "01155a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58b8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58bb0"
      ]
    ],
    [
      "00b58b84",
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

- 旧版 [`00b55234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5521c.md#insn-00b55234) · [`00b55248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5521c.md#insn-00b55248) · [`00b55250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5521c.md#insn-00b55250)
- 新版 [`00b58b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58b58.md#insn-00b58b70)

~~~diff
- 00b55234 ["INT_ADD", "register:40f0:8", ["const:b55234:8", "const:4:8"]]
- 00b55234 ["CALL", null, ["callee:00499fe8:8"]]
+ 00b58b70 ["INT_ADD", "register:40f0:8", ["const:b58b70:8", "const:4:8"]]
+ 00b58b70 ["CALL", null, ["callee:00499fe8:8"]]
- 00b55234 bytes e10ae597
+ 00b58b70 bytes 1e05e597
- 00b55248 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55248 ["INT_ADD", "register:40f0:8", ["const:b55248:8", "const:4:8"]]
- 00b55248 ["CALLIND", null, ["register:0:8"]]
- 00b55248 bytes 00013fd6
- 00b55250 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00b55250 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99a937d91fb038174b4fc0f310318f54"></a>

### [`00b55288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55288.md) → [`00b58bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58bc4.md) _ZN8firebase4util12JByteToUInt8EP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c530.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fe50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe50.md)

変更の種類 call, call_argument_candidate, call_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 16.67% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b55298",
      "incomplete_value": true,
      "site": "00b552a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c60:8"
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
      "definition_site": "00b58be8",
      "incomplete_value": true,
      "site": "00b58bf0",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b552dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b58bd4",
      "READ",
      [
        "storage",
        "01126c60",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b552dc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58bd4",
      "READ",
      [
        "storage",
        "01155ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58c18",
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

- 旧版 [`00b552a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55288.md#insn-00b552a0) · [`00b552b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55288.md#insn-00b552b4) · [`00b552dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55288.md#insn-00b552dc)
- 新版 [`00b58bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58bc4.md#insn-00b58bdc) · [`00b58bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58bc4.md#insn-00b58bf0)

~~~diff
- 00b552a0 ["INT_ADD", "register:40f0:8", ["const:b552a0:8", "const:4:8"]]
- 00b552a0 ["CALL", null, ["callee:00c5fe50:8"]]
+ 00b58bdc ["INT_ADD", "register:40f0:8", ["const:b58bdc:8", "const:4:8"]]
+ 00b58bdc ["CALL", null, ["callee:00c5fe50:8"]]
- 00b552a0 bytes a41c0494
+ 00b58bdc bytes 9d1c0494
- 00b552b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b552b4 ["INT_ADD", "register:40f0:8", ["const:b552b4:8", "const:4:8"]]
- 00b552b4 ["CALLIND", null, ["register:0:8"]]
+ 00b58bf0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58bf0 ["INT_ADD", "register:40f0:8", ["const:b58bf0:8", "const:4:8"]]
+ 00b58bf0 ["CALLIND", null, ["register:0:8"]]
- 00b552b4 bytes 00013fd6
+ 00b58bf0 bytes 00013fd6
- 00b552dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b552dc ["INT_ADD", "register:40f0:8", ["const:b552dc:8", "const:4:8"]]
- 00b552dc ["CALLIND", null, ["register:0:8"]]
- 00b552dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7edaad7512c85a33bfc7472f35ab2495"></a>

### [`00b5538c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5538c.md) → [`00b58cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58cc8.md) _ZN8firebase4util11JCharToCharEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c540.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fe60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe60.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58cd8",
      "incomplete_value": true,
      "site": "00b58ce0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:af8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5539c",
      "incomplete_value": true,
      "site": "00b553a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c88:8"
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
      "site": "00b553b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b553d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b58cd8",
      "READ",
      [
        "storage",
        "01126c88",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b553b8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00b553d0",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58cd8",
      "READ",
      [
        "storage",
        "01155af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58cf4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00b58d0c",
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

- 旧版 [`00b553a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5538c.md#insn-00b553a4) · [`00b553b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5538c.md#insn-00b553b8) · [`00b553d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b5538c.md#insn-00b553d0)
- 新版 [`00b58ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58cc8.md#insn-00b58ce0)

~~~diff
- 00b553a4 ["INT_ADD", "register:40f0:8", ["const:b553a4:8", "const:4:8"]]
- 00b553a4 ["CALL", null, ["callee:00c5fe60:8"]]
+ 00b58ce0 ["INT_ADD", "register:40f0:8", ["const:b58ce0:8", "const:4:8"]]
+ 00b58ce0 ["CALL", null, ["callee:00c5fe60:8"]]
- 00b553a4 bytes 671c0494
+ 00b58ce0 bytes 601c0494
- 00b553b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b553b8 ["INT_ADD", "register:40f0:8", ["const:b553b8:8", "const:4:8"]]
- 00b553b8 ["CALLIND", null, ["register:0:8"]]
- 00b553b8 bytes 00013fd6
- 00b553d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b553d0 ["INT_ADD", "register:40f0:8", ["const:b553d0:8", "const:4:8"]]
- 00b553d0 ["CALLIND", null, ["register:0:8"]]
- 00b553d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ede347cc892e2c54340ad3ffacc906e"></a>

### [`00b553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md) → [`00b58d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58d30.md) _ZN7_JNIEnv14CallCharMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c540.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5fe60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe60.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55444"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55448"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55448"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55444",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55448",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5544c",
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
      "00b58d80",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00b58d84",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00b58d88",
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

- 旧版 [`00b55444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md#insn-00b55444) · [`00b55448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md#insn-00b55448) · [`00b5544c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md#insn-00b5544c)

~~~diff
- 00b55444 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b55444 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b55444 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b55444 bytes ab831ef8
- 00b55448 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b55448 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b55448 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 00b55448 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55448 bytes a9a33da9
- 00b5544c ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00b5544c ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b5544c ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00b5544c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5544c bytes acab3ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdcb9e7c973710830bfdf49e37448754"></a>

### [`00b55490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55490.md) → [`00b58dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58dcc.md) _ZN8firebase4util13JShortToInt16EP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c550.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fe70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe70.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 16.67% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58ddc",
      "incomplete_value": true,
      "site": "00b58de4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "site": "00b554bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b58df8"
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
      "unmatched:00b554a0",
      "READ",
      [
        "storage",
        "01127000",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b554bc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58ddc",
      "READ",
      [
        "storage",
        "01155e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58df8",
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

- 旧版 [`00b554a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55490.md#insn-00b554a8) · [`00b554bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55490.md#insn-00b554bc)
- 新版 [`00b58de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58dcc.md#insn-00b58de4) · [`00b58df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58dcc.md#insn-00b58df8)

~~~diff
- 00b554a8 ["INT_ADD", "register:40f0:8", ["const:b554a8:8", "const:4:8"]]
- 00b554a8 ["CALL", null, ["callee:00c5fe70:8"]]
+ 00b58de4 ["INT_ADD", "register:40f0:8", ["const:b58de4:8", "const:4:8"]]
+ 00b58de4 ["CALL", null, ["callee:00c5fe70:8"]]
- 00b554a8 bytes 2a1c0494
+ 00b58de4 bytes 231c0494
- 00b554bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b554bc ["INT_ADD", "register:40f0:8", ["const:b554bc:8", "const:4:8"]]
- 00b554bc ["CALLIND", null, ["register:0:8"]]
- 00b554bc bytes 00013fd6
+ 00b58df8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58df8 ["INT_ADD", "register:40f0:8", ["const:b58df8:8", "const:4:8"]]
+ 00b58df8 ["CALLIND", null, ["register:0:8"]]
+ 00b58df8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-918d1ac048409504f8e08e96add98ae6"></a>

### [`00b554f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md) → [`00b58e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58e34.md) _ZN7_JNIEnv15CallShortMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c550.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5fe70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe70.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 35.90% / 新版 35.90%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 20件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55508"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55508"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5550c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55508",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5550c",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55510",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58e44",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "00b58e48",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ],
    [
      "00b58e4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b55508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md#insn-00b55508) · [`00b5550c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md#insn-00b5550c) · [`00b55510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md#insn-00b55510)

~~~diff
- 00b55508 ["COPY", "tmp:0:8", ["register:4018:8"]]
- 00b55508 ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00b55508 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:88:8"]]
- 00b55508 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55508 bytes e39308a9
- 00b5550c ["COPY", "tmp:0:8", ["register:4028:8"]]
- 00b5550c ["COPY", "tmp:1:8", ["register:4030:8"]]
- 00b5550c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:98:8"]]
- 00b5550c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5550c bytes e59b09a9
- 00b55510 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:a8:8"]]
- 00b55510 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4038:8"]]
- 00b55510 bytes e75700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f023469b5a5266c3207cf5037752ed9"></a>

### [`00b55664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55664.md) → [`00b58fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58fa0.md) _ZN8firebase4util13JFloatToFloatEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5569c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b58fd8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58fb4",
      "incomplete_value": true,
      "site": "00b58fbc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b55678",
      "incomplete_value": true,
      "site": "00b55680",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e40:8"
              ]
            ]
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
      "00b58fb4",
      "READ",
      [
        "storage",
        "01126e40",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5569c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58ffc"
      ]
    ],
    [
      "unmatched:00b556bc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b58fb4",
      "READ",
      [
        "storage",
        "01155cb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b58fd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58ffc"
      ]
    ],
    [
      "00b58ff8",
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

- 旧版 [`00b55680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55664.md#insn-00b55680) · [`00b5569c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55664.md#insn-00b5569c) · [`00b556bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55664.md#insn-00b556bc)
- 新版 [`00b58fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58fa0.md#insn-00b58fbc)

~~~diff
- 00b55680 ["INT_ADD", "register:40f0:8", ["const:b55680:8", "const:4:8"]]
- 00b55680 ["CALL", null, ["callee:0057e3ac:8"]]
+ 00b58fbc ["INT_ADD", "register:40f0:8", ["const:b58fbc:8", "const:4:8"]]
+ 00b58fbc ["CALL", null, ["callee:0057e3ac:8"]]
- 00b55680 bytes bf9ae897
+ 00b58fbc bytes fc94e897
- 00b5569c ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
- 00b5569c bytes 20010054
- 00b556bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b556bc ["INT_ADD", "register:40f0:8", ["const:b556bc:8", "const:4:8"]]
- 00b556bc ["CALLIND", null, ["register:0:8"]]
- 00b556bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eefe0566d7e51f17f1f3d9483c76575d"></a>

### [`00b556d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b556d4.md) → [`00b59010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59010.md) _ZN8firebase4util15JDoubleToDoubleEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c560.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe80.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b59024",
      "incomplete_value": true,
      "site": "00b5902c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b556e8",
      "incomplete_value": true,
      "site": "00b556f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d98:8"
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
      "site": "00b5571c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b59058"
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
      "00b59024",
      "READ",
      [
        "storage",
        "01126d98",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b5571c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b59024",
      "READ",
      [
        "storage",
        "01155c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b59058",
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

- 旧版 [`00b556f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b556d4.md#insn-00b556f0) · [`00b5571c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b556d4.md#insn-00b5571c)
- 新版 [`00b5902c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59010.md#insn-00b5902c) · [`00b59058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59010.md#insn-00b59058)

~~~diff
- 00b556f0 ["INT_ADD", "register:40f0:8", ["const:b556f0:8", "const:4:8"]]
- 00b556f0 ["CALL", null, ["callee:00c5fe80:8"]]
+ 00b5902c ["INT_ADD", "register:40f0:8", ["const:b5902c:8", "const:4:8"]]
+ 00b5902c ["CALL", null, ["callee:00c5fe80:8"]]
- 00b556f0 bytes 9c1b0494
+ 00b5902c bytes 951b0494
- 00b5571c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5571c ["INT_ADD", "register:40f0:8", ["const:b5571c:8", "const:4:8"]]
- 00b5571c ["CALLIND", null, ["register:0:8"]]
- 00b5571c bytes 00013fd6
+ 00b59058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59058 ["INT_ADD", "register:40f0:8", ["const:b59058:8", "const:4:8"]]
+ 00b59058 ["CALLIND", null, ["register:0:8"]]
+ 00b59058 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02546db316d57d4ca0b1e06dd170b7e3"></a>

### [`00b55744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md) → [`00b59080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59080.md) _ZN7_JNIEnv16CallDoubleMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c560.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5fe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe80.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.59% / 新版 43.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55794"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55798"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55798"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55794",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55798",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5579c",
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
      "00b590d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00b590d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00b590d8",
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

- 旧版 [`00b55794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md#insn-00b55794) · [`00b55798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md#insn-00b55798) · [`00b5579c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md#insn-00b5579c)

~~~diff
- 00b55794 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b55794 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b55794 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b55794 bytes ab831ef8
- 00b55798 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b55798 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b55798 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 00b55798 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55798 bytes a9a33da9
- 00b5579c ["COPY", "tmp:0:8", ["register:4060:8"]]
- 00b5579c ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b5579c ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00b5579c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b5579c bytes acab3ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c5dbbbdb871445d71415a11701f256a"></a>

### [`00b55948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md) → [`00b59284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59284.md) _ZN8firebase4util13IsJShortArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b592a0",
      "incomplete_value": false,
      "site": "00b592ac",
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
            "const:37a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b55964",
      "incomplete_value": false,
      "site": "00b55970",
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
            "const:5bb:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b559bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b592f8"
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
      "unmatched:00b55964",
      "PARAM",
      [
        "storage",
        "002b45bb",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b592a0",
      "PARAM",
      [
        "storage",
        "002b537a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b55970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md#insn-00b55970) · [`00b559bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md#insn-00b559bc)
- 新版 [`00b592ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59284.md#insn-00b592ac) · [`00b592f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59284.md#insn-00b592f8)

~~~diff
- 00b55970 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55970 ["INT_ADD", "register:40f0:8", ["const:b55970:8", "const:4:8"]]
- 00b55970 ["CALLIND", null, ["register:0:8"]]
+ 00b592ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b592ac ["INT_ADD", "register:40f0:8", ["const:b592ac:8", "const:4:8"]]
+ 00b592ac ["CALLIND", null, ["register:0:8"]]
- 00b55970 bytes 00013fd6
+ 00b592ac bytes 00013fd6
- 00b559bc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b559bc ["RETURN", null, ["register:0:8"]]
- 00b559bc bytes c0035fd6
+ 00b592f8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b592f8 ["RETURN", null, ["register:0:8"]]
+ 00b592f8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a408adfa1e915c5ebb4afef9501ef6e"></a>

### [`00b559c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md) → [`00b592fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b592fc.md) _ZN8firebase4util11IsJIntArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b59318",
      "incomplete_value": false,
      "site": "00b59324",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b559dc",
      "incomplete_value": false,
      "site": "00b559e8",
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
            "const:d7d:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55a34"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b59370"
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
      "unmatched:00b559dc",
      "PARAM",
      [
        "storage",
        "002bad7d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b59318",
      "PARAM",
      [
        "storage",
        "002bba90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b559e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md#insn-00b559e8) · [`00b55a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md#insn-00b55a34)
- 新版 [`00b59324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b592fc.md#insn-00b59324) · [`00b59370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b592fc.md#insn-00b59370)

~~~diff
- 00b559e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b559e8 ["INT_ADD", "register:40f0:8", ["const:b559e8:8", "const:4:8"]]
- 00b559e8 ["CALLIND", null, ["register:0:8"]]
+ 00b59324 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59324 ["INT_ADD", "register:40f0:8", ["const:b59324:8", "const:4:8"]]
+ 00b59324 ["CALLIND", null, ["register:0:8"]]
- 00b559e8 bytes 00013fd6
+ 00b59324 bytes 00013fd6
- 00b55a34 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b55a34 ["RETURN", null, ["register:0:8"]]
- 00b55a34 bytes c0035fd6
+ 00b59370 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b59370 ["RETURN", null, ["register:0:8"]]
+ 00b59370 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c32c4c27035c532ad458f413ce43f22b"></a>

### [`00b55a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md) → [`00b59374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59374.md) _ZN8firebase4util12IsJLongArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.33% / 新版 63.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55a38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55a3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55a3c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55a38",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55a3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55a40",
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
      "00b59374",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b59378",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5937c",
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

- 旧版 [`00b55a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a38) · [`00b55a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a3c) · [`00b55a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a40)

~~~diff
- 00b55a38 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b55a38 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b55a38 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b55a38 bytes f50f1df8
- 00b55a3c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b55a3c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b55a3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b55a3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55a3c bytes f44f01a9
- 00b55a40 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b55a40 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b55a40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b55a40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55a40 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-150e9231a59223d0cc21381dd7d4f239"></a>

### [`00b55d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md) → [`00b59660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59660.md) _ZN8firebase4util19JByteArrayToVariantEP7_JNIEnvP11_jbyteArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c700.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60020.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 97.89% / 新版 97.89%

CFGの説明率　旧版 25.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55dd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55e28"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b59710"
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
      "unmatched:00b55dd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59700"
      ]
    ],
    [
      "unmatched:00b55e28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59724"
      ]
    ]
  ],
  "added": [
    [
      "00b59710",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59700"
      ]
    ],
    [
      "00b59764",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59724"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b55dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md#insn-00b55dd4) · [`00b55e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md#insn-00b55e28)
- 新版 [`00b59710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59660.md#insn-00b59710)

~~~diff
- 00b55dd4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b55dd4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b55dd4 bytes 81ffff54
- 00b55e28 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b55e28 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b55e28 bytes 03feff54
+ 00b59710 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00b59710 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b59710 bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-336b6ad58330d2f929e752ab83868f27"></a>

### [`00b55ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md) → [`00b597dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b597dc.md) _ZN8firebase4util19JCharArrayToVariantEP7_JNIEnvP11_jcharArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c710.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60030.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 10.00% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ea4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ea4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ea8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55ea4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55ea8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55ed4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b597e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b597e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00b59810",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b55ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55ea4) · [`00b55ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55ea8) · [`00b55ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55ed4)

~~~diff
- 00b55ea4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b55ea4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00b55ea4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b55ea4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55ea4 bytes fc6f02a9
- 00b55ea8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b55ea8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b55ea8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b55ea8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55ea8 bytes fa6703a9
- 00b55ed4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00b55ed4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00b55ed4 bytes e90f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3100620e4a2a1493c4f9882b8364f3d1"></a>

### [`00b5619c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md) → [`00b59ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59ad8.md) _ZN8firebase4util18JIntArrayToVariantEP7_JNIEnvP10_jintArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60000.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 92.63% / 新版 92.63%

CFGの説明率　旧版 22.22% / 新版 19.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56234"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56234"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56238"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b5622c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:00b562ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59c4c"
      ]
    ]
  ],
  "added": [
    [
      "00b59b68",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "00b59c28",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59c4c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5622c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b5622c) · [`00b56234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b56234) · [`00b56238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b56238)

~~~diff
- 00b5622c ["INT_ADD", "register:40f0:8", ["const:b5622c:8", "const:4:8"]]
- 00b5622c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5622c bytes e50b0494
- 00b56234 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b56234 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00b56234 ["COPY", "tmp:2:8", ["register:40b8:8"]]
- 00b56234 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b56234 bytes e00200a9
- 00b56238 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:10:8"]]
- 00b56238 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b56238 bytes e80a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-035f775c232ced6610169294755b1a89"></a>

### [`00b56318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md) → [`00b59c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59c54.md) _ZN8firebase4util19JLongArrayToVariantEP7_JNIEnvP11_jlongArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c720.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60040.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 96.84% / 新版 96.84%

CFGの説明率　旧版 52.94% / 新版 64.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b563c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b59d04"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56488"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b563c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59cf4"
      ]
    ]
  ],
  "added": [
    [
      "00b59d04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b59cf4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b563c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md#insn-00b563c8) · [`00b56488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md#insn-00b56488)
- 新版 [`00b59d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59c54.md#insn-00b59d04)

~~~diff
- 00b563c8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b563c8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b563c8 bytes 81ffff54
- 00b56488 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b56488 ["RETURN", null, ["register:0:8"]]
- 00b56488 bytes c0035fd6
+ 00b59d04 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00b59d04 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b59d04 bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


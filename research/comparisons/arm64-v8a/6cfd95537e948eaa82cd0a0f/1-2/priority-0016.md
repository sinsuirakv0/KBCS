# v16.0.4 → v16.1.0 · 最優先の変更候補 (16)

[一覧の目次](README.md)

<a id="compare-ddab0b92379c2810cc36ed25fad65559"></a>

### [`005604dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005604dc.md) → [`0056270c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056270c.md) FUN_0056270c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005602c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005602c8.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 1件 [`005624f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005624f8.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.98% / 新版 97.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056277c",
      "incomplete_value": true,
      "site": "00562780",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056054c",
      "incomplete_value": true,
      "site": "00560550",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:f60:8"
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
      "definition_site": "00562834",
      "incomplete_value": true,
      "site": "00562838",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00560604",
      "incomplete_value": true,
      "site": "00560608",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "0056277c",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "0056277c",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00562834",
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
      "0056277c",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "0056277c",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00562834",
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

- 旧版 [`00560550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005604dc.md#insn-00560550) · [`00560608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005604dc.md#insn-00560608) · [`00560540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005604dc.md#insn-00560540)
- 新版 [`00562780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056270c.md#insn-00562780) · [`00562838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056270c.md#insn-00562838) · [`00562770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/0056270c.md#insn-00562770)

~~~diff
- 00560550 ["INT_ADD", "register:40f0:8", ["const:560550:8", "const:4:8"]]
- 00560550 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00562780 ["INT_ADD", "register:40f0:8", ["const:562780:8", "const:4:8"]]
+ 00562780 ["CALL", null, ["callee:00c5ced0:8"]]
- 00560550 bytes 18e41b94
+ 00562780 bytes d4e91b94
- 00560608 ["INT_ADD", "register:40f0:8", ["const:560608:8", "const:4:8"]]
- 00560608 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00562838 ["INT_ADD", "register:40f0:8", ["const:562838:8", "const:4:8"]]
+ 00562838 ["CALL", null, ["callee:00c5ced0:8"]]
- 00560608 bytes eae31b94
+ 00562838 bytes a6e91b94
- 00560540 ["INT_ADD", "register:40f0:8", ["const:560540:8", "const:4:8"]]
- 00560540 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00562770 ["INT_ADD", "register:40f0:8", ["const:562770:8", "const:4:8"]]
+ 00562770 ["CALL", null, ["callee:00c5cec0:8"]]
- 00560540 bytes 18e41b94
+ 00562770 bytes d4e91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b6f03ea2fa4b89f501b0f932af83f9f"></a>

### [`005606b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005606b4.md) → [`005628e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005628e4.md) FUN_005628e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592f0.md) [`00c5ab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab40.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc10.md) [`00c5e460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e460.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 67.74% / 新版 67.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00562908",
      "incomplete_value": true,
      "site": "00562910",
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
      "definition_site": "005606d8",
      "incomplete_value": true,
      "site": "005606e0",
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
      "definition_site": "0056291c",
      "incomplete_value": true,
      "site": "0056291c",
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
      "definition_site": "005606ec",
      "incomplete_value": true,
      "site": "005606ec",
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
      "definition_site": "0056291c",
      "incomplete_value": true,
      "site": "0056291c",
      "value": [
        "LOAD",
        "8",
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
                "const:18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005606ec",
      "incomplete_value": true,
      "site": "005606ec",
      "value": [
        "LOAD",
        "8",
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
                "const:18:8"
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
      "00562900",
      "READ",
      [
        "storage",
        "00c9c5b8",
        null,
        "pointer"
      ]
    ],
    [
      "00562908",
      "READ",
      [
        "storage",
        "00c945a0",
        "_ZTTNSt6__ndk119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "0056290c",
      "READ",
      [
        "storage",
        "00c945b8",
        null,
        "pointer __((offset(0x40)))"
      ]
    ]
  ],
  "added": [
    [
      "00562900",
      "READ",
      [
        "storage",
        "00ca02d8",
        null,
        "pointer"
      ]
    ],
    [
      "00562908",
      "READ",
      [
        "storage",
        "00c982c0",
        "_ZTTNSt6__ndk119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "0056290c",
      "READ",
      [
        "storage",
        "00c982d8",
        null,
        "pointer __((offset(0x40)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005606c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005606b4.md#insn-005606c4) · [`005606c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005606b4.md#insn-005606c8) · [`005606d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005606b4.md#insn-005606d0)
- 新版 [`005628f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005628e4.md#insn-005628f4) · [`005628f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005628e4.md#insn-005628f8) · [`00562900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005628e4.md#insn-00562900)

~~~diff
- 005606c4 ["COPY", "register:40a8:8", ["const:c9c000:8"]]
+ 005628f4 ["COPY", "register:40a8:8", ["const:ca0000:8"]]
- 005606c4 bytes f5390090
+ 005628f4 bytes f53900d0
- 005606c8 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 005628f8 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 005606c8 bytes c93900f0
+ 005628f8 bytes e93900b0
- 005606d0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:5b8:8"]]
- 005606d0 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00562900 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:2d8:8"]]
+ 00562900 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
- 005606d0 bytes b5de42f9
+ 00562900 bytes b56e41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef4234af0484a0418908d6a99b5ebe9b"></a>

### [`00560730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md) → [`00562960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md) FUN_00562960

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0055f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md) [`0055f988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c596e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596e0.md)
- 新版 呼出元 2件 [`00561b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md) [`00561bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md) · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d000.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00562970",
      "incomplete_value": false,
      "site": "00562978",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560740",
      "incomplete_value": false,
      "site": "00560748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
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
      "00562970",
      "PARAM",
      [
        "storage",
        "00ca6fb0",
        null,
        null
      ]
    ],
    [
      "00562998",
      "DATA",
      [
        "storage",
        "00c6c550",
        null,
        "undefined *"
      ]
    ],
    [
      "005629a4",
      "DATA",
      [
        "storage",
        "00c6c4c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00562970",
      "PARAM",
      [
        "storage",
        "00caacf0",
        null,
        null
      ]
    ],
    [
      "00562998",
      "DATA",
      [
        "storage",
        "00c6fe70",
        null,
        "undefined *"
      ]
    ],
    [
      "005629a4",
      "DATA",
      [
        "storage",
        "00c6fde8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md#insn-00560748) · [`0056073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md#insn-0056073c) · [`00560740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md#insn-00560740)
- 新版 [`00562978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md#insn-00562978) · [`0056296c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md#insn-0056296c) · [`00562970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md#insn-00562970)

~~~diff
- 00560748 ["INT_ADD", "register:40f0:8", ["const:560748:8", "const:4:8"]]
- 00560748 ["CALL", null, ["callee:00c5d000:8"]]
+ 00562978 ["INT_ADD", "register:40f0:8", ["const:562978:8", "const:4:8"]]
+ 00562978 ["CALL", null, ["callee:00c5d000:8"]]
- 00560748 bytes e6e31b94
+ 00562978 bytes a2e91b94
- 0056073c ["COPY", "register:4000:8", ["const:ca6000:8"]]
+ 0056296c ["COPY", "register:4000:8", ["const:caa000:8"]]
- 0056073c bytes 203a00d0
+ 0056296c bytes 403a0090
- 00560740 ["COPY", "tmp:0:8", ["const:fb0:8"]]
- 00560740 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00560740 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00560740 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00562970 ["COPY", "tmp:0:8", ["const:cf0:8"]]
+ 00562970 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00562970 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00562970 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00560740 bytes 00c03e91
+ 00562970 bytes 00c03391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b78392b96ff5d6143d2323b527259a47"></a>

### [`00560ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ab4.md) → [`00562ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562ce4.md) FUN_00562ce4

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
      "definition_site": "00562ce8",
      "incomplete_value": false,
      "site": "00562cec",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560ab8",
      "incomplete_value": false,
      "site": "00560abc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:550:8"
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
      "00562cec",
      "DATA",
      [
        "storage",
        "00c6c550",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00562cec",
      "DATA",
      [
        "storage",
        "00c6fe70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ab4.md#insn-00560ab4) · [`00560ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ab4.md#insn-00560ab8)
- 新版 [`00562ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562ce4.md#insn-00562ce4) · [`00562ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562ce4.md#insn-00562ce8)

~~~diff
- 00560ab4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00562ce4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00560ab4 bytes 68380090
+ 00562ce4 bytes 683800b0
- 00560ab8 ["COPY", "tmp:0:8", ["const:550:8"]]
- 00560ab8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00560ab8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00560ab8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00562ce8 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 00562ce8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00562ce8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00562ce8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00560ab8 bytes 08411591
+ 00562ce8 bytes 08c13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-248767d08dfe650e288d61070c8f4043"></a>

### [`00560ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ac4.md) → [`00562cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562cf4.md) FUN_00562cf4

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
      "definition_site": "00562d04",
      "incomplete_value": false,
      "site": "00562d0c",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560ad4",
      "incomplete_value": false,
      "site": "00560adc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:550:8"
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
      "00562d0c",
      "DATA",
      [
        "storage",
        "00c6c550",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00562d0c",
      "DATA",
      [
        "storage",
        "00c6fe70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ac4.md#insn-00560ad0) · [`00560ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ac4.md#insn-00560ad4) · [`00560ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ac4.md#insn-00560ae0)
- 新版 [`00562d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562cf4.md#insn-00562d00) · [`00562d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562cf4.md#insn-00562d04) · [`00562d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562cf4.md#insn-00562d10)

~~~diff
- 00560ad0 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00562d00 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00560ad0 bytes 68380090
+ 00562d00 bytes 683800b0
- 00560ad4 ["COPY", "tmp:0:8", ["const:550:8"]]
- 00560ad4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00560ad4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00560ad4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00562d04 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 00562d04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00562d04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00562d04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00560ad4 bytes 08411591
+ 00562d04 bytes 08c13991
- 00560ae0 ["INT_ADD", "register:40f0:8", ["const:560ae0:8", "const:4:8"]]
- 00560ae0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00562d10 ["INT_ADD", "register:40f0:8", ["const:562d10:8", "const:4:8"]]
+ 00562d10 ["CALL", null, ["callee:00c5caf0:8"]]
- 00560ae0 bytes bce11b94
+ 00562d10 bytes 78e71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-986c311956d798c9d90116d09d292f9b"></a>

### [`00560afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md) → [`00562d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562d2c.md) _INIT_26

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bfc06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc06c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596d0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bff9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bff/00bff9a8.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cff0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.93% / 新版 82.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00562d68",
      "incomplete_value": true,
      "site": "00562d68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b17:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560b38",
      "incomplete_value": true,
      "site": "00560b38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e04:8"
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
      "definition_site": "00562d74",
      "incomplete_value": false,
      "site": "00562d7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560b44",
      "incomplete_value": false,
      "site": "00560b4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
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
      "definition_site": "00562d9c",
      "incomplete_value": true,
      "site": "00562da8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560b6c",
      "incomplete_value": true,
      "site": "00560b78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb0:8"
              ]
            ]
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
      "00562d4c",
      "READ",
      [
        "storage",
        "002b8e04",
        null,
        "string"
      ]
    ],
    [
      "00562d74",
      "PARAM",
      [
        "storage",
        "00ca6fb0",
        null,
        null
      ]
    ],
    [
      "00562d98",
      "PARAM",
      [
        "storage",
        "00ca6fb0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00562d4c",
      "READ",
      [
        "storage",
        "002b9b17",
        null,
        "string"
      ]
    ],
    [
      "00562d74",
      "PARAM",
      [
        "storage",
        "00caacf0",
        null,
        null
      ]
    ],
    [
      "00562d98",
      "PARAM",
      [
        "storage",
        "00caacf0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md#insn-00560b4c) · [`00560b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md#insn-00560b78) · [`00560b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md#insn-00560b10)
- 新版 [`00562d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562d2c.md#insn-00562d7c) · [`00562da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562d2c.md#insn-00562da8) · [`00562d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562d2c.md#insn-00562d40)

~~~diff
- 00560b4c ["INT_ADD", "register:40f0:8", ["const:560b4c:8", "const:4:8"]]
- 00560b4c ["CALL", null, ["callee:00c5cff0:8"]]
+ 00562d7c ["INT_ADD", "register:40f0:8", ["const:562d7c:8", "const:4:8"]]
+ 00562d7c ["CALL", null, ["callee:00c5cff0:8"]]
- 00560b4c bytes e1e21b94
+ 00562d7c bytes 9de81b94
- 00560b78 ["INT_ADD", "register:40f0:8", ["const:560b78:8", "const:4:8"]]
- 00560b78 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00562da8 ["INT_ADD", "register:40f0:8", ["const:562da8:8", "const:4:8"]]
+ 00562da8 ["CALL", null, ["callee:00c5ca80:8"]]
- 00560b78 bytes 7ae11b94
+ 00562da8 bytes 36e71b94
- 00560b10 ["COPY", "register:4050:8", ["const:2b8000:8"]]
+ 00562d40 ["COPY", "register:4050:8", ["const:2b9000:8"]]
- 00560b10 bytes caeaff90
+ 00562d40 bytes aaeafff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcacff415a29f3643d74d7d1f5500918"></a>

### [`00560bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560bcc.md) → [`00562dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562dfc.md) FUN_00562dfc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 12件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00882404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882404.md) [`00931da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/00931da8.md) [`009328c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00932/009328c4.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 12件 [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00884bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884bec.md) [`00934f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/00934f64.md) [`00935e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00935/00935e68.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00562e18",
      "incomplete_value": false,
      "site": "00562e20",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560be8",
      "incomplete_value": false,
      "site": "00560bf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "definition_site": "00562e30",
      "incomplete_value": false,
      "site": "00562e30",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560c00",
      "incomplete_value": false,
      "site": "00560c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:650:8"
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
      "00562e20",
      "DATA",
      [
        "storage",
        "00c6c600",
        null,
        "undefined *"
      ]
    ],
    [
      "00562e30",
      "DATA",
      [
        "storage",
        "00c6c650",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00562e20",
      "DATA",
      [
        "storage",
        "00c6ff20",
        null,
        "undefined *"
      ]
    ],
    [
      "00562e30",
      "DATA",
      [
        "storage",
        "00c6ff70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560bcc.md#insn-00560be0) · [`00560be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560bcc.md#insn-00560be4) · [`00560be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560bcc.md#insn-00560be8)
- 新版 [`00562e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562dfc.md#insn-00562e10) · [`00562e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562dfc.md#insn-00562e14) · [`00562e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562dfc.md#insn-00562e18)

~~~diff
- 00560be0 ["INT_ADD", "register:40f0:8", ["const:560be0:8", "const:4:8"]]
- 00560be0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00562e10 ["INT_ADD", "register:40f0:8", ["const:562e10:8", "const:4:8"]]
+ 00562e10 ["CALL", null, ["callee:00c5cae0:8"]]
- 00560be0 bytes 78e11b94
+ 00562e10 bytes 34e71b94
- 00560be4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00562e14 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00560be4 bytes 68380090
+ 00562e14 bytes 683800b0
- 00560be8 ["COPY", "tmp:0:8", ["const:600:8"]]
- 00560be8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00560be8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00560be8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00562e18 ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 00562e18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00562e18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00562e18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00560be8 bytes 08011891
+ 00562e18 bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f3ceb2775a5c4a83fbb157773547a22"></a>

### [`00560c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md) → [`00562e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562e44.md) FUN_00562e44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00550d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d84.md) [`005611b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005611b8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00552fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fb4.md) [`005633e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005633e8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.18% / 新版 98.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00562edc",
      "incomplete_value": false,
      "site": "00562edc",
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
            "const:fc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560cac",
      "incomplete_value": false,
      "site": "00560cac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "00562edc",
      "DATA",
      [
        "storage",
        "00c6c6a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00562f5c",
      "READ",
      [
        "storage",
        "00c6c6c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00562edc",
      "DATA",
      [
        "storage",
        "00c6ffc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00562f5c",
      "READ",
      [
        "storage",
        "00c6ffe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md#insn-00560c44) · [`00560c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md#insn-00560c64) · [`00560c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md#insn-00560c88)
- 新版 [`00562e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562e44.md#insn-00562e74) · [`00562e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562e44.md#insn-00562e94) · [`00562eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562e44.md#insn-00562eb8)

~~~diff
- 00560c44 ["INT_ADD", "register:40f0:8", ["const:560c44:8", "const:4:8"]]
- 00560c44 ["CALL", null, ["callee:00552fb4:8"]]
+ 00562e74 ["INT_ADD", "register:40f0:8", ["const:562e74:8", "const:4:8"]]
+ 00562e74 ["CALL", null, ["callee:00552fb4:8"]]
- 00560c44 bytes 50c0ff97
+ 00562e74 bytes 50c0ff97
- 00560c64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00560c64 ["INT_ADD", "register:40f0:8", ["const:560c64:8", "const:4:8"]]
- 00560c64 ["CALLIND", null, ["register:0:8"]]
+ 00562e94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00562e94 ["INT_ADD", "register:40f0:8", ["const:562e94:8", "const:4:8"]]
+ 00562e94 ["CALLIND", null, ["register:0:8"]]
- 00560c64 bytes 00013fd6
+ 00562e94 bytes 00013fd6
- 00560c88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00560c88 ["INT_ADD", "register:40f0:8", ["const:560c88:8", "const:4:8"]]
- 00560c88 ["CALLIND", null, ["register:0:8"]]
+ 00562eb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00562eb8 ["INT_ADD", "register:40f0:8", ["const:562eb8:8", "const:4:8"]]
+ 00562eb8 ["CALLIND", null, ["register:0:8"]]
- 00560c88 bytes 00013fd6
+ 00562eb8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b711457997ce65bd2be119a4f3d362"></a>

### [`00560ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ed8.md) → [`00563108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563108.md) FUN_00563108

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
      "definition_site": "00563120",
      "incomplete_value": false,
      "site": "00563124",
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
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560ef0",
      "incomplete_value": false,
      "site": "00560ef4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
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
      "00563124",
      "DATA",
      [
        "storage",
        "00c6c5a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563124",
      "DATA",
      [
        "storage",
        "00c6fec0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ed8.md#insn-00560eec) · [`00560ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ed8.md#insn-00560ef0) · [`00560f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560ed8.md#insn-00560f00)
- 新版 [`0056311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563108.md#insn-0056311c) · [`00563120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563108.md#insn-00563120) · [`00563130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563108.md#insn-00563130)

~~~diff
- 00560eec ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 0056311c ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00560eec bytes 69380090
+ 0056311c bytes 69380090
- 00560ef0 ["COPY", "tmp:0:8", ["const:5a0:8"]]
- 00560ef0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00560ef0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00560ef0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00563120 ["COPY", "tmp:0:8", ["const:ec0:8"]]
+ 00563120 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00563120 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00563120 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00560ef0 bytes 29811691
+ 00563120 bytes 29013b91
- 00560f00 ["INT_ADD", "register:40f0:8", ["const:560f00:8", "const:4:8"]]
- 00560f00 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00563130 ["INT_ADD", "register:40f0:8", ["const:563130:8", "const:4:8"]]
+ 00563130 ["CALL", null, ["callee:00c5cb00:8"]]
- 00560f00 bytes b8e01b94
+ 00563130 bytes 74e61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b88a8245826039416ac0ebf928f2f66c"></a>

### [`00560f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f28.md) → [`00563158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563158.md) FUN_00563158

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
      "definition_site": "00563170",
      "incomplete_value": false,
      "site": "00563174",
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
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560f40",
      "incomplete_value": false,
      "site": "00560f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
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
      "00563174",
      "DATA",
      [
        "storage",
        "00c6c5a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563174",
      "DATA",
      [
        "storage",
        "00c6fec0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f28.md#insn-00560f3c) · [`00560f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f28.md#insn-00560f40) · [`00560f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f28.md#insn-00560f50)
- 新版 [`0056316c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563158.md#insn-0056316c) · [`00563170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563158.md#insn-00563170) · [`00563180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563158.md#insn-00563180)

~~~diff
- 00560f3c ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 0056316c ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00560f3c bytes 69380090
+ 0056316c bytes 69380090
- 00560f40 ["COPY", "tmp:0:8", ["const:5a0:8"]]
- 00560f40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00560f40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00560f40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00563170 ["COPY", "tmp:0:8", ["const:ec0:8"]]
+ 00563170 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00563170 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00563170 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00560f40 bytes 29811691
+ 00563170 bytes 29013b91
- 00560f50 ["INT_ADD", "register:40f0:8", ["const:560f50:8", "const:4:8"]]
- 00560f50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00563180 ["INT_ADD", "register:40f0:8", ["const:563180:8", "const:4:8"]]
+ 00563180 ["CALL", null, ["callee:00c5cb00:8"]]
- 00560f50 bytes a4e01b94
+ 00563180 bytes 60e61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8ca93216ab9f613dc3b211a6c4b9714"></a>

### [`00560f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f7c.md) → [`005631ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631ac.md) FUN_005631ac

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
      "definition_site": "005631b0",
      "incomplete_value": false,
      "site": "005631b4",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560f80",
      "incomplete_value": false,
      "site": "00560f84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "005631b4",
      "DATA",
      [
        "storage",
        "00c6c600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005631b4",
      "DATA",
      [
        "storage",
        "00c6ff20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f7c.md#insn-00560f7c) · [`00560f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f7c.md#insn-00560f80)
- 新版 [`005631ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631ac.md#insn-005631ac) · [`005631b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631ac.md#insn-005631b0)

~~~diff
- 00560f7c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005631ac ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00560f7c bytes 68380090
+ 005631ac bytes 68380090
- 00560f80 ["COPY", "tmp:0:8", ["const:600:8"]]
- 00560f80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00560f80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00560f80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005631b0 ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 005631b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005631b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005631b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00560f80 bytes 08011891
+ 005631b0 bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d24d3b626fca205fe7a2c4c83405d1eb"></a>

### [`00560f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f8c.md) → [`005631bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631bc.md) FUN_005631bc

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
      "definition_site": "005631cc",
      "incomplete_value": false,
      "site": "005631d4",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00560f9c",
      "incomplete_value": false,
      "site": "00560fa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "005631d4",
      "DATA",
      [
        "storage",
        "00c6c600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005631d4",
      "DATA",
      [
        "storage",
        "00c6ff20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00560f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f8c.md#insn-00560f98) · [`00560f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f8c.md#insn-00560f9c) · [`00560fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f8c.md#insn-00560fa8)
- 新版 [`005631c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631bc.md#insn-005631c8) · [`005631cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631bc.md#insn-005631cc) · [`005631d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631bc.md#insn-005631d8)

~~~diff
- 00560f98 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005631c8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00560f98 bytes 68380090
+ 005631c8 bytes 68380090
- 00560f9c ["COPY", "tmp:0:8", ["const:600:8"]]
- 00560f9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00560f9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00560f9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005631cc ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 005631cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005631cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005631cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00560f9c bytes 08011891
+ 005631cc bytes 08813c91
- 00560fa8 ["INT_ADD", "register:40f0:8", ["const:560fa8:8", "const:4:8"]]
- 00560fa8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005631d8 ["INT_ADD", "register:40f0:8", ["const:5631d8:8", "const:4:8"]]
+ 005631d8 ["CALL", null, ["callee:00c5caf0:8"]]
- 00560fa8 bytes 8ae01b94
+ 005631d8 bytes 46e61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2b10d58cef6239151d9c59cd714bc09"></a>

### [`00561028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561028.md) → [`00563258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563258.md) FUN_00563258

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
      "definition_site": "00563270",
      "incomplete_value": false,
      "site": "0056327c",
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
            "const:fc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561040",
      "incomplete_value": false,
      "site": "0056104c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "0056327c",
      "DATA",
      [
        "storage",
        "00c6c6a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0056327c",
      "DATA",
      [
        "storage",
        "00c6ffc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056103c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561028.md#insn-0056103c) · [`00561040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561028.md#insn-00561040) · [`00561070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561028.md#insn-00561070)
- 新版 [`0056326c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563258.md#insn-0056326c) · [`00563270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563258.md#insn-00563270) · [`005632a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563258.md#insn-005632a0)

~~~diff
- 0056103c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0056326c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0056103c bytes 483800f0
+ 0056326c bytes 68380090
- 00561040 ["COPY", "tmp:0:8", ["const:6a0:8"]]
- 00561040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00561040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00561040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563270 ["COPY", "tmp:0:8", ["const:fc0:8"]]
+ 00563270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00561040 bytes 08811a91
+ 00563270 bytes 08013f91
- 00561070 ["COPY", "register:0:8", ["register:4040:8"]]
- 00561070 ["INT_ADD", "register:40f0:8", ["const:561070:8", "const:4:8"]]
- 00561070 ["CALLIND", null, ["register:0:8"]]
+ 005632a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005632a0 ["INT_ADD", "register:40f0:8", ["const:5632a0:8", "const:4:8"]]
+ 005632a0 ["CALLIND", null, ["register:0:8"]]
- 00561070 bytes 00013fd6
+ 005632a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfdb18bc9b1450ae16e477d5ee5aa856"></a>

### [`00561084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561084.md) → [`005632b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005632b4.md) FUN_005632b4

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
      "definition_site": "005632e0",
      "incomplete_value": false,
      "site": "005632e0",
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
            "const:fc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005610b0",
      "incomplete_value": false,
      "site": "005610b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "005632e0",
      "DATA",
      [
        "storage",
        "00c6c6a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005632e0",
      "DATA",
      [
        "storage",
        "00c6ffc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561084.md#insn-00561098) · [`005610a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561084.md#insn-005610a4) · [`005610a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561084.md#insn-005610a8)
- 新版 [`005632c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005632b4.md#insn-005632c8) · [`005632d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005632b4.md#insn-005632d4) · [`005632d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005632b4.md#insn-005632d8)

~~~diff
- 00561098 ["INT_ADD", "register:40f0:8", ["const:561098:8", "const:4:8"]]
- 00561098 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005632c8 ["INT_ADD", "register:40f0:8", ["const:5632c8:8", "const:4:8"]]
+ 005632c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00561098 bytes 4ae01b94
+ 005632c8 bytes 06e61b94
- 005610a4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005632d4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005610a4 bytes 483800f0
+ 005632d4 bytes 68380090
- 005610a8 ["COPY", "tmp:0:8", ["const:6a0:8"]]
- 005610a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005610a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005610a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005632d8 ["COPY", "tmp:0:8", ["const:fc0:8"]]
+ 005632d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005632d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005632d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005610a8 bytes 08811a91
+ 005632d8 bytes 08013f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1feb21e0cb21c443f3e975e6eb6feafa"></a>

### [`0056110c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/0056110c.md) → [`0056333c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/0056333c.md) FUN_0056333c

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00563358",
      "incomplete_value": true,
      "site": "00563358",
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
            "const:fc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561128",
      "incomplete_value": true,
      "site": "00561128",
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
            "const:6a0:8"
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
      "00563358",
      "DATA",
      [
        "storage",
        "00c6c6a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563358",
      "DATA",
      [
        "storage",
        "00c6ffc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/0056110c.md#insn-00561120) · [`00561124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/0056110c.md#insn-00561124) · [`00561148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/0056110c.md#insn-00561148)
- 新版 [`00563350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/0056333c.md#insn-00563350) · [`00563354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/0056333c.md#insn-00563354) · [`00563378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/0056333c.md#insn-00563378)

~~~diff
- 00561120 ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 00563350 ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00561120 bytes 493800f0
+ 00563350 bytes 69380090
- 00561124 ["COPY", "tmp:0:8", ["const:6a0:8"]]
- 00561124 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00561124 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00561124 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00563354 ["COPY", "tmp:0:8", ["const:fc0:8"]]
+ 00563354 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00563354 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00563354 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00561124 bytes 29811a91
+ 00563354 bytes 29013f91
- 00561148 ["COPY", "register:0:8", ["register:4048:8"]]
- 00561148 ["INT_ADD", "register:40f0:8", ["const:561148:8", "const:4:8"]]
- 00561148 ["CALLIND", null, ["register:0:8"]]
+ 00563378 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00563378 ["INT_ADD", "register:40f0:8", ["const:563378:8", "const:4:8"]]
+ 00563378 ["CALLIND", null, ["register:0:8"]]
- 00561148 bytes 20013fd6
+ 00563378 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4aa14442c6cb83cd231ed6715597f00"></a>

### [`00561250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md) → [`00563480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563480.md) FUN_00563480

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00560e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`005630a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005630a8.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.29% / 新版 85.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00563498",
      "incomplete_value": false,
      "site": "00563498",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561268",
      "incomplete_value": false,
      "site": "00561268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:720:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005634a4",
      "incomplete_value": false,
      "site": "005634a4",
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
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561274",
      "incomplete_value": false,
      "site": "00561274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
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
      "00563498",
      "DATA",
      [
        "storage",
        "00c6c720",
        null,
        "undefined *"
      ]
    ],
    [
      "005634a4",
      "DATA",
      [
        "storage",
        "00c6c5a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563498",
      "DATA",
      [
        "storage",
        "00c70040",
        null,
        "undefined *"
      ]
    ],
    [
      "005634a4",
      "DATA",
      [
        "storage",
        "00c6fec0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056125c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md#insn-0056125c) · [`00561260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md#insn-00561260) · [`0056126c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md#insn-0056126c)
- 新版 [`0056348c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563480.md#insn-0056348c) · [`00563490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563480.md#insn-00563490)

~~~diff
- 0056125c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0056348c ["COPY", "register:4040:8", ["const:c70000:8"]]
- 0056125c bytes 483800f0
+ 0056348c bytes 683800b0
- 00561260 ["COPY", "tmp:0:8", ["const:720:8"]]
- 00561260 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00561260 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00561260 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563490 ["COPY", "tmp:0:8", ["const:40:8"]]
+ 00563490 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563490 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563490 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00561260 bytes 08811c91
+ 00563490 bytes 08010191
- 0056126c ["COPY", "register:4040:8", ["const:c6c000:8"]]
- 0056126c bytes 483800f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de69c67d04b33dde62c0f7c1df1ba0f3"></a>

### [`00561304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561304.md) → [`00563534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563534.md) FUN_00563534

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
      "definition_site": "00563538",
      "incomplete_value": false,
      "site": "0056353c",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561308",
      "incomplete_value": false,
      "site": "0056130c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:720:8"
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
      "0056353c",
      "DATA",
      [
        "storage",
        "00c6c720",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0056353c",
      "DATA",
      [
        "storage",
        "00c70040",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561304.md#insn-00561304) · [`00561308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561304.md#insn-00561308)
- 新版 [`00563534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563534.md#insn-00563534) · [`00563538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563534.md#insn-00563538)

~~~diff
- 00561304 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00563534 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00561304 bytes 483800f0
+ 00563534 bytes 683800b0
- 00561308 ["COPY", "tmp:0:8", ["const:720:8"]]
- 00561308 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00561308 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00561308 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563538 ["COPY", "tmp:0:8", ["const:40:8"]]
+ 00563538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00561308 bytes 08811c91
+ 00563538 bytes 08010191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-468c9ebcbd1aa715db9dcaa8a1205f68"></a>

### [`00561314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561314.md) → [`00563544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563544.md) FUN_00563544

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
      "definition_site": "00563554",
      "incomplete_value": false,
      "site": "0056355c",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561324",
      "incomplete_value": false,
      "site": "0056132c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:720:8"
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
      "0056355c",
      "DATA",
      [
        "storage",
        "00c6c720",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0056355c",
      "DATA",
      [
        "storage",
        "00c70040",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561314.md#insn-00561320) · [`00561324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561314.md#insn-00561324) · [`00561330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561314.md#insn-00561330)
- 新版 [`00563550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563544.md#insn-00563550) · [`00563554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563544.md#insn-00563554) · [`00563560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563544.md#insn-00563560)

~~~diff
- 00561320 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00563550 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00561320 bytes 483800f0
+ 00563550 bytes 683800b0
- 00561324 ["COPY", "tmp:0:8", ["const:720:8"]]
- 00561324 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00561324 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00561324 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563554 ["COPY", "tmp:0:8", ["const:40:8"]]
+ 00563554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00561324 bytes 08811c91
+ 00563554 bytes 08010191
- 00561330 ["INT_ADD", "register:40f0:8", ["const:561330:8", "const:4:8"]]
- 00561330 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00563560 ["INT_ADD", "register:40f0:8", ["const:563560:8", "const:4:8"]]
+ 00563560 ["CALL", null, ["callee:00c5caf0:8"]]
- 00561330 bytes a8df1b94
+ 00563560 bytes 64e51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41596ba6e94378ff7f4be1ab2d6ef5d8"></a>

### [`00561424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md) → [`00563654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md) FUN_00563654

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0045477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md) [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 14件 [`0055f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md) [`00597980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597980.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`004569ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md) [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) · 呼出先 14件 [`00561b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md) [`00599bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.39% / 新版 96.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005636ac",
      "incomplete_value": false,
      "site": "005636b8",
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
            "const:1fc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056147c",
      "incomplete_value": false,
      "site": "00561488",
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
            "const:4a7:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056393c",
      "incomplete_value": false,
      "site": "00563944",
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
            "const:9ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056170c",
      "incomplete_value": false,
      "site": "00561714",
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
            "const:d35:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005639dc",
      "incomplete_value": false,
      "site": "005639e0",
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
            "const:f99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005617ac",
      "incomplete_value": false,
      "site": "005617b0",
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
            "const:1b9:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005636ac",
      "PARAM",
      [
        "storage",
        "002b74a7",
        null,
        "string"
      ]
    ],
    [
      "00563774",
      "PARAM",
      [
        "storage",
        "002bb4a9",
        null,
        "string"
      ]
    ],
    [
      "00563790",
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
      "005636ac",
      "PARAM",
      [
        "storage",
        "002b81fc",
        null,
        "string"
      ]
    ],
    [
      "00563774",
      "PARAM",
      [
        "storage",
        "002bc1bc",
        null,
        "string"
      ]
    ],
    [
      "00563790",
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

- 旧版 [`00561488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md#insn-00561488) · [`00561714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md#insn-00561714) · [`005617b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md#insn-005617b0)
- 新版 [`005636b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md#insn-005636b8) · [`00563944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md#insn-00563944) · [`005639e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md#insn-005639e0)

~~~diff
- 00561488 ["INT_ADD", "register:40f0:8", ["const:561488:8", "const:4:8"]]
- 00561488 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005636b8 ["INT_ADD", "register:40f0:8", ["const:5636b8:8", "const:4:8"]]
+ 005636b8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00561488 bytes 82df1b94
+ 005636b8 bytes 3ee51b94
- 00561714 ["INT_ADD", "register:40f0:8", ["const:561714:8", "const:4:8"]]
- 00561714 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00563944 ["INT_ADD", "register:40f0:8", ["const:563944:8", "const:4:8"]]
+ 00563944 ["CALL", null, ["callee:00c5cd00:8"]]
- 00561714 bytes 33df1b94
+ 00563944 bytes efe41b94
- 005617b0 ["INT_ADD", "register:40f0:8", ["const:5617b0:8", "const:4:8"]]
- 005617b0 ["CALL", null, ["callee:00c5cd00:8"]]
+ 005639e0 ["INT_ADD", "register:40f0:8", ["const:5639e0:8", "const:4:8"]]
+ 005639e0 ["CALL", null, ["callee:00c5cd00:8"]]
- 005617b0 bytes 0cdf1b94
+ 005639e0 bytes c8e41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4f8fb752535cd18d9b405dab6ba8aef"></a>

### [`00561c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c18.md) → [`00563e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e48.md) FUN_00563e48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`0045477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md) [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`004569ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00456/004569ac.md) [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00563e64",
      "incomplete_value": false,
      "site": "00563e6c",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561c34",
      "incomplete_value": false,
      "site": "00561c3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "00563e6c",
      "DATA",
      [
        "storage",
        "00c6c770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563e6c",
      "DATA",
      [
        "storage",
        "00c70090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c18.md#insn-00561c2c) · [`00561c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c18.md#insn-00561c30) · [`00561c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c18.md#insn-00561c34)
- 新版 [`00563e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e48.md#insn-00563e5c) · [`00563e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e48.md#insn-00563e60) · [`00563e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e48.md#insn-00563e64)

~~~diff
- 00561c2c ["INT_ADD", "register:40f0:8", ["const:561c2c:8", "const:4:8"]]
- 00561c2c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00563e5c ["INT_ADD", "register:40f0:8", ["const:563e5c:8", "const:4:8"]]
+ 00563e5c ["CALL", null, ["callee:00c5cae0:8"]]
- 00561c2c bytes 65dd1b94
+ 00563e5c bytes 21e31b94
- 00561c30 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00563e60 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00561c30 bytes 483800f0
+ 00563e60 bytes 683800b0
- 00561c34 ["COPY", "tmp:0:8", ["const:770:8"]]
- 00561c34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00561c34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00561c34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563e64 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 00563e64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563e64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563e64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00561c34 bytes 08c11d91
+ 00563e64 bytes 08410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b793f5f96c6c8aa646c705931642a4fa"></a>

### [`00561c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md) → [`00563e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md) FUN_00563e8c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) · 呼出先 5件 [`005607d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 2件 [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) · 呼出先 5件 [`00562a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a00.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00563f08",
      "incomplete_value": false,
      "site": "00563f10",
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
            "const:cb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561cd8",
      "incomplete_value": false,
      "site": "00561ce0",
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
            "const:ef9:8"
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
      "00563eec",
      "PARAM",
      [
        "storage",
        "002a8b4a",
        null,
        null
      ]
    ],
    [
      "00563f08",
      "PARAM",
      [
        "storage",
        "002b4ef9",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00563eec",
      "PARAM",
      [
        "storage",
        "002a97a9",
        null,
        null
      ]
    ],
    [
      "00563f08",
      "PARAM",
      [
        "storage",
        "002b5cb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md#insn-00561ce0) · [`00561cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md#insn-00561cb8) · [`00561cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md#insn-00561cbc)
- 新版 [`00563f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md#insn-00563f10) · [`00563ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md#insn-00563ee8) · [`00563eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md#insn-00563eec)

~~~diff
- 00561ce0 ["INT_ADD", "register:40f0:8", ["const:561ce0:8", "const:4:8"]]
- 00561ce0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00563f10 ["INT_ADD", "register:40f0:8", ["const:563f10:8", "const:4:8"]]
+ 00563f10 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00561ce0 bytes 70dd1b94
+ 00563f10 bytes 2ce31b94
- 00561cb8 ["COPY", "register:4008:8", ["const:2a8000:8"]]
+ 00563ee8 ["COPY", "register:4008:8", ["const:2a9000:8"]]
- 00561cb8 bytes 21eafff0
+ 00563ee8 bytes 21eaffd0
- 00561cbc ["COPY", "tmp:0:8", ["const:b4a:8"]]
- 00561cbc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00561cbc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00561cbc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00563eec ["COPY", "tmp:0:8", ["const:7a9:8"]]
+ 00563eec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00563eec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00563eec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00561cbc bytes 21282d91
+ 00563eec bytes 21a41e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d412f014fcae64e51975a1255df61ae"></a>

### [`00561e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md) → [`005640c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md) FUN_005640c4

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59490.md)
- 新版 呼出元 2件 [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.37% / 新版 87.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00564110",
      "incomplete_value": true,
      "site": "00564110",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00561ee0",
      "incomplete_value": true,
      "site": "00561ee0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00564130",
      "incomplete_value": true,
      "site": "00564140",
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
                "const:3d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561f00",
      "incomplete_value": true,
      "site": "00561f10",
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
                "const:720:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0056412c",
      "incomplete_value": true,
      "site": "00564144",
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
                "const:bfd:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00561efc",
      "incomplete_value": true,
      "site": "00561f14",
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
                "const:2be000:8"
              ],
              [
                "leaf",
                "const:eef:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005640e8",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ],
    [
      "0056412c",
      "READ",
      [
        "storage",
        "002beeef",
        null,
        "string"
      ]
    ],
    [
      "0056412c",
      "READ",
      [
        "storage",
        "002beeff",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005640e8",
      "READ",
      [
        "storage",
        "002b469c",
        null,
        "string"
      ]
    ],
    [
      "0056412c",
      "READ",
      [
        "storage",
        "002bfbfd",
        null,
        "string"
      ]
    ],
    [
      "0056412c",
      "READ",
      [
        "storage",
        "002bfc0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00561eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md#insn-00561eac) · [`00561eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md#insn-00561eb0) · [`00561eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md#insn-00561eec)
- 新版 [`005640dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md#insn-005640dc) · [`005640e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md#insn-005640e0) · [`0056411c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md#insn-0056411c)

~~~diff
- 00561eac ["COPY", "register:4050:8", ["const:2b3000:8"]]
+ 005640dc ["COPY", "register:4050:8", ["const:2b4000:8"]]
- 00561eac bytes 8aeaffd0
+ 005640dc bytes 8aeaff90
- 00561eb0 ["COPY", "tmp:0:8", ["const:8fe:8"]]
- 00561eb0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00561eb0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00561eb0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005640e0 ["COPY", "tmp:0:8", ["const:69c:8"]]
+ 005640e0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005640e0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005640e0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00561eb0 bytes 4af92391
+ 005640e0 bytes 4a711a91
- 00561eec ["INT_ADD", "register:40f0:8", ["const:561eec:8", "const:4:8"]]
- 00561eec ["CALL", null, ["callee:00c5cae0:8"]]
+ 0056411c ["INT_ADD", "register:40f0:8", ["const:56411c:8", "const:4:8"]]
+ 0056411c ["CALL", null, ["callee:00c5cae0:8"]]
- 00561eec bytes b5dc1b94
+ 0056411c bytes 71e21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d31e0f09fb8ff59feda4b1005cf1013b"></a>

### [`0056205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md) → [`0056428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md) FUN_0056428c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "005642a8",
      "incomplete_value": false,
      "site": "005642b0",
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
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00562078",
      "incomplete_value": false,
      "site": "00562080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "005642b0",
      "DATA",
      [
        "storage",
        "00c6c7c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005642b0",
      "DATA",
      [
        "storage",
        "00c700e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00562070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md#insn-00562070) · [`00562074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md#insn-00562074) · [`00562078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md#insn-00562078)
- 新版 [`005642a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md#insn-005642a0) · [`005642a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md#insn-005642a4) · [`005642a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md#insn-005642a8)

~~~diff
- 00562070 ["INT_ADD", "register:40f0:8", ["const:562070:8", "const:4:8"]]
- 00562070 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005642a0 ["INT_ADD", "register:40f0:8", ["const:5642a0:8", "const:4:8"]]
+ 005642a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00562070 bytes 54dc1b94
+ 005642a0 bytes 10e21b94
- 00562074 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005642a4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00562074 bytes 483800d0
+ 005642a4 bytes 68380090
- 00562078 ["COPY", "tmp:0:8", ["const:7c0:8"]]
- 00562078 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00562078 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00562078 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005642a8 ["COPY", "tmp:0:8", ["const:e0:8"]]
+ 005642a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005642a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005642a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00562078 bytes 08011f91
+ 005642a8 bytes 08810391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a8ee472272d0e7f491f28e3df7a71e4"></a>

### [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) → [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md) FUN_005642d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 21件 [`0043e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e320.md) [`0043e8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e8e8.md) [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`0044fcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md) [`0045007c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045007c.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00563ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md) [`00585694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md) [`005979b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 21件 [`00440550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440550.md) [`00440b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440b18.md) [`004473c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/004473c0.md) [`00451ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ee8.md) [`004522ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004522ac.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00565cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565cf0.md) [`005878c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md) [`00599be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599be4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.50% / 新版 95.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00564394",
      "incomplete_value": false,
      "site": "00564394",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00562164",
      "incomplete_value": false,
      "site": "00562164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:810:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00564318",
      "incomplete_value": true,
      "site": "00564318",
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
      "definition_site": "005620e8",
      "incomplete_value": true,
      "site": "005620e8",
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
              [
                "leaf",
                "const:ca7000:8"
              ]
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
      "00564314",
      "READ",
      [
        "storage",
        "00ca7000",
        null,
        "undefined8"
      ]
    ],
    [
      "00564394",
      "DATA",
      [
        "storage",
        "00c6c810",
        null,
        "undefined *"
      ]
    ],
    [
      "00564420",
      "READ",
      [
        "storage",
        "00c6c838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00564314",
      "READ",
      [
        "storage",
        "00caad40",
        null,
        "undefined8"
      ]
    ],
    [
      "00564394",
      "DATA",
      [
        "storage",
        "00c70130",
        null,
        "undefined *"
      ]
    ],
    [
      "00564420",
      "READ",
      [
        "storage",
        "00c70158",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005620e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md#insn-005620e0) · [`005620e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md#insn-005620e4) · [`00562110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md#insn-00562110)
- 新版 [`00564310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md#insn-00564310) · [`00564314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md#insn-00564314) · [`00564340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md#insn-00564340)

~~~diff
- 005620e0 ["COPY", "register:4048:8", ["const:ca7000:8"]]
+ 00564310 ["COPY", "register:4048:8", ["const:caa000:8"]]
- 005620e0 bytes 293a00b0
+ 00564310 bytes 293a00d0
- 005620e4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 005620e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00564314 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d40:8"]]
+ 00564314 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 005620e4 bytes 290140f9
+ 00564314 bytes 29a146f9
- 00562110 ["INT_ADD", "register:40f0:8", ["const:562110:8", "const:4:8"]]
- 00562110 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00564340 ["INT_ADD", "register:40f0:8", ["const:564340:8", "const:4:8"]]
+ 00564340 ["CALL", null, ["callee:0043e0c0:8"]]
- 00562110 bytes 6067fb97
+ 00564340 bytes 6067fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02b0b4faff4decbf83ff143196e00c42"></a>

### [`00562340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md) → [`00564570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md) FUN_00564570

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`0043e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e320.md) [`00458e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/00458e60.md) [`00980bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980bfc.md) · 呼出先 10件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) [`00564b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00440550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440550.md) [`0045b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b090.md) [`00983dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00983/00983dd8.md) · 呼出先 10件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00564c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md) [`00566d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d80.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.46% / 新版 99.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00564988",
      "incomplete_value": false,
      "site": "00564994",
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
            "const:270:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00562758",
      "incomplete_value": false,
      "site": "00562764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:950:8"
          ]
        ]
      ]
    },
    "ordinal": 52,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00564994",
      "DATA",
      [
        "storage",
        "00c6c950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00564994",
      "DATA",
      [
        "storage",
        "00c70270",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005623ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md#insn-005623ac) · [`005623bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md#insn-005623bc) · [`005623e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md#insn-005623e8)
- 新版 [`005645dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md#insn-005645dc) · [`005645ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md#insn-005645ec) · [`00564618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md#insn-00564618)

~~~diff
- 005623ac ["INT_ADD", "register:40f0:8", ["const:5623ac:8", "const:4:8"]]
- 005623ac ["CALL", null, ["callee:00564c94:8"]]
+ 005645dc ["INT_ADD", "register:40f0:8", ["const:5645dc:8", "const:4:8"]]
+ 005645dc ["CALL", null, ["callee:00564c94:8"]]
- 005623ac bytes ae010094
+ 005645dc bytes ae010094
- 005623bc ["INT_ADD", "register:40f0:8", ["const:5623bc:8", "const:4:8"]]
- 005623bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005645ec ["INT_ADD", "register:40f0:8", ["const:5645ec:8", "const:4:8"]]
+ 005645ec ["CALL", null, ["callee:00c5cb00:8"]]
- 005623bc bytes 89db1b94
+ 005645ec bytes 45e11b94
- 005623e8 ["INT_ADD", "register:40f0:8", ["const:5623e8:8", "const:4:8"]]
- 005623e8 ["CALL", null, ["callee:00c5d080:8"]]
+ 00564618 ["INT_ADD", "register:40f0:8", ["const:564618:8", "const:4:8"]]
+ 00564618 ["CALL", null, ["callee:00c5d080:8"]]
- 005623e8 bytes dedc1b94
+ 00564618 bytes 9ae21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca3281e46f4fc5b16b9454d04145dc49"></a>

### [`0056304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md) → [`0056527c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md) FUN_0056527c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`00565330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565330.md) [`00565638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565638.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00565288",
      "incomplete_value": false,
      "site": "0056528c",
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
      "definition_site": "00563058",
      "incomplete_value": false,
      "site": "0056305c",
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
      "00565288",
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
      "00565288",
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

- 旧版 [`0056305c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md#insn-0056305c) · [`00563054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md#insn-00563054) · [`00563058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md#insn-00563058)
- 新版 [`0056528c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md#insn-0056528c) · [`00565284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md#insn-00565284) · [`00565288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/0056527c.md#insn-00565288)

~~~diff
- 0056305c ["INT_ADD", "register:40f0:8", ["const:56305c:8", "const:4:8"]]
- 0056305c ["CALL", null, ["callee:0043dd18:8"]]
+ 0056528c ["INT_ADD", "register:40f0:8", ["const:56528c:8", "const:4:8"]]
+ 0056528c ["CALL", null, ["callee:0043dd18:8"]]
- 0056305c bytes a362fb97
+ 0056528c bytes a362fb97
- 00563054 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00565284 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00563054 bytes a0eaff90
+ 00565284 bytes 80eafff0
- 00563058 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00563058 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00563058 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00563058 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00565288 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00565288 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00565288 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00565288 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00563058 bytes 001c3f91
+ 00565288 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebbd0f43d54d5e9bab91200a8dbbe7da"></a>

### [`00563754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563754.md) → [`00565984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565984.md) FUN_00565984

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
      "definition_site": "00565988",
      "incomplete_value": false,
      "site": "0056598c",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563758",
      "incomplete_value": false,
      "site": "0056375c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "0056598c",
      "DATA",
      [
        "storage",
        "00c6c770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0056598c",
      "DATA",
      [
        "storage",
        "00c70090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563754.md#insn-00563754) · [`00563758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563754.md#insn-00563758)
- 新版 [`00565984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565984.md#insn-00565984) · [`00565988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565984.md#insn-00565988)

~~~diff
- 00563754 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00565984 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563754 bytes 483800b0
+ 00565984 bytes 483800f0
- 00563758 ["COPY", "tmp:0:8", ["const:770:8"]]
- 00563758 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563758 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563758 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00565988 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 00565988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00565988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00565988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563758 bytes 08c11d91
+ 00565988 bytes 08410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bba8d46ee4376571fad91d24a2b166b0"></a>

### [`00563764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563764.md) → [`00565994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565994.md) FUN_00565994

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
      "definition_site": "005659a4",
      "incomplete_value": false,
      "site": "005659ac",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563774",
      "incomplete_value": false,
      "site": "0056377c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "005659ac",
      "DATA",
      [
        "storage",
        "00c6c770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005659ac",
      "DATA",
      [
        "storage",
        "00c70090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563764.md#insn-00563770) · [`00563774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563764.md#insn-00563774) · [`00563780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563764.md#insn-00563780)
- 新版 [`005659a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565994.md#insn-005659a0) · [`005659a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565994.md#insn-005659a4) · [`005659b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565994.md#insn-005659b0)

~~~diff
- 00563770 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005659a0 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563770 bytes 483800b0
+ 005659a0 bytes 483800f0
- 00563774 ["COPY", "tmp:0:8", ["const:770:8"]]
- 00563774 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563774 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563774 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005659a4 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 005659a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005659a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005659a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563774 bytes 08c11d91
+ 005659a4 bytes 08410291
- 00563780 ["INT_ADD", "register:40f0:8", ["const:563780:8", "const:4:8"]]
- 00563780 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005659b0 ["INT_ADD", "register:40f0:8", ["const:5659b0:8", "const:4:8"]]
+ 005659b0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00563780 bytes 94d61b94
+ 005659b0 bytes 50dc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3282b2a64a3366e1138ecb0b4583a4eb"></a>

### [`00563804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563804.md) → [`00565a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a34.md) FUN_00565a34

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
      "definition_site": "00565a38",
      "incomplete_value": false,
      "site": "00565a3c",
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
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563808",
      "incomplete_value": false,
      "site": "0056380c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "00565a3c",
      "DATA",
      [
        "storage",
        "00c6c7c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565a3c",
      "DATA",
      [
        "storage",
        "00c700e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563804.md#insn-00563804) · [`00563808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563804.md#insn-00563808)
- 新版 [`00565a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a34.md#insn-00565a34) · [`00565a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a34.md#insn-00565a38)

~~~diff
- 00563804 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00565a34 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563804 bytes 483800b0
+ 00565a34 bytes 483800f0
- 00563808 ["COPY", "tmp:0:8", ["const:7c0:8"]]
- 00563808 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563808 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563808 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00565a38 ["COPY", "tmp:0:8", ["const:e0:8"]]
+ 00565a38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00565a38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00565a38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563808 bytes 08011f91
+ 00565a38 bytes 08810391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b77ae1bff4d6ba7fbb6348891f46212"></a>

### [`00563814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563814.md) → [`00565a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a44.md) FUN_00565a44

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
      "definition_site": "00565a54",
      "incomplete_value": false,
      "site": "00565a5c",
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
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563824",
      "incomplete_value": false,
      "site": "0056382c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "00565a5c",
      "DATA",
      [
        "storage",
        "00c6c7c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565a5c",
      "DATA",
      [
        "storage",
        "00c700e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563814.md#insn-00563820) · [`00563824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563814.md#insn-00563824) · [`00563830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563814.md#insn-00563830)
- 新版 [`00565a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a44.md#insn-00565a50) · [`00565a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a44.md#insn-00565a54) · [`00565a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a44.md#insn-00565a60)

~~~diff
- 00563820 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00565a50 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563820 bytes 483800b0
+ 00565a50 bytes 483800f0
- 00563824 ["COPY", "tmp:0:8", ["const:7c0:8"]]
- 00563824 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563824 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563824 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00565a54 ["COPY", "tmp:0:8", ["const:e0:8"]]
+ 00565a54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00565a54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00565a54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563824 bytes 08011f91
+ 00565a54 bytes 08810391
- 00563830 ["INT_ADD", "register:40f0:8", ["const:563830:8", "const:4:8"]]
- 00563830 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00565a60 ["INT_ADD", "register:40f0:8", ["const:565a60:8", "const:4:8"]]
+ 00565a60 ["CALL", null, ["callee:00c5caf0:8"]]
- 00563830 bytes 68d61b94
+ 00565a60 bytes 24dc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f324b89c1b6b9a79bf34f5f0cea57154"></a>

### [`0056385c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056385c.md) → [`00565a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a8c.md) FUN_00565a8c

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
      "definition_site": "00565aa4",
      "incomplete_value": false,
      "site": "00565aa8",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563874",
      "incomplete_value": false,
      "site": "00563878",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:810:8"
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
      "00565aa8",
      "DATA",
      [
        "storage",
        "00c6c810",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565aa8",
      "DATA",
      [
        "storage",
        "00c70130",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056385c.md#insn-00563870) · [`00563874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056385c.md#insn-00563874) · [`00563884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056385c.md#insn-00563884)
- 新版 [`00565aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a8c.md#insn-00565aa0) · [`00565aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a8c.md#insn-00565aa4) · [`00565ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565a8c.md#insn-00565ab4)

~~~diff
- 00563870 ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 00565aa0 ["COPY", "register:4048:8", ["const:c70000:8"]]
- 00563870 bytes 493800b0
+ 00565aa0 bytes 493800f0
- 00563874 ["COPY", "tmp:0:8", ["const:810:8"]]
- 00563874 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00563874 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00563874 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00565aa4 ["COPY", "tmp:0:8", ["const:130:8"]]
+ 00565aa4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00565aa4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00565aa4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00563874 bytes 29412091
+ 00565aa4 bytes 29c10491
- 00563884 ["INT_ADD", "register:40f0:8", ["const:563884:8", "const:4:8"]]
- 00563884 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00565ab4 ["INT_ADD", "register:40f0:8", ["const:565ab4:8", "const:4:8"]]
+ 00565ab4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00563884 bytes 57d61b94
+ 00565ab4 bytes 13dc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ee6da85d021754a78ca69920eece0aa"></a>

### [`005638ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638ac.md) → [`00565adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565adc.md) FUN_00565adc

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
      "definition_site": "00565af4",
      "incomplete_value": false,
      "site": "00565af8",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005638c4",
      "incomplete_value": false,
      "site": "005638c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:810:8"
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
      "00565af8",
      "DATA",
      [
        "storage",
        "00c6c810",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565af8",
      "DATA",
      [
        "storage",
        "00c70130",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005638c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638ac.md#insn-005638c0) · [`005638c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638ac.md#insn-005638c4) · [`005638d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638ac.md#insn-005638d4)
- 新版 [`00565af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565adc.md#insn-00565af0) · [`00565af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565adc.md#insn-00565af4) · [`00565b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565adc.md#insn-00565b04)

~~~diff
- 005638c0 ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 00565af0 ["COPY", "register:4048:8", ["const:c70000:8"]]
- 005638c0 bytes 493800b0
+ 00565af0 bytes 493800f0
- 005638c4 ["COPY", "tmp:0:8", ["const:810:8"]]
- 005638c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005638c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005638c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00565af4 ["COPY", "tmp:0:8", ["const:130:8"]]
+ 00565af4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00565af4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00565af4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005638c4 bytes 29412091
+ 00565af4 bytes 29c10491
- 005638d4 ["INT_ADD", "register:40f0:8", ["const:5638d4:8", "const:4:8"]]
- 005638d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00565b04 ["INT_ADD", "register:40f0:8", ["const:565b04:8", "const:4:8"]]
+ 00565b04 ["CALL", null, ["callee:00c5cb00:8"]]
- 005638d4 bytes 43d61b94
+ 00565b04 bytes ffdb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fb5ac358930f42c89f1cb0cd21da536"></a>

### [`005638f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638f8.md) → [`00565b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565b28.md) FUN_00565b28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00565b5c",
      "incomplete_value": false,
      "site": "00565b5c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056392c",
      "incomplete_value": false,
      "site": "0056392c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:810:8"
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
      "00565b5c",
      "DATA",
      [
        "storage",
        "00c6c810",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565b5c",
      "DATA",
      [
        "storage",
        "00c70130",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638f8.md#insn-00563910) · [`0056391c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638f8.md#insn-0056391c) · [`00563920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/005638f8.md#insn-00563920)
- 新版 [`00565b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565b28.md#insn-00565b40) · [`00565b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565b28.md#insn-00565b4c) · [`00565b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565b28.md#insn-00565b50)

~~~diff
- 00563910 ["INT_ADD", "register:40f0:8", ["const:563910:8", "const:4:8"]]
- 00563910 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00565b40 ["INT_ADD", "register:40f0:8", ["const:565b40:8", "const:4:8"]]
+ 00565b40 ["CALL", null, ["callee:00c5cae0:8"]]
- 00563910 bytes 2cd61b94
+ 00565b40 bytes e8db1b94
- 0056391c ["COPY", "register:4050:8", ["const:c6c000:8"]]
+ 00565b4c ["COPY", "register:4050:8", ["const:c70000:8"]]
- 0056391c bytes 4a3800b0
+ 00565b4c bytes 4a3800f0
- 00563920 ["COPY", "tmp:0:8", ["const:810:8"]]
- 00563920 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00563920 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00563920 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00565b50 ["COPY", "tmp:0:8", ["const:130:8"]]
+ 00565b50 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00565b50 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00565b50 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00563920 bytes 4a412091
+ 00565b50 bytes 4ac10491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91ec5bc5adae64ff5229cf2b4cb2c87a"></a>

### [`00563b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563b00.md) → [`00565d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565d30.md) FUN_00565d30

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00565d5c",
      "incomplete_value": true,
      "site": "00565d5c",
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
      "definition_site": "00563b2c",
      "incomplete_value": true,
      "site": "00563b2c",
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
              [
                "leaf",
                "const:ca7000:8"
              ]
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
      "00565d54",
      "READ",
      [
        "storage",
        "00ca7000",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00565d54",
      "READ",
      [
        "storage",
        "00caad40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563b00.md#insn-00563b1c) · [`00563b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563b00.md#insn-00563b24) · [`00563b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563b00.md#insn-00563b48)
- 新版 [`00565d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565d30.md#insn-00565d4c) · [`00565d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565d30.md#insn-00565d54) · [`00565d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565d30.md#insn-00565d78)

~~~diff
- 00563b1c ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 00565d4c ["COPY", "register:4040:8", ["const:caa000:8"]]
- 00563b1c bytes 283a0090
+ 00565d4c bytes 283a00b0
- 00563b24 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00563b24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00565d54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d40:8"]]
+ 00565d54 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00563b24 bytes 080140f9
+ 00565d54 bytes 08a146f9
- 00563b48 ["COPY", "register:0:8", ["register:4048:8"]]
- 00563b48 ["INT_ADD", "register:40f0:8", ["const:563b48:8", "const:4:8"]]
- 00563b48 ["CALLIND", null, ["register:0:8"]]
+ 00565d78 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00565d78 ["INT_ADD", "register:40f0:8", ["const:565d78:8", "const:4:8"]]
+ 00565d78 ["CALLIND", null, ["register:0:8"]]
- 00563b48 bytes 20013fd6
+ 00565d78 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-709b4f6e4294408510627170707da480"></a>

### [`00563bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bac.md) → [`00565ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565ddc.md) FUN_00565ddc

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
      "definition_site": "00565de0",
      "incomplete_value": false,
      "site": "00565de4",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563bb0",
      "incomplete_value": false,
      "site": "00563bb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "00565de4",
      "DATA",
      [
        "storage",
        "00c6c890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565de4",
      "DATA",
      [
        "storage",
        "00c701b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bac.md#insn-00563bac) · [`00563bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bac.md#insn-00563bb0)
- 新版 [`00565ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565ddc.md#insn-00565ddc) · [`00565de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565ddc.md#insn-00565de0)

~~~diff
- 00563bac ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00565ddc ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563bac bytes 483800b0
+ 00565ddc bytes 483800f0
- 00563bb0 ["COPY", "tmp:0:8", ["const:890:8"]]
- 00563bb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563bb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563bb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00565de0 ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 00565de0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00565de0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00565de0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563bb0 bytes 08412291
+ 00565de0 bytes 08c10691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7aa1b7ea26ca80d3eeb6916d640b7633"></a>

### [`00563bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md) → [`00565dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565dec.md) FUN_00565dec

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
      "definition_site": "00565dfc",
      "incomplete_value": false,
      "site": "00565e04",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563bcc",
      "incomplete_value": false,
      "site": "00563bd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "00565e04",
      "DATA",
      [
        "storage",
        "00c6c890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565e04",
      "DATA",
      [
        "storage",
        "00c701b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md#insn-00563bc8) · [`00563bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md#insn-00563bcc) · [`00563bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md#insn-00563bd8)
- 新版 [`00565df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565dec.md#insn-00565df8) · [`00565dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565dec.md#insn-00565dfc) · [`00565e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565dec.md#insn-00565e08)

~~~diff
- 00563bc8 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00565df8 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00563bc8 bytes 483800b0
+ 00565df8 bytes 483800f0
- 00563bcc ["COPY", "tmp:0:8", ["const:890:8"]]
- 00563bcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563bcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563bcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00565dfc ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 00565dfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00565dfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00565dfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563bcc bytes 08412291
+ 00565dfc bytes 08c10691
- 00563bd8 ["INT_ADD", "register:40f0:8", ["const:563bd8:8", "const:4:8"]]
- 00563bd8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00565e08 ["INT_ADD", "register:40f0:8", ["const:565e08:8", "const:4:8"]]
+ 00565e08 ["CALL", null, ["callee:00c5caf0:8"]]
- 00563bd8 bytes 7ed51b94
+ 00565e08 bytes 3adb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2762ead4e09759adb23e98993dd2d630"></a>

### [`00563bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bec.md) → [`00565e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e1c.md) FUN_00565e1c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00565e2c",
      "incomplete_value": false,
      "site": "00565e30",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563bfc",
      "incomplete_value": false,
      "site": "00563c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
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
      "00565e30",
      "DATA",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565e30",
      "DATA",
      [
        "storage",
        "00c70200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bec.md#insn-00563bf8) · [`00563bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bec.md#insn-00563bfc)
- 新版 [`00565e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e1c.md#insn-00565e28) · [`00565e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e1c.md#insn-00565e2c)

~~~diff
- 00563bf8 ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 00565e28 ["COPY", "register:4048:8", ["const:c70000:8"]]
- 00563bf8 bytes 493800b0
+ 00565e28 bytes 493800f0
- 00563bfc ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 00563bfc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00563bfc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00563bfc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00565e2c ["COPY", "tmp:0:8", ["const:200:8"]]
+ 00565e2c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00565e2c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00565e2c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00563bfc bytes 29812391
+ 00565e2c bytes 29010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a79e4c7b76d2eeda3410d3aed4ff84f"></a>

### [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) → [`00565e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md) FUN_00565e3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00565684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565684.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) [`00563e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005678b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005678b4.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00564c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md) [`005660a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005660a4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.36% / 新版 98.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00565e68",
      "incomplete_value": false,
      "site": "00565e84",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563c38",
      "incomplete_value": false,
      "site": "00563c54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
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
      "00565e84",
      "DATA",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00565f34",
      "READ",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565e84",
      "DATA",
      [
        "storage",
        "00c70200",
        null,
        "undefined *"
      ]
    ],
    [
      "00565f34",
      "READ",
      [
        "storage",
        "00c70200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c34) · [`00563c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c38) · [`00563c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c78)
- 新版 [`00565e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md#insn-00565e64) · [`00565e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md#insn-00565e68) · [`00565ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00565/00565e3c.md#insn-00565ea8)

~~~diff
- 00563c34 ["COPY", "register:4050:8", ["const:c6c000:8"]]
+ 00565e64 ["COPY", "register:4050:8", ["const:c70000:8"]]
- 00563c34 bytes 4a3800b0
+ 00565e64 bytes 4a3800f0
- 00563c38 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 00563c38 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00563c38 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00563c38 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00565e68 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 00565e68 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00565e68 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00565e68 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00563c38 bytes 4a812391
+ 00565e68 bytes 4a010891
- 00563c78 ["INT_ADD", "register:40f0:8", ["const:563c78:8", "const:4:8"]]
- 00563c78 ["CALL", null, ["callee:00564c94:8"]]
+ 00565ea8 ["INT_ADD", "register:40f0:8", ["const:565ea8:8", "const:4:8"]]
+ 00565ea8 ["CALL", null, ["callee:00564c94:8"]]
- 00563c78 bytes 7bfbff97
+ 00565ea8 bytes 7bfbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3beb7489cde53bb1c3d4e86fd69b70ff"></a>

### [`005648f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md) → [`00566b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md) FUN_00566b28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`005641a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md) [`0086604c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086604c.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) [`00a444e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a44/00a444e8.md) · 呼出先 9件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)
- 新版 呼出元 5件 [`005663d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/005663d0.md) [`0086883c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086883c.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`0091dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091d/0091dd00.md) [`00a47690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a47/00a47690.md) · 呼出先 9件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.07% / 新版 91.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00566b70",
      "incomplete_value": true,
      "site": "00566b80",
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
      "definition_site": "00564940",
      "incomplete_value": true,
      "site": "00564950",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00566b78",
      "incomplete_value": true,
      "site": "00566b84",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564948",
      "incomplete_value": true,
      "site": "00564954",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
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
      "definition_site": "00566bd8",
      "incomplete_value": true,
      "site": "00566bdc",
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
      "definition_site": "005649a8",
      "incomplete_value": true,
      "site": "005649ac",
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
      "00566b5c",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00566b60",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "00566b78",
      "READ",
      [
        "storage",
        "00c94538",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "00566b5c",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "00566b60",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "00566b78",
      "READ",
      [
        "storage",
        "00c98258",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-0056491c) · [`00564920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-00564920) · [`0056492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-0056492c)
- 新版 [`00566b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md#insn-00566b4c) · [`00566b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md#insn-00566b50) · [`00566b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md#insn-00566b5c)

~~~diff
- 0056491c ["COPY", "register:40d0:8", ["const:c9b000:8"]]
+ 00566b4c ["COPY", "register:40d0:8", ["const:c9f000:8"]]
- 0056491c bytes ba3900f0
+ 00566b4c bytes da3900b0
- 00564920 ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 00566b50 ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 00564920 bytes b93900f0
+ 00566b50 bytes d93900b0
- 0056492c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:fb8:8"]]
- 0056492c ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00566b5c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cd8:8"]]
+ 00566b5c ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 0056492c bytes 5adf47f9
+ 00566b5c bytes 5a6f46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f632ca3f74331170b06b0b90ab27fde"></a>

### [`00564b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b04.md) → [`00566d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d34.md) FUN_00566d34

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
      "definition_site": "00566d38",
      "incomplete_value": false,
      "site": "00566d3c",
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
            "const:270:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564b08",
      "incomplete_value": false,
      "site": "00564b0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:950:8"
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
      "00566d3c",
      "DATA",
      [
        "storage",
        "00c6c950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00566d3c",
      "DATA",
      [
        "storage",
        "00c70270",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b04.md#insn-00564b04) · [`00564b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b04.md#insn-00564b08)
- 新版 [`00566d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d34.md#insn-00566d34) · [`00566d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d34.md#insn-00566d38)

~~~diff
- 00564b04 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00566d34 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00564b04 bytes 48380090
+ 00566d34 bytes 483800d0
- 00564b08 ["COPY", "tmp:0:8", ["const:950:8"]]
- 00564b08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564b08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564b08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00566d38 ["COPY", "tmp:0:8", ["const:270:8"]]
+ 00566d38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564b08 bytes 08412591
+ 00566d38 bytes 08c10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9095a895c08ce4eaf2880522a00a8bad"></a>

### [`00564b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md) → [`00566d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d44.md) FUN_00566d44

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
      "definition_site": "00566d54",
      "incomplete_value": false,
      "site": "00566d5c",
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
            "const:270:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564b24",
      "incomplete_value": false,
      "site": "00564b2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:950:8"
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
      "00566d5c",
      "DATA",
      [
        "storage",
        "00c6c950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00566d5c",
      "DATA",
      [
        "storage",
        "00c70270",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md#insn-00564b20) · [`00564b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md#insn-00564b24) · [`00564b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md#insn-00564b30)
- 新版 [`00566d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d44.md#insn-00566d50) · [`00566d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d44.md#insn-00566d54) · [`00566d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d44.md#insn-00566d60)

~~~diff
- 00564b20 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00566d50 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00564b20 bytes 48380090
+ 00566d50 bytes 483800d0
- 00564b24 ["COPY", "tmp:0:8", ["const:950:8"]]
- 00564b24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564b24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564b24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00566d54 ["COPY", "tmp:0:8", ["const:270:8"]]
+ 00566d54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564b24 bytes 08412591
+ 00566d54 bytes 08c10991
- 00564b30 ["INT_ADD", "register:40f0:8", ["const:564b30:8", "const:4:8"]]
- 00564b30 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00566d60 ["INT_ADD", "register:40f0:8", ["const:566d60:8", "const:4:8"]]
+ 00566d60 ["CALL", null, ["callee:00c5caf0:8"]]
- 00564b30 bytes a8d11b94
+ 00566d60 bytes 64d71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-978032a01b67a996677475f51862a240"></a>

### [`00564b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md) → [`00566d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d80.md) FUN_00566d80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00562340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`00564570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564570.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00566da4",
      "incomplete_value": false,
      "site": "00566da4",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564b74",
      "incomplete_value": false,
      "site": "00564b74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:9a0:8"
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
      "00566da4",
      "DATA",
      [
        "storage",
        "00c6c9a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00566da4",
      "DATA",
      [
        "storage",
        "00c702c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md#insn-00564b68) · [`00564b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md#insn-00564b6c) · [`00564b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md#insn-00564b70)
- 新版 [`00566d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d80.md#insn-00566d98) · [`00566d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d80.md#insn-00566d9c)

~~~diff
- 00564b68 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00566d98 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00564b68 bytes 48380090
+ 00566d98 bytes 483800d0
- 00564b6c ["COPY", "tmp:0:8", ["const:9a0:8"]]
- 00564b6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564b6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564b6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00566d9c ["COPY", "tmp:0:8", ["const:2c0:8"]]
+ 00566d9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00566d9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564b6c bytes 08812691
+ 00566d9c bytes 08010b91
- 00564b70 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00564b70 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3ec23e010458b7b1921b9b472891f3c"></a>

### [`005650bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md) → [`005672ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005672ec.md) FUN_005672ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056736c",
      "incomplete_value": false,
      "site": "00567374",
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
            "const:a4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056513c",
      "incomplete_value": false,
      "site": "00565144",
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
            "const:cbd:8"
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
      "definition_site": "00567544",
      "incomplete_value": false,
      "site": "00567550",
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
            "const:5f9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565314",
      "incomplete_value": false,
      "site": "00565320",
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
            "const:9bb:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056736c",
      "PARAM",
      [
        "storage",
        "002b2cbd",
        null,
        null
      ]
    ],
    [
      "005674a8",
      "PARAM",
      [
        "storage",
        "002a20c0",
        null,
        null
      ]
    ],
    [
      "00567544",
      "PARAM",
      [
        "storage",
        "002a79bb",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0056736c",
      "PARAM",
      [
        "storage",
        "002b3a4c",
        null,
        null
      ]
    ],
    [
      "005674a8",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        null
      ]
    ],
    [
      "00567544",
      "PARAM",
      [
        "storage",
        "002a85f9",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-00565144) · [`00565320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-00565320) · [`005650fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-005650fc)
- 新版 [`00567374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005672ec.md#insn-00567374) · [`00567550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005672ec.md#insn-00567550) · [`0056732c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/005672ec.md#insn-0056732c)

~~~diff
- 00565144 ["INT_ADD", "register:40f0:8", ["const:565144:8", "const:4:8"]]
- 00565144 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00567374 ["INT_ADD", "register:40f0:8", ["const:567374:8", "const:4:8"]]
+ 00567374 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00565144 bytes 57d01b94
+ 00567374 bytes 13d61b94
- 00565320 ["INT_ADD", "register:40f0:8", ["const:565320:8", "const:4:8"]]
- 00565320 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00567550 ["INT_ADD", "register:40f0:8", ["const:567550:8", "const:4:8"]]
+ 00567550 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00565320 bytes dccf1b94
+ 00567550 bytes 98d51b94
- 005650fc ["COPY", "register:0:8", ["register:4048:8"]]
- 005650fc ["INT_ADD", "register:40f0:8", ["const:5650fc:8", "const:4:8"]]
- 005650fc ["CALLIND", null, ["register:0:8"]]
+ 0056732c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0056732c ["INT_ADD", "register:40f0:8", ["const:56732c:8", "const:4:8"]]
+ 0056732c ["CALLIND", null, ["register:0:8"]]
- 005650fc bytes 20013fd6
+ 0056732c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ebc693061c5c90b6954f1b1085892b2"></a>

### [`00565754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md) → [`00567984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567984.md) FUN_00567984

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00564b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b44.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00566d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566d74.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056799c",
      "incomplete_value": false,
      "site": "005679a0",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056576c",
      "incomplete_value": false,
      "site": "00565770",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:9a0:8"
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
      "005679a0",
      "DATA",
      [
        "storage",
        "00c6c9a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005679a0",
      "DATA",
      [
        "storage",
        "00c702c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-00565768) · [`0056576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-0056576c) · [`00565780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-00565780)
- 新版 [`00567998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567984.md#insn-00567998) · [`0056799c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567984.md#insn-0056799c) · [`005679b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567984.md#insn-005679b0)

~~~diff
- 00565768 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00567998 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00565768 bytes 283800f0
+ 00567998 bytes 483800b0
- 0056576c ["COPY", "tmp:0:8", ["const:9a0:8"]]
- 0056576c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056576c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056576c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056799c ["COPY", "tmp:0:8", ["const:2c0:8"]]
+ 0056799c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056799c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056799c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056576c bytes 08812691
+ 0056799c bytes 08010b91
- 00565780 ["INT_ADD", "register:40f0:8", ["const:565780:8", "const:4:8"]]
- 00565780 ["CALL", null, ["callee:00c58950:8"]]
+ 005679b0 ["INT_ADD", "register:40f0:8", ["const:5679b0:8", "const:4:8"]]
+ 005679b0 ["CALL", null, ["callee:00c58950:8"]]
- 00565780 bytes 28be1b94
+ 005679b0 bytes e8c31b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73c0854787bb31072806ad6b139150b8"></a>

### [`0056582c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md) → [`00567a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567a5c.md) _INIT_27

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00561354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561354.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00563584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563584.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 52.00% / 新版 52.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 10件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00567a84",
      "incomplete_value": false,
      "site": "00567a84",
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
                "const:caa000:8"
              ],
              [
                "leaf",
                "const:d20:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565854",
      "incomplete_value": false,
      "site": "00565854",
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
                "const:ca6000:8"
              ],
              [
                "leaf",
                "const:fe0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00567aa4",
      "incomplete_value": false,
      "site": "00567aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565874",
      "incomplete_value": false,
      "site": "00565874",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00567aac",
      "incomplete_value": false,
      "site": "00567aac",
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
                "const:caa000:8"
              ],
              [
                "leaf",
                "const:d50:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056587c",
      "incomplete_value": false,
      "site": "0056587c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:10:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00567a74",
      "PARAM",
      [
        "storage",
        "00ca6fe0",
        null,
        null
      ]
    ],
    [
      "00567a7c",
      "PARAM",
      [
        "storage",
        "00561354",
        null,
        null
      ]
    ],
    [
      "00567a80",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00567a74",
      "PARAM",
      [
        "storage",
        "00caad20",
        null,
        null
      ]
    ],
    [
      "00567a7c",
      "PARAM",
      [
        "storage",
        "00563584",
        null,
        null
      ]
    ],
    [
      "00567a80",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-00565858) · [`00565888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-00565888) · [`005658b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-005658b4)
- 新版 [`00567a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567a5c.md#insn-00567a88) · [`00567ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567a5c.md#insn-00567ab8)

~~~diff
- 00565858 ["INT_ADD", "register:40f0:8", ["const:565858:8", "const:4:8"]]
- 00565858 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00567a88 ["INT_ADD", "register:40f0:8", ["const:567a88:8", "const:4:8"]]
+ 00567a88 ["CALL", null, ["callee:00c5ca80:8"]]
- 00565858 bytes 42ce1b94
+ 00567a88 bytes fed31b94
- 00565888 ["INT_ADD", "register:40f0:8", ["const:565888:8", "const:4:8"]]
- 00565888 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00567ab8 ["INT_ADD", "register:40f0:8", ["const:567ab8:8", "const:4:8"]]
+ 00567ab8 ["CALL", null, ["callee:00c5ca80:8"]]
- 00565888 bytes 36ce1b94
+ 00567ab8 bytes f2d31b94
- 005658b4 ["INT_ADD", "register:40f0:8", ["const:5658b4:8", "const:4:8"]]
- 005658b4 ["CALL", null, ["callee:00c5ca80:8"]]
- 005658b4 bytes 2bce1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c3ce16198d1f77a794c6fdba7a1eb9e"></a>

### [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) → [`00567ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md) FUN_00567ff8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 5件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056962c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md) [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) · 呼出先 9件 [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md)
- 新版 呼出元 5件 [`0056af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056af1c.md) [`0056b85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b85c.md) [`0056ba80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056ba80.md) [`0056c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md) [`0056ceb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056ceb4.md) · 呼出先 9件 [`0056f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f000.md) [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md) [`0056f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f60c.md) [`0056fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056fd74.md) [`0056ff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056ff1c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 99.05% / 新版 99.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005681dc",
      "incomplete_value": true,
      "site": "005681dc",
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
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565fac",
      "incomplete_value": true,
      "site": "00565fac",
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
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005681cc",
      "DATA",
      [
        "storage",
        "002c223c",
        null,
        null
      ]
    ],
    [
      "005681e4",
      "DATA",
      [
        "storage",
        "002c3170",
        null,
        "string"
      ]
    ],
    [
      "00568bf4",
      "DATA",
      [
        "storage",
        "002d15a8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005681cc",
      "DATA",
      [
        "storage",
        "002c2eec",
        null,
        null
      ]
    ],
    [
      "005681e4",
      "DATA",
      [
        "storage",
        "002c3e20",
        null,
        "string"
      ]
    ],
    [
      "00568bf4",
      "DATA",
      [
        "storage",
        "002d2268",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565e14) · [`00565f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565f24) · [`00565f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565f84)
- 新版 [`00568044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md#insn-00568044) · [`00568154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md#insn-00568154) · [`005681b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ff8.md#insn-005681b4)

~~~diff
- 00565e14 ["INT_ADD", "register:40f0:8", ["const:565e14:8", "const:4:8"]]
- 00565e14 ["CALL", null, ["callee:0056f000:8"]]
+ 00568044 ["INT_ADD", "register:40f0:8", ["const:568044:8", "const:4:8"]]
+ 00568044 ["CALL", null, ["callee:0056f000:8"]]
- 00565e14 bytes ef1b0094
+ 00568044 bytes ef1b0094
- 00565f24 ["INT_ADD", "register:40f0:8", ["const:565f24:8", "const:4:8"]]
- 00565f24 ["CALL", null, ["callee:0056f60c:8"]]
+ 00568154 ["INT_ADD", "register:40f0:8", ["const:568154:8", "const:4:8"]]
+ 00568154 ["CALL", null, ["callee:0056f60c:8"]]
- 00565f24 bytes 2e1d0094
+ 00568154 bytes 2e1d0094
- 00565f84 ["COPY", "tmp:0:8", ["const:240:8"]]
- 00565f84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00565f84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00565f84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005681b4 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 005681b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005681b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005681b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00565f84 bytes 29010991
+ 005681b4 bytes 29c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bb8af263cada20cde5b688ea103670b"></a>

### [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) → [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) FUN_005691a0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) · 呼出先 28件 [`00565c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565c8c.md) [`00568c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md) [`0056a2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md) [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md)
- 新版 呼出元 1件 [`0056c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c714.md) · 呼出先 28件 [`00567ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567ebc.md) [`0056aec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056a/0056aec8.md) [`0056c514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c514.md) [`0056c5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md) [`0056f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f3ec.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.73% / 新版 99.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0056a058",
      "incomplete_value": true,
      "site": "0056a068",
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
                "const:440:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00567e28",
      "incomplete_value": true,
      "site": "00567e38",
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
                "const:790:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 113,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0056960c",
      "value": [
        "leaf",
        "ram:571c50:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005673dc",
      "value": [
        "leaf",
        "ram:56fa20:8"
      ]
    },
    "ordinal": 39,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00569be0",
      "value": [
        "leaf",
        "ram:571d14:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005679b0",
      "value": [
        "leaf",
        "ram:56fae4:8"
      ]
    },
    "ordinal": 75,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005692c4",
      "READ",
      [
        "storage",
        "00ca5124",
        null,
        "string"
      ]
    ],
    [
      "005692cc",
      "READ",
      [
        "storage",
        "00ca5128",
        null,
        "string"
      ]
    ],
    [
      "00569470",
      "READ",
      [
        "storage",
        "00ca5124",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005692c4",
      "READ",
      [
        "storage",
        "00ca8e44",
        null,
        "string"
      ]
    ],
    [
      "005692cc",
      "READ",
      [
        "storage",
        "00ca8e48",
        null,
        "string"
      ]
    ],
    [
      "00569470",
      "READ",
      [
        "storage",
        "00ca8e44",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005673dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-005673dc) · [`005679b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-005679b0) · [`005680d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-005680d4)
- 新版 [`0056960c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md#insn-0056960c) · [`00569be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md#insn-00569be0) · [`0056a304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md#insn-0056a304)

~~~diff
- 005673dc ["INT_ADD", "register:40f0:8", ["const:5673dc:8", "const:4:8"]]
- 005673dc ["CALL", null, ["ram:56fa20:8"]]
+ 0056960c ["INT_ADD", "register:40f0:8", ["const:56960c:8", "const:4:8"]]
+ 0056960c ["CALL", null, ["ram:571c50:8"]]
- 005673dc bytes 91210094
+ 0056960c bytes 91210094
- 005679b0 ["INT_ADD", "register:40f0:8", ["const:5679b0:8", "const:4:8"]]
- 005679b0 ["CALL", null, ["ram:56fae4:8"]]
+ 00569be0 ["INT_ADD", "register:40f0:8", ["const:569be0:8", "const:4:8"]]
+ 00569be0 ["CALL", null, ["ram:571d14:8"]]
- 005679b0 bytes 4d200094
+ 00569be0 bytes 4d200094
- 005680d4 ["INT_ADD", "register:40f0:8", ["const:5680d4:8", "const:4:8"]]
- 005680d4 ["CALL", null, ["callee:00c5ec90:8"]]
+ 0056a304 ["INT_ADD", "register:40f0:8", ["const:56a304:8", "const:4:8"]]
+ 0056a304 ["CALL", null, ["callee:00c5ec90:8"]]
- 005680d4 bytes a7cc1b94
+ 0056a304 bytes 63d21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb51babdf7571e83aa3e7037746e374a"></a>

### [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) → [`0056d108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md) FUN_0056d108

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b29c.md) · 呼出先 11件 [`0056b2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md) [`0056b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md) [`0056b664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md) [`005711a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711a8.md) [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md)
- 新版 呼出元 1件 [`0043d4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d4cc.md) · 呼出先 11件 [`0056d50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d50c.md) [`0056d57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d57c.md) [`0056d894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d894.md) [`005733d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733d8.md) [`005733e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 82.63% / 新版 82.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 3件, `call_argument_candidate` 12件, `call_target` 4件, `store_condition` 5件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `store_destination` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056d250",
      "incomplete_value": false,
      "site": "0056d25c",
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
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b020",
      "incomplete_value": false,
      "site": "0056b02c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056d2cc",
      "incomplete_value": false,
      "site": "0056d2cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:db8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b09c",
      "incomplete_value": false,
      "site": "0056b09c",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056d380",
      "incomplete_value": false,
      "site": "0056d380",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:db8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b150",
      "incomplete_value": false,
      "site": "0056b150",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056d138",
      "READ",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d150",
      "PARAM",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d174",
      "READ",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0056d138",
      "READ",
      [
        "storage",
        "00caadc8",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d150",
      "PARAM",
      [
        "storage",
        "00caadc8",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d174",
      "READ",
      [
        "storage",
        "00caadc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056af3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056af3c) · [`0056af54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056af54) · [`0056af7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056af7c)
- 新版 [`0056d16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md#insn-0056d16c) · [`0056d184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md#insn-0056d184) · [`0056d1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md#insn-0056d1ac)

~~~diff
- 0056af3c ["INT_ADD", "register:40f0:8", ["const:56af3c:8", "const:4:8"]]
- 0056af3c ["CALL", null, ["callee:00c5ed00:8"]]
+ 0056d16c ["INT_ADD", "register:40f0:8", ["const:56d16c:8", "const:4:8"]]
+ 0056d16c ["CALL", null, ["callee:00c5ed00:8"]]
- 0056af3c bytes 29c11b94
+ 0056d16c bytes e5c61b94
- 0056af54 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056af54 ["INT_ADD", "register:40f0:8", ["const:56af54:8", "const:4:8"]]
- 0056af54 ["CALLIND", null, ["register:0:8"]]
+ 0056d184 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d184 ["INT_ADD", "register:40f0:8", ["const:56d184:8", "const:4:8"]]
+ 0056d184 ["CALLIND", null, ["register:0:8"]]
- 0056af54 bytes 00013fd6
+ 0056d184 bytes 00013fd6
- 0056af7c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056af7c ["INT_ADD", "register:40f0:8", ["const:56af7c:8", "const:4:8"]]
- 0056af7c ["CALLIND", null, ["register:0:8"]]
+ 0056d1ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d1ac ["INT_ADD", "register:40f0:8", ["const:56d1ac:8", "const:4:8"]]
+ 0056d1ac ["CALLIND", null, ["register:0:8"]]
- 0056af7c bytes 00013fd6
+ 0056d1ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-040a11b527e4641b3c971f1e48d00b76"></a>

### [`0056b5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md) → [`0056d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d7dc.md) FUN_0056d7dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c150.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0047e380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e380.md) · 呼出先 0件 

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 86.05% / 新版 86.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0056d7f8",
      "incomplete_value": true,
      "site": "0056d7fc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "0056b5c8",
      "incomplete_value": true,
      "site": "0056b5cc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056d7f4",
      "READ",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d7f4",
      "READ",
      [
        "storage",
        "00ca7060",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d840",
      "READ",
      [
        "storage",
        "00ca7070",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0056d7f4",
      "READ",
      [
        "storage",
        "00caad98",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d7f4",
      "READ",
      [
        "storage",
        "00caada0",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d840",
      "READ",
      [
        "storage",
        "00caadb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056b5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5bc) · [`0056b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5c0) · [`0056b5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5f4)
- 新版 [`0056d7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d7dc.md#insn-0056d7ec) · [`0056d7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d7dc.md#insn-0056d7f0) · [`0056d824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d7dc.md#insn-0056d824)

~~~diff
- 0056b5bc ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0056d7ec ["COPY", "register:4040:8", ["const:caa000:8"]]
- 0056b5bc bytes e8390090
+ 0056d7ec bytes e83900b0
- 0056b5c0 ["COPY", "tmp:0:8", ["const:58:8"]]
- 0056b5c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056b5c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056b5c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056d7f0 ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 0056d7f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056d7f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056d7f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056b5c0 bytes 08610191
+ 0056d7f0 bytes 08613691
- 0056b5f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b5f4 ["INT_ADD", "register:40f0:8", ["const:56b5f4:8", "const:4:8"]]
- 0056b5f4 ["CALLIND", null, ["register:0:8"]]
+ 0056d824 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056d824 ["INT_ADD", "register:40f0:8", ["const:56d824:8", "const:4:8"]]
+ 0056d824 ["CALLIND", null, ["register:0:8"]]
- 0056b5f4 bytes 00013fd6
+ 0056d824 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3d47ea5384dd613f735777e3b0f7598"></a>

### [`0056b664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md) → [`0056d894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d894.md) FUN_0056d894

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 3件 [`0056b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b984.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3f0.md)
- 新版 呼出元 1件 [`0056d108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d108.md) · 呼出先 3件 [`0056dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dbb4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ed10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed10.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.78% / 新版 82.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 10件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056d8d0",
      "incomplete_value": false,
      "site": "0056d8d4",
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
    "old": {
      "definition_site": "0056b6a0",
      "incomplete_value": false,
      "site": "0056b6a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:a20:8"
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
      "definition_site": "0056d94c",
      "incomplete_value": true,
      "site": "0056d954",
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
                "const:2d2000:8"
              ],
              [
                "leaf",
                "const:20c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b71c",
      "incomplete_value": true,
      "site": "0056b724",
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
                "const:2d1000:8"
              ],
              [
                "leaf",
                "const:54c:8"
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
      "definition_site": "0056d958",
      "incomplete_value": true,
      "site": "0056d970",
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
              "INT_ADD",
              [
                "leaf",
                "const:c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b728",
      "incomplete_value": true,
      "site": "0056b740",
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
              "INT_ADD",
              [
                "leaf",
                "const:c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056d8d4",
      "DATA",
      [
        "storage",
        "00c6ca20",
        null,
        "undefined *"
      ]
    ],
    [
      "0056d900",
      "READ",
      [
        "storage",
        "00ca7098",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d94c",
      "READ",
      [
        "storage",
        "002d154c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0056d8d4",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ],
    [
      "0056d900",
      "READ",
      [
        "storage",
        "00caadd8",
        null,
        "undefined8"
      ]
    ],
    [
      "0056d94c",
      "READ",
      [
        "storage",
        "002d220c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056b7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b7ec) · [`0056b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b83c) · [`0056b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b918)
- 新版 [`0056da1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d894.md#insn-0056da1c) · [`0056da6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d894.md#insn-0056da6c) · [`0056db48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d894.md#insn-0056db48)

~~~diff
- 0056b7ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b7ec ["INT_ADD", "register:40f0:8", ["const:56b7ec:8", "const:4:8"]]
- 0056b7ec ["CALLIND", null, ["register:0:8"]]
+ 0056da1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056da1c ["INT_ADD", "register:40f0:8", ["const:56da1c:8", "const:4:8"]]
+ 0056da1c ["CALLIND", null, ["register:0:8"]]
- 0056b7ec bytes 00013fd6
+ 0056da1c bytes 00013fd6
- 0056b83c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b83c ["INT_ADD", "register:40f0:8", ["const:56b83c:8", "const:4:8"]]
- 0056b83c ["CALLIND", null, ["register:0:8"]]
+ 0056da6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056da6c ["INT_ADD", "register:40f0:8", ["const:56da6c:8", "const:4:8"]]
+ 0056da6c ["CALLIND", null, ["register:0:8"]]
- 0056b83c bytes 00013fd6
+ 0056da6c bytes 00013fd6
- 0056b918 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b918 ["INT_ADD", "register:40f0:8", ["const:56b918:8", "const:4:8"]]
- 0056b918 ["CALLIND", null, ["register:0:8"]]
+ 0056db48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056db48 ["INT_ADD", "register:40f0:8", ["const:56db48:8", "const:4:8"]]
+ 0056db48 ["CALLIND", null, ["register:0:8"]]
- 0056b918 bytes 00013fd6
+ 0056db48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b73a065bf3f8be9bc1b11743641d5ae"></a>

### [`0056bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md) → [`0056dd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dd3c.md) FUN_0056dd3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005711a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711a8.md) · 呼出先 8件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 1件 [`005733d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733d8.md) · 呼出先 8件 [`00567b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00567/00567b24.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 96.70% / 新版 96.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056dd54",
      "incomplete_value": false,
      "site": "0056dd58",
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
    "old": {
      "definition_site": "0056bb24",
      "incomplete_value": false,
      "site": "0056bb28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:a20:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056dda8",
      "incomplete_value": false,
      "site": "0056dda8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056bb78",
      "incomplete_value": false,
      "site": "0056bb78",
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
            "const:a0:8"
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
      "0056dd58",
      "DATA",
      [
        "storage",
        "00c6ca20",
        null,
        "undefined *"
      ]
    ],
    [
      "0056dda0",
      "READ",
      [
        "storage",
        "00ca70a0",
        null,
        "undefined4"
      ]
    ],
    [
      "0056dda8",
      "WRITE",
      [
        "storage",
        "00ca70a0",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0056dd58",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ],
    [
      "0056dda0",
      "READ",
      [
        "storage",
        "00caade0",
        null,
        "undefined4"
      ]
    ],
    [
      "0056dda8",
      "WRITE",
      [
        "storage",
        "00caade0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056bb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb78) · [`0056bb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb20) · [`0056bb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb24)
- 新版 [`0056dda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dd3c.md#insn-0056dda8) · [`0056dd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dd3c.md#insn-0056dd50) · [`0056dd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056dd3c.md#insn-0056dd54)

~~~diff
- 0056bb78 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a0:8"]]
- 0056bb78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 0056dda8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:de0:8"]]
+ 0056dda8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0056bb78 bytes 09a100b9
+ 0056dda8 bytes 09e10db9
- 0056bb20 ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 0056dd50 ["COPY", "register:4048:8", ["const:c70000:8"]]
- 0056bb20 bytes 093800b0
+ 0056dd50 bytes 093800f0
- 0056bb24 ["COPY", "tmp:0:8", ["const:a20:8"]]
- 0056bb24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0056bb24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0056bb24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0056dd54 ["COPY", "tmp:0:8", ["const:340:8"]]
+ 0056dd54 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0056dd54 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0056dd54 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0056bb24 bytes 29812891
+ 0056dd54 bytes 29010d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d24fc7f91740e1785d640827e0ad0c1"></a>

### [`0056c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md) → [`0056ea9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea9c.md) FUN_0056ea9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0056caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056caac.md) [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) · 呼出先 8件 [`0056c064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md) [`00c54b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b10.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0056ecdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ecdc.md) [`0056ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ece0.md) · 呼出先 8件 [`0056e294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e294.md) [`00c58440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58440.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.08% / 新版 92.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056ec0c",
      "incomplete_value": false,
      "site": "0056ec0c",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056c9dc",
      "incomplete_value": false,
      "site": "0056c9dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:bd0:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0056ead8",
      "incomplete_value": true,
      "site": "0056eadc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "0056c8a8",
      "incomplete_value": true,
      "site": "0056c8ac",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056eb40",
      "incomplete_value": false,
      "site": "0056eb4c",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056c910",
      "incomplete_value": false,
      "site": "0056c91c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:ba8:8"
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
      "0056ead4",
      "READ",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "0056ead4",
      "READ",
      [
        "storage",
        "00ca7060",
        null,
        "undefined8"
      ]
    ],
    [
      "0056eb40",
      "PARAM",
      [
        "storage",
        "00c6cba8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0056ead4",
      "READ",
      [
        "storage",
        "00caad98",
        null,
        "undefined8"
      ]
    ],
    [
      "0056ead4",
      "READ",
      [
        "storage",
        "00caada0",
        null,
        "undefined8"
      ]
    ],
    [
      "0056eb40",
      "PARAM",
      [
        "storage",
        "00c704c8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056c91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c91c) · [`0056c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c89c) · [`0056c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c8a0)
- 新版 [`0056eb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea9c.md#insn-0056eb4c) · [`0056eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea9c.md#insn-0056eacc) · [`0056ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056ea9c.md#insn-0056ead0)

~~~diff
- 0056c91c ["INT_ADD", "register:40f0:8", ["const:56c91c:8", "const:4:8"]]
- 0056c91c ["CALL", null, ["callee:00c5d260:8"]]
+ 0056eb4c ["INT_ADD", "register:40f0:8", ["const:56eb4c:8", "const:4:8"]]
+ 0056eb4c ["CALL", null, ["callee:00c5d260:8"]]
- 0056c91c bytes 09b41b94
+ 0056eb4c bytes c5b91b94
- 0056c89c ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0056eacc ["COPY", "register:4040:8", ["const:caa000:8"]]
- 0056c89c bytes c83900f0
+ 0056eacc bytes e8390090
- 0056c8a0 ["COPY", "tmp:0:8", ["const:58:8"]]
- 0056c8a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056c8a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056c8a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056ead0 ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 0056ead0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056ead0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056ead0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056c8a0 bytes 08610191
+ 0056ead0 bytes 08613691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-407611330ca7a91042b008d8151a9758"></a>

### [`0056d2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d2e8.md) → [`0056f518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f518.md) FUN_0056f518

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 0件 
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 77.05% / 新版 77.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "0056f534",
      "incomplete_value": true,
      "site": "0056f538",
      "value": [
        "INT_SEXT",
        "8",
        [
          [
            "LOAD",
            "1",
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
      "definition_site": "0056d304",
      "incomplete_value": true,
      "site": "0056d308",
      "value": [
        "INT_SEXT",
        "8",
        [
          [
            "LOAD",
            "1",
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
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056f534",
      "DATA",
      [
        "storage",
        "002c3170",
        null,
        "string"
      ]
    ],
    [
      "0056f564",
      "DATA",
      [
        "storage",
        "002c3170",
        null,
        "string"
      ]
    ],
    [
      "0056f588",
      "DATA",
      [
        "storage",
        "002c3170",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0056f534",
      "DATA",
      [
        "storage",
        "002c3e20",
        null,
        "string"
      ]
    ],
    [
      "0056f564",
      "DATA",
      [
        "storage",
        "002c3e20",
        null,
        "string"
      ]
    ],
    [
      "0056f588",
      "DATA",
      [
        "storage",
        "002c3e20",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056d300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d2e8.md#insn-0056d300) · [`0056d32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d2e8.md#insn-0056d32c) · [`0056d350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d2e8.md#insn-0056d350)
- 新版 [`0056f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f518.md#insn-0056f530) · [`0056f55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f518.md#insn-0056f55c) · [`0056f580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f518.md#insn-0056f580)

~~~diff
- 0056d300 ["COPY", "tmp:0:8", ["const:170:8"]]
- 0056d300 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056d300 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056d300 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056f530 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 0056f530 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056f530 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056f530 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056d300 bytes 08c10591
+ 0056f530 bytes 08813891
- 0056d32c ["COPY", "tmp:0:8", ["const:170:8"]]
- 0056d32c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0056d32c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0056d32c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0056f55c ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 0056f55c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0056f55c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0056f55c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0056d32c bytes 29c10591
+ 0056f55c bytes 29813891
- 0056d350 ["COPY", "tmp:0:8", ["const:170:8"]]
- 0056d350 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0056d350 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0056d350 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0056f580 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 0056f580 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0056f580 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0056f580 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0056d350 bytes 29c10591
+ 0056f580 bytes 29813891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b96510001fdc7b656bde3c6c940d8cb1"></a>

### [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) → [`0056f9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md) FUN_0056f9d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) · 呼出先 5件 [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)
- 新版 呼出元 2件 [`0056b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056b/0056b8d4.md) [`0056f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f880.md) · 呼出先 5件 [`0056c5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056c/0056c5b0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eca0.md) [`00c5ecc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecc0.md) [`00c5ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecd0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.13% / 新版 99.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0056fc1c",
      "incomplete_value": true,
      "site": "0056fc20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056d9ec",
      "incomplete_value": true,
      "site": "0056d9f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a8:8"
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
      "0056fc1c",
      "READ",
      [
        "storage",
        "002c40a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0056fc1c",
      "READ",
      [
        "storage",
        "002c4d50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d830) · [`0056d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d850) · [`0056d888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d888)
- 新版 [`0056fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md#insn-0056fa60) · [`0056fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md#insn-0056fa80) · [`0056fab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056f/0056f9d8.md#insn-0056fab8)

~~~diff
- 0056d830 ["INT_ADD", "register:40f0:8", ["const:56d830:8", "const:4:8"]]
- 0056d830 ["CALL", null, ["callee:00c5eca0:8"]]
+ 0056fa60 ["INT_ADD", "register:40f0:8", ["const:56fa60:8", "const:4:8"]]
+ 0056fa60 ["CALL", null, ["callee:00c5eca0:8"]]
- 0056d830 bytes d4b61b94
+ 0056fa60 bytes 90bc1b94
- 0056d850 ["INT_ADD", "register:40f0:8", ["const:56d850:8", "const:4:8"]]
- 0056d850 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056fa80 ["INT_ADD", "register:40f0:8", ["const:56fa80:8", "const:4:8"]]
+ 0056fa80 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d850 bytes d4b61b94
+ 0056fa80 bytes 90bc1b94
- 0056d888 ["INT_ADD", "register:40f0:8", ["const:56d888:8", "const:4:8"]]
- 0056d888 ["CALL", null, ["callee:00c5ecc0:8"]]
+ 0056fab8 ["INT_ADD", "register:40f0:8", ["const:56fab8:8", "const:4:8"]]
+ 0056fab8 ["CALL", null, ["callee:00c5ecc0:8"]]
- 0056d888 bytes c6b61b94
+ 0056fab8 bytes 82bc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0f047a848e3c05737fc1d8abc97df79"></a>

### [`00570110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md) → [`00572340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572340.md) FUN_00572340

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 3件 [`00c59710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59710.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b450.md)
- 新版 呼出元 1件 [`005691a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00569/005691a0.md) · 呼出先 3件 [`00c5d030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d030.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c5ed70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ed70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572620",
      "incomplete_value": true,
      "site": "00572624",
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
                "const:d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005703f0",
      "incomplete_value": true,
      "site": "005703f4",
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
                "const:420:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572628",
      "incomplete_value": true,
      "site": "0057262c",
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
                "const:eb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005703f8",
      "incomplete_value": true,
      "site": "005703fc",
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
                "const:200:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057286c",
      "incomplete_value": true,
      "site": "00572870",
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
                "const:d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057063c",
      "incomplete_value": true,
      "site": "00570640",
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
                "const:420:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 67,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00572520",
      "READ",
      [
        "storage",
        "002c4480",
        null,
        "undefined8"
      ]
    ],
    [
      "00572620",
      "READ",
      [
        "storage",
        "002c2420",
        null,
        null
      ]
    ],
    [
      "00572628",
      "READ",
      [
        "storage",
        "002c3200",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00572520",
      "READ",
      [
        "storage",
        "002c5128",
        null,
        "undefined8"
      ]
    ],
    [
      "00572620",
      "READ",
      [
        "storage",
        "002c30d0",
        null,
        null
      ]
    ],
    [
      "00572628",
      "READ",
      [
        "storage",
        "002c3eb0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00570194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-00570194) · [`005701b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-005701b0) · [`00570260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-00570260)
- 新版 [`005723c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572340.md#insn-005723c4) · [`005723e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572340.md#insn-005723e0) · [`00572490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00572/00572340.md#insn-00572490)

~~~diff
- 00570194 ["INT_ADD", "register:40f0:8", ["const:570194:8", "const:4:8"]]
- 00570194 ["CALL", null, ["callee:00c5ec70:8"]]
+ 005723c4 ["INT_ADD", "register:40f0:8", ["const:5723c4:8", "const:4:8"]]
+ 005723c4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00570194 bytes 6fac1b94
+ 005723c4 bytes 2bb21b94
- 005701b0 ["INT_ADD", "register:40f0:8", ["const:5701b0:8", "const:4:8"]]
- 005701b0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 005723e0 ["INT_ADD", "register:40f0:8", ["const:5723e0:8", "const:4:8"]]
+ 005723e0 ["CALL", null, ["callee:00c5ec70:8"]]
- 005701b0 bytes 68ac1b94
+ 005723e0 bytes 24b21b94
- 00570260 ["INT_ADD", "register:40f0:8", ["const:570260:8", "const:4:8"]]
- 00570260 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00572490 ["INT_ADD", "register:40f0:8", ["const:572490:8", "const:4:8"]]
+ 00572490 ["CALL", null, ["callee:00c5ec70:8"]]
- 00570260 bytes 3cac1b94
+ 00572490 bytes f8b11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80d97775b83088d17ff9e84a4ba8e805"></a>

### [`00571168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571168.md) → [`00573398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573398.md) FUN_00573398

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
      "definition_site": "0057339c",
      "incomplete_value": false,
      "site": "005733a0",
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
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057116c",
      "incomplete_value": false,
      "site": "00571170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:b68:8"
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
      "005733a0",
      "DATA",
      [
        "storage",
        "00c6cb68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005733a0",
      "DATA",
      [
        "storage",
        "00c70488",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571168.md#insn-00571168) · [`0057116c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571168.md#insn-0057116c)
- 新版 [`00573398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573398.md#insn-00573398) · [`0057339c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573398.md#insn-0057339c)

~~~diff
- 00571168 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00573398 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00571168 bytes c83700f0
+ 00573398 bytes e83700b0
- 0057116c ["COPY", "tmp:0:8", ["const:b68:8"]]
- 0057116c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057116c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057116c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057339c ["COPY", "tmp:0:8", ["const:488:8"]]
+ 0057339c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057339c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057339c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057116c bytes 08a12d91
+ 0057339c bytes 08211291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0b95c353afeb8d8c509df4e9ceb875c"></a>

### [`00571178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md) → [`005733a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733a8.md) FUN_005733a8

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
      "definition_site": "005733b8",
      "incomplete_value": false,
      "site": "005733c0",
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
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571188",
      "incomplete_value": false,
      "site": "00571190",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:b68:8"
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
      "005733c0",
      "DATA",
      [
        "storage",
        "00c6cb68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005733c0",
      "DATA",
      [
        "storage",
        "00c70488",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md#insn-00571184) · [`00571188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md#insn-00571188) · [`00571194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md#insn-00571194)
- 新版 [`005733b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733a8.md#insn-005733b4) · [`005733b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733a8.md#insn-005733b8) · [`005733c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733a8.md#insn-005733c4)

~~~diff
- 00571184 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005733b4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00571184 bytes c83700f0
+ 005733b4 bytes e83700b0
- 00571188 ["COPY", "tmp:0:8", ["const:b68:8"]]
- 00571188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00571188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00571188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005733b8 ["COPY", "tmp:0:8", ["const:488:8"]]
+ 005733b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005733b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005733b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00571188 bytes 08a12d91
+ 005733b8 bytes 08211291
- 00571194 ["INT_ADD", "register:40f0:8", ["const:571194:8", "const:4:8"]]
- 00571194 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005733c4 ["INT_ADD", "register:40f0:8", ["const:5733c4:8", "const:4:8"]]
+ 005733c4 ["CALL", null, ["callee:00c5caf0:8"]]
- 00571194 bytes 0fa01b94
+ 005733c4 bytes cba51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83bdfaa13403017e2074a8a48eef449a"></a>

### [`00571310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md) → [`00573540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573540.md) FUN_00573540

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`005733e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005733e4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0057354c",
      "incomplete_value": true,
      "site": "00573550",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057131c",
      "incomplete_value": true,
      "site": "00571320",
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
      "0057354c",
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
      "0057354c",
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

- 旧版 [`00571320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-00571320) · [`00571318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-00571318) · [`0057131c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-0057131c)
- 新版 [`00573550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573540.md#insn-00573550) · [`00573548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573540.md#insn-00573548) · [`0057354c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573540.md#insn-0057354c)

~~~diff
- 00571320 ["INT_ADD", "register:40f0:8", ["const:571320:8", "const:4:8"]]
- 00571320 ["CALL", null, ["callee:0043dd18:8"]]
+ 00573550 ["INT_ADD", "register:40f0:8", ["const:573550:8", "const:4:8"]]
+ 00573550 ["CALL", null, ["callee:0043dd18:8"]]
- 00571320 bytes f229fb97
+ 00573550 bytes f229fb97
- 00571318 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00573548 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00571318 bytes 20eaffd0
+ 00573548 bytes 20eaffb0
- 0057131c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0057131c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0057131c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0057131c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0057354c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0057354c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0057354c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0057354c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0057131c bytes 001c3f91
+ 0057354c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9324d9f5978a67eb15ba83bf5afb967"></a>

### [`00571324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md) → [`00573554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573554.md) FUN_00573554

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "0057356c",
      "incomplete_value": false,
      "site": "00573570",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057133c",
      "incomplete_value": false,
      "site": "00571340",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:bd0:8"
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
      "00573570",
      "DATA",
      [
        "storage",
        "00c6cbd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00573570",
      "DATA",
      [
        "storage",
        "00c704f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-00571338) · [`0057133c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-0057133c) · [`00571350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-00571350)
- 新版 [`00573568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573554.md#insn-00573568) · [`0057356c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573554.md#insn-0057356c) · [`00573580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573554.md#insn-00573580)

~~~diff
- 00571338 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00573568 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00571338 bytes c83700f0
+ 00573568 bytes e83700b0
- 0057133c ["COPY", "tmp:0:8", ["const:bd0:8"]]
- 0057133c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057133c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057133c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057356c ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 0057356c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057356c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057356c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057133c bytes 08412f91
+ 0057356c bytes 08c11391
- 00571350 ["INT_ADD", "register:40f0:8", ["const:571350:8", "const:4:8"]]
- 00571350 ["CALL", null, ["callee:00c58950:8"]]
+ 00573580 ["INT_ADD", "register:40f0:8", ["const:573580:8", "const:4:8"]]
+ 00573580 ["CALL", null, ["callee:00c58950:8"]]
- 00571350 bytes 348f1b94
+ 00573580 bytes f4941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb6a52a177a15ec30add3dd660398cc6"></a>

### [`00571380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md) → [`005735b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005735b0.md) FUN_005735b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005735c8",
      "incomplete_value": false,
      "site": "005735cc",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571398",
      "incomplete_value": false,
      "site": "0057139c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:bd0:8"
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
      "005735cc",
      "DATA",
      [
        "storage",
        "00c6cbd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005735cc",
      "DATA",
      [
        "storage",
        "00c704f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-00571394) · [`00571398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-00571398) · [`005713ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-005713ac)
- 新版 [`005735c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005735b0.md#insn-005735c4) · [`005735c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005735b0.md#insn-005735c8) · [`005735dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005735b0.md#insn-005735dc)

~~~diff
- 00571394 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005735c4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00571394 bytes c83700f0
+ 005735c4 bytes e83700b0
- 00571398 ["COPY", "tmp:0:8", ["const:bd0:8"]]
- 00571398 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00571398 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00571398 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005735c8 ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 005735c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005735c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005735c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00571398 bytes 08412f91
+ 005735c8 bytes 08c11391
- 005713ac ["INT_ADD", "register:40f0:8", ["const:5713ac:8", "const:4:8"]]
- 005713ac ["CALL", null, ["callee:00c58950:8"]]
+ 005735dc ["INT_ADD", "register:40f0:8", ["const:5735dc:8", "const:4:8"]]
+ 005735dc ["CALL", null, ["callee:00c58950:8"]]
- 005713ac bytes 1d8f1b94
+ 005735dc bytes dd941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dcc3ac68e8182a1e3d57da254b09d55"></a>

### [`00571464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md) → [`00573694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573694.md) FUN_00573694

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "005736ac",
      "incomplete_value": false,
      "site": "005736b0",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057147c",
      "incomplete_value": false,
      "site": "00571480",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "005736b0",
      "DATA",
      [
        "storage",
        "00c6cc20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005736b0",
      "DATA",
      [
        "storage",
        "00c70540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-00571478) · [`0057147c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-0057147c) · [`00571490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-00571490)
- 新版 [`005736a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573694.md#insn-005736a8) · [`005736ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573694.md#insn-005736ac) · [`005736c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573694.md#insn-005736c0)

~~~diff
- 00571478 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005736a8 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00571478 bytes c83700f0
+ 005736a8 bytes e83700b0
- 0057147c ["COPY", "tmp:0:8", ["const:c20:8"]]
- 0057147c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057147c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057147c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005736ac ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005736ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005736ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005736ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057147c bytes 08813091
+ 005736ac bytes 08011591
- 00571490 ["INT_ADD", "register:40f0:8", ["const:571490:8", "const:4:8"]]
- 00571490 ["CALL", null, ["callee:00c58950:8"]]
+ 005736c0 ["INT_ADD", "register:40f0:8", ["const:5736c0:8", "const:4:8"]]
+ 005736c0 ["CALL", null, ["callee:00c58950:8"]]
- 00571490 bytes e48e1b94
+ 005736c0 bytes a4941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82030b8783286b1ca976a0656cf4924b"></a>

### [`005714c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md) → [`005736f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005736f0.md) FUN_005736f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00573708",
      "incomplete_value": false,
      "site": "0057370c",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005714d8",
      "incomplete_value": false,
      "site": "005714dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "0057370c",
      "DATA",
      [
        "storage",
        "00c6cc20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057370c",
      "DATA",
      [
        "storage",
        "00c70540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005714d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-005714d4) · [`005714d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-005714d8) · [`005714ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-005714ec)
- 新版 [`00573704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005736f0.md#insn-00573704) · [`00573708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005736f0.md#insn-00573708) · [`0057371c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005736f0.md#insn-0057371c)

~~~diff
- 005714d4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00573704 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005714d4 bytes c83700f0
+ 00573704 bytes e83700b0
- 005714d8 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 005714d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005714d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005714d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00573708 ["COPY", "tmp:0:8", ["const:540:8"]]
+ 00573708 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00573708 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00573708 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005714d8 bytes 08813091
+ 00573708 bytes 08011591
- 005714ec ["INT_ADD", "register:40f0:8", ["const:5714ec:8", "const:4:8"]]
- 005714ec ["CALL", null, ["callee:00c58950:8"]]
+ 0057371c ["INT_ADD", "register:40f0:8", ["const:57371c:8", "const:4:8"]]
+ 0057371c ["CALL", null, ["callee:00c58950:8"]]
- 005714ec bytes cd8e1b94
+ 0057371c bytes 8d941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4b7a5c2346c296210dfd4148ba7450f"></a>

### [`005715a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715a4.md) → [`005737d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737d4.md) FUN_005737d4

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
      "definition_site": "005737d8",
      "incomplete_value": false,
      "site": "005737dc",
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
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005715a8",
      "incomplete_value": false,
      "site": "005715ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c70:8"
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
      "005737dc",
      "DATA",
      [
        "storage",
        "00c6cc70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005737dc",
      "DATA",
      [
        "storage",
        "00c70590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005715a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715a4.md#insn-005715a4) · [`005715a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715a4.md#insn-005715a8)
- 新版 [`005737d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737d4.md#insn-005737d4) · [`005737d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737d4.md#insn-005737d8)

~~~diff
- 005715a4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005737d4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005715a4 bytes c83700f0
+ 005737d4 bytes e83700b0
- 005715a8 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 005715a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005715a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005715a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005737d8 ["COPY", "tmp:0:8", ["const:590:8"]]
+ 005737d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005737d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005737d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005715a8 bytes 08c13191
+ 005737d8 bytes 08411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34fd8b54dc0f24f129f4eb93bea48f88"></a>

### [`005715b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md) → [`005737e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737e4.md) FUN_005737e4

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
      "definition_site": "005737f4",
      "incomplete_value": false,
      "site": "005737fc",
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
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005715c4",
      "incomplete_value": false,
      "site": "005715cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c70:8"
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
      "005737fc",
      "DATA",
      [
        "storage",
        "00c6cc70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005737fc",
      "DATA",
      [
        "storage",
        "00c70590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005715c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md#insn-005715c0) · [`005715c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md#insn-005715c4) · [`005715d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md#insn-005715d0)
- 新版 [`005737f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737e4.md#insn-005737f0) · [`005737f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737e4.md#insn-005737f4) · [`00573800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/005737e4.md#insn-00573800)

~~~diff
- 005715c0 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005737f0 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005715c0 bytes c83700f0
+ 005737f0 bytes e83700b0
- 005715c4 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 005715c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005715c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005715c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005737f4 ["COPY", "tmp:0:8", ["const:590:8"]]
+ 005737f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005737f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005737f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005715c4 bytes 08c13191
+ 005737f4 bytes 08411691
- 005715d0 ["INT_ADD", "register:40f0:8", ["const:5715d0:8", "const:4:8"]]
- 005715d0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00573800 ["INT_ADD", "register:40f0:8", ["const:573800:8", "const:4:8"]]
+ 00573800 ["CALL", null, ["callee:00c5caf0:8"]]
- 005715d0 bytes 009f1b94
+ 00573800 bytes bca41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21710f8e8b4599186ea80038b0166471"></a>

### [`005715f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md) → [`00573824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573824.md) _INIT_28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`0056ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0056d070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056d/0056d070.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 56.52% / 新版 56.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00573850",
      "incomplete_value": false,
      "site": "00573850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571620",
      "incomplete_value": false,
      "site": "00571620",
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
            "const:58:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00573850",
      "incomplete_value": false,
      "site": "00573850",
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
                "const:caa000:8"
              ],
              [
                "leaf",
                "const:d98:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571620",
      "incomplete_value": false,
      "site": "00571620",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:58:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00573854",
      "incomplete_value": false,
      "site": "00573854",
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
                "const:caa000:8"
              ],
              [
                "leaf",
                "const:d98:8"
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
      "definition_site": "00571624",
      "incomplete_value": false,
      "site": "00571624",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:58:8"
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
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00573844",
      "PARAM",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "00573848",
      "PARAM",
      [
        "storage",
        "0056ae40",
        null,
        null
      ]
    ],
    [
      "0057384c",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00573844",
      "PARAM",
      [
        "storage",
        "00caad98",
        null,
        "undefined8"
      ]
    ],
    [
      "00573848",
      "PARAM",
      [
        "storage",
        "0056d070",
        null,
        null
      ]
    ],
    [
      "0057384c",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571628) · [`00571604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571604) · [`00571608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571608)
- 新版 [`00573858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573824.md#insn-00573858) · [`00573834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573824.md#insn-00573834) · [`00573838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573824.md#insn-00573838)

~~~diff
- 00571628 ["INT_ADD", "register:40f0:8", ["const:571628:8", "const:4:8"]]
- 00571628 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00573858 ["INT_ADD", "register:40f0:8", ["const:573858:8", "const:4:8"]]
+ 00573858 ["CALL", null, ["callee:00c5ca80:8"]]
- 00571628 bytes ce9e1b94
+ 00573858 bytes 8aa41b94
- 00571604 ["COPY", "register:4098:8", ["const:56ae40:8"]]
+ 00573834 ["COPY", "register:4098:8", ["const:56d070:8"]]
- 00571604 bytes f3c1fc10
+ 00573834 bytes f3c1fc10
- 00571608 ["COPY", "register:40a0:8", ["const:c64000:8"]]
+ 00573838 ["COPY", "register:40a0:8", ["const:c67000:8"]]
- 00571608 bytes 943700f0
+ 00573838 bytes b4370090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-089dd931233c74f8385ebabc5c387c9e"></a>

### [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) → [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) FUN_00573880

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 10件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00574bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md)
- 新版 呼出元 3件 [`00576100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576100.md) [`00576420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md) [`00576680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md) · 呼出先 10件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00576dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576dfc.md) [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00599c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.21% / 新版 94.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00573908",
      "incomplete_value": true,
      "site": "00573908",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f7c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005716d8",
      "incomplete_value": true,
      "site": "005716d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:290:8"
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
      "definition_site": "00573970",
      "incomplete_value": true,
      "site": "00573970",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571740",
      "incomplete_value": true,
      "site": "00571740",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:cc1:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00573a3c",
      "incomplete_value": true,
      "site": "00573a3c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:a9c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057180c",
      "incomplete_value": true,
      "site": "0057180c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:dda:8"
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
      "005738f8",
      "READ",
      [
        "storage",
        "002a3290",
        null,
        "string"
      ]
    ],
    [
      "00573958",
      "READ",
      [
        "storage",
        "002b2cc1",
        null,
        "string"
      ]
    ],
    [
      "00573a2c",
      "READ",
      [
        "storage",
        "002b1dda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005738f8",
      "READ",
      [
        "storage",
        "002a3f7c",
        null,
        "string"
      ]
    ],
    [
      "00573958",
      "READ",
      [
        "storage",
        "002b3a50",
        null,
        "string"
      ]
    ],
    [
      "00573a2c",
      "READ",
      [
        "storage",
        "002b2a9c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057168c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-0057168c) · [`00571698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-00571698) · [`005716ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-005716ac)
- 新版 [`005738bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md#insn-005738bc) · [`005738c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md#insn-005738c8) · [`005738dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md#insn-005738dc)

~~~diff
- 0057168c ["INT_ADD", "register:40f0:8", ["const:57168c:8", "const:4:8"]]
- 0057168c ["CALL", null, ["callee:00599ba8:8"]]
+ 005738bc ["INT_ADD", "register:40f0:8", ["const:5738bc:8", "const:4:8"]]
+ 005738bc ["CALL", null, ["callee:00599ba8:8"]]
- 0057168c bytes bb980094
+ 005738bc bytes bb980094
- 00571698 ["INT_ADD", "register:40f0:8", ["const:571698:8", "const:4:8"]]
- 00571698 ["CALL", null, ["callee:005994cc:8"]]
+ 005738c8 ["INT_ADD", "register:40f0:8", ["const:5738c8:8", "const:4:8"]]
+ 005738c8 ["CALL", null, ["callee:005994cc:8"]]
- 00571698 bytes 01970094
+ 005738c8 bytes 01970094
- 005716ac ["INT_ADD", "register:40f0:8", ["const:5716ac:8", "const:4:8"]]
- 005716ac ["CALL", null, ["callee:00c58950:8"]]
+ 005738dc ["INT_ADD", "register:40f0:8", ["const:5738dc:8", "const:4:8"]]
+ 005738dc ["CALL", null, ["callee:00c58950:8"]]
- 005716ac bytes 5d8e1b94
+ 005738dc bytes 1d941b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-498a86e63604fa63468f352b72d7fe0d"></a>

### [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) → [`00574094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md) FUN_00574094

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d00.md) · 呼出先 15件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00552f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f30.md) · 呼出先 15件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 95.03% / 新版 95.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057424c",
      "incomplete_value": true,
      "site": "0057424c",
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
      "definition_site": "0057201c",
      "incomplete_value": true,
      "site": "0057201c",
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057427c",
      "incomplete_value": true,
      "site": "0057427c",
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
      "definition_site": "0057204c",
      "incomplete_value": true,
      "site": "0057204c",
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
    "ordinal": 7,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00574110",
      "READ",
      [
        "storage",
        "002bdb08",
        null,
        "string"
      ]
    ],
    [
      "00574110",
      "READ",
      [
        "storage",
        "002bdb18",
        null,
        "string"
      ]
    ],
    [
      "00574114",
      "READ",
      [
        "storage",
        "002c2600",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00574110",
      "READ",
      [
        "storage",
        "002be816",
        null,
        "string"
      ]
    ],
    [
      "00574110",
      "READ",
      [
        "storage",
        "002be826",
        null,
        "string"
      ]
    ],
    [
      "00574114",
      "READ",
      [
        "storage",
        "002c32b0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md#insn-00571e9c) · [`00571ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md#insn-00571ea4) · [`00571ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md#insn-00571ed0)
- 新版 [`005740cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md#insn-005740cc) · [`005740d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md#insn-005740d4) · [`00574100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md#insn-00574100)

~~~diff
- 00571e9c ["INT_ADD", "register:40f0:8", ["const:571e9c:8", "const:4:8"]]
- 00571e9c ["CALL", null, ["callee:0058b40c:8"]]
+ 005740cc ["INT_ADD", "register:40f0:8", ["const:5740cc:8", "const:4:8"]]
+ 005740cc ["CALL", null, ["callee:0058b40c:8"]]
- 00571e9c bytes d05c0094
+ 005740cc bytes d05c0094
- 00571ea4 ["INT_ADD", "register:40f0:8", ["const:571ea4:8", "const:4:8"]]
- 00571ea4 ["CALL", null, ["callee:0058b6fc:8"]]
+ 005740d4 ["INT_ADD", "register:40f0:8", ["const:5740d4:8", "const:4:8"]]
+ 005740d4 ["CALL", null, ["callee:0058b6fc:8"]]
- 00571ea4 bytes 8a5d0094
+ 005740d4 bytes 8a5d0094
- 00571ed0 ["INT_ADD", "register:40f0:8", ["const:571ed0:8", "const:4:8"]]
- 00571ed0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00574100 ["INT_ADD", "register:40f0:8", ["const:574100:8", "const:4:8"]]
+ 00574100 ["CALL", null, ["callee:00c5cae0:8"]]
- 00571ed0 bytes bc9c1b94
+ 00574100 bytes 78a21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f1071a8e43563584dcdcf4cd12b1d57"></a>

### [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) → [`005743b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md) FUN_005743b8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d04.md) · 呼出先 15件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00552f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f34.md) · 呼出先 15件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574434",
      "incomplete_value": true,
      "site": "00574440",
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
                "const:a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572204",
      "incomplete_value": true,
      "site": "00572210",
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
                "const:3f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574430",
      "incomplete_value": true,
      "site": "00574444",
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
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:4bb:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572200",
      "incomplete_value": true,
      "site": "00572214",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:714:8"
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
      "definition_site": "00574430",
      "incomplete_value": true,
      "site": "00574444",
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
      "definition_site": "00572200",
      "incomplete_value": true,
      "site": "00572214",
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
      "00574430",
      "READ",
      [
        "storage",
        "002bc714",
        null,
        "string"
      ]
    ],
    [
      "00574430",
      "READ",
      [
        "storage",
        "002bc724",
        null,
        "string"
      ]
    ],
    [
      "00574434",
      "READ",
      [
        "storage",
        "002c23f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00574430",
      "READ",
      [
        "storage",
        "002bd4bb",
        null,
        "string"
      ]
    ],
    [
      "00574430",
      "READ",
      [
        "storage",
        "002bd4cb",
        null,
        "string"
      ]
    ],
    [
      "00574434",
      "READ",
      [
        "storage",
        "002c30a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005721bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721bc) · [`005721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721c4) · [`005721f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721f0)
- 新版 [`005743ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md#insn-005743ec) · [`005743f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md#insn-005743f4) · [`00574420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md#insn-00574420)

~~~diff
- 005721bc ["INT_ADD", "register:40f0:8", ["const:5721bc:8", "const:4:8"]]
- 005721bc ["CALL", null, ["callee:0058b40c:8"]]
+ 005743ec ["INT_ADD", "register:40f0:8", ["const:5743ec:8", "const:4:8"]]
+ 005743ec ["CALL", null, ["callee:0058b40c:8"]]
- 005721bc bytes 085c0094
+ 005743ec bytes 085c0094
- 005721c4 ["INT_ADD", "register:40f0:8", ["const:5721c4:8", "const:4:8"]]
- 005721c4 ["CALL", null, ["callee:0058b6fc:8"]]
+ 005743f4 ["INT_ADD", "register:40f0:8", ["const:5743f4:8", "const:4:8"]]
+ 005743f4 ["CALL", null, ["callee:0058b6fc:8"]]
- 005721c4 bytes c25c0094
+ 005743f4 bytes c25c0094
- 005721f0 ["INT_ADD", "register:40f0:8", ["const:5721f0:8", "const:4:8"]]
- 005721f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00574420 ["INT_ADD", "register:40f0:8", ["const:574420:8", "const:4:8"]]
+ 00574420 ["CALL", null, ["callee:00c5cae0:8"]]
- 005721f0 bytes f49b1b94
+ 00574420 bytes b0a11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e442d1ca460362825bc31a88ea8a6193"></a>

### [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) → [`00574698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md) FUN_00574698

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d08.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f38.md) · 呼出先 11件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005746fc",
      "incomplete_value": true,
      "site": "0057470c",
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
                "const:d5f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005724cc",
      "incomplete_value": true,
      "site": "005724dc",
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
                "const:df:8"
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
      "definition_site": "00574710",
      "incomplete_value": true,
      "site": "00574710",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005724e0",
      "incomplete_value": true,
      "site": "005724e0",
      "value": [
        "LOAD",
        "8",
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
      "005746dc",
      "READ",
      [
        "storage",
        "002bff6d",
        null,
        "string"
      ]
    ],
    [
      "005746fc",
      "READ",
      [
        "storage",
        "002a20df",
        null,
        "string"
      ]
    ],
    [
      "00574704",
      "READ",
      [
        "storage",
        "002a20ed",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005746dc",
      "READ",
      [
        "storage",
        "002c0c5a",
        null,
        "string"
      ]
    ],
    [
      "005746fc",
      "READ",
      [
        "storage",
        "002a2d5f",
        null,
        "string"
      ]
    ],
    [
      "00574704",
      "READ",
      [
        "storage",
        "002a2d6d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-00572494) · [`0057249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-0057249c) · [`005724a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-005724a0)
- 新版 [`005746c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md#insn-005746c4) · [`005746cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md#insn-005746cc) · [`005746d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md#insn-005746d0)

~~~diff
- 00572494 ["INT_ADD", "register:40f0:8", ["const:572494:8", "const:4:8"]]
- 00572494 ["CALL", null, ["callee:0058b40c:8"]]
+ 005746c4 ["INT_ADD", "register:40f0:8", ["const:5746c4:8", "const:4:8"]]
+ 005746c4 ["CALL", null, ["callee:0058b40c:8"]]
- 00572494 bytes 525b0094
+ 005746c4 bytes 525b0094
- 0057249c ["INT_ADD", "register:40f0:8", ["const:57249c:8", "const:4:8"]]
- 0057249c ["CALL", null, ["callee:0058b6fc:8"]]
+ 005746cc ["INT_ADD", "register:40f0:8", ["const:5746cc:8", "const:4:8"]]
+ 005746cc ["CALL", null, ["callee:0058b6fc:8"]]
- 0057249c bytes 0c5c0094
+ 005746cc bytes 0c5c0094
- 005724a0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 005746d0 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 005724a0 bytes 69eaffb0
+ 005746d0 bytes 69eaff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e72f634898d13824490550378eb2eef1"></a>

### [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) → [`0057484c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md) FUN_0057484c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d0c.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f3c.md) · 呼出先 11件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005748a4",
      "incomplete_value": true,
      "site": "005748a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c5a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572674",
      "incomplete_value": true,
      "site": "00572674",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f6d:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005748b0",
      "incomplete_value": true,
      "site": "005748c0",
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
                "const:d5f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572680",
      "incomplete_value": true,
      "site": "00572690",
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
                "const:df:8"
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
      "definition_site": "005748c4",
      "incomplete_value": true,
      "site": "005748c4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00572694",
      "incomplete_value": true,
      "site": "00572694",
      "value": [
        "LOAD",
        "8",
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
      "00574890",
      "READ",
      [
        "storage",
        "002bff6d",
        null,
        "string"
      ]
    ],
    [
      "005748b0",
      "READ",
      [
        "storage",
        "002a20df",
        null,
        "string"
      ]
    ],
    [
      "005748b8",
      "READ",
      [
        "storage",
        "002a20ed",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00574890",
      "READ",
      [
        "storage",
        "002c0c5a",
        null,
        "string"
      ]
    ],
    [
      "005748b0",
      "READ",
      [
        "storage",
        "002a2d5f",
        null,
        "string"
      ]
    ],
    [
      "005748b8",
      "READ",
      [
        "storage",
        "002a2d6d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-00572648) · [`00572650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-00572650) · [`00572654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-00572654)
- 新版 [`00574878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md#insn-00574878) · [`00574880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md#insn-00574880) · [`00574884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md#insn-00574884)

~~~diff
- 00572648 ["INT_ADD", "register:40f0:8", ["const:572648:8", "const:4:8"]]
- 00572648 ["CALL", null, ["callee:0058b40c:8"]]
+ 00574878 ["INT_ADD", "register:40f0:8", ["const:574878:8", "const:4:8"]]
+ 00574878 ["CALL", null, ["callee:0058b40c:8"]]
- 00572648 bytes e55a0094
+ 00574878 bytes e55a0094
- 00572650 ["INT_ADD", "register:40f0:8", ["const:572650:8", "const:4:8"]]
- 00572650 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00574880 ["INT_ADD", "register:40f0:8", ["const:574880:8", "const:4:8"]]
+ 00574880 ["CALL", null, ["callee:0058b6fc:8"]]
- 00572650 bytes 9f5b0094
+ 00574880 bytes 9f5b0094
- 00572654 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00574884 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 00572654 bytes 69eaffb0
+ 00574884 bytes 69eaff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d87acd791fa94e71cd78e0be759ad603"></a>

### [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) → [`00574a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md) FUN_00574a00

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d10.md) · 呼出先 19件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005750f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md)
- 新版 呼出元 1件 [`00552f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f40.md) · 呼出先 19件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00577328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577328.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 92.44% / 新版 92.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574a7c",
      "incomplete_value": true,
      "site": "00574a8c",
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
                "const:d84:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057284c",
      "incomplete_value": true,
      "site": "0057285c",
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
                "const:71:8"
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
      "definition_site": "00574a90",
      "incomplete_value": true,
      "site": "00574a90",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572860",
      "incomplete_value": true,
      "site": "00572860",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "00574a84",
      "incomplete_value": true,
      "site": "00574a94",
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
      "definition_site": "00572854",
      "incomplete_value": true,
      "site": "00572864",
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
    "ordinal": 19,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00574a7c",
      "READ",
      [
        "storage",
        "002b9071",
        null,
        "string"
      ]
    ],
    [
      "00574a80",
      "READ",
      [
        "storage",
        "002b9080",
        null,
        "string"
      ]
    ],
    [
      "00574a84",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00574a7c",
      "READ",
      [
        "storage",
        "002b9d84",
        null,
        "string"
      ]
    ],
    [
      "00574a80",
      "READ",
      [
        "storage",
        "002b9d93",
        null,
        "string"
      ]
    ],
    [
      "00574a84",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005728c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-005728c8) · [`00572944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-00572944) · [`00572804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-00572804)
- 新版 [`00574af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md#insn-00574af8) · [`00574b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md#insn-00574b74) · [`00574a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md#insn-00574a34)

~~~diff
- 005728c8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:4f8:8"]]
- 005728c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
+ 00574af8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:238:8"]]
+ 00574af8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
- 005728c8 bytes 54f904b9
+ 00574af8 bytes 543902b9
- 00572944 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e0:8"]]
- 00572944 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00574b74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:220:8"]]
+ 00574b74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00572944 bytes 097102f9
+ 00574b74 bytes 091101f9
- 00572804 ["INT_ADD", "register:40f0:8", ["const:572804:8", "const:4:8"]]
- 00572804 ["CALL", null, ["callee:0058b40c:8"]]
+ 00574a34 ["INT_ADD", "register:40f0:8", ["const:574a34:8", "const:4:8"]]
+ 00574a34 ["CALL", null, ["callee:0058b40c:8"]]
- 00572804 bytes 765a0094
+ 00574a34 bytes 765a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d8482d250c8fe3f5e3c4fb52c6ced0b"></a>

### [`00572c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md) → [`00574e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e54.md) FUN_00574e54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d14.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f44.md) · 呼出先 8件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.08% / 新版 95.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574ea0",
      "incomplete_value": true,
      "site": "00574ea0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2aa000:8"
              ],
              [
                "leaf",
                "const:9ae:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572c70",
      "incomplete_value": true,
      "site": "00572c70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d4f:8"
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
      "00574e90",
      "READ",
      [
        "storage",
        "002a9d4f",
        null,
        "string"
      ]
    ],
    [
      "00574eb8",
      "DATA",
      [
        "storage",
        "00562928",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00574e90",
      "READ",
      [
        "storage",
        "002aa9ae",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c44) · [`00572c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c4c) · [`00572c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c54)
- 新版 [`00574e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e54.md#insn-00574e74) · [`00574e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e54.md#insn-00574e7c) · [`00574e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574e54.md#insn-00574e84)

~~~diff
- 00572c44 ["INT_ADD", "register:40f0:8", ["const:572c44:8", "const:4:8"]]
- 00572c44 ["CALL", null, ["callee:0058b40c:8"]]
+ 00574e74 ["INT_ADD", "register:40f0:8", ["const:574e74:8", "const:4:8"]]
+ 00574e74 ["CALL", null, ["callee:0058b40c:8"]]
- 00572c44 bytes 66590094
+ 00574e74 bytes 66590094
- 00572c4c ["INT_ADD", "register:40f0:8", ["const:572c4c:8", "const:4:8"]]
- 00572c4c ["CALL", null, ["callee:0058b6fc:8"]]
+ 00574e7c ["INT_ADD", "register:40f0:8", ["const:574e7c:8", "const:4:8"]]
+ 00574e7c ["CALL", null, ["callee:0058b6fc:8"]]
- 00572c4c bytes 205a0094
+ 00574e7c bytes 205a0094
- 00572c54 ["COPY", "register:4048:8", ["const:2a9000:8"]]
+ 00574e84 ["COPY", "register:4048:8", ["const:2aa000:8"]]
- 00572c54 bytes a9e9fff0
+ 00574e84 bytes a9e9ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50b65dad8f04e842ba691cfcb139f085"></a>

### [`00572d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md) → [`00574f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574f84.md) FUN_00574f84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d18.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f48.md) · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574fc0",
      "incomplete_value": true,
      "site": "00574fd8",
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
                "const:c64:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572d90",
      "incomplete_value": true,
      "site": "00572da8",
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
                "const:f77:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00574fdc",
      "incomplete_value": true,
      "site": "00574fe8",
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
                "const:a22:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572dac",
      "incomplete_value": true,
      "site": "00572db8",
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
                "const:c84:8"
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
      "definition_site": "00574fec",
      "incomplete_value": true,
      "site": "00574fec",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572dbc",
      "incomplete_value": true,
      "site": "00572dbc",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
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
      "00574fc0",
      "READ",
      [
        "storage",
        "002bff77",
        null,
        "string"
      ]
    ],
    [
      "00574fdc",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "00574fe0",
      "READ",
      [
        "storage",
        "002b3c91",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00574fc0",
      "READ",
      [
        "storage",
        "002c0c64",
        null,
        "string"
      ]
    ],
    [
      "00574fdc",
      "READ",
      [
        "storage",
        "002b4a22",
        null,
        "string"
      ]
    ],
    [
      "00574fe0",
      "READ",
      [
        "storage",
        "002b4a2f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572d78) · [`00572d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572d80) · [`00572d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572d88)
- 新版 [`00574fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574f84.md#insn-00574fa8) · [`00574fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574f84.md#insn-00574fb0) · [`00574fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574f84.md#insn-00574fb8)

~~~diff
- 00572d78 ["INT_ADD", "register:40f0:8", ["const:572d78:8", "const:4:8"]]
- 00572d78 ["CALL", null, ["callee:0058b40c:8"]]
+ 00574fa8 ["INT_ADD", "register:40f0:8", ["const:574fa8:8", "const:4:8"]]
+ 00574fa8 ["CALL", null, ["callee:0058b40c:8"]]
- 00572d78 bytes 19590094
+ 00574fa8 bytes 19590094
- 00572d80 ["INT_ADD", "register:40f0:8", ["const:572d80:8", "const:4:8"]]
- 00572d80 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00574fb0 ["INT_ADD", "register:40f0:8", ["const:574fb0:8", "const:4:8"]]
+ 00574fb0 ["CALL", null, ["callee:0058b6fc:8"]]
- 00572d80 bytes d3590094
+ 00574fb0 bytes d3590094
- 00572d88 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00574fb8 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 00572d88 bytes 69eaffb0
+ 00574fb8 bytes 69eaff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a0c536d766b4a12c66affff43fa9c8a"></a>

### [`00572f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md) → [`00575140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575140.md) FUN_00575140

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d1c.md) · 呼出先 2件 [`00575260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00552f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f4c.md) · 呼出先 2件 [`00577490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577490.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005751a8",
      "incomplete_value": false,
      "site": "005751b4",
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
            "const:1f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572f78",
      "incomplete_value": false,
      "site": "00572f84",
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
            "const:4b0:8"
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
      "005751a8",
      "PARAM",
      [
        "storage",
        "00ca74b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005751a8",
      "PARAM",
      [
        "storage",
        "00cab1f0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f84) · [`00572f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f48) · [`00572f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f70)
- 新版 [`005751b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575140.md#insn-005751b4) · [`00575178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575140.md#insn-00575178) · [`005751a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575140.md#insn-005751a0)

~~~diff
- 00572f84 ["INT_ADD", "register:40f0:8", ["const:572f84:8", "const:4:8"]]
- 00572f84 ["CALL", null, ["callee:00577490:8"]]
+ 005751b4 ["INT_ADD", "register:40f0:8", ["const:5751b4:8", "const:4:8"]]
+ 005751b4 ["CALL", null, ["callee:00577490:8"]]
- 00572f84 bytes b7080094
+ 005751b4 bytes b7080094
- 00572f48 ["COPY", "register:0:8", ["register:4048:8"]]
- 00572f48 ["INT_ADD", "register:40f0:8", ["const:572f48:8", "const:4:8"]]
- 00572f48 ["CALLIND", null, ["register:0:8"]]
+ 00575178 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00575178 ["INT_ADD", "register:40f0:8", ["const:575178:8", "const:4:8"]]
+ 00575178 ["CALLIND", null, ["register:0:8"]]
- 00572f48 bytes 20013fd6
+ 00575178 bytes 20013fd6
- 00572f70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00572f70 ["INT_ADD", "register:40f0:8", ["const:572f70:8", "const:4:8"]]
- 00572f70 ["CALLIND", null, ["register:0:8"]]
+ 005751a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005751a0 ["INT_ADD", "register:40f0:8", ["const:5751a0:8", "const:4:8"]]
+ 005751a0 ["CALLIND", null, ["register:0:8"]]
- 00572f70 bytes 00013fd6
+ 005751a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a49e45f59ae8c0b0d1638b778c533ab"></a>

### [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) → [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) Java_jp_co_ponos_battlecats_MyActivity_onIapList

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 18件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) [`005747e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md) [`00575494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md)
- 新版 呼出元 0件  · 呼出先 18件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00573f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573f0c.md) [`00576a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576a18.md) [`005776c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005776c4.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.32% / 新版 95.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_value` 10件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005752dc",
      "incomplete_value": false,
      "site": "005752dc",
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
            "const:760:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005730ac",
      "incomplete_value": false,
      "site": "005730ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:e40:8"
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
      "definition_site": "00575388",
      "incomplete_value": true,
      "site": "0057538c",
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
                "const:740:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00573158",
      "incomplete_value": true,
      "site": "0057315c",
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
                "const:a90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00575418",
      "incomplete_value": true,
      "site": "00575424",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f7c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005731e8",
      "incomplete_value": true,
      "site": "005731f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:290:8"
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
      "00575244",
      "READ",
      [
        "storage",
        "00ca74e8",
        null,
        "undefined8"
      ]
    ],
    [
      "005752dc",
      "DATA",
      [
        "storage",
        "00c6ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00575388",
      "READ",
      [
        "storage",
        "002c2a90",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00575244",
      "READ",
      [
        "storage",
        "00cab228",
        null,
        "undefined8"
      ]
    ],
    [
      "005752dc",
      "DATA",
      [
        "storage",
        "00c70760",
        null,
        "pointer"
      ]
    ],
    [
      "00575388",
      "READ",
      [
        "storage",
        "002c3740",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057300c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-0057300c) · [`00573010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-00573010) · [`0057301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-0057301c)
- 新版 [`0057523c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md#insn-0057523c) · [`00575240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md#insn-00575240) · [`0057524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md#insn-0057524c)

~~~diff
- 0057300c ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0057523c ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0057300c bytes a8390090
+ 0057523c bytes a83900d0
- 00573010 ["COPY", "tmp:0:8", ["const:4e8:8"]]
- 00573010 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00573010 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00573010 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00575240 ["COPY", "tmp:0:8", ["const:228:8"]]
+ 00575240 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00575240 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00575240 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00573010 bytes 08a11391
+ 00575240 bytes 08a10891
- 0057301c ["COPY", "register:40d0:8", ["const:ca7000:8"]]
+ 0057524c ["COPY", "register:40d0:8", ["const:cab000:8"]]
- 0057301c bytes ba390090
+ 0057524c bytes ba3900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d87d598c3c6c03fdaa0f711308c436d8"></a>

### [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) → [`00576420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md) Java_jp_co_ponos_battlecats_MyActivity_onIapPurchases

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) [`0058ab48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab48.md) [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) [`0058cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cbc4.md) [`0058ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md) [`0058cd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd78.md) [`0058ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 98.37% / 新版 98.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057655c",
      "incomplete_value": true,
      "site": "0057655c",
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
      "definition_site": "0057432c",
      "incomplete_value": true,
      "site": "0057432c",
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
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "0057432c"
      ],
      [
        "FALL_THROUGH",
        "0057655c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "0057655c",
      "incomplete_value": true,
      "site": "00576560",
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
      "definition_site": "0057432c",
      "incomplete_value": true,
      "site": "00574330",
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
    "ordinal": 15,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00576558",
      "READ",
      [
        "storage",
        "00ca74d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00576558",
      "READ",
      [
        "storage",
        "00cab210",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-00574230) · [`0057423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-0057423c) · [`0057424c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-0057424c)
- 新版 [`00576460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md#insn-00576460) · [`0057646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md#insn-0057646c) · [`0057647c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md#insn-0057647c)

~~~diff
- 00574230 ["INT_ADD", "register:40f0:8", ["const:574230:8", "const:4:8"]]
- 00574230 ["CALL", null, ["callee:0058cbc4:8"]]
+ 00576460 ["INT_ADD", "register:40f0:8", ["const:576460:8", "const:4:8"]]
+ 00576460 ["CALL", null, ["callee:0058cbc4:8"]]
- 00574230 bytes d9590094
+ 00576460 bytes d9590094
- 0057423c ["INT_ADD", "register:40f0:8", ["const:57423c:8", "const:4:8"]]
- 0057423c ["CALL", null, ["callee:0058cbc4:8"]]
+ 0057646c ["INT_ADD", "register:40f0:8", ["const:57646c:8", "const:4:8"]]
+ 0057646c ["CALL", null, ["callee:0058cbc4:8"]]
- 0057423c bytes d6590094
+ 0057646c bytes d6590094
- 0057424c ["INT_ADD", "register:40f0:8", ["const:57424c:8", "const:4:8"]]
- 0057424c ["CALL", null, ["callee:0058cd78:8"]]
+ 0057647c ["INT_ADD", "register:40f0:8", ["const:57647c:8", "const:4:8"]]
+ 0057647c ["CALL", null, ["callee:0058cd78:8"]]
- 0057424c bytes 3f5a0094
+ 0057647c bytes 3f5a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35ba99ef91b60569c9de567c5450c39d"></a>

### [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) → [`00576680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md) Java_jp_co_ponos_battlecats_MyActivity_onIapPurchases2

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) [`0058ab48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab48.md) [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) [`0058cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cbc4.md) [`0058ccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ccc0.md) [`0058cd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd78.md) [`0058ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 98.74% / 新版 98.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00576818",
      "incomplete_value": true,
      "site": "00576818",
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
      "definition_site": "005745e8",
      "incomplete_value": true,
      "site": "005745e8",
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005745e8"
      ],
      [
        "FALL_THROUGH",
        "00576818"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00576818",
      "incomplete_value": true,
      "site": "0057681c",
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
      "definition_site": "005745e8",
      "incomplete_value": true,
      "site": "005745ec",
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
    "ordinal": 17,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00576814",
      "READ",
      [
        "storage",
        "00ca74d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00576814",
      "READ",
      [
        "storage",
        "00cab210",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-00574498) · [`005744a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-005744a4) · [`005744bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-005744bc)
- 新版 [`005766c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md#insn-005766c8) · [`005766d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md#insn-005766d4) · [`005766ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md#insn-005766ec)

~~~diff
- 00574498 ["INT_ADD", "register:40f0:8", ["const:574498:8", "const:4:8"]]
- 00574498 ["CALL", null, ["callee:0058cbc4:8"]]
+ 005766c8 ["INT_ADD", "register:40f0:8", ["const:5766c8:8", "const:4:8"]]
+ 005766c8 ["CALL", null, ["callee:0058cbc4:8"]]
- 00574498 bytes 3f590094
+ 005766c8 bytes 3f590094
- 005744a4 ["INT_ADD", "register:40f0:8", ["const:5744a4:8", "const:4:8"]]
- 005744a4 ["CALL", null, ["callee:0058cbc4:8"]]
+ 005766d4 ["INT_ADD", "register:40f0:8", ["const:5766d4:8", "const:4:8"]]
+ 005766d4 ["CALL", null, ["callee:0058cbc4:8"]]
- 005744a4 bytes 3c590094
+ 005766d4 bytes 3c590094
- 005744bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005744bc ["INT_ADD", "register:40f0:8", ["const:5744bc:8", "const:4:8"]]
- 005744bc ["CALLIND", null, ["register:0:8"]]
+ 005766ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005766ec ["INT_ADD", "register:40f0:8", ["const:5766ec:8", "const:4:8"]]
+ 005766ec ["CALLIND", null, ["register:0:8"]]
- 005744bc bytes 00013fd6
+ 005766ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30dbb041bd14e1200299cad55366edbe"></a>

### [`00574754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574754.md) → [`00576984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576984.md) FUN_00576984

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
      "definition_site": "00576988",
      "incomplete_value": false,
      "site": "0057698c",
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
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574758",
      "incomplete_value": false,
      "site": "0057475c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:cc0:8"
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
      "0057698c",
      "DATA",
      [
        "storage",
        "00c6ccc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057698c",
      "DATA",
      [
        "storage",
        "00c705e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574754.md#insn-00574754) · [`00574758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574754.md#insn-00574758)
- 新版 [`00576984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576984.md#insn-00576984) · [`00576988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576984.md#insn-00576988)

~~~diff
- 00574754 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00576984 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574754 bytes c8370090
+ 00576984 bytes c83700d0
- 00574758 ["COPY", "tmp:0:8", ["const:cc0:8"]]
- 00574758 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574758 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574758 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576988 ["COPY", "tmp:0:8", ["const:5e0:8"]]
+ 00576988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574758 bytes 08013391
+ 00576988 bytes 08811791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e64319442e833b4d1b67fe9f02bbf0fe"></a>

### [`00574764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md) → [`00576994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576994.md) FUN_00576994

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
      "definition_site": "005769a4",
      "incomplete_value": false,
      "site": "005769ac",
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
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574774",
      "incomplete_value": false,
      "site": "0057477c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:cc0:8"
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
      "005769ac",
      "DATA",
      [
        "storage",
        "00c6ccc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005769ac",
      "DATA",
      [
        "storage",
        "00c705e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md#insn-00574770) · [`00574774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md#insn-00574774) · [`00574780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md#insn-00574780)
- 新版 [`005769a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576994.md#insn-005769a0) · [`005769a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576994.md#insn-005769a4) · [`005769b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576994.md#insn-005769b0)

~~~diff
- 00574770 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005769a0 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574770 bytes c8370090
+ 005769a0 bytes c83700d0
- 00574774 ["COPY", "tmp:0:8", ["const:cc0:8"]]
- 00574774 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574774 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574774 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005769a4 ["COPY", "tmp:0:8", ["const:5e0:8"]]
+ 005769a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005769a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005769a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574774 bytes 08013391
+ 005769a4 bytes 08811791
- 00574780 ["INT_ADD", "register:40f0:8", ["const:574780:8", "const:4:8"]]
- 00574780 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005769b0 ["INT_ADD", "register:40f0:8", ["const:5769b0:8", "const:4:8"]]
+ 005769b0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00574780 bytes 94921b94
+ 005769b0 bytes 50981b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7022586efcfe2f8f1ec14e27ee2c545b"></a>

### [`005747e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md) → [`00576a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576a18.md) FUN_00576a18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00576a48",
      "incomplete_value": true,
      "site": "00576a48",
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
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574818",
      "incomplete_value": true,
      "site": "00574818",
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
            "const:d10:8"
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
      "00576a48",
      "DATA",
      [
        "storage",
        "00c6cd10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00576a48",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-00574804) · [`00574808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-00574808) · [`00574850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-00574850)
- 新版 [`00576a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576a18.md#insn-00576a34) · [`00576a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576a18.md#insn-00576a38) · [`00576a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576a18.md#insn-00576a80)

~~~diff
- 00574804 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00576a34 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574804 bytes c8370090
+ 00576a34 bytes c83700d0
- 00574808 ["COPY", "tmp:0:8", ["const:d10:8"]]
- 00574808 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574808 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574808 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576a38 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 00576a38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576a38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576a38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574808 bytes 08413491
+ 00576a38 bytes 08c11891
- 00574850 ["INT_ADD", "register:40f0:8", ["const:574850:8", "const:4:8"]]
- 00574850 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00576a80 ["INT_ADD", "register:40f0:8", ["const:576a80:8", "const:4:8"]]
+ 00576a80 ["CALL", null, ["callee:0043e0c0:8"]]
- 00574850 bytes 901dfb97
+ 00576a80 bytes 901dfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2797b1d297a6aa81854f4cce3f3f67c4"></a>

### [`00574a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md) → [`00576cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576cc8.md) FUN_00576cc8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00574794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005769c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/005769c4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00576ce0",
      "incomplete_value": false,
      "site": "00576ce4",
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
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574ab0",
      "incomplete_value": false,
      "site": "00574ab4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:d10:8"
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
      "00576ce4",
      "DATA",
      [
        "storage",
        "00c6cd10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00576ce4",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574aac) · [`00574ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574ab0) · [`00574aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574aec)
- 新版 [`00576cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576cc8.md#insn-00576cdc) · [`00576ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576cc8.md#insn-00576ce0) · [`00576d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576cc8.md#insn-00576d1c)

~~~diff
- 00574aac ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 00576cdc ["COPY", "register:4048:8", ["const:c70000:8"]]
- 00574aac bytes c9370090
+ 00576cdc bytes c93700d0
- 00574ab0 ["COPY", "tmp:0:8", ["const:d10:8"]]
- 00574ab0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00574ab0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00574ab0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00576ce0 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 00576ce0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00576ce0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00576ce0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00574ab0 bytes 29413491
+ 00576ce0 bytes 29c11891
- 00574aec ["INT_ADD", "register:40f0:8", ["const:574aec:8", "const:4:8"]]
- 00574aec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00576d1c ["INT_ADD", "register:40f0:8", ["const:576d1c:8", "const:4:8"]]
+ 00576d1c ["CALL", null, ["callee:00c5cb00:8"]]
- 00574aec bytes bd911b94
+ 00576d1c bytes 79971b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6e65c2d1cd1610dae46a024ff928ccc"></a>

### [`00574b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b38.md) → [`00576d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d68.md) FUN_00576d68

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
      "definition_site": "00576d6c",
      "incomplete_value": true,
      "site": "00576d70",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574b3c",
      "incomplete_value": true,
      "site": "00574b40",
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
            "const:d78:8"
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
      "00576d70",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00576d70",
      "DATA",
      [
        "storage",
        "00c70698",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b38.md#insn-00574b38) · [`00574b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b38.md#insn-00574b3c)
- 新版 [`00576d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d68.md#insn-00576d68) · [`00576d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d68.md#insn-00576d6c)

~~~diff
- 00574b38 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00576d68 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574b38 bytes c8370090
+ 00576d68 bytes c83700d0
- 00574b3c ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00574b3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574b3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574b3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576d6c ["COPY", "tmp:0:8", ["const:698:8"]]
+ 00576d6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576d6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576d6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574b3c bytes 08e13591
+ 00576d6c bytes 08611a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b5e1a1de534be6bc6a8c50660e056d7"></a>

### [`00574b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md) → [`00576d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d78.md) FUN_00576d78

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
      "definition_site": "00576d88",
      "incomplete_value": false,
      "site": "00576d90",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574b58",
      "incomplete_value": false,
      "site": "00574b60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:d78:8"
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
      "00576d90",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00576d90",
      "DATA",
      [
        "storage",
        "00c70698",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md#insn-00574b54) · [`00574b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md#insn-00574b58) · [`00574b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md#insn-00574b64)
- 新版 [`00576d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d78.md#insn-00576d84) · [`00576d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d78.md#insn-00576d88) · [`00576d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576d78.md#insn-00576d94)

~~~diff
- 00574b54 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00576d84 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574b54 bytes c8370090
+ 00576d84 bytes c83700d0
- 00574b58 ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00574b58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574b58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574b58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576d88 ["COPY", "tmp:0:8", ["const:698:8"]]
+ 00576d88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576d88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576d88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574b58 bytes 08e13591
+ 00576d88 bytes 08611a91
- 00574b64 ["INT_ADD", "register:40f0:8", ["const:574b64:8", "const:4:8"]]
- 00574b64 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00576d94 ["INT_ADD", "register:40f0:8", ["const:576d94:8", "const:4:8"]]
+ 00576d94 ["CALL", null, ["callee:00c5caf0:8"]]
- 00574b64 bytes 9b911b94
+ 00576d94 bytes 57971b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba10ad40807d66122da6a3e4c82f7c47"></a>

### [`00574bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md) → [`00576dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576dfc.md) FUN_00576dfc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00576e20",
      "incomplete_value": false,
      "site": "00576e20",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574bf0",
      "incomplete_value": false,
      "site": "00574bf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "00576e20",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00576e20",
      "DATA",
      [
        "storage",
        "00c706e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md#insn-00574be4) · [`00574be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md#insn-00574be8) · [`00574bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md#insn-00574bec)
- 新版 [`00576e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576dfc.md#insn-00576e14) · [`00576e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576dfc.md#insn-00576e18)

~~~diff
- 00574be4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00576e14 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574be4 bytes c8370090
+ 00576e14 bytes c83700d0
- 00574be8 ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 00574be8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574be8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574be8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576e18 ["COPY", "tmp:0:8", ["const:6e8:8"]]
+ 00576e18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576e18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576e18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574be8 bytes 08213791
+ 00576e18 bytes 08a11b91
- 00574bec ["COPY", "register:40a8:8", ["register:4000:8"]]
- 00574bec bytes f50300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c96beb22d4ed0abcc0aefd4f48ffb1d5"></a>

### [`00574e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md) → [`0057706c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057706c.md) FUN_0057706c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00574b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00576da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576da8.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00577084",
      "incomplete_value": false,
      "site": "00577088",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574e54",
      "incomplete_value": false,
      "site": "00574e58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "00577088",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00577088",
      "DATA",
      [
        "storage",
        "00c706e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e50) · [`00574e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e54) · [`00574e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e68)
- 新版 [`00577080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057706c.md#insn-00577080) · [`00577084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057706c.md#insn-00577084) · [`00577098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057706c.md#insn-00577098)

~~~diff
- 00574e50 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00577080 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574e50 bytes c8370090
+ 00577080 bytes c83700b0
- 00574e54 ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 00574e54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574e54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574e54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00577084 ["COPY", "tmp:0:8", ["const:6e8:8"]]
+ 00577084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00577084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00577084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574e54 bytes 08213791
+ 00577084 bytes 08a11b91
- 00574e68 ["INT_ADD", "register:40f0:8", ["const:574e68:8", "const:4:8"]]
- 00574e68 ["CALL", null, ["callee:00c58950:8"]]
+ 00577098 ["INT_ADD", "register:40f0:8", ["const:577098:8", "const:4:8"]]
+ 00577098 ["CALL", null, ["callee:00c58950:8"]]
- 00574e68 bytes 6e801b94
+ 00577098 bytes 2e861b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27f0804e0ca5f217eb3e0e4b787da008"></a>

### [`00574f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md) → [`00577144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577144.md) FUN_00577144

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) · 呼出先 2件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00576100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576100.md) · 呼出先 2件 [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057716c",
      "incomplete_value": false,
      "site": "00577174",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574f3c",
      "incomplete_value": false,
      "site": "00574f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:d78:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00577180",
      "incomplete_value": false,
      "site": "00577180",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574f50",
      "incomplete_value": false,
      "site": "00574f50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "00577174",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ],
    [
      "00577180",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00577174",
      "DATA",
      [
        "storage",
        "00c70698",
        null,
        "undefined *"
      ]
    ],
    [
      "00577180",
      "DATA",
      [
        "storage",
        "00c706e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f34) · [`00574f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f38) · [`00574f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f3c)
- 新版 [`00577164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577144.md#insn-00577164) · [`00577168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577144.md#insn-00577168) · [`0057716c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577144.md#insn-0057716c)

~~~diff
- 00574f34 ["INT_ADD", "register:40f0:8", ["const:574f34:8", "const:4:8"]]
- 00574f34 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00577164 ["INT_ADD", "register:40f0:8", ["const:577164:8", "const:4:8"]]
+ 00577164 ["CALL", null, ["callee:00c5cae0:8"]]
- 00574f34 bytes a3901b94
+ 00577164 bytes 5f961b94
- 00574f38 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00577168 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00574f38 bytes c8370090
+ 00577168 bytes c83700b0
- 00574f3c ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00574f3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574f3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574f3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057716c ["COPY", "tmp:0:8", ["const:698:8"]]
+ 0057716c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057716c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057716c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574f3c bytes 08e13591
+ 0057716c bytes 08611a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7743115fa3507c1541849e487ce4cce2"></a>

### [`005756b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md) → [`005778e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778e4.md) FUN_005778e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00575558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00577788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577788.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005778f0",
      "incomplete_value": false,
      "site": "005778f4",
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
      "definition_site": "005756c0",
      "incomplete_value": false,
      "site": "005756c4",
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
      "005778f0",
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
      "005778f0",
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

- 旧版 [`005756c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756c4) · [`005756bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756bc) · [`005756c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756c0)
- 新版 [`005778f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778e4.md#insn-005778f4) · [`005778ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778e4.md#insn-005778ec) · [`005778f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778e4.md#insn-005778f0)

~~~diff
- 005756c4 ["INT_ADD", "register:40f0:8", ["const:5756c4:8", "const:4:8"]]
- 005756c4 ["CALL", null, ["callee:0043dd18:8"]]
+ 005778f4 ["INT_ADD", "register:40f0:8", ["const:5778f4:8", "const:4:8"]]
+ 005778f4 ["CALL", null, ["callee:0043dd18:8"]]
- 005756c4 bytes 0919fb97
+ 005778f4 bytes 0919fb97
- 005756bc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005778ec ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005756bc bytes 00eaffd0
+ 005778ec bytes 00eaffb0
- 005756c0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005756c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005756c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005756c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005778f0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005778f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005778f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005778f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005756c0 bytes 001c3f91
+ 005778f0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-141cf53b3181a1afb4ab1a2d6a20cc67"></a>

### [`005756c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md) → [`005778f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778f8.md) _INIT_29

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00571b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b38.md) [`00571b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00573d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573d68.md) [`00573d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573d98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 45.83% / 新版 45.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00577920",
      "incomplete_value": false,
      "site": "00577920",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:1f0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005756f0",
      "incomplete_value": false,
      "site": "005756f0",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:4b0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057793c",
      "incomplete_value": false,
      "site": "0057793c",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:220:8"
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
      "definition_site": "0057570c",
      "incomplete_value": false,
      "site": "0057570c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:4e0:8"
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00577940",
      "incomplete_value": false,
      "site": "00577940",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:220:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575710",
      "incomplete_value": false,
      "site": "00575710",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:4e0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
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
      "00577910",
      "PARAM",
      [
        "storage",
        "00ca74b0",
        null,
        null
      ]
    ],
    [
      "00577918",
      "PARAM",
      [
        "storage",
        "00571b38",
        null,
        null
      ]
    ],
    [
      "0057791c",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00577910",
      "PARAM",
      [
        "storage",
        "00cab1f0",
        null,
        null
      ]
    ],
    [
      "00577918",
      "PARAM",
      [
        "storage",
        "00573d68",
        null,
        null
      ]
    ],
    [
      "0057791c",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005756f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756f4) · [`005756d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756d4) · [`005756d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756d8)
- 新版 [`00577924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778f8.md#insn-00577924) · [`00577904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778f8.md#insn-00577904) · [`00577908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005778f8.md#insn-00577908)

~~~diff
- 005756f4 ["INT_ADD", "register:40f0:8", ["const:5756f4:8", "const:4:8"]]
- 005756f4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00577924 ["INT_ADD", "register:40f0:8", ["const:577924:8", "const:4:8"]]
+ 00577924 ["CALL", null, ["callee:00c5ca80:8"]]
- 005756f4 bytes 9b8e1b94
+ 00577924 bytes 57941b94
- 005756d4 ["COPY", "register:4098:8", ["const:c64000:8"]]
+ 00577904 ["COPY", "register:4098:8", ["const:c67000:8"]]
- 005756d4 bytes 733700f0
+ 00577904 bytes 93370090
- 005756d8 ["COPY", "tmp:0:8", ["const:2c0:8"]]
- 005756d8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005756d8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005756d8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00577908 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 00577908 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00577908 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00577908 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005756d8 bytes 73020b91
+ 00577908 bytes 73822f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fe0156d934547fc74335f83ab3d9f99"></a>

### [`00575788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md) → [`005779b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005779b8.md) FUN_005779b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d20.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f50.md) · 呼出先 11件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.04% / 新版 89.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005779fc",
      "incomplete_value": true,
      "site": "00577a14",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:32f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005757cc",
      "incomplete_value": true,
      "site": "005757e4",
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
                "const:685:8"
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
      "definition_site": "00577a18",
      "incomplete_value": true,
      "site": "00577a24",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:1db:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005757e8",
      "incomplete_value": true,
      "site": "005757f4",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:4c8:8"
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
      "definition_site": "00577a28",
      "incomplete_value": true,
      "site": "00577a28",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005757f8",
      "incomplete_value": true,
      "site": "005757f8",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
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
      "005779fc",
      "READ",
      [
        "storage",
        "002a5685",
        null,
        "string"
      ]
    ],
    [
      "00577a18",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "00577a1c",
      "READ",
      [
        "storage",
        "002bb4d5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005779fc",
      "READ",
      [
        "storage",
        "002a632f",
        null,
        "string"
      ]
    ],
    [
      "00577a18",
      "READ",
      [
        "storage",
        "002bc1db",
        null,
        "string"
      ]
    ],
    [
      "00577a1c",
      "READ",
      [
        "storage",
        "002bc1e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005757ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757ac) · [`005757b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757b4) · [`005757bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757bc)
- 新版 [`005779dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005779b8.md#insn-005779dc) · [`005779e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005779b8.md#insn-005779e4) · [`005779ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/005779b8.md#insn-005779ec)

~~~diff
- 005757ac ["INT_ADD", "register:40f0:8", ["const:5757ac:8", "const:4:8"]]
- 005757ac ["CALL", null, ["callee:0058b40c:8"]]
+ 005779dc ["INT_ADD", "register:40f0:8", ["const:5779dc:8", "const:4:8"]]
+ 005779dc ["CALL", null, ["callee:0058b40c:8"]]
- 005757ac bytes 8c4e0094
+ 005779dc bytes 8c4e0094
- 005757b4 ["INT_ADD", "register:40f0:8", ["const:5757b4:8", "const:4:8"]]
- 005757b4 ["CALL", null, ["callee:0058b6fc:8"]]
+ 005779e4 ["INT_ADD", "register:40f0:8", ["const:5779e4:8", "const:4:8"]]
+ 005779e4 ["CALL", null, ["callee:0058b6fc:8"]]
- 005757b4 bytes 464f0094
+ 005779e4 bytes 464f0094
- 005757bc ["COPY", "register:4048:8", ["const:2a5000:8"]]
+ 005779ec ["COPY", "register:4048:8", ["const:2a6000:8"]]
- 005757bc bytes 89e9ff90
+ 005779ec bytes 69e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-528b955aa91a1699c3d6887742074b31"></a>

### [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) → [`00577b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md) FUN_00577b28

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d24.md) · 呼出先 14件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005760fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md) [`00576308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)
- 新版 呼出元 1件 [`00552f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f54.md) · 呼出先 14件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0057832c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057832c.md) [`00578538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578538.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.40% / 新版 82.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00577b78",
      "incomplete_value": true,
      "site": "00577b88",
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
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575948",
      "incomplete_value": true,
      "site": "00575958",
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
                "const:33a:8"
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
      "definition_site": "00577b98",
      "incomplete_value": true,
      "site": "00577b98",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575968",
      "incomplete_value": true,
      "site": "00575968",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "00577b8c",
      "incomplete_value": true,
      "site": "00577ba0",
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
      "definition_site": "0057595c",
      "incomplete_value": true,
      "site": "00575970",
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
      "00577b78",
      "READ",
      [
        "storage",
        "002a433a",
        null,
        "string"
      ]
    ],
    [
      "00577b7c",
      "READ",
      [
        "storage",
        "002a4349",
        null,
        "string"
      ]
    ],
    [
      "00577b8c",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00577b78",
      "READ",
      [
        "storage",
        "002a5005",
        null,
        "string"
      ]
    ],
    [
      "00577b7c",
      "READ",
      [
        "storage",
        "002a5014",
        null,
        "string"
      ]
    ],
    [
      "00577b8c",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575a6c) · [`00575a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575a90) · [`00575ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575ab4)
- 新版 [`00577c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md#insn-00577c9c) · [`00577cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md#insn-00577cc0) · [`00577ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577b28.md#insn-00577ce4)

~~~diff
- 00575a6c ["INT_ADD", "register:40f0:8", ["const:575a6c:8", "const:4:8"]]
- 00575a6c ["CALL", null, ["callee:00578538:8"]]
+ 00577c9c ["INT_ADD", "register:40f0:8", ["const:577c9c:8", "const:4:8"]]
+ 00577c9c ["CALL", null, ["callee:00578538:8"]]
- 00575a6c bytes 27020094
+ 00577c9c bytes 27020094
- 00575a90 ["INT_ADD", "register:40f0:8", ["const:575a90:8", "const:4:8"]]
- 00575a90 ["CALL", null, ["callee:0057832c:8"]]
+ 00577cc0 ["INT_ADD", "register:40f0:8", ["const:577cc0:8", "const:4:8"]]
+ 00577cc0 ["CALL", null, ["callee:0057832c:8"]]
- 00575a90 bytes 9b010094
+ 00577cc0 bytes 9b010094
- 00575ab4 ["INT_ADD", "register:40f0:8", ["const:575ab4:8", "const:4:8"]]
- 00575ab4 ["CALL", null, ["callee:0057832c:8"]]
+ 00577ce4 ["INT_ADD", "register:40f0:8", ["const:577ce4:8", "const:4:8"]]
+ 00577ce4 ["CALL", null, ["callee:0057832c:8"]]
- 00575ab4 bytes 92010094
+ 00577ce4 bytes 92010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a2bf315d358b17f9623917894814317"></a>

### [`00575b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md) → [`00577d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577d70.md) FUN_00577d70

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d28.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005764c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00552f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f58.md) · 呼出先 10件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`005786f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005786f0.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.72% / 新版 90.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00577db8",
      "incomplete_value": true,
      "site": "00577dc8",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:1f1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575b88",
      "incomplete_value": true,
      "site": "00575b98",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:4de:8"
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
      "definition_site": "00577dbc",
      "incomplete_value": true,
      "site": "00577de0",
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
              "INT_ADD",
              [
                "leaf",
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575b8c",
      "incomplete_value": true,
      "site": "00575bb0",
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
              "INT_ADD",
              [
                "leaf",
                "const:d:8"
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
      "definition_site": "00577dcc",
      "incomplete_value": true,
      "site": "00577de4",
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
                "const:890:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575b9c",
      "incomplete_value": true,
      "site": "00575bb4",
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
                "const:be0:8"
              ]
            ]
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
      "00577db8",
      "READ",
      [
        "storage",
        "002bb4de",
        null,
        "string"
      ]
    ],
    [
      "00577dbc",
      "READ",
      [
        "storage",
        "002bb4eb",
        null,
        "string"
      ]
    ],
    [
      "00577dcc",
      "READ",
      [
        "storage",
        "002c2be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00577db8",
      "READ",
      [
        "storage",
        "002bc1f1",
        null,
        "string"
      ]
    ],
    [
      "00577dbc",
      "READ",
      [
        "storage",
        "002bc1fe",
        null,
        "string"
      ]
    ],
    [
      "00577dcc",
      "READ",
      [
        "storage",
        "002c3890",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b64) · [`00575b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b6c) · [`00575b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b78)
- 新版 [`00577d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577d70.md#insn-00577d94) · [`00577d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577d70.md#insn-00577d9c) · [`00577da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577d70.md#insn-00577da8)

~~~diff
- 00575b64 ["INT_ADD", "register:40f0:8", ["const:575b64:8", "const:4:8"]]
- 00575b64 ["CALL", null, ["callee:0058b40c:8"]]
+ 00577d94 ["INT_ADD", "register:40f0:8", ["const:577d94:8", "const:4:8"]]
+ 00577d94 ["CALL", null, ["callee:0058b40c:8"]]
- 00575b64 bytes 9e4d0094
+ 00577d94 bytes 9e4d0094
- 00575b6c ["INT_ADD", "register:40f0:8", ["const:575b6c:8", "const:4:8"]]
- 00575b6c ["CALL", null, ["callee:0058b6fc:8"]]
+ 00577d9c ["INT_ADD", "register:40f0:8", ["const:577d9c:8", "const:4:8"]]
+ 00577d9c ["CALL", null, ["callee:0058b6fc:8"]]
- 00575b6c bytes 584e0094
+ 00577d9c bytes 584e0094
- 00575b78 ["INT_ADD", "register:40f0:8", ["const:575b78:8", "const:4:8"]]
- 00575b78 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00577da8 ["INT_ADD", "register:40f0:8", ["const:577da8:8", "const:4:8"]]
+ 00577da8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00575b78 bytes 928d1b94
+ 00577da8 bytes 4e931b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b253d9c85960610eedc00e41cd370ca5"></a>

### [`00575d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md) → [`00577f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577f30.md) FUN_00577f30

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d2c.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00552f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f5c.md) · 呼出先 13件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.54% / 新版 95.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00577f94",
      "incomplete_value": true,
      "site": "00577fac",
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
                "const:1d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575d64",
      "incomplete_value": true,
      "site": "00575d7c",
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
                "const:352:8"
              ]
            ]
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
      "00577f94",
      "READ",
      [
        "storage",
        "002a4352",
        null,
        "string"
      ]
    ],
    [
      "00577fc8",
      "READ",
      [
        "storage",
        "002bffbc",
        null,
        "string"
      ]
    ],
    [
      "00577fc8",
      "READ",
      [
        "storage",
        "002bffcc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00577f94",
      "READ",
      [
        "storage",
        "002a501d",
        null,
        "string"
      ]
    ],
    [
      "00577fc8",
      "READ",
      [
        "storage",
        "002c0ca9",
        null,
        "string"
      ]
    ],
    [
      "00577fc8",
      "READ",
      [
        "storage",
        "002c0cb9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d4c) · [`00575d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d54) · [`00575d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d58)
- 新版 [`00577f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577f30.md#insn-00577f7c) · [`00577f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577f30.md#insn-00577f84) · [`00577f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577f30.md#insn-00577f88)

~~~diff
- 00575d4c ["INT_ADD", "register:40f0:8", ["const:575d4c:8", "const:4:8"]]
- 00575d4c ["CALL", null, ["callee:0058b40c:8"]]
+ 00577f7c ["INT_ADD", "register:40f0:8", ["const:577f7c:8", "const:4:8"]]
+ 00577f7c ["CALL", null, ["callee:0058b40c:8"]]
- 00575d4c bytes 244d0094
+ 00577f7c bytes 244d0094
- 00575d54 ["INT_ADD", "register:40f0:8", ["const:575d54:8", "const:4:8"]]
- 00575d54 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00577f84 ["INT_ADD", "register:40f0:8", ["const:577f84:8", "const:4:8"]]
+ 00577f84 ["CALL", null, ["callee:0058b6fc:8"]]
- 00575d54 bytes de4d0094
+ 00577f84 bytes de4d0094
- 00575d58 ["COPY", "register:4048:8", ["const:2a4000:8"]]
+ 00577f88 ["COPY", "register:4048:8", ["const:2a5000:8"]]
- 00575d58 bytes 69e9fff0
+ 00577f88 bytes 69e9ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6016b522edf960ca2bc4a377094b16d7"></a>

### [`005766c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md) → [`005788f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005788f4.md) _INIT_30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00575728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575728.md) [`00575758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575758.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00577958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577958.md) [`00577988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577988.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057891c",
      "incomplete_value": false,
      "site": "0057891c",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:240:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005766ec",
      "incomplete_value": false,
      "site": "005766ec",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:500:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00578938",
      "incomplete_value": false,
      "site": "00578938",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:270:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576708",
      "incomplete_value": false,
      "site": "00576708",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:530:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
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
      "definition_site": "00578914",
      "incomplete_value": false,
      "site": "00578920",
      "value": [
        "leaf",
        "const:577958:8"
      ]
    },
    "old": {
      "definition_site": "005766e4",
      "incomplete_value": false,
      "site": "005766f0",
      "value": [
        "leaf",
        "const:575728:8"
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
      "0057890c",
      "PARAM",
      [
        "storage",
        "00ca7500",
        null,
        null
      ]
    ],
    [
      "00578914",
      "PARAM",
      [
        "storage",
        "00575728",
        null,
        null
      ]
    ],
    [
      "00578918",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057890c",
      "PARAM",
      [
        "storage",
        "00cab240",
        null,
        null
      ]
    ],
    [
      "00578914",
      "PARAM",
      [
        "storage",
        "00577958",
        null,
        null
      ]
    ],
    [
      "00578918",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005766f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766f0) · [`005766d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766d0) · [`005766d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766d4)
- 新版 [`00578920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005788f4.md#insn-00578920) · [`00578900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005788f4.md#insn-00578900) · [`00578904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005788f4.md#insn-00578904)

~~~diff
- 005766f0 ["INT_ADD", "register:40f0:8", ["const:5766f0:8", "const:4:8"]]
- 005766f0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00578920 ["INT_ADD", "register:40f0:8", ["const:578920:8", "const:4:8"]]
+ 00578920 ["CALL", null, ["callee:00c5ca80:8"]]
- 005766f0 bytes 9c8a1b94
+ 00578920 bytes 58901b94
- 005766d0 ["COPY", "register:4098:8", ["const:c64000:8"]]
+ 00578900 ["COPY", "register:4098:8", ["const:c67000:8"]]
- 005766d0 bytes 733700d0
+ 00578900 bytes 733700f0
- 005766d4 ["COPY", "tmp:0:8", ["const:2c0:8"]]
- 005766d4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005766d4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005766d4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00578904 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 00578904 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00578904 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00578904 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005766d4 bytes 73020b91
+ 00578904 bytes 73822f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c25cce0a58fea40eac22e22e7e63af6"></a>

### [`0057671c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md) → [`0057894c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057894c.md) FUN_0057894c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d38.md) · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 1件 [`00552f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f68.md) · 呼出先 4件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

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
      "definition_site": "00578990",
      "incomplete_value": false,
      "site": "005789a8",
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
            "const:f86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576760",
      "incomplete_value": false,
      "site": "00576778",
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
            "const:29a:8"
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
      "definition_site": "00578998",
      "incomplete_value": false,
      "site": "005789a8",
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
            "const:f96:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576768",
      "incomplete_value": false,
      "site": "00576778",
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
            "const:2aa:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00578990",
      "PARAM",
      [
        "storage",
        "002a329a",
        null,
        "string"
      ]
    ],
    [
      "00578998",
      "PARAM",
      [
        "storage",
        "002a32aa",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00578990",
      "PARAM",
      [
        "storage",
        "002a3f86",
        null,
        "string"
      ]
    ],
    [
      "00578998",
      "PARAM",
      [
        "storage",
        "002a3f96",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-00576778) · [`0057672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-0057672c) · [`00576734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-00576734)
- 新版 [`005789a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057894c.md#insn-005789a8) · [`0057895c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057894c.md#insn-0057895c) · [`00578964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/0057894c.md#insn-00578964)

~~~diff
- 00576778 ["COPY", "register:0:8", ["register:4040:8"]]
- 00576778 ["INT_ADD", "register:40f0:8", ["const:576778:8", "const:4:8"]]
- 00576778 ["CALLIND", null, ["register:0:8"]]
+ 005789a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005789a8 ["INT_ADD", "register:40f0:8", ["const:5789a8:8", "const:4:8"]]
+ 005789a8 ["CALLIND", null, ["register:0:8"]]
- 00576778 bytes 00013fd6
+ 005789a8 bytes 00013fd6
- 0057672c ["INT_ADD", "register:40f0:8", ["const:57672c:8", "const:4:8"]]
- 0057672c ["CALL", null, ["callee:0058b40c:8"]]
+ 0057895c ["INT_ADD", "register:40f0:8", ["const:57895c:8", "const:4:8"]]
+ 0057895c ["CALL", null, ["callee:0058b40c:8"]]
- 0057672c bytes ac4a0094
+ 0057895c bytes ac4a0094
- 00576734 ["INT_ADD", "register:40f0:8", ["const:576734:8", "const:4:8"]]
- 00576734 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00578964 ["INT_ADD", "register:40f0:8", ["const:578964:8", "const:4:8"]]
+ 00578964 ["CALL", null, ["callee:0058b6fc:8"]]
- 00576734 bytes 664b0094
+ 00578964 bytes 664b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10f8af29ea09b080f23b0d71d6b5605e"></a>

### [`005767b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md) → [`005789e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005789e0.md) FUN_005789e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md) · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 1件 [`00552f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f6c.md) · 呼出先 4件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00578a30",
      "incomplete_value": false,
      "site": "00578a48",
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
            "const:9f9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576800",
      "incomplete_value": false,
      "site": "00576818",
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
            "const:d42:8"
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
      "definition_site": "00578a38",
      "incomplete_value": false,
      "site": "00578a48",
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
            "const:537:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576808",
      "incomplete_value": false,
      "site": "00576818",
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
            "const:896:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00578a30",
      "PARAM",
      [
        "storage",
        "002b0d42",
        null,
        "string"
      ]
    ],
    [
      "00578a38",
      "PARAM",
      [
        "storage",
        "002ad896",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578a30",
      "PARAM",
      [
        "storage",
        "002b19f9",
        null,
        "string"
      ]
    ],
    [
      "00578a38",
      "PARAM",
      [
        "storage",
        "002ae537",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-00576818) · [`005767cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-005767cc) · [`005767d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-005767d4)
- 新版 [`00578a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005789e0.md#insn-00578a48) · [`005789fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005789e0.md#insn-005789fc) · [`00578a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005789e0.md#insn-00578a04)

~~~diff
- 00576818 ["COPY", "register:0:8", ["register:4040:8"]]
- 00576818 ["INT_ADD", "register:40f0:8", ["const:576818:8", "const:4:8"]]
- 00576818 ["CALLIND", null, ["register:0:8"]]
+ 00578a48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00578a48 ["INT_ADD", "register:40f0:8", ["const:578a48:8", "const:4:8"]]
+ 00578a48 ["CALLIND", null, ["register:0:8"]]
- 00576818 bytes 00013fd6
+ 00578a48 bytes 00013fd6
- 005767cc ["INT_ADD", "register:40f0:8", ["const:5767cc:8", "const:4:8"]]
- 005767cc ["CALL", null, ["callee:0058b40c:8"]]
+ 005789fc ["INT_ADD", "register:40f0:8", ["const:5789fc:8", "const:4:8"]]
+ 005789fc ["CALL", null, ["callee:0058b40c:8"]]
- 005767cc bytes 844a0094
+ 005789fc bytes 844a0094
- 005767d4 ["INT_ADD", "register:40f0:8", ["const:5767d4:8", "const:4:8"]]
- 005767d4 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00578a04 ["INT_ADD", "register:40f0:8", ["const:578a04:8", "const:4:8"]]
+ 00578a04 ["CALL", null, ["callee:0058b6fc:8"]]
- 005767d4 bytes 3e4b0094
+ 00578a04 bytes 3e4b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d8e42f4e804bb0cc301de5d0bbdf7da"></a>

### [`00576870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md) → [`00578aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578aa0.md) FUN_00578aa0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d68.md) · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 1件 [`00552f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f98.md) · 呼出先 4件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00578ae4",
      "incomplete_value": false,
      "site": "00578afc",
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
            "const:146:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005768b4",
      "incomplete_value": false,
      "site": "005768cc",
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
            "const:412:8"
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
      "definition_site": "00578aec",
      "incomplete_value": false,
      "site": "00578afc",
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
            "const:72c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005768bc",
      "incomplete_value": false,
      "site": "005768cc",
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
            "const:a75:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00578ae4",
      "PARAM",
      [
        "storage",
        "002ba412",
        null,
        "string"
      ]
    ],
    [
      "00578aec",
      "PARAM",
      [
        "storage",
        "002aea75",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00578ae4",
      "PARAM",
      [
        "storage",
        "002bb146",
        null,
        "string"
      ]
    ],
    [
      "00578aec",
      "PARAM",
      [
        "storage",
        "002af72c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005768cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-005768cc) · [`00576880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-00576880) · [`00576888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-00576888)
- 新版 [`00578afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578aa0.md#insn-00578afc) · [`00578ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578aa0.md#insn-00578ab0) · [`00578ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578aa0.md#insn-00578ab8)

~~~diff
- 005768cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005768cc ["INT_ADD", "register:40f0:8", ["const:5768cc:8", "const:4:8"]]
- 005768cc ["CALLIND", null, ["register:0:8"]]
+ 00578afc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00578afc ["INT_ADD", "register:40f0:8", ["const:578afc:8", "const:4:8"]]
+ 00578afc ["CALLIND", null, ["register:0:8"]]
- 005768cc bytes 00013fd6
+ 00578afc bytes 00013fd6
- 00576880 ["INT_ADD", "register:40f0:8", ["const:576880:8", "const:4:8"]]
- 00576880 ["CALL", null, ["callee:0058b40c:8"]]
+ 00578ab0 ["INT_ADD", "register:40f0:8", ["const:578ab0:8", "const:4:8"]]
+ 00578ab0 ["CALL", null, ["callee:0058b40c:8"]]
- 00576880 bytes 574a0094
+ 00578ab0 bytes 574a0094
- 00576888 ["INT_ADD", "register:40f0:8", ["const:576888:8", "const:4:8"]]
- 00576888 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00578ab8 ["INT_ADD", "register:40f0:8", ["const:578ab8:8", "const:4:8"]]
+ 00578ab8 ["CALL", null, ["callee:0058b6fc:8"]]
- 00576888 bytes 114b0094
+ 00578ab8 bytes 114b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f168ac76347b1d5e77cbf6d5dd56e79"></a>

### [`0057692c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md) → [`00578b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b5c.md) FUN_00578b5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00552f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f9c.md) · 呼出先 8件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578b98",
      "incomplete_value": true,
      "site": "00578bb0",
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
                "const:cba:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576968",
      "incomplete_value": true,
      "site": "00576980",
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
                "const:efb:8"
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
      "00578b98",
      "READ",
      [
        "storage",
        "002b4efb",
        null,
        "string"
      ]
    ],
    [
      "00578bb4",
      "DATA",
      [
        "storage",
        "00562928",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00578b98",
      "READ",
      [
        "storage",
        "002b5cba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576948) · [`00576950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576950) · [`00576958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576958)
- 新版 [`00578b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b5c.md#insn-00578b78) · [`00578b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b5c.md#insn-00578b80) · [`00578b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578b5c.md#insn-00578b88)

~~~diff
- 00576948 ["INT_ADD", "register:40f0:8", ["const:576948:8", "const:4:8"]]
- 00576948 ["CALL", null, ["callee:0058b40c:8"]]
+ 00578b78 ["INT_ADD", "register:40f0:8", ["const:578b78:8", "const:4:8"]]
+ 00578b78 ["CALL", null, ["callee:0058b40c:8"]]
- 00576948 bytes 254a0094
+ 00578b78 bytes 254a0094
- 00576950 ["INT_ADD", "register:40f0:8", ["const:576950:8", "const:4:8"]]
- 00576950 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00578b80 ["INT_ADD", "register:40f0:8", ["const:578b80:8", "const:4:8"]]
+ 00578b80 ["CALL", null, ["callee:0058b6fc:8"]]
- 00576950 bytes df4a0094
+ 00578b80 bytes df4a0094
- 00576958 ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 00578b88 ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 00576958 bytes e9e9ffd0
+ 00578b88 bytes e9e9ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04c2c2e06f6367c9a772914af9b56a94"></a>

### [`00576a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md) → [`00578ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578ca0.md) FUN_00578ca0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00576b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md) · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 1件 [`00578dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578dc8.md) · 呼出先 7件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.89% / 新版 95.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578cc8",
      "incomplete_value": true,
      "site": "00578ccc",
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
            "const:7b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576a98",
      "incomplete_value": true,
      "site": "00576a9c",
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
            "const:e90:8"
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
      "00578ccc",
      "DATA",
      [
        "storage",
        "00c6ce90",
        null,
        "undefined *"
      ]
    ],
    [
      "00578cf0",
      "READ",
      [
        "storage",
        "002a32ae",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578ccc",
      "DATA",
      [
        "storage",
        "00c707b0",
        null,
        "undefined *"
      ]
    ],
    [
      "00578cf0",
      "READ",
      [
        "storage",
        "002a3f9a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576a94) · [`00576a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576a98) · [`00576aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576aa0)
- 新版 [`00578cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578ca0.md#insn-00578cc4) · [`00578cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578ca0.md#insn-00578cc8) · [`00578cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578ca0.md#insn-00578cd0)

~~~diff
- 00576a94 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00578cc4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00576a94 bytes a83700d0
+ 00578cc4 bytes c8370090
- 00576a98 ["COPY", "tmp:0:8", ["const:e90:8"]]
- 00576a98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00576a98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00576a98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00578cc8 ["COPY", "tmp:0:8", ["const:7b0:8"]]
+ 00578cc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00578cc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00578cc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00576a98 bytes 08413a91
+ 00578cc8 bytes 08c11e91
- 00576aa0 ["INT_ADD", "register:40f0:8", ["const:576aa0:8", "const:4:8"]]
- 00576aa0 ["CALL", null, ["callee:0058b40c:8"]]
+ 00578cd0 ["INT_ADD", "register:40f0:8", ["const:578cd0:8", "const:4:8"]]
+ 00578cd0 ["CALL", null, ["callee:0058b40c:8"]]
- 00576aa0 bytes cf490094
+ 00578cd0 bytes cf490094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d4b19578500f1de98a61e3ef1caa157"></a>

### [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) → [`00578f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md) FUN_00578f3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)
- 新版 呼出元 3件 [`005798b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005798b8.md) [`00579e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/00579e80.md) [`0057a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a220.md) · 呼出先 10件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`0057e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578fb0",
      "incomplete_value": true,
      "site": "00578fb0",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:20f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576d80",
      "incomplete_value": true,
      "site": "00576d80",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:4fc:8"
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
      "definition_site": "00578fb4",
      "incomplete_value": true,
      "site": "00578fb4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00576d84",
      "incomplete_value": true,
      "site": "00576d84",
      "value": [
        "LOAD",
        "8",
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
      "00578fa0",
      "READ",
      [
        "storage",
        "002bb4fc",
        null,
        "string"
      ]
    ],
    [
      "00578fa8",
      "READ",
      [
        "storage",
        "002bb502",
        null,
        "string"
      ]
    ],
    [
      "00579018",
      "READ",
      [
        "storage",
        "002c1345",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578fa0",
      "READ",
      [
        "storage",
        "002bc20f",
        null,
        "string"
      ]
    ],
    [
      "00578fa8",
      "READ",
      [
        "storage",
        "002bc215",
        null,
        "string"
      ]
    ],
    [
      "00579018",
      "READ",
      [
        "storage",
        "002c2011",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d50) · [`00576d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d60) · [`00576d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d68)
- 新版 [`00578f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md#insn-00578f80) · [`00578f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md#insn-00578f90) · [`00578f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578f3c.md#insn-00578f98)

~~~diff
- 00576d50 ["INT_ADD", "register:40f0:8", ["const:576d50:8", "const:4:8"]]
- 00576d50 ["CALL", null, ["callee:0058b40c:8"]]
+ 00578f80 ["INT_ADD", "register:40f0:8", ["const:578f80:8", "const:4:8"]]
+ 00578f80 ["CALL", null, ["callee:0058b40c:8"]]
- 00576d50 bytes 23490094
+ 00578f80 bytes 23490094
- 00576d60 ["INT_ADD", "register:40f0:8", ["const:576d60:8", "const:4:8"]]
- 00576d60 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00578f90 ["INT_ADD", "register:40f0:8", ["const:578f90:8", "const:4:8"]]
+ 00578f90 ["CALL", null, ["callee:0058b6fc:8"]]
- 00576d60 bytes db490094
+ 00578f90 bytes db490094
- 00576d68 ["COPY", "register:4048:8", ["const:2bb000:8"]]
+ 00578f98 ["COPY", "register:4048:8", ["const:2bc000:8"]]
- 00576d68 bytes 29eaffb0
+ 00578f98 bytes 29eaff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c955c65f8b5444a0bb2b3979545be5bd"></a>

### [`00577278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md) → [`005794a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005794a8.md) FUN_005794a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 2件 [`005798b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005798b8.md) [`0057a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057a220.md) · 呼出先 10件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00579508",
      "incomplete_value": true,
      "site": "0057951c",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:472:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005772d8",
      "incomplete_value": true,
      "site": "005772ec",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:7a7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00579520",
      "incomplete_value": true,
      "site": "00579520",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005772f0",
      "incomplete_value": true,
      "site": "005772f0",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005794ec",
      "READ",
      [
        "storage",
        "002a4367",
        null,
        "string"
      ]
    ],
    [
      "005794f4",
      "READ",
      [
        "storage",
        "002a436d",
        null,
        "string"
      ]
    ],
    [
      "00579508",
      "READ",
      [
        "storage",
        "002a67a7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005794ec",
      "READ",
      [
        "storage",
        "002a5032",
        null,
        "string"
      ]
    ],
    [
      "005794f4",
      "READ",
      [
        "storage",
        "002a5038",
        null,
        "string"
      ]
    ],
    [
      "00579508",
      "READ",
      [
        "storage",
        "002a7472",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005772a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772a4) · [`005772ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772ac) · [`005772b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772b4)
- 新版 [`005794d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005794a8.md#insn-005794d4) · [`005794dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005794a8.md#insn-005794dc) · [`005794e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00579/005794a8.md#insn-005794e4)

~~~diff
- 005772a4 ["INT_ADD", "register:40f0:8", ["const:5772a4:8", "const:4:8"]]
- 005772a4 ["CALL", null, ["callee:0058b40c:8"]]
+ 005794d4 ["INT_ADD", "register:40f0:8", ["const:5794d4:8", "const:4:8"]]
+ 005794d4 ["CALL", null, ["callee:0058b40c:8"]]
- 005772a4 bytes ce470094
+ 005794d4 bytes ce470094
- 005772ac ["INT_ADD", "register:40f0:8", ["const:5772ac:8", "const:4:8"]]
- 005772ac ["CALL", null, ["callee:0058b6fc:8"]]
+ 005794dc ["INT_ADD", "register:40f0:8", ["const:5794dc:8", "const:4:8"]]
+ 005794dc ["CALL", null, ["callee:0058b6fc:8"]]
- 005772ac bytes 88480094
+ 005794dc bytes 88480094
- 005772b4 ["COPY", "register:4048:8", ["const:2a4000:8"]]
+ 005794e4 ["COPY", "register:4048:8", ["const:2a5000:8"]]
- 005772b4 bytes 69e9ffb0
+ 005794e4 bytes 69e9ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


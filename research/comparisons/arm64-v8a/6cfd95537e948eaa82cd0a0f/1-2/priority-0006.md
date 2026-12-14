# v16.0.4 → v16.1.0 · 最優先の変更候補 (6)

[一覧の目次](README.md)

<a id="compare-4a92d9b385c821ae6a910bc81c1b3ede"></a>

### [`00489134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489134.md) → [`0048b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b364.md) FUN_0048b364

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0048865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/0048865c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0048a88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a88c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0048b370",
      "incomplete_value": false,
      "site": "0048b374",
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
      "definition_site": "00489140",
      "incomplete_value": false,
      "site": "00489144",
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
      "0048b370",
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
      "0048b370",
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

- 旧版 [`00489144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489134.md#insn-00489144) · [`0048913c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489134.md#insn-0048913c) · [`00489140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489134.md#insn-00489140)
- 新版 [`0048b374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b364.md#insn-0048b374) · [`0048b36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b364.md#insn-0048b36c) · [`0048b370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b364.md#insn-0048b370)

~~~diff
- 00489144 ["INT_ADD", "register:40f0:8", ["const:489144:8", "const:4:8"]]
- 00489144 ["CALL", null, ["callee:0043dd18:8"]]
+ 0048b374 ["INT_ADD", "register:40f0:8", ["const:48b374:8", "const:4:8"]]
+ 0048b374 ["CALL", null, ["callee:0043dd18:8"]]
- 00489144 bytes 69cafe97
+ 0048b374 bytes 69cafe97
- 0048913c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0048b36c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0048913c bytes 60f1ffd0
+ 0048b36c bytes 60f1ffb0
- 00489140 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00489140 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00489140 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00489140 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0048b370 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0048b370 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0048b370 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0048b370 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00489140 bytes 001c3f91
+ 0048b370 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec19545a6e86d43d6e51f4fafe862050"></a>

### [`00489148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489148.md) → [`0048b378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b378.md) _INIT_19

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 83.05% / 新版 83.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 3件, `store_value` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048b3b4",
      "incomplete_value": true,
      "site": "0048b3d0",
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
      "definition_site": "00489184",
      "incomplete_value": true,
      "site": "004891a0",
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
      "definition_site": "0048b3d8",
      "incomplete_value": true,
      "site": "0048b3f4",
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
      "definition_site": "004891a8",
      "incomplete_value": true,
      "site": "004891c4",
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
      "definition_site": "0048b3f8",
      "incomplete_value": true,
      "site": "0048b414",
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
      "definition_site": "004891c8",
      "incomplete_value": true,
      "site": "004891e4",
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
      "0048b3b4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0048b3d8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0048b3f8",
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
      "0048b3b4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0048b3d8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0048b3f8",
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

- 旧版 [`004892a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489148.md#insn-004892a8) · [`0048937c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489148.md#insn-0048937c) · [`00489170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489148.md#insn-00489170)
- 新版 [`0048b4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b378.md#insn-0048b4d8) · [`0048b5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b378.md#insn-0048b5ac) · [`0048b3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b378.md#insn-0048b3a0)

~~~diff
- 004892a8 ["INT_ADD", "register:40f0:8", ["const:4892a8:8", "const:4:8"]]
- 004892a8 ["CALL", null, ["callee:0043dd98:8"]]
+ 0048b4d8 ["INT_ADD", "register:40f0:8", ["const:48b4d8:8", "const:4:8"]]
+ 0048b4d8 ["CALL", null, ["callee:0043dd98:8"]]
- 004892a8 bytes 30cafe97
+ 0048b4d8 bytes 30cafe97
- 0048937c ["INT_ADD", "register:40f0:8", ["const:48937c:8", "const:4:8"]]
- 0048937c ["CALL", null, ["callee:00c5ca80:8"]]
+ 0048b5ac ["INT_ADD", "register:40f0:8", ["const:48b5ac:8", "const:4:8"]]
+ 0048b5ac ["CALL", null, ["callee:00c5ca80:8"]]
- 0048937c bytes 793f1f94
+ 0048b5ac bytes 35451f94
- 00489170 ["COPY", "register:4098:8", ["const:ca6000:8"]]
+ 0048b3a0 ["COPY", "register:4098:8", ["const:ca9000:8"]]
- 00489170 bytes f34000b0
+ 0048b3a0 bytes f34000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22cf833fe4db623678714d8256fb0c19"></a>

### [`004894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/004894d8.md) → [`0048b708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b708.md) FUN_0048b708

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 0件 
- 新版 呼出元 6件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`00635c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/00635c2c.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048b714",
      "incomplete_value": true,
      "site": "0048b71c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004894e4",
      "incomplete_value": true,
      "site": "004894ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:290:8"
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
      "0048b714",
      "READ",
      [
        "storage",
        "002c4290",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0048b714",
      "READ",
      [
        "storage",
        "002c4f38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004894e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/004894d8.md#insn-004894e4)
- 新版 [`0048b714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b708.md#insn-0048b714)

~~~diff
- 004894e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:290:8"]]
- 004894e4 ["LOAD", "register:5020:8", ["const:1b1:8", "tmp:0:8"]]
- 004894e4 ["COPY", "register:5028:8", ["const:0:8"]]
- 004894e4 ["COPY", "register:5030:8", ["const:0:8"]]
+ 0048b714 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f38:8"]]
+ 0048b714 ["LOAD", "register:5020:8", ["const:1b1:8", "tmp:0:8"]]
+ 0048b714 ["COPY", "register:5028:8", ["const:0:8"]]
+ 0048b714 ["COPY", "register:5030:8", ["const:0:8"]]
- 004894e4 bytes 014941fd
+ 0048b714 bytes 019d47fd
~~~


<a id="compare-a53702589ea3e35433918cba8aa3198f"></a>

### [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) → [`0048b764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md) FUN_0048b764

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00489504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489504.md) [`00635ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md) · 呼出先 15件 [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004884e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004884e8.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 2件 [`0048b734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b734.md) [`00637f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637f28.md) · 呼出先 15件 [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048a718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a718.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_destination` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0048b7a4",
      "incomplete_value": false,
      "site": "0048b7ac",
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
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00489574",
      "incomplete_value": false,
      "site": "0048957c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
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
      "definition_site": "0048b96c",
      "incomplete_value": true,
      "site": "0048b970",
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
      "definition_site": "0048973c",
      "incomplete_value": true,
      "site": "00489740",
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
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048b968",
      "incomplete_value": true,
      "site": "0048b974",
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
      "definition_site": "00489738",
      "incomplete_value": true,
      "site": "00489744",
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
      "0048b7ac",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "0048b948",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00489a0c"
      ]
    ],
    [
      "0048b958",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0048b7ac",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "0048b948",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048bc3c"
      ]
    ],
    [
      "0048b958",
      "READ",
      [
        "storage",
        "00c9fc00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00489718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md#insn-00489718) · [`0048956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md#insn-0048956c) · [`00489570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md#insn-00489570)
- 新版 [`0048b948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md#insn-0048b948) · [`0048b79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md#insn-0048b79c) · [`0048b7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048b764.md#insn-0048b7a0)

~~~diff
- 00489718 ["INT_ADD", "register:40f0:8", ["const:489718:8", "const:4:8"]]
- 00489718 ["CALL", null, ["ram:489a0c:8"]]
+ 0048b948 ["INT_ADD", "register:40f0:8", ["const:48b948:8", "const:4:8"]]
+ 0048b948 ["CALL", null, ["ram:48bc3c:8"]]
- 00489718 bytes bd000094
+ 0048b948 bytes bd000094
- 0048956c ["INT_ADD", "register:40f0:8", ["const:48956c:8", "const:4:8"]]
- 0048956c ["CALL", null, ["callee:0048a3c0:8"]]
+ 0048b79c ["INT_ADD", "register:40f0:8", ["const:48b79c:8", "const:4:8"]]
+ 0048b79c ["CALL", null, ["callee:0048a3c0:8"]]
- 0048956c bytes 09fbff97
+ 0048b79c bytes 09fbff97
- 00489570 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 0048b7a0 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00489570 bytes e83e00b0
+ 0048b7a0 bytes e83e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ed9ef1e4000911277dc699a60a275d7"></a>

### [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) → [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) FUN_0048c510

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048aaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aaac.md) [`0048aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md) · 呼出先 21件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0048aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa00.md) [`0048aa5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aa5c.md) [`0048b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md) [`0048bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md)
- 新版 呼出元 2件 [`0048ccdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048ccdc.md) [`0048cdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cdd4.md) · 呼出先 21件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0048cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc30.md) [`0048cc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cc8c.md) [`0048db84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048db84.md) [`0048dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dd98.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 79.67% / 新版 79.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 9件, `call_target` 3件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0048c720",
      "incomplete_value": true,
      "site": "0048c724",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4000:8"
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
      "definition_site": "0048a4f0",
      "incomplete_value": true,
      "site": "0048a4f4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4000:8"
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
    "ordinal": 22,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0048c544",
      "incomplete_value": false,
      "site": "0048c550",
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
            "const:d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048a314",
      "incomplete_value": false,
      "site": "0048a320",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0048c560",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0048a330",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "0048c544",
      "PARAM",
      [
        "storage",
        "00ca6390",
        null,
        null
      ]
    ],
    [
      "0048c560",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "0048c564",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00493ce8"
      ]
    ]
  ],
  "added": [
    [
      "0048c544",
      "PARAM",
      [
        "storage",
        "00caa0d0",
        null,
        null
      ]
    ],
    [
      "0048c560",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "0048c564",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00495f18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048a320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md#insn-0048a320) · [`0048a330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md#insn-0048a330) · [`0048a334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md#insn-0048a334)
- 新版 [`0048c550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md#insn-0048c550) · [`0048c560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md#insn-0048c560) · [`0048c564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md#insn-0048c564)

~~~diff
- 0048a320 ["INT_ADD", "register:40f0:8", ["const:48a320:8", "const:4:8"]]
- 0048a320 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0048c550 ["INT_ADD", "register:40f0:8", ["const:48c550:8", "const:4:8"]]
+ 0048c550 ["CALL", null, ["callee:00c5cd30:8"]]
- 0048a320 bytes 3c3c1f94
+ 0048c550 bytes f8411f94
- 0048a330 ["INT_ADD", "register:40f0:8", ["const:48a330:8", "const:4:8"]]
- 0048a330 ["CALL", null, ["ram:48d068:8"]]
+ 0048c560 ["INT_ADD", "register:40f0:8", ["const:48c560:8", "const:4:8"]]
+ 0048c560 ["CALL", null, ["ram:48f298:8"]]
- 0048a330 bytes 4e0b0094
+ 0048c560 bytes 4e0b0094
- 0048a334 ["INT_ADD", "register:40f0:8", ["const:48a334:8", "const:4:8"]]
- 0048a334 ["CALL", null, ["ram:493ce8:8"]]
+ 0048c564 ["INT_ADD", "register:40f0:8", ["const:48c564:8", "const:4:8"]]
+ 0048c564 ["CALL", null, ["ram:495f18:8"]]
- 0048a334 bytes 6d260094
+ 0048c564 bytes 6d260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-866d8b8a8d0445633ba3d9625fcb7b8d"></a>

### [`0048aaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aaac.md) → [`0048ccdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048ccdc.md) FUN_0048ccdc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`006316f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316f4.md) [`0066daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066daa0.md) [`0073f248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073f/0073f248.md) [`0074cce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074c/0074cce4.md) [`00753c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00753/00753c88.md) · 呼出先 4件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 11件 [`0063373c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00633/0063373c.md) [`0066faec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066faec.md) [`0074135c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00741/0074135c.md) [`0074edf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074e/0074edf8.md) [`00755d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00755/00755d90.md) · 呼出先 4件 [`0048c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c510.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0048ccfc",
      "incomplete_value": false,
      "site": "0048cd0c",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048aacc",
      "incomplete_value": false,
      "site": "0048aadc",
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
            "const:300:8"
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
      "0048ccfc",
      "PARAM",
      [
        "storage",
        "00ca6300",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "0048ccfc",
      "PARAM",
      [
        "storage",
        "00caa040",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048aadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aaac.md#insn-0048aadc) · [`0048aac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aaac.md#insn-0048aac8) · [`0048aacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aaac.md#insn-0048aacc)
- 新版 [`0048cd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048ccdc.md#insn-0048cd0c) · [`0048ccf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048ccdc.md#insn-0048ccf8) · [`0048ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048ccdc.md#insn-0048ccfc)

~~~diff
- 0048aadc ["INT_ADD", "register:40f0:8", ["const:48aadc:8", "const:4:8"]]
- 0048aadc ["CALL", null, ["callee:0048c510:8"]]
+ 0048cd0c ["INT_ADD", "register:40f0:8", ["const:48cd0c:8", "const:4:8"]]
+ 0048cd0c ["CALL", null, ["callee:0048c510:8"]]
- 0048aadc bytes 01feff97
+ 0048cd0c bytes 01feff97
- 0048aac8 ["COPY", "register:4000:8", ["const:ca6000:8"]]
+ 0048ccf8 ["COPY", "register:4000:8", ["const:caa000:8"]]
- 0048aac8 bytes e0400090
+ 0048ccf8 bytes e04000d0
- 0048aacc ["COPY", "tmp:0:8", ["const:300:8"]]
- 0048aacc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0048aacc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0048aacc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0048ccfc ["COPY", "tmp:0:8", ["const:40:8"]]
+ 0048ccfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0048ccfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0048ccfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0048aacc bytes 00000c91
+ 0048ccfc bytes 00000191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76bbffe23835beec0f848f0ba1fd3641"></a>

### [`0048af90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md) → [`0048d1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md) FUN_0048d1c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008547fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/008547fc.md) · 呼出先 4件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`00489a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489a0c.md) [`0048adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md) [`0055e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e994.md)
- 新版 呼出元 1件 [`00856f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00856/00856f54.md) · 呼出先 4件 [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md) [`0048bc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048bc3c.md) [`0048cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md) [`00560bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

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
      "site": "0048d224",
      "value": [
        "leaf",
        "ram:48bc3c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0048aff4",
      "value": [
        "leaf",
        "ram:489a0c:8"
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
      "0048d224",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00489a0c"
      ]
    ]
  ],
  "added": [
    [
      "0048d224",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048bc3c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md#insn-0048aff4) · [`0048afa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md#insn-0048afa8) · [`0048afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md#insn-0048afe0)
- 新版 [`0048d224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md#insn-0048d224) · [`0048d1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md#insn-0048d1d8) · [`0048d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d1c0.md#insn-0048d210)

~~~diff
- 0048aff4 ["INT_ADD", "register:40f0:8", ["const:48aff4:8", "const:4:8"]]
- 0048aff4 ["CALL", null, ["ram:489a0c:8"]]
+ 0048d224 ["INT_ADD", "register:40f0:8", ["const:48d224:8", "const:4:8"]]
+ 0048d224 ["CALL", null, ["ram:48bc3c:8"]]
- 0048aff4 bytes 86faff97
+ 0048d224 bytes 86faff97
- 0048afa8 ["INT_ADD", "register:40f0:8", ["const:48afa8:8", "const:4:8"]]
- 0048afa8 ["CALL", null, ["callee:00560bc4:8"]]
+ 0048d1d8 ["INT_ADD", "register:40f0:8", ["const:48d1d8:8", "const:4:8"]]
+ 0048d1d8 ["CALL", null, ["callee:00560bc4:8"]]
- 0048afa8 bytes 7b4e0394
+ 0048d1d8 bytes 7b4e0394
- 0048afe0 ["INT_ADD", "register:40f0:8", ["const:48afe0:8", "const:4:8"]]
- 0048afe0 ["CALL", null, ["callee:0048cff0:8"]]
+ 0048d210 ["INT_ADD", "register:40f0:8", ["const:48d210:8", "const:4:8"]]
+ 0048d210 ["CALL", null, ["callee:0048cff0:8"]]
- 0048afe0 bytes 78ffff97
+ 0048d210 bytes 78ffff97
~~~


<a id="compare-6376b2c8e722e202d9e5b8858cde4658"></a>

### [`0048b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b700.md) → [`0048d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d930.md) FUN_0048d930

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00852ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852ab0.md) [`00b2d514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d514.md) · 呼出先 1件 [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 2件 [`00855210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/00855210.md) [`00b30e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30e50.md) · 呼出先 1件 [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0048d948",
      "incomplete_value": true,
      "site": "0048d948",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048b718",
      "incomplete_value": true,
      "site": "0048b718",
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
            "const:2e8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0048d964",
      "incomplete_value": true,
      "site": "0048d964",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048b734",
      "incomplete_value": true,
      "site": "0048b734",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0048d968",
      "incomplete_value": false,
      "site": "0048d968",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048b738",
      "incomplete_value": false,
      "site": "0048b738",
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
            "const:2f0:8"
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
      "0048d938",
      "READ",
      [
        "storage",
        "00ca62e8",
        null,
        "undefined2"
      ]
    ],
    [
      "0048d944",
      "PARAM",
      [
        "storage",
        "00ca62e8",
        null,
        "undefined2"
      ]
    ],
    [
      "0048d948",
      "WRITE",
      [
        "storage",
        "00ca62e8",
        null,
        "undefined2"
      ]
    ]
  ],
  "added": [
    [
      "0048d938",
      "READ",
      [
        "storage",
        "00caa028",
        null,
        "undefined2"
      ]
    ],
    [
      "0048d944",
      "PARAM",
      [
        "storage",
        "00caa028",
        null,
        "undefined2"
      ]
    ],
    [
      "0048d948",
      "WRITE",
      [
        "storage",
        "00caa028",
        null,
        "undefined2"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048b718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b700.md#insn-0048b718) · [`0048b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b700.md#insn-0048b700) · [`0048b708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b700.md#insn-0048b708)
- 新版 [`0048d948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d930.md#insn-0048d948) · [`0048d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d930.md#insn-0048d930) · [`0048d938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d930.md#insn-0048d938)

~~~diff
- 0048b718 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e8:8"]]
- 0048b718 ["COPY", "tmp:1:4", ["const:0:4"]]
- 0048b718 ["COPY", "tmp:2:4", ["tmp:1:4"]]
- 0048b718 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:2:2"]]
+ 0048d948 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:28:8"]]
+ 0048d948 ["COPY", "tmp:1:4", ["const:0:4"]]
+ 0048d948 ["COPY", "tmp:2:4", ["tmp:1:4"]]
+ 0048d948 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:2:2"]]
- 0048b718 bytes 1fd10579
+ 0048d948 bytes 1f510079
- 0048b700 ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 0048d930 ["COPY", "register:4040:8", ["const:caa000:8"]]
- 0048b700 bytes c84000f0
+ 0048d930 bytes e84000b0
- 0048b708 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e8:8"]]
- 0048b708 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 0048b708 ["INT_ZEXT", "register:4048:8", ["tmp:1:1"]]
+ 0048d938 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:28:8"]]
+ 0048d938 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 0048d938 ["INT_ZEXT", "register:4048:8", ["tmp:1:1"]]
- 0048b708 bytes 09a14b39
+ 0048d938 bytes 09a14039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91a19fb8865c89df7e5023121327b2a9"></a>

### [`0048b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md) → [`0048dae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md) FUN_0048dae4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0048b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md) [`00878f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878f8c.md) [`00ac9a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9a04.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`0048d970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d970.md) [`0087b774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087b774.md) [`00accd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accd64.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0048daf0",
      "incomplete_value": false,
      "site": "0048daf4",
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
      "definition_site": "0048b8c0",
      "incomplete_value": false,
      "site": "0048b8c4",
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
      "0048daf0",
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
      "0048daf0",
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

- 旧版 [`0048b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md#insn-0048b8c4) · [`0048b8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md#insn-0048b8bc) · [`0048b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md#insn-0048b8c0)
- 新版 [`0048daf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md#insn-0048daf4) · [`0048daec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md#insn-0048daec) · [`0048daf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md#insn-0048daf0)

~~~diff
- 0048b8c4 ["INT_ADD", "register:40f0:8", ["const:48b8c4:8", "const:4:8"]]
- 0048b8c4 ["CALL", null, ["callee:0043dd18:8"]]
+ 0048daf4 ["INT_ADD", "register:40f0:8", ["const:48daf4:8", "const:4:8"]]
+ 0048daf4 ["CALL", null, ["callee:0043dd18:8"]]
- 0048b8c4 bytes 89c0fe97
+ 0048daf4 bytes 89c0fe97
- 0048b8bc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0048daec ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0048b8bc bytes 60f1ff90
+ 0048daec bytes 40f1fff0
- 0048b8c0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0048b8c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0048b8c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0048b8c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0048daf0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0048daf0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0048daf0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0048daf0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0048b8c0 bytes 001c3f91
+ 0048daf0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec38a3bc8cee1f62b8459316f410fb64"></a>

### [`0048be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md) → [`0048e090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e090.md) _INIT_20

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`0048a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2d8.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00bfb424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`0048c508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c508.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00bfed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 28件, `store_value` 15件, `unresolved_call_alignment` 7件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048e0d0",
      "incomplete_value": true,
      "site": "0048e0ec",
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
      "definition_site": "0048bea0",
      "incomplete_value": true,
      "site": "0048bebc",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048e0f4",
      "incomplete_value": true,
      "site": "0048e110",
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
      "definition_site": "0048bec4",
      "incomplete_value": true,
      "site": "0048bee0",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048e114",
      "incomplete_value": true,
      "site": "0048e130",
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
      "definition_site": "0048bee4",
      "incomplete_value": true,
      "site": "0048bf00",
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
      "0048e0d0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0048e0f4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0048e114",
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
      "0048e0d0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0048e0f4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0048e114",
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

- 旧版 [`0048be8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md#insn-0048be8c) · [`0048be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md#insn-0048be90) · [`0048be98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md#insn-0048be98)
- 新版 [`0048e0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e090.md#insn-0048e0bc) · [`0048e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e090.md#insn-0048e0c0)

~~~diff
- 0048be8c ["COPY", "register:4098:8", ["const:ca6000:8"]]
+ 0048e0bc ["COPY", "register:4098:8", ["const:caa000:8"]]
- 0048be8c bytes d34000f0
+ 0048e0bc bytes f3400090
- 0048be90 ["COPY", "tmp:0:8", ["const:2d0:8"]]
- 0048be90 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0048be90 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0048be90 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 0048e0c0 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 0048e0c0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 0048e0c0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 0048e0c0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0048be90 bytes 73420b91
+ 0048e0c0 bytes 73420091
- 0048be98 ["COPY", "register:4048:8", ["const:2b7000:8"]]
- 0048be98 bytes 69f1ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0b63a05018d626b3d2bf2c4b9ff07d6"></a>

### [`0048c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md) → [`0048e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e5a0.md) FUN_0048e5a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`0048c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md) [`008b5df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b5/008b5df8.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`00945b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945b18.md) [`009a8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md) · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 6件 [`0048e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e5a0.md) [`008b85d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b8/008b85d8.md) [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) [`009497d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/009497d8.md) [`009abb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ab/009abb94.md) · 呼出先 23件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.69% / 新版 98.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0048e6f8",
      "incomplete_value": false,
      "site": "0048e700",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048c4c8",
      "incomplete_value": false,
      "site": "0048c4d0",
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
            "const:fce:8"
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
      "definition_site": "0048e7b4",
      "incomplete_value": false,
      "site": "0048e7bc",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048c584",
      "incomplete_value": false,
      "site": "0048c58c",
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
            "const:dd7:8"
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
      "definition_site": "0048e7cc",
      "incomplete_value": false,
      "site": "0048e7d8",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048c59c",
      "incomplete_value": false,
      "site": "0048c5a8",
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
            "const:f73:8"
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
      "0048e6f8",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "0048e7b4",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "0048e7cc",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0048e6f8",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "0048e7b4",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ],
    [
      "0048e7cc",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048c4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md#insn-0048c4d0) · [`0048c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md#insn-0048c58c) · [`0048c5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md#insn-0048c5a8)
- 新版 [`0048e700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e5a0.md#insn-0048e700) · [`0048e7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e5a0.md#insn-0048e7bc) · [`0048e7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048e5a0.md#insn-0048e7d8)

~~~diff
- 0048c4d0 ["INT_ADD", "register:40f0:8", ["const:48c4d0:8", "const:4:8"]]
- 0048c4d0 ["CALL", null, ["callee:00444434:8"]]
+ 0048e700 ["INT_ADD", "register:40f0:8", ["const:48e700:8", "const:4:8"]]
+ 0048e700 ["CALL", null, ["callee:00444434:8"]]
- 0048c4d0 bytes 4dd7fe97
+ 0048e700 bytes 4dd7fe97
- 0048c58c ["INT_ADD", "register:40f0:8", ["const:48c58c:8", "const:4:8"]]
- 0048c58c ["CALL", null, ["callee:00444434:8"]]
+ 0048e7bc ["INT_ADD", "register:40f0:8", ["const:48e7bc:8", "const:4:8"]]
+ 0048e7bc ["CALL", null, ["callee:00444434:8"]]
- 0048c58c bytes 1ed7fe97
+ 0048e7bc bytes 1ed7fe97
- 0048c5a8 ["INT_ADD", "register:40f0:8", ["const:48c5a8:8", "const:4:8"]]
- 0048c5a8 ["CALL", null, ["callee:00444d94:8"]]
+ 0048e7d8 ["INT_ADD", "register:40f0:8", ["const:48e7d8:8", "const:4:8"]]
+ 0048e7d8 ["CALL", null, ["callee:00444d94:8"]]
- 0048c5a8 bytes 6fd9fe97
+ 0048e7d8 bytes 6fd9fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-faadb3e15597944ba51751af81ebe817"></a>

### [`0048cca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048cca8.md) → [`0048eed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048eed8.md) _INIT_21

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 83.05% / 新版 83.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 3件, `store_value` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048ef14",
      "incomplete_value": true,
      "site": "0048ef30",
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
      "definition_site": "0048cce4",
      "incomplete_value": true,
      "site": "0048cd00",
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
      "definition_site": "0048ef38",
      "incomplete_value": true,
      "site": "0048ef54",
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
      "definition_site": "0048cd08",
      "incomplete_value": true,
      "site": "0048cd24",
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
      "definition_site": "0048ef58",
      "incomplete_value": true,
      "site": "0048ef74",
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
      "definition_site": "0048cd28",
      "incomplete_value": true,
      "site": "0048cd44",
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
      "0048ef14",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0048ef38",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0048ef58",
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
      "0048ef14",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0048ef38",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0048ef58",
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

- 旧版 [`0048ce08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048cca8.md#insn-0048ce08) · [`0048cedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048cca8.md#insn-0048cedc) · [`0048ccd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048cca8.md#insn-0048ccd0)
- 新版 [`0048f038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048eed8.md#insn-0048f038) · [`0048f10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048eed8.md#insn-0048f10c) · [`0048ef00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048e/0048eed8.md#insn-0048ef00)

~~~diff
- 0048ce08 ["INT_ADD", "register:40f0:8", ["const:48ce08:8", "const:4:8"]]
- 0048ce08 ["CALL", null, ["callee:0043dd98:8"]]
+ 0048f038 ["INT_ADD", "register:40f0:8", ["const:48f038:8", "const:4:8"]]
+ 0048f038 ["CALL", null, ["callee:0043dd98:8"]]
- 0048ce08 bytes 58bbfe97
+ 0048f038 bytes 58bbfe97
- 0048cedc ["INT_ADD", "register:40f0:8", ["const:48cedc:8", "const:4:8"]]
- 0048cedc ["CALL", null, ["callee:00c5ca80:8"]]
+ 0048f10c ["INT_ADD", "register:40f0:8", ["const:48f10c:8", "const:4:8"]]
+ 0048f10c ["CALL", null, ["callee:00c5ca80:8"]]
- 0048cedc bytes a1301f94
+ 0048f10c bytes 5d361f94
- 0048ccd0 ["COPY", "register:4098:8", ["const:ca6000:8"]]
+ 0048ef00 ["COPY", "register:4098:8", ["const:caa000:8"]]
- 0048ccd0 bytes d34000d0
+ 0048ef00 bytes f3400090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dba620c042c0c7323e2ab49cf96a31dd"></a>

### [`0048d2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d8.md) → [`0048f508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f508.md) FUN_0048f508

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0048d2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d4.md) · 呼出先 12件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)
- 新版 呼出元 1件 [`0048f504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f504.md) · 呼出先 12件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc00.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 92.53% / 新版 92.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048f570",
      "incomplete_value": true,
      "site": "0048f574",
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
      "definition_site": "0048d340",
      "incomplete_value": true,
      "site": "0048d344",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048f56c",
      "incomplete_value": true,
      "site": "0048f578",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0048d33c",
      "incomplete_value": true,
      "site": "0048d348",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0048f580",
      "incomplete_value": true,
      "site": "0048f580",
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
                "const:10:8"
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
      "definition_site": "0048d350",
      "incomplete_value": true,
      "site": "0048d350",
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
                "const:10:8"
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
    "ordinal": 15,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0048f55c",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "0048f560",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "0048f56c",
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
      "0048f55c",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "0048f560",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "0048f56c",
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

- 旧版 [`0048d3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d8.md#insn-0048d3e4) · [`0048d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d8.md#insn-0048d320) · [`0048d324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d2d8.md#insn-0048d324)
- 新版 [`0048f614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f508.md#insn-0048f614) · [`0048f550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f508.md#insn-0048f550) · [`0048f554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f508.md#insn-0048f554)

~~~diff
- 0048d3e4 ["INT_ADD", "register:40f0:8", ["const:48d3e4:8", "const:4:8"]]
- 0048d3e4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 0048f614 ["INT_ADD", "register:40f0:8", ["const:48f614:8", "const:4:8"]]
+ 0048f614 ["CALL", null, ["callee:00c5ced0:8"]]
- 0048d3e4 bytes 73301f94
+ 0048f614 bytes 2f361f94
- 0048d320 ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 0048f550 ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 0048d320 bytes 794000d0
+ 0048f550 bytes 99400090
- 0048d324 ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 0048f554 ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 0048d324 bytes 784000d0
+ 0048f554 bytes 98400090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fff2336da343f6cad95a91fc2c7e545"></a>

### [`0048d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md) → [`0048fad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fad0.md) FUN_0048fad0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 6件 [`0055f404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f404.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`00441200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441200.md) [`00a3c660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c660.md) · 呼出先 6件 [`00561634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561634.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md) [`00599bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.35% / 新版 99.35%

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
      "site": "0048fb1c",
      "value": [
        "leaf",
        "ram:561634:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0048d8ec",
      "value": [
        "leaf",
        "ram:55f404:8"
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
      "0048fb1c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0055f404"
      ]
    ]
  ],
  "added": [
    [
      "0048fb1c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00561634"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048d8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d8ec) · [`0048d8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d8d4) · [`0048d900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d900)
- 新版 [`0048fb1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fad0.md#insn-0048fb1c) · [`0048fb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fad0.md#insn-0048fb04) · [`0048fb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048fad0.md#insn-0048fb30)

~~~diff
- 0048d8ec ["INT_ADD", "register:40f0:8", ["const:48d8ec:8", "const:4:8"]]
- 0048d8ec ["CALL", null, ["ram:55f404:8"]]
+ 0048fb1c ["INT_ADD", "register:40f0:8", ["const:48fb1c:8", "const:4:8"]]
+ 0048fb1c ["CALL", null, ["ram:561634:8"]]
- 0048d8ec bytes c6460394
+ 0048fb1c bytes c6460394
- 0048d8d4 ["INT_ADD", "register:40f0:8", ["const:48d8d4:8", "const:4:8"]]
- 0048d8d4 ["CALL", null, ["callee:00599ba8:8"]]
+ 0048fb04 ["INT_ADD", "register:40f0:8", ["const:48fb04:8", "const:4:8"]]
+ 0048fb04 ["CALL", null, ["callee:00599ba8:8"]]
- 0048d8d4 bytes 29280494
+ 0048fb04 bytes 29280494
- 0048d900 ["INT_ADD", "register:40f0:8", ["const:48d900:8", "const:4:8"]]
- 0048d900 ["CALL", null, ["callee:00c58950:8"]]
+ 0048fb30 ["INT_ADD", "register:40f0:8", ["const:48fb30:8", "const:4:8"]]
+ 0048fb30 ["CALL", null, ["callee:00c58950:8"]]
- 0048d900 bytes c81d1f94
+ 0048fb30 bytes 88231f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3f6203ee1ec158c3561dad9772b9cd1"></a>

### [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) → [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) FUN_004902e0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00490ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md) [`00491740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md) [`00492c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0048d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md)
- 新版 呼出元 3件 [`004930d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md) [`00493970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md) [`00494e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494e4c.md) · 呼出先 12件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0048f314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f314.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490734.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 74.51% / 新版 74.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 17件, `call_target` 1件, `store_destination` 24件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 5件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00490328",
      "incomplete_value": true,
      "site": "00490328",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f4d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048e0f8",
      "incomplete_value": true,
      "site": "0048e0f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:23a:8"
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
      "definition_site": "0049031c",
      "incomplete_value": true,
      "site": "0049032c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0048e0ec",
      "incomplete_value": true,
      "site": "0048e0fc",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00490348",
      "incomplete_value": true,
      "site": "00490360",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:34c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048e118",
      "incomplete_value": true,
      "site": "0048e130",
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
                "const:681:8"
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
      "00490304",
      "READ",
      [
        "storage",
        "002bb23a",
        null,
        "string"
      ]
    ],
    [
      "0049031c",
      "READ",
      [
        "storage",
        "002bb241",
        null,
        "string"
      ]
    ],
    [
      "00490348",
      "READ",
      [
        "storage",
        "002a7681",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00490304",
      "READ",
      [
        "storage",
        "002bbf4d",
        null,
        "string"
      ]
    ],
    [
      "0049031c",
      "READ",
      [
        "storage",
        "002bbf54",
        null,
        "string"
      ]
    ],
    [
      "00490348",
      "READ",
      [
        "storage",
        "002a834c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048e188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md#insn-0048e188) · [`0048e258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md#insn-0048e258) · [`0048e2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md#insn-0048e2c0)
- 新版 [`004903b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md#insn-004903b8) · [`00490488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md#insn-00490488) · [`004904f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md#insn-004904f0)

~~~diff
- 0048e188 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048e188 ["INT_ADD", "register:40f0:8", ["const:48e188:8", "const:4:8"]]
- 0048e188 ["CALLIND", null, ["register:0:8"]]
+ 004903b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004903b8 ["INT_ADD", "register:40f0:8", ["const:4903b8:8", "const:4:8"]]
+ 004903b8 ["CALLIND", null, ["register:0:8"]]
- 0048e188 bytes 00013fd6
+ 004903b8 bytes 00013fd6
- 0048e258 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048e258 ["INT_ADD", "register:40f0:8", ["const:48e258:8", "const:4:8"]]
- 0048e258 ["CALLIND", null, ["register:0:8"]]
+ 00490488 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00490488 ["INT_ADD", "register:40f0:8", ["const:490488:8", "const:4:8"]]
+ 00490488 ["CALLIND", null, ["register:0:8"]]
- 0048e258 bytes 00013fd6
+ 00490488 bytes 00013fd6
- 0048e2c0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:440:8"]]
- 0048e2c0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0048e2c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 004904f0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:180:8"]]
+ 004904f0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 004904f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 0048e2c0 bytes bf2202f9
+ 004904f0 bytes bfc200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-246a4d40a46c5549bb123460bc1e2a58"></a>

### [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) → [`00491490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md) FUN_00491490

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 22件 [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`0065838c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/0065838c.md) [`006a9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9b7c.md) · 呼出先 17件 [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md)
- 新版 呼出元 22件 [`005c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c8fa4.md) [`00631144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00631/00631144.md) [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) [`0065a3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065a/0065a3d8.md) [`006abbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ab/006abbb4.md) · 呼出先 17件 [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`004911a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004911a8.md) [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md) [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 85.94% / 新版 85.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 5件, `call_target` 1件, `store_destination` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00491544",
      "incomplete_value": false,
      "site": "00491544",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048f314",
      "incomplete_value": false,
      "site": "0048f314",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00491614",
      "incomplete_value": true,
      "site": "00491614",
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
      "definition_site": "0048f3e4",
      "incomplete_value": true,
      "site": "0048f3e4",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00491614",
      "incomplete_value": false,
      "site": "00491614",
      "value": [
        "leaf",
        "const:491938:8"
      ]
    },
    "old": {
      "definition_site": "0048f3e4",
      "incomplete_value": false,
      "site": "0048f3e4",
      "value": [
        "leaf",
        "const:48f708:8"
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
      "0049153c",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00491544",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "004915b0",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0049153c",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "00491544",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "004915b0",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048f414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md#insn-0048f414) · [`0048f55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md#insn-0048f55c) · [`0048f2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md#insn-0048f2a4)
- 新版 [`00491644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md#insn-00491644) · [`0049178c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md#insn-0049178c) · [`004914d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md#insn-004914d4)

~~~diff
- 0048f414 ["INT_ADD", "register:40f0:8", ["const:48f414:8", "const:4:8"]]
- 0048f414 ["CALL", null, ["callee:00552fa4:8"]]
+ 00491644 ["INT_ADD", "register:40f0:8", ["const:491644:8", "const:4:8"]]
+ 00491644 ["CALL", null, ["callee:00552fa4:8"]]
- 0048f414 bytes 58060394
+ 00491644 bytes 58060394
- 0048f55c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048f55c ["INT_ADD", "register:40f0:8", ["const:48f55c:8", "const:4:8"]]
- 0048f55c ["CALLIND", null, ["register:0:8"]]
+ 0049178c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049178c ["INT_ADD", "register:40f0:8", ["const:49178c:8", "const:4:8"]]
+ 0049178c ["CALLIND", null, ["register:0:8"]]
- 0048f55c bytes 00013fd6
+ 0049178c bytes 00013fd6
- 0048f2a4 ["INT_ADD", "register:40f0:8", ["const:48f2a4:8", "const:4:8"]]
- 0048f2a4 ["CALL", null, ["callee:00552fa0:8"]]
+ 004914d4 ["INT_ADD", "register:40f0:8", ["const:4914d4:8", "const:4:8"]]
+ 004914d4 ["CALL", null, ["callee:00552fa0:8"]]
- 0048f2a4 bytes b3060394
+ 004914d4 bytes b3060394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24962fe7544352258d8f97b6d6d32e41"></a>

### [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md) → [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md) FUN_00491938

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 9件 [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) [`0049202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md) [`00492490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 9件 [`00491490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md) [`00492714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md) [`00492c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md) [`0049425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/0049425c.md) [`004946c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/004946c0.md) · 呼出先 3件 [`00552f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f9c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00491954",
      "incomplete_value": false,
      "site": "00491954",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048f724",
      "incomplete_value": false,
      "site": "0048f724",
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
            "const:450:8"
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
      "definition_site": "00491954",
      "incomplete_value": false,
      "site": "00491954",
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
                "const:190:8"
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
      "definition_site": "0048f724",
      "incomplete_value": false,
      "site": "0048f724",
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
                "const:450:8"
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00491958",
      "incomplete_value": true,
      "site": "00491958",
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
      "definition_site": "0048f728",
      "incomplete_value": true,
      "site": "0048f728",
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
      "00491950",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00491954",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00491954",
      "WRITE",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00491950",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "00491954",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "00491954",
      "WRITE",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048f714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f714) · [`0048f718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f718) · [`0048f71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f71c)
- 新版 [`00491944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md#insn-00491944) · [`00491948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md#insn-00491948) · [`0049194c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md#insn-0049194c)

~~~diff
- 0048f714 ["INT_ADD", "register:40f0:8", ["const:48f714:8", "const:4:8"]]
- 0048f714 ["CALL", null, ["callee:00552f9c:8"]]
+ 00491944 ["INT_ADD", "register:40f0:8", ["const:491944:8", "const:4:8"]]
+ 00491944 ["CALL", null, ["callee:00552f9c:8"]]
- 0048f714 bytes 96050394
+ 00491944 bytes 96050394
- 0048f718 ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 00491948 ["COPY", "register:4040:8", ["const:caa000:8"]]
- 0048f718 bytes a84000f0
+ 00491948 bytes c84000b0
- 0048f71c ["COPY", "tmp:0:8", ["const:450:8"]]
- 0048f71c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0048f71c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0048f71c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049194c ["COPY", "tmp:0:8", ["const:190:8"]]
+ 0049194c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049194c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049194c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0048f71c bytes 08411191
+ 0049194c bytes 08410691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e004025eb6ffb351aa4072a0380bdb8d"></a>

### [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) → [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md) FUN_00491a00

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 8件 [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) [`00490ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md) [`00491740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md) · 呼出先 17件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00446728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446728.md) [`00449b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md) [`00449d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d3c.md) [`00550d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d78.md)
- 新版 呼出元 8件 [`00491490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491490.md) [`00492714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md) [`00492c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md) [`004930d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md) [`00493970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md) · 呼出先 17件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00448958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00448/00448958.md) [`0044bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044b/0044bdcc.md) [`0044bf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044b/0044bf6c.md) [`00552fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fa8.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.81% / 新版 93.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_value` 16件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00491d64",
      "incomplete_value": true,
      "site": "00491d78",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:f67:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048fb34",
      "incomplete_value": true,
      "site": "0048fb48",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:2e7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00491d68",
      "incomplete_value": true,
      "site": "00491d7c",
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
      "definition_site": "0048fb38",
      "incomplete_value": true,
      "site": "0048fb4c",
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
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00491d6c",
      "incomplete_value": true,
      "site": "00491d80",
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
      "definition_site": "0048fb3c",
      "incomplete_value": true,
      "site": "0048fb50",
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
    "ordinal": 33,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00491b18",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00491be4",
      "PARAM",
      [
        "storage",
        "002ae679",
        null,
        "string"
      ]
    ],
    [
      "00491bf0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00446728"
      ]
    ]
  ],
  "added": [
    [
      "00491b18",
      "READ",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "00491be4",
      "PARAM",
      [
        "storage",
        "002af330",
        null,
        "string"
      ]
    ],
    [
      "00491bf0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00448958"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048f90c) · [`0048f9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048f9c0) · [`0048f898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048f898)
- 新版 [`00491b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md#insn-00491b3c) · [`00491bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md#insn-00491bf0) · [`00491ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md#insn-00491ac8)

~~~diff
- 0048f90c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048f90c ["INT_ADD", "register:40f0:8", ["const:48f90c:8", "const:4:8"]]
- 0048f90c ["CALLIND", null, ["register:0:8"]]
+ 00491b3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00491b3c ["INT_ADD", "register:40f0:8", ["const:491b3c:8", "const:4:8"]]
+ 00491b3c ["CALLIND", null, ["register:0:8"]]
- 0048f90c bytes 00013fd6
+ 00491b3c bytes 00013fd6
- 0048f9c0 ["INT_ADD", "register:40f0:8", ["const:48f9c0:8", "const:4:8"]]
- 0048f9c0 ["CALL", null, ["ram:446728:8"]]
+ 00491bf0 ["INT_ADD", "register:40f0:8", ["const:491bf0:8", "const:4:8"]]
+ 00491bf0 ["CALL", null, ["ram:448958:8"]]
- 0048f9c0 bytes 5adbfe97
+ 00491bf0 bytes 5adbfe97
- 0048f898 ["INT_ADD", "register:40f0:8", ["const:48f898:8", "const:4:8"]]
- 0048f898 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00491ac8 ["INT_ADD", "register:40f0:8", ["const:491ac8:8", "const:4:8"]]
+ 00491ac8 ["CALL", null, ["callee:00c5cc20:8"]]
- 0048f898 bytes 9a261f94
+ 00491ac8 bytes 562c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a7f0e61fe7e233fb4f60a32abb6e88f"></a>

### [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) → [`00492714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md) FUN_00492714

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 21件 [`0046ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce74.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 21件 [`0046f0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0a4.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`004911a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004911a8.md) [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 87.59% / 新版 87.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `call_target` 2件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00492778",
      "incomplete_value": true,
      "site": "0049278c",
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
                "const:f96:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490548",
      "incomplete_value": true,
      "site": "0049055c",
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
                "const:1b6:8"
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
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00492850",
      "incomplete_value": false,
      "site": "00492850",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490620",
      "incomplete_value": false,
      "site": "00490620",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004928f8",
      "incomplete_value": true,
      "site": "004928f8",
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
      "definition_site": "004906c8",
      "incomplete_value": true,
      "site": "004906c8",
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
      "00492778",
      "READ",
      [
        "storage",
        "002b71b6",
        null,
        "string"
      ]
    ],
    [
      "0049279c",
      "READ",
      [
        "storage",
        "002c3e38",
        null,
        "undefined8"
      ]
    ],
    [
      "004927c4",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00492778",
      "READ",
      [
        "storage",
        "002b7f96",
        null,
        "string"
      ]
    ],
    [
      "0049279c",
      "READ",
      [
        "storage",
        "002c4ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "004927c4",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-0049059c) · [`004906fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-004906fc) · [`00490844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-00490844)
- 新版 [`004927cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md#insn-004927cc) · [`0049292c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md#insn-0049292c) · [`00492a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492714.md#insn-00492a74)

~~~diff
- 0049059c ["INT_ADD", "register:40f0:8", ["const:49059c:8", "const:4:8"]]
- 0049059c ["CALL", null, ["ram:46ce74:8"]]
+ 004927cc ["INT_ADD", "register:40f0:8", ["const:4927cc:8", "const:4:8"]]
+ 004927cc ["CALL", null, ["ram:46f0a4:8"]]
- 0049059c bytes 3672ff97
+ 004927cc bytes 3672ff97
- 004906fc ["INT_ADD", "register:40f0:8", ["const:4906fc:8", "const:4:8"]]
- 004906fc ["CALL", null, ["callee:00552fa4:8"]]
+ 0049292c ["INT_ADD", "register:40f0:8", ["const:49292c:8", "const:4:8"]]
+ 0049292c ["CALL", null, ["callee:00552fa4:8"]]
- 004906fc bytes 9e010394
+ 0049292c bytes 9e010394
- 00490844 ["COPY", "register:0:8", ["register:4040:8"]]
- 00490844 ["INT_ADD", "register:40f0:8", ["const:490844:8", "const:4:8"]]
- 00490844 ["CALLIND", null, ["register:0:8"]]
+ 00492a74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492a74 ["INT_ADD", "register:40f0:8", ["const:492a74:8", "const:4:8"]]
+ 00492a74 ["CALLIND", null, ["register:0:8"]]
- 00490844 bytes 00013fd6
+ 00492a74 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f62c2d804d3e1e056ce069ce224efbb"></a>

### [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) → [`00492c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md) FUN_00492c3c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00981bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981bd0.md) · 呼出先 17件 [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md)
- 新版 呼出元 1件 [`00984dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00984/00984dac.md) · 呼出先 17件 [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`004911a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004911a8.md) [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md) [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 4件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00492d20",
      "incomplete_value": false,
      "site": "00492d20",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490af0",
      "incomplete_value": false,
      "site": "00490af0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00492db4",
      "incomplete_value": true,
      "site": "00492db4",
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
      "definition_site": "00490b84",
      "incomplete_value": true,
      "site": "00490b84",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00492db4",
      "incomplete_value": false,
      "site": "00492db4",
      "value": [
        "leaf",
        "const:491938:8"
      ]
    },
    "old": {
      "definition_site": "00490b84",
      "incomplete_value": false,
      "site": "00490b84",
      "value": [
        "leaf",
        "const:48f708:8"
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
      "00492cac",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00492cb4",
      "READ",
      [
        "storage",
        "00ca5fd4",
        null,
        "undefined4"
      ]
    ],
    [
      "00492d18",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00492cac",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ],
    [
      "00492cb4",
      "READ",
      [
        "storage",
        "00ca9d14",
        null,
        "undefined4"
      ]
    ],
    [
      "00492d18",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00490ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490ad8) · [`00490cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490cf8) · [`00490a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490a50)
- 新版 [`00492d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md#insn-00492d08) · [`00492f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md#insn-00492f28) · [`00492c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00492/00492c3c.md#insn-00492c80)

~~~diff
- 00490ad8 ["INT_ADD", "register:40f0:8", ["const:490ad8:8", "const:4:8"]]
- 00490ad8 ["CALL", null, ["callee:00552fac:8"]]
+ 00492d08 ["INT_ADD", "register:40f0:8", ["const:492d08:8", "const:4:8"]]
+ 00492d08 ["CALL", null, ["callee:00552fac:8"]]
- 00490ad8 bytes a9000394
+ 00492d08 bytes a9000394
- 00490cf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00490cf8 ["INT_ADD", "register:40f0:8", ["const:490cf8:8", "const:4:8"]]
- 00490cf8 ["CALLIND", null, ["register:0:8"]]
+ 00492f28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492f28 ["INT_ADD", "register:40f0:8", ["const:492f28:8", "const:4:8"]]
+ 00492f28 ["CALLIND", null, ["register:0:8"]]
- 00490cf8 bytes 00013fd6
+ 00492f28 bytes 00013fd6
- 00490a50 ["INT_ADD", "register:40f0:8", ["const:490a50:8", "const:4:8"]]
- 00490a50 ["CALL", null, ["callee:00552fa0:8"]]
+ 00492c80 ["INT_ADD", "register:40f0:8", ["const:492c80:8", "const:4:8"]]
+ 00492c80 ["CALL", null, ["callee:00552fa0:8"]]
- 00490a50 bytes c8000394
+ 00492c80 bytes c8000394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a9330aec8588df1cdf5b3995f6efd6b"></a>

### [`00490ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md) → [`004930d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md) FUN_004930d4

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0088d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md) · 呼出先 21件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md) [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md)
- 新版 呼出元 3件 [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00890000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md) · 呼出先 21件 [`0046f0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0ac.md) [`0046f0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0fc.md) [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490a90.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 89.27% / 新版 89.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0049315c",
      "incomplete_value": false,
      "site": "0049315c",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490f2c",
      "incomplete_value": false,
      "site": "00490f2c",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004934a0",
      "incomplete_value": false,
      "site": "004934a0",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491270",
      "incomplete_value": false,
      "site": "00491270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:e88:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00493560",
      "incomplete_value": true,
      "site": "00493574",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f5d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491330",
      "incomplete_value": true,
      "site": "00491344",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:24a:8"
              ]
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
      "00493154",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "0049315c",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00493200",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00493154",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "0049315c",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "00493200",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00491550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00491550) · [`00490ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00490ee4) · [`00490f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00490f14)
- 新版 [`00493780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md#insn-00493780) · [`00493114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md#insn-00493114) · [`00493144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/004930d4.md#insn-00493144)

~~~diff
- 00491550 ["COPY", "register:0:8", ["register:4040:8"]]
- 00491550 ["INT_ADD", "register:40f0:8", ["const:491550:8", "const:4:8"]]
- 00491550 ["CALLIND", null, ["register:0:8"]]
+ 00493780 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00493780 ["INT_ADD", "register:40f0:8", ["const:493780:8", "const:4:8"]]
+ 00493780 ["CALLIND", null, ["register:0:8"]]
- 00491550 bytes 00013fd6
+ 00493780 bytes 00013fd6
- 00490ee4 ["INT_ADD", "register:40f0:8", ["const:490ee4:8", "const:4:8"]]
- 00490ee4 ["CALL", null, ["callee:00552fa0:8"]]
+ 00493114 ["INT_ADD", "register:40f0:8", ["const:493114:8", "const:4:8"]]
+ 00493114 ["CALL", null, ["callee:00552fa0:8"]]
- 00490ee4 bytes a3ff0294
+ 00493114 bytes a3ff0294
- 00490f14 ["INT_ADD", "register:40f0:8", ["const:490f14:8", "const:4:8"]]
- 00490f14 ["CALL", null, ["callee:00552fac:8"]]
+ 00493144 ["INT_ADD", "register:40f0:8", ["const:493144:8", "const:4:8"]]
+ 00493144 ["CALL", null, ["callee:00552fac:8"]]
- 00490f14 bytes 9aff0294
+ 00493144 bytes 9aff0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bdce095cc74af3586588c2b168d1d19"></a>

### [`00491740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md) → [`00493970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md) FUN_00493970

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`008405c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008405c4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00870c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00870/00870c88.md) · 呼出先 20件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) [`00494320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494320.md)
- 新版 呼出元 3件 [`00842d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00842/00842d00.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00873478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00873/00873478.md) · 呼出先 20件 [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490a90.md) [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md) [`00496550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496550.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 87.84% / 新版 87.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00493a24",
      "incomplete_value": false,
      "site": "00493a24",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004917f4",
      "incomplete_value": false,
      "site": "004917f4",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00493d9c",
      "incomplete_value": false,
      "site": "00493d9c",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491b6c",
      "incomplete_value": false,
      "site": "00491b6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f88:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00493e48",
      "incomplete_value": true,
      "site": "00493e64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f5d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491c18",
      "incomplete_value": true,
      "site": "00491c34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:24a:8"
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
      "00493a1c",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00493a24",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00493ab0",
      "READ",
      [
        "storage",
        "002c4450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00493a1c",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "00493a24",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "00493ab0",
      "READ",
      [
        "storage",
        "002c50f8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00491e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-00491e24) · [`00491784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-00491784) · [`004917dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-004917dc)
- 新版 [`00494054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md#insn-00494054) · [`004939b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md#insn-004939b4) · [`00493a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00493/00493970.md#insn-00493a0c)

~~~diff
- 00491e24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00491e24 ["INT_ADD", "register:40f0:8", ["const:491e24:8", "const:4:8"]]
- 00491e24 ["CALLIND", null, ["register:0:8"]]
+ 00494054 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494054 ["INT_ADD", "register:40f0:8", ["const:494054:8", "const:4:8"]]
+ 00494054 ["CALLIND", null, ["register:0:8"]]
- 00491e24 bytes 00013fd6
+ 00494054 bytes 00013fd6
- 00491784 ["INT_ADD", "register:40f0:8", ["const:491784:8", "const:4:8"]]
- 00491784 ["CALL", null, ["callee:00552fa0:8"]]
+ 004939b4 ["INT_ADD", "register:40f0:8", ["const:4939b4:8", "const:4:8"]]
+ 004939b4 ["CALL", null, ["callee:00552fa0:8"]]
- 00491784 bytes 7bfd0294
+ 004939b4 bytes 7bfd0294
- 004917dc ["INT_ADD", "register:40f0:8", ["const:4917dc:8", "const:4:8"]]
- 004917dc ["CALL", null, ["callee:00552fac:8"]]
+ 00493a0c ["INT_ADD", "register:40f0:8", ["const:493a0c:8", "const:4:8"]]
+ 00493a0c ["CALL", null, ["callee:00552fac:8"]]
- 004917dc bytes 68fd0294
+ 00493a0c bytes 68fd0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-625981204d61d12e9543905ed1f36da4"></a>

### [`0049202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md) → [`0049425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/0049425c.md) FUN_0049425c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0062bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062bb14.md) · 呼出先 17件 [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)
- 新版 呼出元 1件 [`0062db5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062d/0062db5c.md) · 呼出先 17件 [`0046f0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0fc.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`004911a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004911a8.md) [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 86.15% / 新版 86.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004942e0",
      "incomplete_value": false,
      "site": "004942e0",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004920b0",
      "incomplete_value": false,
      "site": "004920b0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004943a4",
      "incomplete_value": true,
      "site": "004943a4",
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
      "definition_site": "00492174",
      "incomplete_value": true,
      "site": "00492174",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004943a4",
      "incomplete_value": false,
      "site": "004943a4",
      "value": [
        "leaf",
        "const:491938:8"
      ]
    },
    "old": {
      "definition_site": "00492174",
      "incomplete_value": false,
      "site": "00492174",
      "value": [
        "leaf",
        "const:48f708:8"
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
      "004942d8",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "004942e0",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "0049434c",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004942d8",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "004942e0",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "0049434c",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-00492148) · [`004922c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-004922c8) · [`0049206c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-0049206c)
- 新版 [`00494378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/0049425c.md#insn-00494378) · [`004944f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/0049425c.md#insn-004944f8) · [`0049429c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/0049425c.md#insn-0049429c)

~~~diff
- 00492148 ["INT_ADD", "register:40f0:8", ["const:492148:8", "const:4:8"]]
- 00492148 ["CALL", null, ["callee:0046f0fc:8"]]
+ 00494378 ["INT_ADD", "register:40f0:8", ["const:494378:8", "const:4:8"]]
+ 00494378 ["CALL", null, ["callee:0046f0fc:8"]]
- 00492148 bytes 616bff97
+ 00494378 bytes 616bff97
- 004922c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004922c8 ["INT_ADD", "register:40f0:8", ["const:4922c8:8", "const:4:8"]]
- 004922c8 ["CALLIND", null, ["register:0:8"]]
+ 004944f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004944f8 ["INT_ADD", "register:40f0:8", ["const:4944f8:8", "const:4:8"]]
+ 004944f8 ["CALLIND", null, ["register:0:8"]]
- 004922c8 bytes 00013fd6
+ 004944f8 bytes 00013fd6
- 0049206c ["INT_ADD", "register:40f0:8", ["const:49206c:8", "const:4:8"]]
- 0049206c ["CALL", null, ["callee:00552fa0:8"]]
+ 0049429c ["INT_ADD", "register:40f0:8", ["const:49429c:8", "const:4:8"]]
+ 0049429c ["CALL", null, ["callee:00552fa0:8"]]
- 0049206c bytes 41fb0294
+ 0049429c bytes 41fb0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8342f4a1299a2b01b3e23ef9e149529"></a>

### [`00492490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md) → [`004946c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/004946c0.md) FUN_004946c0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 6件 [`006daa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006da/006daa84.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0089c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089c5f8.md) [`008daf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf6c.md) · 呼出先 17件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)
- 新版 呼出元 6件 [`006dcb68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dc/006dcb68.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`0089edd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089e/0089edd4.md) [`008dd750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd750.md) · 呼出先 17件 [`0046f0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0ac.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490ea0.md) [`004911a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/004911a8.md) [`00491938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491938.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 86.22% / 新版 86.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00494738",
      "incomplete_value": false,
      "site": "00494738",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00492508",
      "incomplete_value": false,
      "site": "00492508",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004947f0",
      "incomplete_value": true,
      "site": "004947f0",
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
      "definition_site": "004925c0",
      "incomplete_value": true,
      "site": "004925c0",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004947f0",
      "incomplete_value": false,
      "site": "004947f0",
      "value": [
        "leaf",
        "const:491938:8"
      ]
    },
    "old": {
      "definition_site": "004925c0",
      "incomplete_value": false,
      "site": "004925c0",
      "value": [
        "leaf",
        "const:48f708:8"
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
      "00494730",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00494738",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "004947a4",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00494730",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "00494738",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "004947a4",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-00492594) · [`00492718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-00492718) · [`004924c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-004924c4)
- 新版 [`004947c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/004946c0.md#insn-004947c4) · [`00494948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/004946c0.md#insn-00494948) · [`004946f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/004946c0.md#insn-004946f4)

~~~diff
- 00492594 ["INT_ADD", "register:40f0:8", ["const:492594:8", "const:4:8"]]
- 00492594 ["CALL", null, ["callee:0046f0ac:8"]]
+ 004947c4 ["INT_ADD", "register:40f0:8", ["const:4947c4:8", "const:4:8"]]
+ 004947c4 ["CALL", null, ["callee:0046f0ac:8"]]
- 00492594 bytes 3a6aff97
+ 004947c4 bytes 3a6aff97
- 00492718 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492718 ["INT_ADD", "register:40f0:8", ["const:492718:8", "const:4:8"]]
- 00492718 ["CALLIND", null, ["register:0:8"]]
+ 00494948 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494948 ["INT_ADD", "register:40f0:8", ["const:494948:8", "const:4:8"]]
+ 00494948 ["CALLIND", null, ["register:0:8"]]
- 00492718 bytes 00013fd6
+ 00494948 bytes 00013fd6
- 004924c4 ["INT_ADD", "register:40f0:8", ["const:4924c4:8", "const:4:8"]]
- 004924c4 ["CALL", null, ["callee:00552fa0:8"]]
+ 004946f4 ["INT_ADD", "register:40f0:8", ["const:4946f4:8", "const:4:8"]]
+ 004946f4 ["CALL", null, ["callee:00552fa0:8"]]
- 004924c4 bytes 2bfa0294
+ 004946f4 bytes 2bfa0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26c0e1ba30f1e87bb4a12c0e40f64ec6"></a>

### [`004928dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md) → [`00494b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494b0c.md) FUN_00494b0c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e15c.md) · 呼出先 1件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md)
- 新版 呼出元 1件 [`00b31a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31a98.md) · 呼出先 1件 [`0046f0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0ac.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00494b2c",
      "incomplete_value": true,
      "site": "00494b2c",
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
      "definition_site": "004928fc",
      "incomplete_value": true,
      "site": "004928fc",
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
      "definition_site": "00494bec",
      "incomplete_value": false,
      "site": "00494bf0",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004929bc",
      "incomplete_value": false,
      "site": "004929c0",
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
            "const:fb0:8"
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
      "definition_site": "00494c28",
      "incomplete_value": false,
      "site": "00494c2c",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004929f8",
      "incomplete_value": false,
      "site": "004929fc",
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
            "const:fb0:8"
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
      "00494b28",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00494b38",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00494b40",
      "READ",
      [
        "storage",
        "00ca5fdc",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00494b28",
      "READ",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "00494b38",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ],
    [
      "00494b40",
      "READ",
      [
        "storage",
        "00ca9d1c",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004929c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-004929c0) · [`004929fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-004929fc) · [`00492a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-00492a94)
- 新版 [`00494bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494b0c.md#insn-00494bf0) · [`00494c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494b0c.md#insn-00494c2c) · [`00494cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494b0c.md#insn-00494cc4)

~~~diff
- 004929c0 ["INT_ADD", "register:40f0:8", ["const:4929c0:8", "const:4:8"]]
- 004929c0 ["CALL", null, ["callee:0046f0ac:8"]]
+ 00494bf0 ["INT_ADD", "register:40f0:8", ["const:494bf0:8", "const:4:8"]]
+ 00494bf0 ["CALL", null, ["callee:0046f0ac:8"]]
- 004929c0 bytes 2f69ff97
+ 00494bf0 bytes 2f69ff97
- 004929fc ["INT_ADD", "register:40f0:8", ["const:4929fc:8", "const:4:8"]]
- 004929fc ["CALL", null, ["callee:0046f0ac:8"]]
+ 00494c2c ["INT_ADD", "register:40f0:8", ["const:494c2c:8", "const:4:8"]]
+ 00494c2c ["CALL", null, ["callee:0046f0ac:8"]]
- 004929fc bytes 2069ff97
+ 00494c2c bytes 2069ff97
- 00492a94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492a94 ["INT_ADD", "register:40f0:8", ["const:492a94:8", "const:4:8"]]
- 00492a94 ["CALLIND", null, ["register:0:8"]]
+ 00494cc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494cc4 ["INT_ADD", "register:40f0:8", ["const:494cc4:8", "const:4:8"]]
+ 00494cc4 ["CALLIND", null, ["register:0:8"]]
- 00492a94 bytes 00013fd6
+ 00494cc4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-120762b9292585a8bcbc94365c4ae8a4"></a>

### [`00492c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md) → [`00494e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494e4c.md) FUN_00494e4c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 29件 [`007af6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af6b4.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`0087338c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/0087338c.md) [`008735bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/008735bc.md) [`00880478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/00880478.md) · 呼出先 9件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) [`00494320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494320.md)
- 新版 呼出元 29件 [`007b2554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2554.md) [`00868c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868c6c.md) [`00875b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00875/00875b7c.md) [`00875dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00875/00875dac.md) [`00882c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882c60.md) · 呼出先 9件 [`004902e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/004902e0.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`00490a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490a90.md) [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md) [`00496550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496550.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.30% / 新版 84.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00494f08",
      "incomplete_value": true,
      "site": "00494f08",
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
      "definition_site": "00492cd8",
      "incomplete_value": true,
      "site": "00492cd8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00494f08",
      "incomplete_value": false,
      "site": "00494f08",
      "value": [
        "leaf",
        "const:490a90:8"
      ]
    },
    "old": {
      "definition_site": "00492cd8",
      "incomplete_value": false,
      "site": "00492cd8",
      "value": [
        "leaf",
        "const:48e860:8"
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00494f20",
      "incomplete_value": true,
      "site": "00494f20",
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
      "definition_site": "00492cf0",
      "incomplete_value": true,
      "site": "00492cf0",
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
              [
                "leaf",
                "const:c9c000:8"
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00494eec",
      "READ",
      [
        "storage",
        "00c9bff8",
        null,
        "pointer"
      ]
    ],
    [
      "00494ef0",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "00494f08",
      "DATA",
      [
        "storage",
        "00c66d28",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "00494eec",
      "READ",
      [
        "storage",
        "00c9fd18",
        null,
        "pointer"
      ]
    ],
    [
      "00494ef0",
      "READ",
      [
        "storage",
        "00c9fd20",
        null,
        "pointer"
      ]
    ],
    [
      "00494f08",
      "DATA",
      [
        "storage",
        "00c6a648",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md#insn-00492d0c) · [`00492c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md#insn-00492c70) · [`00492ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md#insn-00492ca8)
- 新版 [`00494f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494e4c.md#insn-00494f3c) · [`00494ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494e4c.md#insn-00494ea0) · [`00494ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00494/00494e4c.md#insn-00494ed8)

~~~diff
- 00492d0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00492d0c ["INT_ADD", "register:40f0:8", ["const:492d0c:8", "const:4:8"]]
- 00492d0c ["CALLIND", null, ["register:0:8"]]
+ 00494f3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494f3c ["INT_ADD", "register:40f0:8", ["const:494f3c:8", "const:4:8"]]
+ 00494f3c ["CALLIND", null, ["register:0:8"]]
- 00492d0c bytes 00013fd6
+ 00494f3c bytes 00013fd6
- 00492c70 ["INT_ADD", "register:40f0:8", ["const:492c70:8", "const:4:8"]]
- 00492c70 ["CALL", null, ["callee:00490658:8"]]
+ 00494ea0 ["INT_ADD", "register:40f0:8", ["const:494ea0:8", "const:4:8"]]
+ 00494ea0 ["CALL", null, ["callee:00490658:8"]]
- 00492c70 bytes eeedff97
+ 00494ea0 bytes eeedff97
- 00492ca8 ["INT_ADD", "register:40f0:8", ["const:492ca8:8", "const:4:8"]]
- 00492ca8 ["CALL", null, ["callee:00490658:8"]]
+ 00494ed8 ["INT_ADD", "register:40f0:8", ["const:494ed8:8", "const:4:8"]]
+ 00494ed8 ["CALL", null, ["callee:00490658:8"]]
- 00492ca8 bytes e0edff97
+ 00494ed8 bytes e0edff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c40dca8b3a67f2d4aecd02bfae1b7e1d"></a>

### [`00492e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md) → [`004950c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004950c0.md) FUN_004950c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00894ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00894/00894ef0.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008976cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/008976cc.md) · 呼出先 3件 [`00552f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f9c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 83.93% / 新版 83.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00495110",
      "incomplete_value": false,
      "site": "00495110",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00492ee0",
      "incomplete_value": false,
      "site": "00492ee0",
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
            "const:450:8"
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
      "definition_site": "00495110",
      "incomplete_value": false,
      "site": "00495110",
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
                "const:190:8"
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
      "definition_site": "00492ee0",
      "incomplete_value": false,
      "site": "00492ee0",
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
                "const:450:8"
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
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004950d8",
      "incomplete_value": true,
      "site": "004950d8",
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
      "definition_site": "00492ea8",
      "incomplete_value": true,
      "site": "00492ea8",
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
      "004950d4",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "004950f0",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "0049510c",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004950d4",
      "READ",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "004950f0",
      "READ",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "0049510c",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492e9c) · [`00492ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492ea4) · [`00492eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492eb8)
- 新版 [`004950cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004950c0.md#insn-004950cc) · [`004950d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004950c0.md#insn-004950d4) · [`004950e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004950c0.md#insn-004950e8)

~~~diff
- 00492e9c ["COPY", "register:40a0:8", ["const:ca6000:8"]]
+ 004950cc ["COPY", "register:40a0:8", ["const:caa000:8"]]
- 00492e9c bytes b4400090
+ 004950cc bytes b44000b0
- 00492ea4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:450:8"]]
- 00492ea4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004950d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:190:8"]]
+ 004950d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00492ea4 bytes 882a42f9
+ 004950d4 bytes 88ca40f9
- 00492eb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00492eb8 ["INT_ADD", "register:40f0:8", ["const:492eb8:8", "const:4:8"]]
- 00492eb8 ["CALLIND", null, ["register:0:8"]]
+ 004950e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004950e8 ["INT_ADD", "register:40f0:8", ["const:4950e8:8", "const:4:8"]]
+ 004950e8 ["CALLIND", null, ["register:0:8"]]
- 00492eb8 bytes 20013fd6
+ 004950e8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fa40dba2a7c3ae2cb58cb208e105935"></a>

### [`00492f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md) → [`004951a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004951a0.md) FUN_004951a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) [`008814f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/008814f8.md) [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 11件 [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) [`00883ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00883/00883ce0.md) [`008852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00885/008852ac.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 3件 [`00552f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f9c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004951c0",
      "incomplete_value": false,
      "site": "004951c0",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00492f90",
      "incomplete_value": false,
      "site": "00492f90",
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
            "const:450:8"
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
      "definition_site": "004951c0",
      "incomplete_value": false,
      "site": "004951c0",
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
                "const:190:8"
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
      "definition_site": "00492f90",
      "incomplete_value": false,
      "site": "00492f90",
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
                "const:450:8"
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
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004951c4",
      "incomplete_value": true,
      "site": "004951c4",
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
      "definition_site": "00492f94",
      "incomplete_value": true,
      "site": "00492f94",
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
      "004951bc",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "004951c0",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "004951c0",
      "WRITE",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004951bc",
      "READ",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ],
    [
      "004951c0",
      "WRITE",
      [
        "storage",
        "00caa190",
        null,
        "undefined8"
      ]
    ],
    [
      "004951c0",
      "WRITE",
      [
        "storage",
        "00caa198",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492f80) · [`00492f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492f84) · [`00492f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492f88)
- 新版 [`004951b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004951a0.md#insn-004951b0) · [`004951b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004951a0.md#insn-004951b4) · [`004951b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004951a0.md#insn-004951b8)

~~~diff
- 00492f80 ["INT_ADD", "register:40f0:8", ["const:492f80:8", "const:4:8"]]
- 00492f80 ["CALL", null, ["callee:00552f9c:8"]]
+ 004951b0 ["INT_ADD", "register:40f0:8", ["const:4951b0:8", "const:4:8"]]
+ 004951b0 ["CALL", null, ["callee:00552f9c:8"]]
- 00492f80 bytes 7bf70294
+ 004951b0 bytes 7bf70294
- 00492f84 ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 004951b4 ["COPY", "register:4040:8", ["const:caa000:8"]]
- 00492f84 bytes a8400090
+ 004951b4 bytes a84000b0
- 00492f88 ["COPY", "tmp:0:8", ["const:450:8"]]
- 00492f88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00492f88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00492f88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004951b8 ["COPY", "tmp:0:8", ["const:190:8"]]
+ 004951b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004951b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004951b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00492f88 bytes 08411191
+ 004951b8 bytes 08410691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67436de38532a1920582e0c3e5009b13"></a>

### [`00493378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md) → [`004955a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004955a8.md) FUN_004955a8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00493298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00878270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878270.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`004947f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947f4.md) [`004947f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947f8.md) [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md)
- 新版 呼出元 5件 [`004954c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004954c8.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`0087aa58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087aa58.md) · 呼出先 13件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00495874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495874.md) [`00496a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a24.md) [`00496a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a28.md) [`00552fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fb0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 86.54% / 新版 86.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 4件, `store_condition` 1件, `store_destination` 5件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004955f8",
      "incomplete_value": false,
      "site": "004955f8",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004933c8",
      "incomplete_value": false,
      "site": "004933c8",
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
            "const:4c0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00495614",
      "incomplete_value": false,
      "site": "00495614",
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
            "const:9a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004933e4",
      "incomplete_value": false,
      "site": "004933e4",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004956e0",
      "incomplete_value": true,
      "site": "004956e0",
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
            "const:208:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004934b0",
      "incomplete_value": true,
      "site": "004934b0",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004955e4",
      "READ",
      [
        "storage",
        "00ca64e0",
        null,
        "undefined1"
      ]
    ],
    [
      "004955f0",
      "READ",
      [
        "storage",
        "00ca64c0",
        null,
        "undefined4"
      ]
    ],
    [
      "004955f8",
      "WRITE",
      [
        "storage",
        "00ca64c0",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "004955e4",
      "READ",
      [
        "storage",
        "00caa220",
        null,
        "undefined1"
      ]
    ],
    [
      "004955f0",
      "READ",
      [
        "storage",
        "00caa200",
        null,
        "undefined4"
      ]
    ],
    [
      "004955f8",
      "WRITE",
      [
        "storage",
        "00caa200",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004933c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-004933c8) · [`004934b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-004934b0) · [`0049357c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-0049357c)
- 新版 [`004955f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004955a8.md#insn-004955f8) · [`004956e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004955a8.md#insn-004956e0) · [`004957ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004955a8.md#insn-004957ac)

~~~diff
- 004933c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4c0:8"]]
- 004933c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:4"]]
+ 004955f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:200:8"]]
+ 004955f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:4"]]
- 004933c8 bytes 15c104b9
+ 004955f8 bytes 150102b9
- 004934b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4c8:8"]]
- 004934b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 004956e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:208:8"]]
+ 004956e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 004934b0 bytes 096502f9
+ 004956e0 bytes 090501f9
- 0049357c ["INT_ADD", "register:40f0:8", ["const:49357c:8", "const:4:8"]]
- 0049357c ["CALL", null, ["callee:00c5caa0:8"]]
+ 004957ac ["INT_ADD", "register:40f0:8", ["const:4957ac:8", "const:4:8"]]
+ 004957ac ["CALL", null, ["callee:00c5caa0:8"]]
- 0049357c bytes 01171f94
+ 004957ac bytes bd1c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70a74c77bbac62381accbf1d7525a77b"></a>

### [`0049364c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md) → [`0049587c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/0049587c.md) FUN_0049587c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00870c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00870/00870c88.md) [`008844c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/008844c4.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 12件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`00494eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md) [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 10件 [`007b1c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b1c40.md) [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`00873478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00873/00873478.md) [`00886cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00886/00886cac.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 12件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00495874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495874.md) [`0049711c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049711c.md) [`00552fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fb0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 89.45% / 新版 89.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 4件, `store_condition` 1件, `store_destination` 5件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004958d4",
      "incomplete_value": false,
      "site": "004958d4",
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
            "const:228:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004936a4",
      "incomplete_value": false,
      "site": "004936a4",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049593c",
      "incomplete_value": false,
      "site": "0049593c",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049370c",
      "incomplete_value": false,
      "site": "0049370c",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00495a8c",
      "incomplete_value": true,
      "site": "00495a8c",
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
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049385c",
      "incomplete_value": true,
      "site": "0049385c",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004958bc",
      "READ",
      [
        "storage",
        "00ca6508",
        null,
        "undefined1"
      ]
    ],
    [
      "004958cc",
      "READ",
      [
        "storage",
        "00ca64e8",
        null,
        "undefined4"
      ]
    ],
    [
      "004958d4",
      "WRITE",
      [
        "storage",
        "00ca64e8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "004958bc",
      "READ",
      [
        "storage",
        "00caa248",
        null,
        "undefined1"
      ]
    ],
    [
      "004958cc",
      "READ",
      [
        "storage",
        "00caa228",
        null,
        "undefined4"
      ]
    ],
    [
      "004958d4",
      "WRITE",
      [
        "storage",
        "00caa228",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004936a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-004936a4) · [`0049385c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-0049385c) · [`00493918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-00493918)
- 新版 [`004958d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/0049587c.md#insn-004958d4) · [`00495a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/0049587c.md#insn-00495a8c) · [`00495b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/0049587c.md#insn-00495b48)

~~~diff
- 004936a4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e8:8"]]
- 004936a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c0:4"]]
+ 004958d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:228:8"]]
+ 004958d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c0:4"]]
- 004936a4 bytes 18e904b9
+ 004958d4 bytes 182902b9
- 0049385c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4f0:8"]]
- 0049385c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00495a8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
+ 00495a8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0049385c bytes 097902f9
+ 00495a8c bytes 091901f9
- 00493918 ["INT_ADD", "register:40f0:8", ["const:493918:8", "const:4:8"]]
- 00493918 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00495b48 ["INT_ADD", "register:40f0:8", ["const:495b48:8", "const:4:8"]]
+ 00495b48 ["CALL", null, ["callee:00c5caa0:8"]]
- 00493918 bytes 1a161f94
+ 00495b48 bytes d61b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69a1655cdac23d7e68e24865885a981a"></a>

### [`0049436c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md) → [`0049659c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049659c.md) FUN_0049659c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004965c4",
      "incomplete_value": true,
      "site": "004965c4",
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
      "definition_site": "00494394",
      "incomplete_value": true,
      "site": "00494394",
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
              [
                "leaf",
                "const:c9c000:8"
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
      "004965b8",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "004965c4",
      "DATA",
      [
        "storage",
        "00c66dd8",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004965b8",
      "READ",
      [
        "storage",
        "00c9fd20",
        null,
        "pointer"
      ]
    ],
    [
      "004965c4",
      "DATA",
      [
        "storage",
        "00c6a6f8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494380) · [`00494384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494384) · [`00494388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494388)
- 新版 [`004965b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049659c.md#insn-004965b0) · [`004965b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049659c.md#insn-004965b4) · [`004965b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049659c.md#insn-004965b8)

~~~diff
- 00494380 ["INT_ADD", "register:40f0:8", ["const:494380:8", "const:4:8"]]
- 00494380 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004965b0 ["INT_ADD", "register:40f0:8", ["const:4965b0:8", "const:4:8"]]
+ 004965b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00494380 bytes 90131f94
+ 004965b0 bytes 4c191f94
- 00494384 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004965b4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00494384 bytes 48400090
+ 004965b4 bytes 484000b0
- 00494388 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00494388 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004965b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d20:8"]]
+ 004965b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00494388 bytes 080140f9
+ 004965b8 bytes 089146f9
~~~


<a id="compare-8312cdf15e92871437f1e1ea7e481d2b"></a>

### [`004943a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md) → [`004965d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004965d4.md) FUN_004965d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "004965e4",
      "incomplete_value": true,
      "site": "004965e4",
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
      "definition_site": "004943b4",
      "incomplete_value": true,
      "site": "004943b4",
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
              [
                "leaf",
                "const:c9c000:8"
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
      "004965d8",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "004965e4",
      "DATA",
      [
        "storage",
        "00c66dd8",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004965d8",
      "READ",
      [
        "storage",
        "00c9fd20",
        null,
        "pointer"
      ]
    ],
    [
      "004965e4",
      "DATA",
      [
        "storage",
        "00c6a6f8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004943a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md#insn-004943a4) · [`004943a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md#insn-004943a8)
- 新版 [`004965d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004965d4.md#insn-004965d4) · [`004965d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004965d4.md#insn-004965d8)

~~~diff
- 004943a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004965d4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004943a4 bytes 48400090
+ 004965d4 bytes 484000b0
- 004943a8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 004943a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004965d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d20:8"]]
+ 004965d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004943a8 bytes 080140f9
+ 004965d8 bytes 089146f9
~~~


<a id="compare-7099859498ce8b0a79aec4356b8c8a45"></a>

### [`004943fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md) → [`0049662c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049662c.md) FUN_0049662c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0049664c",
      "incomplete_value": false,
      "site": "00496650",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049441c",
      "incomplete_value": false,
      "site": "00494420",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:e88:8"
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
      "00496650",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496650",
      "DATA",
      [
        "storage",
        "00c6a7a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md#insn-00494410) · [`00494418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md#insn-00494418) · [`0049441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md#insn-0049441c)
- 新版 [`00496640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049662c.md#insn-00496640) · [`00496648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049662c.md#insn-00496648) · [`0049664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049662c.md#insn-0049664c)

~~~diff
- 00494410 ["INT_ADD", "register:40f0:8", ["const:494410:8", "const:4:8"]]
- 00494410 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00496640 ["INT_ADD", "register:40f0:8", ["const:496640:8", "const:4:8"]]
+ 00496640 ["CALL", null, ["callee:00c5cae0:8"]]
- 00494410 bytes 6c131f94
+ 00496640 bytes 28191f94
- 00494418 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00496648 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494418 bytes 883e00d0
+ 00496648 bytes a83e0090
- 0049441c ["COPY", "tmp:0:8", ["const:e88:8"]]
- 0049441c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049441c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049441c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049664c ["COPY", "tmp:0:8", ["const:7a8:8"]]
+ 0049664c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049664c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049664c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049441c bytes 08213a91
+ 0049664c bytes 08a11e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-990455482ea6e56ef4382fecf5b07ec8"></a>

### [`00494434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494434.md) → [`00496664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496664.md) FUN_00496664

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00496668",
      "incomplete_value": false,
      "site": "0049666c",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494438",
      "incomplete_value": false,
      "site": "0049443c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:e88:8"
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
      "0049666c",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049666c",
      "DATA",
      [
        "storage",
        "00c6a7a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494434.md#insn-00494434) · [`00494438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494434.md#insn-00494438)
- 新版 [`00496664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496664.md#insn-00496664) · [`00496668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496664.md#insn-00496668)

~~~diff
- 00494434 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00496664 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494434 bytes 883e00d0
+ 00496664 bytes a83e0090
- 00494438 ["COPY", "tmp:0:8", ["const:e88:8"]]
- 00494438 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494438 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494438 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00496668 ["COPY", "tmp:0:8", ["const:7a8:8"]]
+ 00496668 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00496668 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00496668 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494438 bytes 08213a91
+ 00496668 bytes 08a11e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-688312c7226fbe41825df28b1fb0e7e0"></a>

### [`0049449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md) → [`004966cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004966cc.md) FUN_004966cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "004966ec",
      "incomplete_value": false,
      "site": "004966f0",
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
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004944bc",
      "incomplete_value": false,
      "site": "004944c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f08:8"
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
      "004966f0",
      "DATA",
      [
        "storage",
        "00c66f08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004966f0",
      "DATA",
      [
        "storage",
        "00c6a828",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004944b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md#insn-004944b0) · [`004944b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md#insn-004944b8) · [`004944bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md#insn-004944bc)
- 新版 [`004966e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004966cc.md#insn-004966e0) · [`004966e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004966cc.md#insn-004966e8) · [`004966ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004966cc.md#insn-004966ec)

~~~diff
- 004944b0 ["INT_ADD", "register:40f0:8", ["const:4944b0:8", "const:4:8"]]
- 004944b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004966e0 ["INT_ADD", "register:40f0:8", ["const:4966e0:8", "const:4:8"]]
+ 004966e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 004944b0 bytes 44131f94
+ 004966e0 bytes 00191f94
- 004944b8 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004966e8 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 004944b8 bytes 883e00d0
+ 004966e8 bytes a83e0090
- 004944bc ["COPY", "tmp:0:8", ["const:f08:8"]]
- 004944bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004944bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004944bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004966ec ["COPY", "tmp:0:8", ["const:828:8"]]
+ 004966ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004966ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004966ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004944bc bytes 08213c91
+ 004966ec bytes 08a12091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbea4fe456037007f27078625495ea2f"></a>

### [`004944d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004944d4.md) → [`00496704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496704.md) FUN_00496704

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00496708",
      "incomplete_value": false,
      "site": "0049670c",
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
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004944d8",
      "incomplete_value": false,
      "site": "004944dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f08:8"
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
      "0049670c",
      "DATA",
      [
        "storage",
        "00c66f08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049670c",
      "DATA",
      [
        "storage",
        "00c6a828",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004944d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004944d4.md#insn-004944d4) · [`004944d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004944d4.md#insn-004944d8)
- 新版 [`00496704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496704.md#insn-00496704) · [`00496708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496704.md#insn-00496708)

~~~diff
- 004944d4 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00496704 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 004944d4 bytes 883e00d0
+ 00496704 bytes a83e0090
- 004944d8 ["COPY", "tmp:0:8", ["const:f08:8"]]
- 004944d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004944d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004944d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00496708 ["COPY", "tmp:0:8", ["const:828:8"]]
+ 00496708 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00496708 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00496708 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004944d8 bytes 08213c91
+ 00496708 bytes 08a12091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-244ba0be7d40c9f8126bef0f9ab5ed63"></a>

### [`0049453c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md) → [`0049676c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049676c.md) FUN_0049676c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0049678c",
      "incomplete_value": false,
      "site": "00496790",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049455c",
      "incomplete_value": false,
      "site": "00494560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "00496790",
      "DATA",
      [
        "storage",
        "00c66f88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496790",
      "DATA",
      [
        "storage",
        "00c6a8a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md#insn-00494550) · [`00494558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md#insn-00494558) · [`0049455c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md#insn-0049455c)
- 新版 [`00496780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049676c.md#insn-00496780) · [`00496788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049676c.md#insn-00496788) · [`0049678c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049676c.md#insn-0049678c)

~~~diff
- 00494550 ["INT_ADD", "register:40f0:8", ["const:494550:8", "const:4:8"]]
- 00494550 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00496780 ["INT_ADD", "register:40f0:8", ["const:496780:8", "const:4:8"]]
+ 00496780 ["CALL", null, ["callee:00c5cae0:8"]]
- 00494550 bytes 1c131f94
+ 00496780 bytes d8181f94
- 00494558 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00496788 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494558 bytes 883e00d0
+ 00496788 bytes a83e0090
- 0049455c ["COPY", "tmp:0:8", ["const:f88:8"]]
- 0049455c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049455c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049455c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049678c ["COPY", "tmp:0:8", ["const:8a8:8"]]
+ 0049678c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049678c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049678c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049455c bytes 08213e91
+ 0049678c bytes 08a12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6292cc3374ef56583a063691f60dd271"></a>

### [`00494574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494574.md) → [`004967a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004967a4.md) FUN_004967a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "004967a8",
      "incomplete_value": false,
      "site": "004967ac",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494578",
      "incomplete_value": false,
      "site": "0049457c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "004967ac",
      "DATA",
      [
        "storage",
        "00c66f88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004967ac",
      "DATA",
      [
        "storage",
        "00c6a8a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494574.md#insn-00494574) · [`00494578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494574.md#insn-00494578)
- 新版 [`004967a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004967a4.md#insn-004967a4) · [`004967a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004967a4.md#insn-004967a8)

~~~diff
- 00494574 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004967a4 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494574 bytes 883e00d0
+ 004967a4 bytes a83e0090
- 00494578 ["COPY", "tmp:0:8", ["const:f88:8"]]
- 00494578 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494578 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494578 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004967a8 ["COPY", "tmp:0:8", ["const:8a8:8"]]
+ 004967a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004967a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004967a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494578 bytes 08213e91
+ 004967a8 bytes 08a12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b79dd409550ce0927a4ef9c8cff88c11"></a>

### [`004945dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md) → [`0049680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049680c.md) FUN_0049680c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0049682c",
      "incomplete_value": false,
      "site": "00496830",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004945fc",
      "incomplete_value": false,
      "site": "00494600",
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
            "const:8:8"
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
      "00496830",
      "DATA",
      [
        "storage",
        "00c67008",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496830",
      "DATA",
      [
        "storage",
        "00c6a928",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004945f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945f0) · [`004945f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945f8) · [`004945fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945fc)
- 新版 [`00496820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049680c.md#insn-00496820) · [`00496828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049680c.md#insn-00496828) · [`0049682c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049680c.md#insn-0049682c)

~~~diff
- 004945f0 ["INT_ADD", "register:40f0:8", ["const:4945f0:8", "const:4:8"]]
- 004945f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00496820 ["INT_ADD", "register:40f0:8", ["const:496820:8", "const:4:8"]]
+ 00496820 ["CALL", null, ["callee:00c5cae0:8"]]
- 004945f0 bytes f4121f94
+ 00496820 bytes b0181f94
- 004945f8 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00496828 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 004945f8 bytes 883e00f0
+ 00496828 bytes a83e0090
- 004945fc ["COPY", "tmp:0:8", ["const:8:8"]]
- 004945fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004945fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004945fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049682c ["COPY", "tmp:0:8", ["const:928:8"]]
+ 0049682c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049682c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049682c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004945fc bytes 08210091
+ 0049682c bytes 08a12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b13ceca03683addbf2546dd61d92745e"></a>

### [`00494614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md) → [`00496844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496844.md) FUN_00496844

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00496848",
      "incomplete_value": false,
      "site": "0049684c",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494618",
      "incomplete_value": false,
      "site": "0049461c",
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
            "const:8:8"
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
      "0049684c",
      "DATA",
      [
        "storage",
        "00c67008",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049684c",
      "DATA",
      [
        "storage",
        "00c6a928",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md#insn-00494614) · [`00494618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md#insn-00494618)
- 新版 [`00496844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496844.md#insn-00496844) · [`00496848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496844.md#insn-00496848)

~~~diff
- 00494614 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00496844 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494614 bytes 883e00f0
+ 00496844 bytes a83e0090
- 00494618 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00494618 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494618 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494618 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00496848 ["COPY", "tmp:0:8", ["const:928:8"]]
+ 00496848 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00496848 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00496848 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494618 bytes 08210091
+ 00496848 bytes 08a12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c0386c6c99f9a1aa8126724481b6d60"></a>

### [`004947a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md) → [`004969d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004969d4.md) FUN_004969d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "004969f4",
      "incomplete_value": false,
      "site": "004969f8",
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
            "const:9a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004947c4",
      "incomplete_value": false,
      "site": "004947c8",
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
            "const:88:8"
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
      "004969f8",
      "DATA",
      [
        "storage",
        "00c67088",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004969f8",
      "DATA",
      [
        "storage",
        "00c6a9a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004947b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947b8) · [`004947c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947c0) · [`004947c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947c4)
- 新版 [`004969e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004969d4.md#insn-004969e8) · [`004969f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004969d4.md#insn-004969f0) · [`004969f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004969d4.md#insn-004969f4)

~~~diff
- 004947b8 ["INT_ADD", "register:40f0:8", ["const:4947b8:8", "const:4:8"]]
- 004947b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004969e8 ["INT_ADD", "register:40f0:8", ["const:4969e8:8", "const:4:8"]]
+ 004969e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004947b8 bytes 82121f94
+ 004969e8 bytes 3e181f94
- 004947c0 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 004969f0 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 004947c0 bytes 883e00f0
+ 004969f0 bytes a83e0090
- 004947c4 ["COPY", "tmp:0:8", ["const:88:8"]]
- 004947c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004947c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004947c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004969f4 ["COPY", "tmp:0:8", ["const:9a8:8"]]
+ 004969f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004969f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004969f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004947c4 bytes 08210291
+ 004969f4 bytes 08a12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-281542c7880bc958edf99f0d4335d66f"></a>

### [`004947dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md) → [`00496a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a0c.md) FUN_00496a0c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00496a10",
      "incomplete_value": false,
      "site": "00496a14",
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
            "const:9a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004947e0",
      "incomplete_value": false,
      "site": "004947e4",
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
            "const:88:8"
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
      "00496a14",
      "DATA",
      [
        "storage",
        "00c67088",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496a14",
      "DATA",
      [
        "storage",
        "00c6a9a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004947dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md#insn-004947dc) · [`004947e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md#insn-004947e0)
- 新版 [`00496a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a0c.md#insn-00496a0c) · [`00496a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a0c.md#insn-00496a10)

~~~diff
- 004947dc ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00496a0c ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 004947dc bytes 883e00f0
+ 00496a0c bytes a83e0090
- 004947e0 ["COPY", "tmp:0:8", ["const:88:8"]]
- 004947e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004947e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004947e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00496a10 ["COPY", "tmp:0:8", ["const:9a8:8"]]
+ 00496a10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00496a10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00496a10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004947e0 bytes 08210291
+ 00496a10 bytes 08a12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59f23051d9a2dd67f2e3ece85e0f0616"></a>

### [`00494d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md) → [`00496f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f3c.md) FUN_00496f3c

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
      "definition_site": "00496f48",
      "incomplete_value": false,
      "site": "00496f54",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494d18",
      "incomplete_value": false,
      "site": "00494d24",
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
            "const:118:8"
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
      "00496f54",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496f54",
      "DATA",
      [
        "storage",
        "00c6aa38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md#insn-00494d14) · [`00494d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md#insn-00494d18)
- 新版 [`00496f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f3c.md#insn-00496f44) · [`00496f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f3c.md#insn-00496f48)

~~~diff
- 00494d14 ["COPY", "register:4050:8", ["const:c67000:8"]]
+ 00496f44 ["COPY", "register:4050:8", ["const:c6a000:8"]]
- 00494d14 bytes 8a3e00f0
+ 00496f44 bytes aa3e0090
- 00494d18 ["COPY", "tmp:0:8", ["const:118:8"]]
- 00494d18 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00494d18 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00494d18 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00496f48 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 00496f48 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00496f48 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00496f48 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00494d18 bytes 4a610491
+ 00496f48 bytes 4ae12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2a8b941d0da2f1ed3e4b13c67022201"></a>

### [`00494d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md) → [`00496f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f80.md) FUN_00496f80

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
      "definition_site": "00496f98",
      "incomplete_value": false,
      "site": "00496fa4",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494d68",
      "incomplete_value": false,
      "site": "00494d74",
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
            "const:118:8"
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
      "00496fa4",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00496fa4",
      "DATA",
      [
        "storage",
        "00c6aa38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d64) · [`00494d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d68) · [`00494d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d98)
- 新版 [`00496f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f80.md#insn-00496f94) · [`00496f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f80.md#insn-00496f98) · [`00496fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496f80.md#insn-00496fc8)

~~~diff
- 00494d64 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00496f94 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494d64 bytes 883e00f0
+ 00496f94 bytes a83e0090
- 00494d68 ["COPY", "tmp:0:8", ["const:118:8"]]
- 00494d68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494d68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494d68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00496f98 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 00496f98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00496f98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00496f98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494d68 bytes 08610491
+ 00496f98 bytes 08e12891
- 00494d98 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494d98 ["INT_ADD", "register:40f0:8", ["const:494d98:8", "const:4:8"]]
- 00494d98 ["CALLIND", null, ["register:0:8"]]
+ 00496fc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00496fc8 ["INT_ADD", "register:40f0:8", ["const:496fc8:8", "const:4:8"]]
+ 00496fc8 ["CALLIND", null, ["register:0:8"]]
- 00494d98 bytes 00013fd6
+ 00496fc8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb5b0d91624bded8d1098fdd9605cfbc"></a>

### [`00494dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md) → [`00496fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496fdc.md) FUN_00496fdc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00497008",
      "incomplete_value": false,
      "site": "00497008",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494dd8",
      "incomplete_value": false,
      "site": "00494dd8",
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
            "const:118:8"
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
      "00497008",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497008",
      "DATA",
      [
        "storage",
        "00c6aa38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dc0) · [`00494dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dcc) · [`00494dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dd0)
- 新版 [`00496ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496fdc.md#insn-00496ff0) · [`00496ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496fdc.md#insn-00496ffc) · [`00497000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496fdc.md#insn-00497000)

~~~diff
- 00494dc0 ["INT_ADD", "register:40f0:8", ["const:494dc0:8", "const:4:8"]]
- 00494dc0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00496ff0 ["INT_ADD", "register:40f0:8", ["const:496ff0:8", "const:4:8"]]
+ 00496ff0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00494dc0 bytes 00111f94
+ 00496ff0 bytes bc161f94
- 00494dcc ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00496ffc ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494dcc bytes 883e00f0
+ 00496ffc bytes a83e0090
- 00494dd0 ["COPY", "tmp:0:8", ["const:118:8"]]
- 00494dd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494dd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494dd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00497000 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 00497000 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00497000 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00497000 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494dd0 bytes 08610491
+ 00497000 bytes 08e12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38a620e0789153c7b6cd326a36b17262"></a>

### [`00494e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md) → [`0049706c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049706c.md) FUN_0049706c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049708c",
      "incomplete_value": false,
      "site": "0049708c",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494e5c",
      "incomplete_value": false,
      "site": "00494e5c",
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
            "const:118:8"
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
      "0049708c",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049708c",
      "DATA",
      [
        "storage",
        "00c6aa38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e54) · [`00494e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e58) · [`00494e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e78)
- 新版 [`00497084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049706c.md#insn-00497084) · [`00497088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049706c.md#insn-00497088) · [`004970a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049706c.md#insn-004970a8)

~~~diff
- 00494e54 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00497084 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00494e54 bytes 883e00f0
+ 00497084 bytes 883e00f0
- 00494e58 ["COPY", "tmp:0:8", ["const:118:8"]]
- 00494e58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494e58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494e58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00497088 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 00497088 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00497088 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00497088 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494e58 bytes 08610491
+ 00497088 bytes 08e12891
- 00494e78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494e78 ["INT_ADD", "register:40f0:8", ["const:494e78:8", "const:4:8"]]
- 00494e78 ["CALLIND", null, ["register:0:8"]]
+ 004970a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004970a8 ["INT_ADD", "register:40f0:8", ["const:4970a8:8", "const:4:8"]]
+ 004970a8 ["CALLIND", null, ["register:0:8"]]
- 00494e78 bytes 00013fd6
+ 004970a8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0e627603243586efc49603b2b7c0502"></a>

### [`00494f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md) → [`0049716c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049716c.md) FUN_0049716c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00494884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00496ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496ab4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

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
      "definition_site": "004971b0",
      "incomplete_value": false,
      "site": "004971b8",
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
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494f80",
      "incomplete_value": false,
      "site": "00494f88",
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
            "const:4f0:8"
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
      "004971b0",
      "PARAM",
      [
        "storage",
        "00ca64f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004971b0",
      "PARAM",
      [
        "storage",
        "00caa230",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f88) · [`00494f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f78) · [`00494f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f7c)
- 新版 [`004971b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049716c.md#insn-004971b8) · [`004971a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049716c.md#insn-004971a8) · [`004971ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049716c.md#insn-004971ac)

~~~diff
- 00494f88 ["INT_ADD", "register:40f0:8", ["const:494f88:8", "const:4:8"]]
- 00494f88 ["CALL", null, ["callee:00496ab4:8"]]
+ 004971b8 ["INT_ADD", "register:40f0:8", ["const:4971b8:8", "const:4:8"]]
+ 004971b8 ["CALL", null, ["callee:00496ab4:8"]]
- 00494f88 bytes 3ffeff97
+ 004971b8 bytes 3ffeff97
- 00494f78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494f78 ["INT_ADD", "register:40f0:8", ["const:494f78:8", "const:4:8"]]
- 00494f78 ["CALLIND", null, ["register:0:8"]]
+ 004971a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004971a8 ["INT_ADD", "register:40f0:8", ["const:4971a8:8", "const:4:8"]]
+ 004971a8 ["CALLIND", null, ["register:0:8"]]
- 00494f78 bytes 00013fd6
+ 004971a8 bytes 00013fd6
- 00494f7c ["COPY", "register:4000:8", ["const:ca6000:8"]]
+ 004971ac ["COPY", "register:4000:8", ["const:caa000:8"]]
- 00494f7c bytes 804000d0
+ 004971ac bytes 804000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ca37dc06034c4f056250298afae8b08"></a>

### [`00495178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md) → [`004973a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/004973a8.md) _INIT_22

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`0048dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00490208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490208.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_destination` 15件, `store_value` 8件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004973e8",
      "incomplete_value": true,
      "site": "00497404",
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
      "definition_site": "004951b8",
      "incomplete_value": true,
      "site": "004951d4",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049740c",
      "incomplete_value": true,
      "site": "00497428",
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
      "definition_site": "004951dc",
      "incomplete_value": true,
      "site": "004951f8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049742c",
      "incomplete_value": true,
      "site": "00497448",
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
      "definition_site": "004951fc",
      "incomplete_value": true,
      "site": "00495218",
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004973e8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0049740c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0049742c",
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
      "004973e8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0049740c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0049742c",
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

- 旧版 [`004952dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004952dc) · [`004953b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004953b4) · [`004953ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004953ec)
- 新版 [`0049750c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/004973a8.md#insn-0049750c) · [`004975e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/004973a8.md#insn-004975e4) · [`0049761c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/004973a8.md#insn-0049761c)

~~~diff
- 004952dc ["INT_ADD", "register:40f0:8", ["const:4952dc:8", "const:4:8"]]
- 004952dc ["CALL", null, ["callee:0043dd98:8"]]
+ 0049750c ["INT_ADD", "register:40f0:8", ["const:49750c:8", "const:4:8"]]
+ 0049750c ["CALL", null, ["callee:0043dd98:8"]]
- 004952dc bytes 239afe97
+ 0049750c bytes 239afe97
- 004953b4 ["INT_ADD", "register:40f0:8", ["const:4953b4:8", "const:4:8"]]
- 004953b4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 004975e4 ["INT_ADD", "register:40f0:8", ["const:4975e4:8", "const:4:8"]]
+ 004975e4 ["CALL", null, ["callee:00c5ca80:8"]]
- 004953b4 bytes 6b0f1f94
+ 004975e4 bytes 27151f94
- 004953ec ["INT_ADD", "register:40f0:8", ["const:4953ec:8", "const:4:8"]]
- 004953ec ["CALL", null, ["callee:00c5ca80:8"]]
+ 0049761c ["INT_ADD", "register:40f0:8", ["const:49761c:8", "const:4:8"]]
+ 0049761c ["CALL", null, ["callee:00c5ca80:8"]]
- 004953ec bytes 5d0f1f94
+ 0049761c bytes 19151f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe7ffc2da9f15bef047c8a37a125ad86"></a>

### [`004955f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955f0.md) → [`00497820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497820.md) FUN_00497820

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0085acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085acb4.md) [`00b2cc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cc08.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0085d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085d/0085d450.md) [`00b30544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30544.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049784c",
      "incomplete_value": true,
      "site": "00497858",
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
                "const:ca0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049561c",
      "incomplete_value": true,
      "site": "00495628",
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
                "const:ff0:8"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00497828",
      "incomplete_value": true,
      "site": "00497828",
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
      "definition_site": "004955f8",
      "incomplete_value": true,
      "site": "004955f8",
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
    "guard": [
      [
        "FALL_THROUGH",
        "004955f8"
      ],
      [
        "FALL_THROUGH",
        "00497828"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00497828",
      "incomplete_value": true,
      "site": "00497830",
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
      "definition_site": "004955f8",
      "incomplete_value": true,
      "site": "00495600",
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
      "00497824",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "0049784c",
      "READ",
      [
        "storage",
        "002c2ff0",
        null,
        null
      ]
    ],
    [
      "0049785c",
      "READ",
      [
        "storage",
        "00ca6548",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00497824",
      "READ",
      [
        "storage",
        "00caa290",
        null,
        "undefined8"
      ]
    ],
    [
      "0049784c",
      "READ",
      [
        "storage",
        "002c3ca0",
        null,
        null
      ]
    ],
    [
      "0049785c",
      "READ",
      [
        "storage",
        "00caa288",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004955f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955f0.md#insn-004955f0) · [`004955f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955f0.md#insn-004955f4) · [`00495610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955f0.md#insn-00495610)
- 新版 [`00497820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497820.md#insn-00497820) · [`00497824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497820.md#insn-00497824) · [`00497840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497820.md#insn-00497840)

~~~diff
- 004955f0 ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 00497820 ["COPY", "register:4040:8", ["const:caa000:8"]]
- 004955f0 bytes 884000b0
+ 00497820 bytes 884000f0
- 004955f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:550:8"]]
- 004955f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00497824 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:290:8"]]
+ 00497824 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004955f4 bytes 08a942f9
+ 00497824 bytes 084941f9
- 00495610 ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 00497840 ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 00495610 bytes 68f1ffb0
+ 00497840 bytes 68f1ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4987b3e86bf6e6dfbf048c7361c6fb60"></a>

### [`00495744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md) → [`00497974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497974.md) FUN_00497974

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00853008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00853/00853008.md) [`00854464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854464.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) [`0085c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c58c.md) [`00877a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877a60.md) · 呼出先 2件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 5件 [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`00856bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00856/00856bbc.md) [`0085752c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/0085752c.md) [`0085ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ed28.md) [`0087a248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087a/0087a248.md) · 呼出先 2件 [`004982e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00497a30",
      "incomplete_value": true,
      "site": "00497a30",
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
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00495800",
      "incomplete_value": true,
      "site": "00495800",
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
            "const:550:8"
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
      "definition_site": "00497990",
      "incomplete_value": true,
      "site": "00497990",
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
      "definition_site": "00495760",
      "incomplete_value": true,
      "site": "00495760",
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
      "definition_site": "004979e8",
      "incomplete_value": false,
      "site": "004979ec",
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
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004957b8",
      "incomplete_value": false,
      "site": "004957bc",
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
            "const:528:8"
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
      "0049798c",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "004979a4",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "004979b0",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0049798c",
      "READ",
      [
        "storage",
        "00caa290",
        null,
        "undefined8"
      ]
    ],
    [
      "004979a4",
      "READ",
      [
        "storage",
        "00caa290",
        null,
        "undefined8"
      ]
    ],
    [
      "004979b0",
      "READ",
      [
        "storage",
        "00caa270",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004957bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-004957bc) · [`00495800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-00495800) · [`00495754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-00495754)
- 新版 [`004979ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497974.md#insn-004979ec) · [`00497a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497974.md#insn-00497a30) · [`00497984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497974.md#insn-00497984)

~~~diff
- 004957bc ["INT_ADD", "register:40f0:8", ["const:4957bc:8", "const:4:8"]]
- 004957bc ["CALL", null, ["callee:004982e4:8"]]
+ 004979ec ["INT_ADD", "register:40f0:8", ["const:4979ec:8", "const:4:8"]]
+ 004979ec ["CALL", null, ["callee:004982e4:8"]]
- 004957bc bytes 3e020094
+ 004979ec bytes 3e020094
- 00495800 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:550:8"]]
- 00495800 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00497a30 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:290:8"]]
+ 00497a30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00495800 bytes a8aa02f9
+ 00497a30 bytes a84a01f9
- 00495754 ["COPY", "register:40a8:8", ["const:ca6000:8"]]
+ 00497984 ["COPY", "register:40a8:8", ["const:caa000:8"]]
- 00495754 bytes 954000b0
+ 00497984 bytes 954000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1129c09cca48d6ac7b6bde0b9f8c00c4"></a>

### [`00495828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md) → [`00497a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497a58.md) FUN_00497a58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0085acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085acb4.md) [`0085c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c58c.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 2件 [`0085d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085d/0085d450.md) [`0085ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ed28.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00497a84",
      "incomplete_value": true,
      "site": "00497a8c",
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
              "LOAD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00495854",
      "incomplete_value": true,
      "site": "0049585c",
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
              "LOAD",
              "INT_LEFT"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00497a60",
      "incomplete_value": true,
      "site": "00497a60",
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
      "definition_site": "00495830",
      "incomplete_value": true,
      "site": "00495830",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00495830"
      ],
      [
        "FALL_THROUGH",
        "00497a60"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00497a60",
      "incomplete_value": true,
      "site": "00497a8c",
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
      "definition_site": "00495830",
      "incomplete_value": true,
      "site": "0049585c",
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
      "00497a5c",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "00497a6c",
      "READ",
      [
        "storage",
        "00ca6548",
        null,
        "undefined8"
      ]
    ],
    [
      "00497a70",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00497a5c",
      "READ",
      [
        "storage",
        "00caa290",
        null,
        "undefined8"
      ]
    ],
    [
      "00497a6c",
      "READ",
      [
        "storage",
        "00caa288",
        null,
        "undefined8"
      ]
    ],
    [
      "00497a70",
      "READ",
      [
        "storage",
        "00caa270",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00495828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-00495828) · [`0049582c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-0049582c) · [`00495834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-00495834)
- 新版 [`00497a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497a58.md#insn-00497a58) · [`00497a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497a58.md#insn-00497a5c) · [`00497a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497a58.md#insn-00497a64)

~~~diff
- 00495828 ["COPY", "register:4048:8", ["const:ca6000:8"]]
+ 00497a58 ["COPY", "register:4048:8", ["const:caa000:8"]]
- 00495828 bytes 894000b0
+ 00497a58 bytes 894000f0
- 0049582c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:550:8"]]
- 0049582c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00497a5c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:290:8"]]
+ 00497a5c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0049582c bytes 29a942f9
+ 00497a5c bytes 294941f9
- 00495834 ["COPY", "register:4048:8", ["const:ca6000:8"]]
+ 00497a64 ["COPY", "register:4048:8", ["const:caa000:8"]]
- 00495834 bytes 894000b0
+ 00497a64 bytes 894000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d7bc4b146a0c0e055cc7aab97702570"></a>

### [`00495888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md) → [`00497ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497ab8.md) FUN_00497ab8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0085acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085acb4.md) · 呼出先 19件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md) [`00468d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468d30.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md)
- 新版 呼出元 1件 [`0085d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085d/0085d450.md) · 呼出先 19件 [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ada4.md) [`0046af60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046af60.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md)

変更の種類 branch_value, call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 87.05% / 新版 87.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_destination` 1件, `store_value` 1件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00497b28",
      "incomplete_value": true,
      "site": "00497b30",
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
              "LOAD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004958f8",
      "incomplete_value": true,
      "site": "00495900",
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
              "LOAD",
              "INT_LEFT"
            ]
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
      "definition_site": "0049800c",
      "incomplete_value": false,
      "site": "0049800c",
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
            "const:298:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00495ddc",
      "incomplete_value": false,
      "site": "00495ddc",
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
            "const:558:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00497af4",
      "incomplete_value": true,
      "site": "00497af4",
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
      "definition_site": "004958c4",
      "incomplete_value": true,
      "site": "004958c4",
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
      "00497af0",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "00497b04",
      "READ",
      [
        "storage",
        "00ca6548",
        null,
        "undefined8"
      ]
    ],
    [
      "00497b08",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00497af0",
      "READ",
      [
        "storage",
        "00caa290",
        null,
        "undefined8"
      ]
    ],
    [
      "00497b04",
      "READ",
      [
        "storage",
        "00caa288",
        null,
        "undefined8"
      ]
    ],
    [
      "00497b08",
      "READ",
      [
        "storage",
        "00caa270",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00495978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495978) · [`00495a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495a70) · [`00495a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495a80)
- 新版 [`00497ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497ab8.md#insn-00497ca0) · [`00497cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497ab8.md#insn-00497cb0)

~~~diff
- 00495978 ["INT_ADD", "register:40f0:8", ["const:495978:8", "const:4:8"]]
- 00495978 ["CALL", null, ["callee:00854db4:8"]]
- 00495978 bytes 37f30e94
- 00495a70 ["INT_ADD", "register:40f0:8", ["const:495a70:8", "const:4:8"]]
- 00495a70 ["CALL", null, ["callee:00c5d260:8"]]
+ 00497ca0 ["INT_ADD", "register:40f0:8", ["const:497ca0:8", "const:4:8"]]
+ 00497ca0 ["CALL", null, ["callee:00c5d260:8"]]
- 00495a70 bytes b40f1f94
+ 00497ca0 bytes 70151f94
- 00495a80 ["INT_ADD", "register:40f0:8", ["const:495a80:8", "const:4:8"]]
- 00495a80 ["CALL", null, ["callee:0046f0ac:8"]]
+ 00497cb0 ["INT_ADD", "register:40f0:8", ["const:497cb0:8", "const:4:8"]]
+ 00497cb0 ["CALL", null, ["callee:0046f0ac:8"]]
- 00495a80 bytes ff5cff97
+ 00497cb0 bytes ff5cff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-703626134139a4bf9fb2e94cebbf6cc0"></a>

### [`00496a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md) → [`00498c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498c44.md) _INIT_23

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`004955ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955ec.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`0049781c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049781c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 6件, `store_value` 8件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00498c80",
      "incomplete_value": true,
      "site": "00498c9c",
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
      "definition_site": "00496a50",
      "incomplete_value": true,
      "site": "00496a6c",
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
      "definition_site": "00498ca4",
      "incomplete_value": true,
      "site": "00498cc0",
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
      "definition_site": "00496a74",
      "incomplete_value": true,
      "site": "00496a90",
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
      "definition_site": "00498cc4",
      "incomplete_value": true,
      "site": "00498ce0",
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
      "definition_site": "00496a94",
      "incomplete_value": true,
      "site": "00496ab0",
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
      "00498c80",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00498ca4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00498cc4",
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
      "00498c80",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00498ca4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "00498cc4",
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

- 旧版 [`00496b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496b74) · [`00496c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496c4c) · [`00496c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496c70)
- 新版 [`00498da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498c44.md#insn-00498da4) · [`00498e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498c44.md#insn-00498e7c) · [`00498ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498c44.md#insn-00498ea0)

~~~diff
- 00496b74 ["INT_ADD", "register:40f0:8", ["const:496b74:8", "const:4:8"]]
- 00496b74 ["CALL", null, ["callee:0043dd98:8"]]
+ 00498da4 ["INT_ADD", "register:40f0:8", ["const:498da4:8", "const:4:8"]]
+ 00498da4 ["CALL", null, ["callee:0043dd98:8"]]
- 00496b74 bytes fd93fe97
+ 00498da4 bytes fd93fe97
- 00496c4c ["INT_ADD", "register:40f0:8", ["const:496c4c:8", "const:4:8"]]
- 00496c4c ["CALL", null, ["callee:00c5ca80:8"]]
+ 00498e7c ["INT_ADD", "register:40f0:8", ["const:498e7c:8", "const:4:8"]]
+ 00498e7c ["CALL", null, ["callee:00c5ca80:8"]]
- 00496c4c bytes 45091f94
+ 00498e7c bytes 010f1f94
- 00496c70 ["INT_ADD", "register:40f0:8", ["const:496c70:8", "const:4:8"]]
- 00496c70 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00498ea0 ["INT_ADD", "register:40f0:8", ["const:498ea0:8", "const:4:8"]]
+ 00498ea0 ["CALL", null, ["callee:00c5ca80:8"]]
- 00496c70 bytes 3c091f94
+ 00498ea0 bytes f80e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6b3e68ad0b19e4dd8e14200b3f7de83"></a>

### [`00496dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md) → [`00498ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ffc.md) FUN_00498ffc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 6件 [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`007689e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/007689e4.md) [`00768c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768c30.md) [`00768e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768e68.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md) · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f9c.md) [`0059738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md)
- 新版 呼出元 6件 [`007673cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/007673cc.md) [`0076aa90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076aa90.md) [`0076acdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076acdc.md) [`0076af14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076af14.md) [`0076b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b37c.md) · 呼出先 12件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`005531cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531cc.md) [`005995bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049910c",
      "incomplete_value": false,
      "site": "00499114",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00496edc",
      "incomplete_value": false,
      "site": "00496ee4",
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
            "const:1c0:8"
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
      "definition_site": "0049912c",
      "incomplete_value": false,
      "site": "0049912c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00496efc",
      "incomplete_value": false,
      "site": "00496efc",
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
            "const:210:8"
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
      "definition_site": "004991b0",
      "incomplete_value": false,
      "site": "004991b8",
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
      "definition_site": "00496f80",
      "incomplete_value": false,
      "site": "00496f88",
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
      "00499114",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ],
    [
      "0049912c",
      "DATA",
      [
        "storage",
        "00c67210",
        null,
        "undefined *"
      ]
    ],
    [
      "004991b8",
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
      "00499114",
      "DATA",
      [
        "storage",
        "00c6aae0",
        null,
        "undefined *"
      ]
    ],
    [
      "0049912c",
      "DATA",
      [
        "storage",
        "00c6ab30",
        null,
        "undefined *"
      ]
    ],
    [
      "004991b8",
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

- 旧版 [`00496e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md#insn-00496e00) · [`00496e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md#insn-00496e68) · [`00496e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md#insn-00496e90)
- 新版 [`00499030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ffc.md#insn-00499030) · [`00499098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ffc.md#insn-00499098) · [`004990c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ffc.md#insn-004990c0)

~~~diff
- 00496e00 ["INT_ADD", "register:40f0:8", ["const:496e00:8", "const:4:8"]]
- 00496e00 ["CALL", null, ["callee:005531cc:8"]]
+ 00499030 ["INT_ADD", "register:40f0:8", ["const:499030:8", "const:4:8"]]
+ 00499030 ["CALL", null, ["callee:005531cc:8"]]
- 00496e00 bytes 67e80294
+ 00499030 bytes 67e80294
- 00496e68 ["INT_ADD", "register:40f0:8", ["const:496e68:8", "const:4:8"]]
- 00496e68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00499098 ["INT_ADD", "register:40f0:8", ["const:499098:8", "const:4:8"]]
+ 00499098 ["CALL", null, ["callee:00c5cae0:8"]]
- 00496e68 bytes d6081f94
+ 00499098 bytes 920e1f94
- 00496e90 ["INT_ADD", "register:40f0:8", ["const:496e90:8", "const:4:8"]]
- 00496e90 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004990c0 ["INT_ADD", "register:40f0:8", ["const:4990c0:8", "const:4:8"]]
+ 004990c0 ["CALL", null, ["callee:00c5cb90:8"]]
- 00496e90 bytes f8081f94
+ 004990c0 bytes b40e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81636bfa87223b340fcc34ace22f012e"></a>

### [`00497128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md) → [`00499358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499358.md) FUN_00499358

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
      "definition_site": "0049935c",
      "incomplete_value": false,
      "site": "00499360",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049712c",
      "incomplete_value": false,
      "site": "00497130",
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
      "00499360",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499360",
      "DATA",
      [
        "storage",
        "00c6aae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md#insn-00497128) · [`0049712c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md#insn-0049712c)
- 新版 [`00499358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499358.md#insn-00499358) · [`0049935c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499358.md#insn-0049935c)

~~~diff
- 00497128 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00499358 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00497128 bytes 883e0090
+ 00499358 bytes 883e00b0
- 0049712c ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 0049712c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049712c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049712c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049935c ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 0049935c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049935c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049935c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049712c bytes 08010791
+ 0049935c bytes 08812b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4de7fefe60e18554efb34450d4f061de"></a>

### [`00497138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md) → [`00499368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499368.md) FUN_00499368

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
      "definition_site": "00499378",
      "incomplete_value": false,
      "site": "00499380",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497148",
      "incomplete_value": false,
      "site": "00497150",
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
            "const:1c0:8"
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
      "00499380",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499380",
      "DATA",
      [
        "storage",
        "00c6aae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497144) · [`00497148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497148) · [`00497154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497154)
- 新版 [`00499374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499368.md#insn-00499374) · [`00499378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499368.md#insn-00499378) · [`00499384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499368.md#insn-00499384)

~~~diff
- 00497144 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 00499374 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00497144 bytes 883e0090
+ 00499374 bytes 883e00b0
- 00497148 ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 00497148 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497148 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497148 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00499378 ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 00499378 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00499378 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00499378 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497148 bytes 08010791
+ 00499378 bytes 08812b91
- 00497154 ["INT_ADD", "register:40f0:8", ["const:497154:8", "const:4:8"]]
- 00497154 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00499384 ["INT_ADD", "register:40f0:8", ["const:499384:8", "const:4:8"]]
+ 00499384 ["CALL", null, ["callee:00c5caf0:8"]]
- 00497154 bytes 1f081f94
+ 00499384 bytes db0d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a3779efc805c8b369b614a1c7028cc7"></a>

### [`00497168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md) → [`00499398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499398.md) FUN_00499398

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004993b0",
      "incomplete_value": false,
      "site": "004993b4",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497180",
      "incomplete_value": false,
      "site": "00497184",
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
            "const:210:8"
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
      "004993b4",
      "DATA",
      [
        "storage",
        "00c67210",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004993b4",
      "DATA",
      [
        "storage",
        "00c6ab30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049717c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-0049717c) · [`00497180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-00497180) · [`00497194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-00497194)
- 新版 [`004993ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499398.md#insn-004993ac) · [`004993b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499398.md#insn-004993b0) · [`004993c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499398.md#insn-004993c4)

~~~diff
- 0049717c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 004993ac ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 0049717c bytes 883e0090
+ 004993ac bytes 883e00b0
- 00497180 ["COPY", "tmp:0:8", ["const:210:8"]]
- 00497180 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497180 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497180 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004993b0 ["COPY", "tmp:0:8", ["const:b30:8"]]
+ 004993b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004993b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004993b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497180 bytes 08410891
+ 004993b0 bytes 08c12c91
- 00497194 ["INT_ADD", "register:40f0:8", ["const:497194:8", "const:4:8"]]
- 00497194 ["CALL", null, ["callee:00c58950:8"]]
+ 004993c4 ["INT_ADD", "register:40f0:8", ["const:4993c4:8", "const:4:8"]]
+ 004993c4 ["CALL", null, ["callee:00c58950:8"]]
- 00497194 bytes a3f71e94
+ 004993c4 bytes 63fd1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ecc91b640e63910e559363e6052ace5"></a>

### [`004973a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md) → [`004995d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004995d8.md) FUN_004995d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00499620",
      "incomplete_value": true,
      "site": "00499628",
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
      "definition_site": "004973f0",
      "incomplete_value": true,
      "site": "004973f8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00499614",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "00499628",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00499650",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499614",
      "READ",
      [
        "storage",
        "00c9fc70",
        null,
        "pointer"
      ]
    ],
    [
      "00499628",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "00499650",
      "READ",
      [
        "storage",
        "00c72260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004973d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-004973d8) · [`004973dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-004973dc) · [`004973e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-004973e4)
- 新版 [`00499608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004995d8.md#insn-00499608) · [`0049960c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004995d8.md#insn-0049960c) · [`00499614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004995d8.md#insn-00499614)

~~~diff
- 004973d8 ["INT_ADD", "register:40f0:8", ["const:4973d8:8", "const:4:8"]]
- 004973d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00499608 ["INT_ADD", "register:40f0:8", ["const:499608:8", "const:4:8"]]
+ 00499608 ["CALL", null, ["callee:00c5cae0:8"]]
- 004973d8 bytes 7a071f94
+ 00499608 bytes 360d1f94
- 004973dc ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 0049960c ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004973dc bytes 29400090
+ 0049960c bytes 294000d0
- 004973e4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
- 004973e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00499614 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c70:8"]]
+ 00499614 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004973e4 bytes 29a947f9
+ 00499614 bytes 293946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-479d8f17e4ca78552583244b039fe1ea"></a>

### [`00497484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md) → [`004996b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004996b4.md) FUN_004996b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00499704",
      "incomplete_value": true,
      "site": "0049970c",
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
      "definition_site": "004974d4",
      "incomplete_value": true,
      "site": "004974dc",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004996f8",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "0049970c",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00499734",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004996f8",
      "READ",
      [
        "storage",
        "00c9fc70",
        null,
        "pointer"
      ]
    ],
    [
      "0049970c",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "00499734",
      "READ",
      [
        "storage",
        "00c72260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004974b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974b8) · [`004974bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974bc) · [`004974c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974c8)
- 新版 [`004996e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004996b4.md#insn-004996e8) · [`004996ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004996b4.md#insn-004996ec) · [`004996f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004996b4.md#insn-004996f8)

~~~diff
- 004974b8 ["INT_ADD", "register:40f0:8", ["const:4974b8:8", "const:4:8"]]
- 004974b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004996e8 ["INT_ADD", "register:40f0:8", ["const:4996e8:8", "const:4:8"]]
+ 004996e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004974b8 bytes 42071f94
+ 004996e8 bytes fe0c1f94
- 004974bc ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004996ec ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004974bc bytes 29400090
+ 004996ec bytes 294000d0
- 004974c8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
- 004974c8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004996f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c70:8"]]
+ 004996f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004974c8 bytes 29a947f9
+ 004996f8 bytes 293946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f403353937f6476144d9010dc665728"></a>

### [`0049756c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md) → [`0049979c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049979c.md) FUN_0049979c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004997e8",
      "incomplete_value": true,
      "site": "004997f0",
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
      "definition_site": "004975b8",
      "incomplete_value": true,
      "site": "004975c0",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004997dc",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "004997f0",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00499818",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004997dc",
      "READ",
      [
        "storage",
        "00c9fc70",
        null,
        "pointer"
      ]
    ],
    [
      "004997f0",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "00499818",
      "READ",
      [
        "storage",
        "00c72260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049759c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-0049759c) · [`004975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-004975a0) · [`004975ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-004975ac)
- 新版 [`004997cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049979c.md#insn-004997cc) · [`004997d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049979c.md#insn-004997d0) · [`004997dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049979c.md#insn-004997dc)

~~~diff
- 0049759c ["INT_ADD", "register:40f0:8", ["const:49759c:8", "const:4:8"]]
- 0049759c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004997cc ["INT_ADD", "register:40f0:8", ["const:4997cc:8", "const:4:8"]]
+ 004997cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0049759c bytes 09071f94
+ 004997cc bytes c50c1f94
- 004975a0 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004997d0 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004975a0 bytes 29400090
+ 004997d0 bytes 294000d0
- 004975ac ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
- 004975ac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004997dc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c70:8"]]
+ 004997dc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004975ac bytes 29a947f9
+ 004997dc bytes 293946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58ee510adddb35c386a7ee9c2208e0e2"></a>

### [`0049764c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md) → [`0049987c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049987c.md) FUN_0049987c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004998c4",
      "incomplete_value": true,
      "site": "004998cc",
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
      "definition_site": "00497694",
      "incomplete_value": true,
      "site": "0049769c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004998b8",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "004998cc",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "004998f4",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004998b8",
      "READ",
      [
        "storage",
        "00c9fc70",
        null,
        "pointer"
      ]
    ],
    [
      "004998cc",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "004998f4",
      "READ",
      [
        "storage",
        "00c72260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049767c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-0049767c) · [`00497680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-00497680) · [`00497688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-00497688)
- 新版 [`004998ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049987c.md#insn-004998ac) · [`004998b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049987c.md#insn-004998b0) · [`004998b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049987c.md#insn-004998b8)

~~~diff
- 0049767c ["INT_ADD", "register:40f0:8", ["const:49767c:8", "const:4:8"]]
- 0049767c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004998ac ["INT_ADD", "register:40f0:8", ["const:4998ac:8", "const:4:8"]]
+ 004998ac ["CALL", null, ["callee:00c5cae0:8"]]
- 0049767c bytes d1061f94
+ 004998ac bytes 8d0c1f94
- 00497680 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004998b0 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00497680 bytes 29400090
+ 004998b0 bytes 294000d0
- 00497688 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
- 00497688 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004998b8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c70:8"]]
+ 004998b8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00497688 bytes 29a947f9
+ 004998b8 bytes 293946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d283fd42b0fefca2df2af79d34886213"></a>

### [`00497730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md) → [`00499960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md) FUN_00499960

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`005510a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`005532d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005532d8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.71% / 新版 88.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004999d8",
      "incomplete_value": true,
      "site": "004999e0",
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
      "definition_site": "004977a8",
      "incomplete_value": true,
      "site": "004977b0",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004999e8",
      "incomplete_value": true,
      "site": "004999e8",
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
                "const:20:8"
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
      "definition_site": "004977b8",
      "incomplete_value": true,
      "site": "004977b8",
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
                "const:20:8"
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004999e8",
      "incomplete_value": true,
      "site": "004999e8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004977b8",
      "incomplete_value": true,
      "site": "004977b8",
      "value": [
        "LOAD",
        "8",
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004999d4",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "004999d8",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004999dc",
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
      "004999d4",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "004999d8",
      "READ",
      [
        "storage",
        "00c98138",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004999dc",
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

- 旧版 [`00497760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-00497760) · [`0049776c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-0049776c) · [`00497778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-00497778)
- 新版 [`00499990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md#insn-00499990) · [`0049999c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md#insn-0049999c) · [`004999a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499960.md#insn-004999a8)

~~~diff
- 00497760 ["INT_ADD", "register:40f0:8", ["const:497760:8", "const:4:8"]]
- 00497760 ["CALL", null, ["callee:00453e50:8"]]
+ 00499990 ["INT_ADD", "register:40f0:8", ["const:499990:8", "const:4:8"]]
+ 00499990 ["CALL", null, ["callee:00453e50:8"]]
- 00497760 bytes 30e9fe97
+ 00499990 bytes 30e9fe97
- 0049776c ["INT_ADD", "register:40f0:8", ["const:49776c:8", "const:4:8"]]
- 0049776c ["CALL", null, ["callee:00453f78:8"]]
+ 0049999c ["INT_ADD", "register:40f0:8", ["const:49999c:8", "const:4:8"]]
+ 0049999c ["CALL", null, ["callee:00453f78:8"]]
- 0049776c bytes 77e9fe97
+ 0049999c bytes 77e9fe97
- 00497778 ["INT_ADD", "register:40f0:8", ["const:497778:8", "const:4:8"]]
- 00497778 ["CALL", null, ["callee:00c5ce00:8"]]
+ 004999a8 ["INT_ADD", "register:40f0:8", ["const:4999a8:8", "const:4:8"]]
+ 004999a8 ["CALL", null, ["callee:00c5ce00:8"]]
- 00497778 bytes 5a071f94
+ 004999a8 bytes 160d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbc06fd232d7fe8bdf2e4e089407dd55"></a>

### [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) → [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) FUN_00499c44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f0.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`0048f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f420.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.94% / 新版 92.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00499c80",
      "incomplete_value": true,
      "site": "00499c98",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:64e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497a50",
      "incomplete_value": true,
      "site": "00497a68",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:997:8"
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
      "definition_site": "00499c9c",
      "incomplete_value": true,
      "site": "00499cb0",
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
                "const:c25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497a6c",
      "incomplete_value": true,
      "site": "00497a80",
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
                "const:fa5:8"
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
      "00499c80",
      "READ",
      [
        "storage",
        "002b0997",
        null,
        "string"
      ]
    ],
    [
      "00499c9c",
      "READ",
      [
        "storage",
        "002a0fa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00499c80",
      "READ",
      [
        "storage",
        "002b164e",
        null,
        "string"
      ]
    ],
    [
      "00499c9c",
      "READ",
      [
        "storage",
        "002a1c25",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a38) · [`00497a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a40) · [`00497a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a48)
- 新版 [`00499c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md#insn-00499c68) · [`00499c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md#insn-00499c70) · [`00499c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md#insn-00499c78)

~~~diff
- 00497a38 ["INT_ADD", "register:40f0:8", ["const:497a38:8", "const:4:8"]]
- 00497a38 ["CALL", null, ["callee:0058b40c:8"]]
+ 00499c68 ["INT_ADD", "register:40f0:8", ["const:499c68:8", "const:4:8"]]
+ 00499c68 ["CALL", null, ["callee:0058b40c:8"]]
- 00497a38 bytes e9c50394
+ 00499c68 bytes e9c50394
- 00497a40 ["INT_ADD", "register:40f0:8", ["const:497a40:8", "const:4:8"]]
- 00497a40 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00499c70 ["INT_ADD", "register:40f0:8", ["const:499c70:8", "const:4:8"]]
+ 00499c70 ["CALL", null, ["callee:0058b6fc:8"]]
- 00497a40 bytes a3c60394
+ 00499c70 bytes a3c60394
- 00497a48 ["COPY", "register:4048:8", ["const:2b0000:8"]]
+ 00499c78 ["COPY", "register:4048:8", ["const:2b1000:8"]]
- 00497a48 bytes c9f0ffb0
+ 00499c78 bytes c9f0ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-143986c013141ba9b50dd6d36b924d46"></a>

### [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) → [`00499e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md) FUN_00499e70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c0.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`0048f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f0.md) · 呼出先 8件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.20% / 新版 96.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00499eb0",
      "incomplete_value": true,
      "site": "00499ec8",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:f85:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497c80",
      "incomplete_value": true,
      "site": "00497c98",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:305:8"
              ]
            ]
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
      "00499eb0",
      "READ",
      [
        "storage",
        "002ab305",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00499eb0",
      "READ",
      [
        "storage",
        "002abf85",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c60) · [`00497c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c68) · [`00497c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c74)
- 新版 [`00499e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md#insn-00499e90) · [`00499e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md#insn-00499e98) · [`00499ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md#insn-00499ea4)

~~~diff
- 00497c60 ["INT_ADD", "register:40f0:8", ["const:497c60:8", "const:4:8"]]
- 00497c60 ["CALL", null, ["callee:0058b40c:8"]]
+ 00499e90 ["INT_ADD", "register:40f0:8", ["const:499e90:8", "const:4:8"]]
+ 00499e90 ["CALL", null, ["callee:0058b40c:8"]]
- 00497c60 bytes 5fc50394
+ 00499e90 bytes 5fc50394
- 00497c68 ["INT_ADD", "register:40f0:8", ["const:497c68:8", "const:4:8"]]
- 00497c68 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00499e98 ["INT_ADD", "register:40f0:8", ["const:499e98:8", "const:4:8"]]
+ 00499e98 ["CALL", null, ["callee:0058b6fc:8"]]
- 00497c68 bytes 19c60394
+ 00499e98 bytes 19c60394
- 00497c74 ["COPY", "tmp:0:8", ["const:305:8"]]
- 00497c74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00497c74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00497c74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00499ea4 ["COPY", "tmp:0:8", ["const:f85:8"]]
+ 00499ea4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00499ea4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00499ea4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00497c74 bytes 29150c91
+ 00499ea4 bytes 29153e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-359e0c188937ec63708f5eda042c7e4c"></a>

### [`00497e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md) → [`0049a084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a084.md) FUN_0049a084

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00637938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637938.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049a0c4",
      "incomplete_value": false,
      "site": "0049a0c8",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497e94",
      "incomplete_value": false,
      "site": "00497e98",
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
            "const:2a8:8"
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
      "definition_site": "0049a10c",
      "incomplete_value": false,
      "site": "0049a110",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497edc",
      "incomplete_value": false,
      "site": "00497ee0",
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
            "const:2f8:8"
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
      "0049a0c8",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ],
    [
      "0049a110",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049a0c8",
      "DATA",
      [
        "storage",
        "00c6abc8",
        null,
        "undefined *"
      ]
    ],
    [
      "0049a110",
      "DATA",
      [
        "storage",
        "00c6ac18",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497e88) · [`00497e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497e90) · [`00497e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497e94)
- 新版 [`0049a0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a084.md#insn-0049a0b8) · [`0049a0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a084.md#insn-0049a0c0) · [`0049a0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a084.md#insn-0049a0c4)

~~~diff
- 00497e88 ["INT_ADD", "register:40f0:8", ["const:497e88:8", "const:4:8"]]
- 00497e88 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049a0b8 ["INT_ADD", "register:40f0:8", ["const:49a0b8:8", "const:4:8"]]
+ 0049a0b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00497e88 bytes ce041f94
+ 0049a0b8 bytes 8a0a1f94
- 00497e90 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049a0c0 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00497e90 bytes 883e0090
+ 0049a0c0 bytes 883e0090
- 00497e94 ["COPY", "tmp:0:8", ["const:2a8:8"]]
- 00497e94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497e94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497e94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049a0c4 ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 0049a0c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049a0c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049a0c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497e94 bytes 08a10a91
+ 0049a0c4 bytes 08212f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fcdcb0fba1904eefa198f875a1fcfc8"></a>

### [`00497fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md) → [`0049a21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md) FUN_0049a21c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 7件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594a0.md)
- 新版 呼出元 2件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`00637938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637938.md) · 呼出先 7件 [`0049a674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.89% / 新版 95.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049a264",
      "incomplete_value": true,
      "site": "0049a268",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498034",
      "incomplete_value": true,
      "site": "00498038",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fd0:8"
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
      "definition_site": "0049a250",
      "incomplete_value": false,
      "site": "0049a254",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498020",
      "incomplete_value": false,
      "site": "00498024",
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
            "const:66f:8"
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
      "0049a250",
      "PARAM",
      [
        "storage",
        "002ad66f",
        null,
        "string"
      ]
    ],
    [
      "0049a264",
      "READ",
      [
        "storage",
        "002c3fd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0049a250",
      "PARAM",
      [
        "storage",
        "002ae310",
        null,
        "string"
      ]
    ],
    [
      "0049a264",
      "READ",
      [
        "storage",
        "002c4c78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-00498024) · [`0049801c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-0049801c) · [`00498020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-00498020)
- 新版 [`0049a254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md#insn-0049a254) · [`0049a24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md#insn-0049a24c) · [`0049a250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md#insn-0049a250)

~~~diff
- 00498024 ["INT_ADD", "register:40f0:8", ["const:498024:8", "const:4:8"]]
- 00498024 ["CALL", null, ["callee:00c5d0c0:8"]]
+ 0049a254 ["INT_ADD", "register:40f0:8", ["const:49a254:8", "const:4:8"]]
+ 0049a254 ["CALL", null, ["callee:00c5d0c0:8"]]
- 00498024 bytes df051f94
+ 0049a254 bytes 9b0b1f94
- 0049801c ["COPY", "register:4000:8", ["const:2ad000:8"]]
+ 0049a24c ["COPY", "register:4000:8", ["const:2ae000:8"]]
- 0049801c bytes a0f0ffb0
+ 0049a24c bytes a0f0ff90
- 00498020 ["COPY", "tmp:0:8", ["const:66f:8"]]
- 00498020 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00498020 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00498020 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049a250 ["COPY", "tmp:0:8", ["const:310:8"]]
+ 0049a250 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049a250 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049a250 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00498020 bytes 00bc1991
+ 0049a250 bytes 00400c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60a1e508477a22825db7ccaac6d636d2"></a>

### [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) → [`0049a394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md) FUN_0049a394

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 11件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00637938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637938.md) · 呼出先 11件 [`0049a674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md) [`0049b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049a3e4",
      "incomplete_value": true,
      "site": "0049a3e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004981b4",
      "incomplete_value": true,
      "site": "004981b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fd0:8"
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
      "definition_site": "0049a3d0",
      "incomplete_value": false,
      "site": "0049a3d4",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004981a0",
      "incomplete_value": false,
      "site": "004981a4",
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
            "const:66f:8"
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
      "definition_site": "0049a4f4",
      "incomplete_value": false,
      "site": "0049a504",
      "value": [
        "leaf",
        "const:49b29c:8"
      ]
    },
    "old": {
      "definition_site": "004982c4",
      "incomplete_value": false,
      "site": "004982d4",
      "value": [
        "leaf",
        "const:49906c:8"
      ]
    },
    "ordinal": 11,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0049a3d0",
      "PARAM",
      [
        "storage",
        "002ad66f",
        null,
        "string"
      ]
    ],
    [
      "0049a3e4",
      "READ",
      [
        "storage",
        "002c3fd0",
        null,
        "undefined8"
      ]
    ],
    [
      "0049a4f4",
      "PARAM",
      [
        "storage",
        "0049906c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0049a3d0",
      "PARAM",
      [
        "storage",
        "002ae310",
        null,
        "string"
      ]
    ],
    [
      "0049a3e4",
      "READ",
      [
        "storage",
        "002c4c78",
        null,
        "undefined8"
      ]
    ],
    [
      "0049a4f4",
      "PARAM",
      [
        "storage",
        "0049b29c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004981a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-004981a4) · [`004982d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-004982d4) · [`00498368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-00498368)
- 新版 [`0049a3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md#insn-0049a3d4) · [`0049a504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md#insn-0049a504) · [`0049a598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md#insn-0049a598)

~~~diff
- 004981a4 ["INT_ADD", "register:40f0:8", ["const:4981a4:8", "const:4:8"]]
- 004981a4 ["CALL", null, ["callee:00c5d0c0:8"]]
+ 0049a3d4 ["INT_ADD", "register:40f0:8", ["const:49a3d4:8", "const:4:8"]]
+ 0049a3d4 ["CALL", null, ["callee:00c5d0c0:8"]]
- 004981a4 bytes 7f051f94
+ 0049a3d4 bytes 3b0b1f94
- 004982d4 ["INT_ADD", "register:40f0:8", ["const:4982d4:8", "const:4:8"]]
- 004982d4 ["CALL", null, ["callee:00c5cd60:8"]]
+ 0049a504 ["INT_ADD", "register:40f0:8", ["const:49a504:8", "const:4:8"]]
+ 0049a504 ["CALL", null, ["callee:00c5cd60:8"]]
- 004982d4 bytes 5b041f94
+ 0049a504 bytes 170a1f94
- 00498368 ["INT_ADD", "register:40f0:8", ["const:498368:8", "const:4:8"]]
- 00498368 ["CALL", null, ["callee:00c5cd70:8"]]
+ 0049a598 ["INT_ADD", "register:40f0:8", ["const:49a598:8", "const:4:8"]]
+ 0049a598 ["CALL", null, ["callee:00c5cd70:8"]]
- 00498368 bytes 3a041f94
+ 0049a598 bytes f6091f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-938bc9fb756fd05eb9c6d7814e10408c"></a>

### [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) → [`0049a8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md) FUN_0049a8e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) [`008547fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/008547fc.md) · 呼出先 4件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md)
- 新版 呼出元 4件 [`0049ac84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`00635c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/00635c2c.md) [`00856f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00856/00856f54.md) · 呼出先 4件 [`0049a674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md) [`0049ab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d270.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049a96c",
      "incomplete_value": true,
      "site": "0049a978",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049873c",
      "incomplete_value": true,
      "site": "00498748",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:100:8"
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
      "0049a96c",
      "READ",
      [
        "storage",
        "002c4100",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0049a96c",
      "READ",
      [
        "storage",
        "002c4da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004986e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-004986e0) · [`00498720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-00498720) · [`0049873c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-0049873c)
- 新版 [`0049a910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md#insn-0049a910) · [`0049a950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md#insn-0049a950) · [`0049a96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md#insn-0049a96c)

~~~diff
- 004986e0 ["INT_ADD", "register:40f0:8", ["const:4986e0:8", "const:4:8"]]
- 004986e0 ["CALL", null, ["callee:00c5d270:8"]]
+ 0049a910 ["INT_ADD", "register:40f0:8", ["const:49a910:8", "const:4:8"]]
+ 0049a910 ["CALL", null, ["callee:00c5d270:8"]]
- 004986e0 bytes 9c041f94
+ 0049a910 bytes 580a1f94
- 00498720 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498720 ["INT_ADD", "register:40f0:8", ["const:498720:8", "const:4:8"]]
- 00498720 ["CALLIND", null, ["register:0:8"]]
+ 0049a950 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a950 ["INT_ADD", "register:40f0:8", ["const:49a950:8", "const:4:8"]]
+ 0049a950 ["CALLIND", null, ["register:0:8"]]
- 00498720 bytes 00013fd6
+ 0049a950 bytes 00013fd6
- 0049873c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0049873c ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
- 0049873c ["COPY", "register:5008:8", ["const:0:8"]]
- 0049873c ["COPY", "register:5010:8", ["const:0:8"]]
+ 0049a96c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:da8:8"]]
+ 0049a96c ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
+ 0049a96c ["COPY", "register:5008:8", ["const:0:8"]]
+ 0049a96c ["COPY", "register:5010:8", ["const:0:8"]]
- 0049873c bytes 008140fd
+ 0049a96c bytes 00d546fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20aea02b4079c2fb56a7ad03815c4b54"></a>

### [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) → [`0049ac84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md) FUN_0049ac84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 4件 [`00635ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md) [`00636478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md) [`0086c2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c2c0.md) [`0086c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md) · 呼出先 6件 [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) [`0049b054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b054.md) [`0049b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 4件 [`00637f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637f28.md) [`006384c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00638/006384c0.md) [`0086eab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086eab0.md) [`0086ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md) · 呼出先 6件 [`0049a8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md) [`0049d284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d284.md) [`0049d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d294.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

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
      "definition_site": "0049acd8",
      "incomplete_value": false,
      "site": "0049acd8",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498aa8",
      "incomplete_value": false,
      "site": "00498aa8",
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
            "const:448:8"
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
      "0049acd8",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ],
    [
      "0049ad10",
      "READ",
      [
        "storage",
        "00c67468",
        null,
        "pointer"
      ]
    ],
    [
      "0049ad10",
      "READ",
      [
        "storage",
        "00c67470",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049acd8",
      "DATA",
      [
        "storage",
        "00c6ad68",
        null,
        "undefined *"
      ]
    ],
    [
      "0049ad10",
      "READ",
      [
        "storage",
        "00c6ad88",
        null,
        "pointer"
      ]
    ],
    [
      "0049ad10",
      "READ",
      [
        "storage",
        "00c6ad90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498a88) · [`00498a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498a94) · [`00498a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498a9c)
- 新版 [`0049acb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md#insn-0049acb8) · [`0049acc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md#insn-0049acc4) · [`0049accc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md#insn-0049accc)

~~~diff
- 00498a88 ["INT_ADD", "register:40f0:8", ["const:498a88:8", "const:4:8"]]
- 00498a88 ["CALL", null, ["callee:00c58920:8"]]
+ 0049acb8 ["INT_ADD", "register:40f0:8", ["const:49acb8:8", "const:4:8"]]
+ 0049acb8 ["CALL", null, ["callee:00c58920:8"]]
- 00498a88 bytes 5af11e94
+ 0049acb8 bytes 1af71e94
- 00498a94 ["INT_ADD", "register:40f0:8", ["const:498a94:8", "const:4:8"]]
- 00498a94 ["CALL", null, ["callee:00c58920:8"]]
+ 0049acc4 ["INT_ADD", "register:40f0:8", ["const:49acc4:8", "const:4:8"]]
+ 0049acc4 ["CALL", null, ["callee:00c58920:8"]]
- 00498a94 bytes 57f11e94
+ 0049acc4 bytes 17f71e94
- 00498a9c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049accc ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00498a9c bytes 683e00f0
+ 0049accc bytes 883e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44634ee85d61a2fe5a50c6d19917000b"></a>

### [`00498c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c4c.md) → [`0049ae7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae7c.md) FUN_0049ae7c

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
      "definition_site": "0049ae80",
      "incomplete_value": false,
      "site": "0049ae84",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498c50",
      "incomplete_value": false,
      "site": "00498c54",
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
            "const:2a8:8"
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
      "0049ae84",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049ae84",
      "DATA",
      [
        "storage",
        "00c6abc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c4c.md#insn-00498c4c) · [`00498c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c4c.md#insn-00498c50)
- 新版 [`0049ae7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae7c.md#insn-0049ae7c) · [`0049ae80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae7c.md#insn-0049ae80)

~~~diff
- 00498c4c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049ae7c ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00498c4c bytes 683e00f0
+ 0049ae7c bytes 883e0090
- 00498c50 ["COPY", "tmp:0:8", ["const:2a8:8"]]
- 00498c50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498c50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498c50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049ae80 ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 0049ae80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049ae80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049ae80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498c50 bytes 08a10a91
+ 0049ae80 bytes 08212f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d8a846344b0c73ee2cbd5eeab732928"></a>

### [`00498c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md) → [`0049ae8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae8c.md) FUN_0049ae8c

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
      "definition_site": "0049ae9c",
      "incomplete_value": false,
      "site": "0049aea4",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498c6c",
      "incomplete_value": false,
      "site": "00498c74",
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
            "const:2a8:8"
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
      "0049aea4",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049aea4",
      "DATA",
      [
        "storage",
        "00c6abc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md#insn-00498c68) · [`00498c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md#insn-00498c6c) · [`00498c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md#insn-00498c78)
- 新版 [`0049ae98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae8c.md#insn-0049ae98) · [`0049ae9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae8c.md#insn-0049ae9c) · [`0049aea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae8c.md#insn-0049aea8)

~~~diff
- 00498c68 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049ae98 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00498c68 bytes 683e00f0
+ 0049ae98 bytes 883e0090
- 00498c6c ["COPY", "tmp:0:8", ["const:2a8:8"]]
- 00498c6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498c6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498c6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049ae9c ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 0049ae9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049ae9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049ae9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498c6c bytes 08a10a91
+ 0049ae9c bytes 08212f91
- 00498c78 ["INT_ADD", "register:40f0:8", ["const:498c78:8", "const:4:8"]]
- 00498c78 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0049aea8 ["INT_ADD", "register:40f0:8", ["const:49aea8:8", "const:4:8"]]
+ 0049aea8 ["CALL", null, ["callee:00c5caf0:8"]]
- 00498c78 bytes 56011f94
+ 0049aea8 bytes 12071f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e2ab07ae9e5f16f8d47850706bed237"></a>

### [`00498e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e5c.md) → [`0049b08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b08c.md) FUN_0049b08c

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
      "definition_site": "0049b090",
      "incomplete_value": false,
      "site": "0049b094",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498e60",
      "incomplete_value": false,
      "site": "00498e64",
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
            "const:2f8:8"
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
      "0049b094",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049b094",
      "DATA",
      [
        "storage",
        "00c6ac18",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e5c.md#insn-00498e5c) · [`00498e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e5c.md#insn-00498e60)
- 新版 [`0049b08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b08c.md#insn-0049b08c) · [`0049b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b08c.md#insn-0049b090)

~~~diff
- 00498e5c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049b08c ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00498e5c bytes 683e00f0
+ 0049b08c bytes 683e00f0
- 00498e60 ["COPY", "tmp:0:8", ["const:2f8:8"]]
- 00498e60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498e60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498e60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049b090 ["COPY", "tmp:0:8", ["const:c18:8"]]
+ 0049b090 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049b090 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049b090 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498e60 bytes 08e10b91
+ 0049b090 bytes 08613091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44ba7d9c7051dd4e6851cb82e2362c18"></a>

### [`00498e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md) → [`0049b09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b09c.md) FUN_0049b09c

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
      "definition_site": "0049b0ac",
      "incomplete_value": false,
      "site": "0049b0b4",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498e7c",
      "incomplete_value": false,
      "site": "00498e84",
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
            "const:2f8:8"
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
      "0049b0b4",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049b0b4",
      "DATA",
      [
        "storage",
        "00c6ac18",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md#insn-00498e78) · [`00498e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md#insn-00498e7c) · [`00498e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md#insn-00498e88)
- 新版 [`0049b0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b09c.md#insn-0049b0a8) · [`0049b0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b09c.md#insn-0049b0ac) · [`0049b0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b09c.md#insn-0049b0b8)

~~~diff
- 00498e78 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049b0a8 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00498e78 bytes 683e00f0
+ 0049b0a8 bytes 683e00f0
- 00498e7c ["COPY", "tmp:0:8", ["const:2f8:8"]]
- 00498e7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498e7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498e7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049b0ac ["COPY", "tmp:0:8", ["const:c18:8"]]
+ 0049b0ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049b0ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049b0ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498e7c bytes 08e10b91
+ 0049b0ac bytes 08613091
- 00498e88 ["INT_ADD", "register:40f0:8", ["const:498e88:8", "const:4:8"]]
- 00498e88 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0049b0b8 ["INT_ADD", "register:40f0:8", ["const:49b0b8:8", "const:4:8"]]
+ 0049b0b8 ["CALL", null, ["callee:00c5caf0:8"]]
- 00498e88 bytes d2001f94
+ 0049b0b8 bytes 8e061f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab9bb8802b45fcd1c8c64571e9f885e7"></a>

### [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) → [`0049b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md) FUN_0049b29c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) · 呼出先 15件 [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00499ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab0.md) [`00499ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab4.md) [`005979c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c0.md)
- 新版 呼出元 1件 [`0049a394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md) · 呼出先 15件 [`0049b870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md) [`0049ba10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md) [`0049bce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bce0.md) [`0049bce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bce4.md) [`00599bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.54% / 新版 96.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049b504",
      "incomplete_value": false,
      "site": "0049b504",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004992d4",
      "incomplete_value": false,
      "site": "004992d4",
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
            "const:3c8:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049b2f0",
      "incomplete_value": false,
      "site": "0049b2f4",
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
            "const:39c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004990c0",
      "incomplete_value": false,
      "site": "004990c4",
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
            "const:6e5:8"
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
      "definition_site": "0049b5a4",
      "incomplete_value": false,
      "site": "0049b5a8",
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
            "const:e26:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499374",
      "incomplete_value": false,
      "site": "00499378",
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
            "const:d1:8"
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0049b2f0",
      "PARAM",
      [
        "storage",
        "002ae6e5",
        null,
        "string"
      ]
    ],
    [
      "0049b4e8",
      "PARAM",
      [
        "storage",
        "002ba04e",
        null,
        "string"
      ]
    ],
    [
      "0049b504",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049b2f0",
      "PARAM",
      [
        "storage",
        "002af39c",
        null,
        "string"
      ]
    ],
    [
      "0049b4e8",
      "PARAM",
      [
        "storage",
        "002bad82",
        null,
        "string"
      ]
    ],
    [
      "0049b504",
      "DATA",
      [
        "storage",
        "00c6ace8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004990c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-004990c4) · [`00499378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-00499378) · [`004990a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-004990a4)
- 新版 [`0049b2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md#insn-0049b2f4) · [`0049b5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md#insn-0049b5a8) · [`0049b2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md#insn-0049b2d4)

~~~diff
- 004990c4 ["INT_ADD", "register:40f0:8", ["const:4990c4:8", "const:4:8"]]
- 004990c4 ["CALL", null, ["callee:00c5d0c0:8"]]
+ 0049b2f4 ["INT_ADD", "register:40f0:8", ["const:49b2f4:8", "const:4:8"]]
+ 0049b2f4 ["CALL", null, ["callee:00c5d0c0:8"]]
- 004990c4 bytes b7011f94
+ 0049b2f4 bytes 73071f94
- 00499378 ["INT_ADD", "register:40f0:8", ["const:499378:8", "const:4:8"]]
- 00499378 ["CALL", null, ["callee:00c5d0c0:8"]]
+ 0049b5a8 ["INT_ADD", "register:40f0:8", ["const:49b5a8:8", "const:4:8"]]
+ 0049b5a8 ["CALL", null, ["callee:00c5d0c0:8"]]
- 00499378 bytes 0a011f94
+ 0049b5a8 bytes c6061f94
- 004990a4 ["INT_ADD", "register:40f0:8", ["const:4990a4:8", "const:4:8"]]
- 004990a4 ["CALL", null, ["callee:00c5cd80:8"]]
+ 0049b2d4 ["INT_ADD", "register:40f0:8", ["const:49b2d4:8", "const:4:8"]]
+ 0049b2d4 ["CALL", null, ["callee:00c5cd80:8"]]
- 004990a4 bytes ef001f94
+ 0049b2d4 bytes ab061f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f869b43916a72e229e48a48d26119cf6"></a>

### [`0049994c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md) → [`0049bb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bb7c.md) FUN_0049bb7c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0049bba0",
      "incomplete_value": false,
      "site": "0049bba4",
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
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499970",
      "incomplete_value": false,
      "site": "00499974",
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
            "const:348:8"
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
      "0049bba4",
      "DATA",
      [
        "storage",
        "00c67348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049bba4",
      "DATA",
      [
        "storage",
        "00c6ac68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md#insn-00499960) · [`0049996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md#insn-0049996c) · [`00499970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md#insn-00499970)
- 新版 [`0049bb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bb7c.md#insn-0049bb90) · [`0049bb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bb7c.md#insn-0049bb9c) · [`0049bba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bb7c.md#insn-0049bba0)

~~~diff
- 00499960 ["INT_ADD", "register:40f0:8", ["const:499960:8", "const:4:8"]]
- 00499960 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049bb90 ["INT_ADD", "register:40f0:8", ["const:49bb90:8", "const:4:8"]]
+ 0049bb90 ["CALL", null, ["callee:00c5cae0:8"]]
- 00499960 bytes 18fe1e94
+ 0049bb90 bytes d4031f94
- 0049996c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049bb9c ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 0049996c bytes 683e00d0
+ 0049bb9c bytes 683e00f0
- 00499970 ["COPY", "tmp:0:8", ["const:348:8"]]
- 00499970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049bba0 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 0049bba0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bba0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bba0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499970 bytes 08210d91
+ 0049bba0 bytes 08a13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8df102c24a8e6fd4bd0444ca56163952"></a>

### [`0049998c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049998c.md) → [`0049bbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbbc.md) FUN_0049bbbc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "0049bbc0",
      "incomplete_value": false,
      "site": "0049bbc4",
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
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499990",
      "incomplete_value": false,
      "site": "00499994",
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
            "const:348:8"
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
      "0049bbc4",
      "DATA",
      [
        "storage",
        "00c67348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049bbc4",
      "DATA",
      [
        "storage",
        "00c6ac68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049998c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049998c.md#insn-0049998c) · [`00499990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049998c.md#insn-00499990)
- 新版 [`0049bbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbbc.md#insn-0049bbbc) · [`0049bbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbbc.md#insn-0049bbc0)

~~~diff
- 0049998c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049bbbc ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 0049998c bytes 683e00d0
+ 0049bbbc bytes 683e00f0
- 00499990 ["COPY", "tmp:0:8", ["const:348:8"]]
- 00499990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049bbc0 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 0049bbc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bbc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bbc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499990 bytes 08210d91
+ 0049bbc0 bytes 08a13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59a62e266fb8df39f16819b094a2ac20"></a>

### [`00499a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md) → [`0049bc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bc90.md) FUN_0049bc90

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0049bcb0",
      "incomplete_value": false,
      "site": "0049bcb4",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499a80",
      "incomplete_value": false,
      "site": "00499a84",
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
            "const:3c8:8"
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
      "0049bcb4",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049bcb4",
      "DATA",
      [
        "storage",
        "00c6ace8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md#insn-00499a74) · [`00499a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md#insn-00499a7c) · [`00499a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md#insn-00499a80)
- 新版 [`0049bca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bc90.md#insn-0049bca4) · [`0049bcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bc90.md#insn-0049bcac) · [`0049bcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bc90.md#insn-0049bcb0)

~~~diff
- 00499a74 ["INT_ADD", "register:40f0:8", ["const:499a74:8", "const:4:8"]]
- 00499a74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049bca4 ["INT_ADD", "register:40f0:8", ["const:49bca4:8", "const:4:8"]]
+ 0049bca4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00499a74 bytes d3fd1e94
+ 0049bca4 bytes 8f031f94
- 00499a7c ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049bcac ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00499a7c bytes 683e00d0
+ 0049bcac bytes 683e00f0
- 00499a80 ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 00499a80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499a80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499a80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049bcb0 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0049bcb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bcb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bcb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499a80 bytes 08210f91
+ 0049bcb0 bytes 08a13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c856f811ab6166285c6281d799be0003"></a>

### [`00499a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a98.md) → [`0049bcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bcc8.md) FUN_0049bcc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0049bccc",
      "incomplete_value": false,
      "site": "0049bcd0",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499a9c",
      "incomplete_value": false,
      "site": "00499aa0",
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
            "const:3c8:8"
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
      "0049bcd0",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049bcd0",
      "DATA",
      [
        "storage",
        "00c6ace8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a98.md#insn-00499a98) · [`00499a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a98.md#insn-00499a9c)
- 新版 [`0049bcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bcc8.md#insn-0049bcc8) · [`0049bccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bcc8.md#insn-0049bccc)

~~~diff
- 00499a98 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 0049bcc8 ["COPY", "register:4040:8", ["const:c6a000:8"]]
- 00499a98 bytes 683e00d0
+ 0049bcc8 bytes 683e00f0
- 00499a9c ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 00499a9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499a9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499a9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049bccc ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0049bccc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bccc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049bccc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499a9c bytes 08210f91
+ 0049bccc bytes 08a13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b3d82459d6222db8739a7f86a599870"></a>

### [`0049af74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af74.md) → [`0049d1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1a4.md) FUN_0049d1a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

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
      "definition_site": "0049d1b0",
      "incomplete_value": false,
      "site": "0049d1b4",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049af80",
      "incomplete_value": false,
      "site": "0049af84",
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
            "const:448:8"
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
      "0049d1b4",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049d1b4",
      "DATA",
      [
        "storage",
        "00c6ad68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049af7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af74.md#insn-0049af7c) · [`0049af80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af74.md#insn-0049af80)
- 新版 [`0049d1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1a4.md#insn-0049d1ac) · [`0049d1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1a4.md#insn-0049d1b0)

~~~diff
- 0049af7c ["COPY", "register:4048:8", ["const:c67000:8"]]
+ 0049d1ac ["COPY", "register:4048:8", ["const:c6a000:8"]]
- 0049af7c bytes 693e00b0
+ 0049d1ac bytes 693e00b0
- 0049af80 ["COPY", "tmp:0:8", ["const:448:8"]]
- 0049af80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049af80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049af80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049d1b0 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 0049d1b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d1b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d1b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049af80 bytes 29211191
+ 0049d1b0 bytes 29a13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90b89afc2f0ec354d7d55f520182ebe3"></a>

### [`0049af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md) → [`0049d1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1c4.md) FUN_0049d1c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d1cc",
      "incomplete_value": false,
      "site": "0049d1d0",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049af9c",
      "incomplete_value": false,
      "site": "0049afa0",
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
            "const:448:8"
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
      "0049d1d0",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049d1d0",
      "DATA",
      [
        "storage",
        "00c6ad68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049af98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md#insn-0049af98) · [`0049af9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md#insn-0049af9c) · [`0049afbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md#insn-0049afbc)
- 新版 [`0049d1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1c4.md#insn-0049d1c8) · [`0049d1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1c4.md#insn-0049d1cc) · [`0049d1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d1c4.md#insn-0049d1ec)

~~~diff
- 0049af98 ["COPY", "register:4048:8", ["const:c67000:8"]]
+ 0049d1c8 ["COPY", "register:4048:8", ["const:c6a000:8"]]
- 0049af98 bytes 693e00b0
+ 0049d1c8 bytes 693e00b0
- 0049af9c ["COPY", "tmp:0:8", ["const:448:8"]]
- 0049af9c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049af9c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049af9c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049d1cc ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 0049d1cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d1cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d1cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049af9c bytes 29211191
+ 0049d1cc bytes 29a13591
- 0049afbc ["INT_ADD", "register:40f0:8", ["const:49afbc:8", "const:4:8"]]
- 0049afbc ["CALL", null, ["callee:00c5cad0:8"]]
+ 0049d1ec ["INT_ADD", "register:40f0:8", ["const:49d1ec:8", "const:4:8"]]
+ 0049d1ec ["CALL", null, ["callee:00c5cad0:8"]]
- 0049afbc bytes 7df81e94
+ 0049d1ec bytes 39fe1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-621f6e1b87694969920fa432d34b6511"></a>

### [`0049afd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md) → [`0049d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d200.md) FUN_0049d200

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0049d224",
      "incomplete_value": false,
      "site": "0049d224",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049aff4",
      "incomplete_value": false,
      "site": "0049aff4",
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
            "const:448:8"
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
      "0049d224",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049d224",
      "DATA",
      [
        "storage",
        "00c6ad68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049afe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049afe4) · [`0049afec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049afec) · [`0049aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049aff0)
- 新版 [`0049d214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d200.md#insn-0049d214) · [`0049d21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d200.md#insn-0049d21c) · [`0049d220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d200.md#insn-0049d220)

~~~diff
- 0049afe4 ["INT_ADD", "register:40f0:8", ["const:49afe4:8", "const:4:8"]]
- 0049afe4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049d214 ["INT_ADD", "register:40f0:8", ["const:49d214:8", "const:4:8"]]
+ 0049d214 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049afe4 bytes 77f81e94
+ 0049d214 bytes 33fe1e94
- 0049afec ["COPY", "register:4048:8", ["const:c67000:8"]]
+ 0049d21c ["COPY", "register:4048:8", ["const:c6a000:8"]]
- 0049afec bytes 693e00b0
+ 0049d21c bytes 693e00b0
- 0049aff0 ["COPY", "tmp:0:8", ["const:448:8"]]
- 0049aff0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049aff0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049aff0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049d220 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 0049d220 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d220 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d220 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049aff0 bytes 29211191
+ 0049d220 bytes 29a13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-689a6d6f180cc56c8dbbc4a4f06282d1"></a>

### [`0049b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md) → [`0049d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d250.md) FUN_0049d250

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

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
      "definition_site": "0049d25c",
      "incomplete_value": false,
      "site": "0049d25c",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b02c",
      "incomplete_value": false,
      "site": "0049b02c",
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
            "const:448:8"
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
      "0049d25c",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049d25c",
      "DATA",
      [
        "storage",
        "00c6ad68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049b024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md#insn-0049b024) · [`0049b028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md#insn-0049b028) · [`0049b048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md#insn-0049b048)
- 新版 [`0049d254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d250.md#insn-0049d254) · [`0049d258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d250.md#insn-0049d258) · [`0049d278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d250.md#insn-0049d278)

~~~diff
- 0049b024 ["COPY", "register:4048:8", ["const:c67000:8"]]
+ 0049d254 ["COPY", "register:4048:8", ["const:c6a000:8"]]
- 0049b024 bytes 693e0090
+ 0049d254 bytes 693e00b0
- 0049b028 ["COPY", "tmp:0:8", ["const:448:8"]]
- 0049b028 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049b028 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049b028 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049d258 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 0049d258 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d258 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049d258 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049b028 bytes 29211191
+ 0049d258 bytes 29a13591
- 0049b048 ["INT_ADD", "register:40f0:8", ["const:49b048:8", "const:4:8"]]
- 0049b048 ["CALL", null, ["callee:00c58920:8"]]
+ 0049d278 ["INT_ADD", "register:40f0:8", ["const:49d278:8", "const:4:8"]]
+ 0049d278 ["CALL", null, ["callee:00c58920:8"]]
- 0049b048 bytes eae71e94
+ 0049d278 bytes aaed1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-264b2885281abe1859f05fe1abd18b51"></a>

### [`0049b19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md) → [`0049d3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d3cc.md) _INIT_24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 83.05% / 新版 83.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 3件, `store_value` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d408",
      "incomplete_value": true,
      "site": "0049d424",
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
      "definition_site": "0049b1d8",
      "incomplete_value": true,
      "site": "0049b1f4",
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
      "definition_site": "0049d42c",
      "incomplete_value": true,
      "site": "0049d448",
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
      "definition_site": "0049b1fc",
      "incomplete_value": true,
      "site": "0049b218",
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
      "definition_site": "0049d44c",
      "incomplete_value": true,
      "site": "0049d468",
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
      "definition_site": "0049b21c",
      "incomplete_value": true,
      "site": "0049b238",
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
      "0049d408",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0049d42c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0049d44c",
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
      "0049d408",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0049d42c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0049d44c",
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

- 旧版 [`0049b2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b2fc) · [`0049b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b3d0) · [`0049b1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b1c4)
- 新版 [`0049d52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d3cc.md#insn-0049d52c) · [`0049d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d3cc.md#insn-0049d600) · [`0049d3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d3cc.md#insn-0049d3f4)

~~~diff
- 0049b2fc ["INT_ADD", "register:40f0:8", ["const:49b2fc:8", "const:4:8"]]
- 0049b2fc ["CALL", null, ["callee:0043dd98:8"]]
+ 0049d52c ["INT_ADD", "register:40f0:8", ["const:49d52c:8", "const:4:8"]]
+ 0049d52c ["CALL", null, ["callee:0043dd98:8"]]
- 0049b2fc bytes 1b82fe97
+ 0049d52c bytes 1b82fe97
- 0049b3d0 ["INT_ADD", "register:40f0:8", ["const:49b3d0:8", "const:4:8"]]
- 0049b3d0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0049d600 ["INT_ADD", "register:40f0:8", ["const:49d600:8", "const:4:8"]]
+ 0049d600 ["CALL", null, ["callee:00c5ca80:8"]]
- 0049b3d0 bytes 64f71e94
+ 0049d600 bytes 20fd1e94
- 0049b1c4 ["COPY", "register:4098:8", ["const:ca6000:8"]]
+ 0049d3f4 ["COPY", "register:4098:8", ["const:caa000:8"]]
- 0049b1c4 bytes 534000f0
+ 0049d3f4 bytes 734000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f36027be390bd44e200e1fab1013645"></a>

### [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) → [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) FUN_0049d75c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00446a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446a6c.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 1件 [`00448c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00448/00448c9c.md) · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.45% / 新版 92.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d7cc",
      "incomplete_value": true,
      "site": "0049d7d8",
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
      "definition_site": "0049b59c",
      "incomplete_value": true,
      "site": "0049b5a8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d7c8",
      "incomplete_value": true,
      "site": "0049d7dc",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:ced:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b598",
      "incomplete_value": true,
      "site": "0049b5ac",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:21:8"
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
      "definition_site": "0049d7c8",
      "incomplete_value": true,
      "site": "0049d7dc",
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
      "definition_site": "0049b598",
      "incomplete_value": true,
      "site": "0049b5ac",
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
      "0049d7c8",
      "READ",
      [
        "storage",
        "002c1021",
        null,
        "string"
      ]
    ],
    [
      "0049d7c8",
      "READ",
      [
        "storage",
        "002c1031",
        null,
        "string"
      ]
    ],
    [
      "0049d7cc",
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
      "0049d7c8",
      "READ",
      [
        "storage",
        "002c1ced",
        null,
        "string"
      ]
    ],
    [
      "0049d7c8",
      "READ",
      [
        "storage",
        "002c1cfd",
        null,
        "string"
      ]
    ],
    [
      "0049d7cc",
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

- 旧版 [`0049b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b558) · [`0049b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b560) · [`0049b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b588)
- 新版 [`0049d788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md#insn-0049d788) · [`0049d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md#insn-0049d790) · [`0049d7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md#insn-0049d7b8)

~~~diff
- 0049b558 ["INT_ADD", "register:40f0:8", ["const:49b558:8", "const:4:8"]]
- 0049b558 ["CALL", null, ["callee:0058b40c:8"]]
+ 0049d788 ["INT_ADD", "register:40f0:8", ["const:49d788:8", "const:4:8"]]
+ 0049d788 ["CALL", null, ["callee:0058b40c:8"]]
- 0049b558 bytes 21b70394
+ 0049d788 bytes 21b70394
- 0049b560 ["INT_ADD", "register:40f0:8", ["const:49b560:8", "const:4:8"]]
- 0049b560 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0049d790 ["INT_ADD", "register:40f0:8", ["const:49d790:8", "const:4:8"]]
+ 0049d790 ["CALL", null, ["callee:0058b6fc:8"]]
- 0049b560 bytes dbb70394
+ 0049d790 bytes dbb70394
- 0049b588 ["INT_ADD", "register:40f0:8", ["const:49b588:8", "const:4:8"]]
- 0049b588 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049d7b8 ["INT_ADD", "register:40f0:8", ["const:49d7b8:8", "const:4:8"]]
+ 0049d7b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049b588 bytes 0ef71e94
+ 0049d7b8 bytes cafc1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c162b17c1620b87cfd7c5332b3e8cbda"></a>

### [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) → [`0049da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md) FUN_0049da40

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) [`0049fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md) [`0049ffd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md) [`004a0140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md) · 呼出先 4件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 4件 [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) [`004a2090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2090.md) [`004a2208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2208.md) [`004a2370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2370.md) · 呼出先 4件 [`0047fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md) [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049db34",
      "incomplete_value": false,
      "site": "0049db3c",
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
            "const:7ae:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b904",
      "incomplete_value": false,
      "site": "0049b90c",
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
            "const:b4f:8"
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
      "definition_site": "0049db44",
      "incomplete_value": true,
      "site": "0049db48",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b914",
      "incomplete_value": true,
      "site": "0049b918",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049db3c",
      "DATA",
      [
        "storage",
        "002a8b4f",
        null,
        "string"
      ]
    ],
    [
      "0049db44",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049db44",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049db3c",
      "DATA",
      [
        "storage",
        "002a97ae",
        null,
        "string"
      ]
    ],
    [
      "0049db44",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "0049db44",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b918) · [`0049b8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b8a4) · [`0049b8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b8f4)
- 新版 [`0049db48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md#insn-0049db48) · [`0049dad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md#insn-0049dad4) · [`0049db24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md#insn-0049db24)

~~~diff
- 0049b918 ["INT_ADD", "register:40f0:8", ["const:49b918:8", "const:4:8"]]
- 0049b918 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049db48 ["INT_ADD", "register:40f0:8", ["const:49db48:8", "const:4:8"]]
+ 0049db48 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049b918 bytes 4af61e94
+ 0049db48 bytes 06fc1e94
- 0049b8a4 ["INT_ADD", "register:40f0:8", ["const:49b8a4:8", "const:4:8"]]
- 0049b8a4 ["CALL", null, ["callee:0047fb54:8"]]
+ 0049dad4 ["INT_ADD", "register:40f0:8", ["const:49dad4:8", "const:4:8"]]
+ 0049dad4 ["CALL", null, ["callee:0047fb54:8"]]
- 0049b8a4 bytes 2088ff97
+ 0049dad4 bytes 2088ff97
- 0049b8f4 ["INT_ADD", "register:40f0:8", ["const:49b8f4:8", "const:4:8"]]
- 0049b8f4 ["CALL", null, ["callee:0047fc58:8"]]
+ 0049db24 ["INT_ADD", "register:40f0:8", ["const:49db24:8", "const:4:8"]]
+ 0049db24 ["CALL", null, ["callee:0047fc58:8"]]
- 0049b8f4 bytes 4d88ff97
+ 0049db24 bytes 4d88ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f6586b5f1230ae8e3bc8d2a9fdab962"></a>

### [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) → [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) FUN_0049dc2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0049b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md) · 呼出先 15件 [`0049b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b738.md) [`0049b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) [`0049f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md)
- 新版 呼出元 1件 [`0049db4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049db4c.md) · 呼出先 15件 [`0049d968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d968.md) [`0049d974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d974.md) [`0049da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md) [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) [`004a1244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.22% / 新版 95.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049e0e4",
      "incomplete_value": false,
      "site": "0049e0e8",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049beb4",
      "incomplete_value": false,
      "site": "0049beb8",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049e0a8",
      "incomplete_value": true,
      "site": "0049e0ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049be78",
      "incomplete_value": true,
      "site": "0049be7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049e108",
      "incomplete_value": true,
      "site": "0049e10c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049bed8",
      "incomplete_value": true,
      "site": "0049bedc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049de1c",
      "DATA",
      [
        "storage",
        "002ca76d",
        null,
        null
      ]
    ],
    [
      "0049de20",
      "DATA",
      [
        "storage",
        "002ca6c9",
        null,
        null
      ]
    ],
    [
      "0049de28",
      "DATA",
      [
        "storage",
        "002ca6f2",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0049de1c",
      "DATA",
      [
        "storage",
        "002cb415",
        null,
        null
      ]
    ],
    [
      "0049de20",
      "DATA",
      [
        "storage",
        "002cb371",
        null,
        null
      ]
    ],
    [
      "0049de28",
      "DATA",
      [
        "storage",
        "002cb39a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049be7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049be7c) · [`0049bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049bedc) · [`0049ba78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049ba78)
- 新版 [`0049e0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md#insn-0049e0ac) · [`0049e10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md#insn-0049e10c) · [`0049dca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md#insn-0049dca8)

~~~diff
- 0049be7c ["INT_ADD", "register:40f0:8", ["const:49be7c:8", "const:4:8"]]
- 0049be7c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049e0ac ["INT_ADD", "register:40f0:8", ["const:49e0ac:8", "const:4:8"]]
+ 0049e0ac ["CALL", null, ["callee:00c5cb60:8"]]
- 0049be7c bytes f1f41e94
+ 0049e0ac bytes adfa1e94
- 0049bedc ["INT_ADD", "register:40f0:8", ["const:49bedc:8", "const:4:8"]]
- 0049bedc ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049e10c ["INT_ADD", "register:40f0:8", ["const:49e10c:8", "const:4:8"]]
+ 0049e10c ["CALL", null, ["callee:00c5cb60:8"]]
- 0049bedc bytes d9f41e94
+ 0049e10c bytes 95fa1e94
- 0049ba78 ["COPY", "register:4058:8", ["const:2ca000:8"]]
+ 0049dca8 ["COPY", "register:4058:8", ["const:2cb000:8"]]
- 0049ba78 bytes 6bf1fff0
+ 0049dca8 bytes 6bf1ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff5b26b74f1bd0c7131cb3e10dd7bc31"></a>

### [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) → [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) FUN_0049e1fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 15件 [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md)
- 新版 呼出元 1件 [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) · 呼出先 15件 [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) [`0049f07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md) [`0049f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.62% / 新版 98.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049e4d0",
      "incomplete_value": false,
      "site": "0049e4d4",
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
            "const:7ae:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049c2a0",
      "incomplete_value": false,
      "site": "0049c2a4",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "ordinal": 56,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049e4f4",
      "incomplete_value": true,
      "site": "0049e4f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049c2c4",
      "incomplete_value": true,
      "site": "0049c2c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0049e4d4",
      "DATA",
      [
        "storage",
        "002a8b4f",
        null,
        "string"
      ]
    ],
    [
      "0049e4f4",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049e4f4",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049e4d4",
      "DATA",
      [
        "storage",
        "002a97ae",
        null,
        "string"
      ]
    ],
    [
      "0049e4f4",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "0049e4f4",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049c2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c2c8) · [`0049c04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c04c) · [`0049c084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c084)
- 新版 [`0049e4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md#insn-0049e4f8) · [`0049e27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md#insn-0049e27c) · [`0049e2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md#insn-0049e2b4)

~~~diff
- 0049c2c8 ["INT_ADD", "register:40f0:8", ["const:49c2c8:8", "const:4:8"]]
- 0049c2c8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049e4f8 ["INT_ADD", "register:40f0:8", ["const:49e4f8:8", "const:4:8"]]
+ 0049e4f8 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049c2c8 bytes def31e94
+ 0049e4f8 bytes 9af91e94
- 0049c04c ["INT_ADD", "register:40f0:8", ["const:49c04c:8", "const:4:8"]]
- 0049c04c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049e27c ["INT_ADD", "register:40f0:8", ["const:49e27c:8", "const:4:8"]]
+ 0049e27c ["CALL", null, ["callee:00c5cae0:8"]]
- 0049c04c bytes 5df41e94
+ 0049e27c bytes 19fa1e94
- 0049c084 ["INT_ADD", "register:40f0:8", ["const:49c084:8", "const:4:8"]]
- 0049c084 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0049e2b4 ["INT_ADD", "register:40f0:8", ["const:49e2b4:8", "const:4:8"]]
+ 0049e2b4 ["CALL", null, ["callee:00c5cce0:8"]]
- 0049c084 bytes cff41e94
+ 0049e2b4 bytes 8bfa1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-884483fa09cd31a09be260168d127418"></a>

### [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) → [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) FUN_0049e918

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 14件 [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) [`0049fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 14件 [`0049ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md) [`004a0ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md) [`004a1ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1ccc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.96% / 新版 96.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049ef94",
      "incomplete_value": false,
      "site": "0049ef98",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd64",
      "incomplete_value": false,
      "site": "0049cd68",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "ordinal": 62,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049ef80",
      "incomplete_value": true,
      "site": "0049ef84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd50",
      "incomplete_value": true,
      "site": "0049cd54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049efb8",
      "incomplete_value": true,
      "site": "0049efbc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd88",
      "incomplete_value": true,
      "site": "0049cd8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049ef74",
      "DATA",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "0049ef74",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049ef80",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0049ef74",
      "DATA",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ],
    [
      "0049ef74",
      "DATA",
      [
        "storage",
        "002b3671",
        null,
        "string"
      ]
    ],
    [
      "0049ef80",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049cd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049cd54) · [`0049cd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049cd8c) · [`0049c7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049c7a4)
- 新版 [`0049ef84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md#insn-0049ef84) · [`0049efbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md#insn-0049efbc) · [`0049e9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md#insn-0049e9d4)

~~~diff
- 0049cd54 ["INT_ADD", "register:40f0:8", ["const:49cd54:8", "const:4:8"]]
- 0049cd54 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049ef84 ["INT_ADD", "register:40f0:8", ["const:49ef84:8", "const:4:8"]]
+ 0049ef84 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049cd54 bytes 3bf11e94
+ 0049ef84 bytes f7f61e94
- 0049cd8c ["INT_ADD", "register:40f0:8", ["const:49cd8c:8", "const:4:8"]]
- 0049cd8c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049efbc ["INT_ADD", "register:40f0:8", ["const:49efbc:8", "const:4:8"]]
+ 0049efbc ["CALL", null, ["callee:00c5cb60:8"]]
- 0049cd8c bytes 2df11e94
+ 0049efbc bytes e9f61e94
- 0049c7a4 ["COPY", "register:4078:8", ["const:2ca000:8"]]
+ 0049e9d4 ["COPY", "register:4078:8", ["const:2cb000:8"]]
- 0049c7a4 bytes 6ff1ffd0
+ 0049e9d4 bytes 6ff1ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71a27ce9aa39663678cb54d597fc775e"></a>

### [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) → [`0049f07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md) FUN_0049f07c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 5件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 5件 [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md) [`004a1e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e80.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.09% / 新版 98.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049f3b8",
      "incomplete_value": true,
      "site": "0049f3bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d188",
      "incomplete_value": true,
      "site": "0049d18c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002b3671",
        null,
        "string"
      ]
    ],
    [
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "0049f3ac",
      "DATA",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d18c) · [`0049d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d0f0) · [`0049d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d130)
- 新版 [`0049f3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md#insn-0049f3bc) · [`0049f320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md#insn-0049f320) · [`0049f360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md#insn-0049f360)

~~~diff
- 0049d18c ["INT_ADD", "register:40f0:8", ["const:49d18c:8", "const:4:8"]]
- 0049d18c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049f3bc ["INT_ADD", "register:40f0:8", ["const:49f3bc:8", "const:4:8"]]
+ 0049f3bc ["CALL", null, ["callee:00c5cb60:8"]]
- 0049d18c bytes 2df01e94
+ 0049f3bc bytes e9f51e94
- 0049d0f0 ["INT_ADD", "register:40f0:8", ["const:49d0f0:8", "const:4:8"]]
- 0049d0f0 ["CALL", null, ["callee:004a19b8:8"]]
+ 0049f320 ["INT_ADD", "register:40f0:8", ["const:49f320:8", "const:4:8"]]
+ 0049f320 ["CALL", null, ["callee:004a19b8:8"]]
- 0049d0f0 bytes a6090094
+ 0049f320 bytes a6090094
- 0049d130 ["INT_ADD", "register:40f0:8", ["const:49d130:8", "const:4:8"]]
- 0049d130 ["CALL", null, ["callee:004a19a4:8"]]
+ 0049f360 ["INT_ADD", "register:40f0:8", ["const:49f360:8", "const:4:8"]]
+ 0049f360 ["CALL", null, ["callee:004a19a4:8"]]
- 0049d130 bytes 91090094
+ 0049f360 bytes 91090094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbb7090902c0a47eaca89afa732e9278"></a>

### [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) → [`0049f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md) FUN_0049f3c0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 5件 [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 5件 [`0049fa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md) [`004a0274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md) [`004a04e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.05% / 新版 98.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049f610",
      "incomplete_value": false,
      "site": "0049f618",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d3e0",
      "incomplete_value": false,
      "site": "0049d3e8",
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
            "const:b62:8"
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
      "definition_site": "0049f620",
      "incomplete_value": true,
      "site": "0049f624",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d3f0",
      "incomplete_value": true,
      "site": "0049d3f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049f618",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049f620",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049f620",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049f618",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "0049f620",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "0049f620",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d3f4) · [`0049d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d1c4) · [`0049d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d1d0)
- 新版 [`0049f624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md#insn-0049f624) · [`0049f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md#insn-0049f3f4) · [`0049f400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md#insn-0049f400)

~~~diff
- 0049d3f4 ["INT_ADD", "register:40f0:8", ["const:49d3f4:8", "const:4:8"]]
- 0049d3f4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049f624 ["INT_ADD", "register:40f0:8", ["const:49f624:8", "const:4:8"]]
+ 0049f624 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049d3f4 bytes 93ef1e94
+ 0049f624 bytes 4ff51e94
- 0049d1c4 ["INT_ADD", "register:40f0:8", ["const:49d1c4:8", "const:4:8"]]
- 0049d1c4 ["CALL", null, ["callee:0049fa64:8"]]
+ 0049f3f4 ["INT_ADD", "register:40f0:8", ["const:49f3f4:8", "const:4:8"]]
+ 0049f3f4 ["CALL", null, ["callee:0049fa64:8"]]
- 0049d1c4 bytes 9c010094
+ 0049f3f4 bytes 9c010094
- 0049d1d0 ["INT_ADD", "register:40f0:8", ["const:49d1d0:8", "const:4:8"]]
- 0049d1d0 ["CALL", null, ["callee:004a0274:8"]]
+ 0049f400 ["INT_ADD", "register:40f0:8", ["const:49f400:8", "const:4:8"]]
+ 0049f400 ["CALL", null, ["callee:004a0274:8"]]
- 0049d1d0 bytes 9d030094
+ 0049f400 bytes 9d030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90974c8af7e98b81ae7f331c97dcebe7"></a>

### [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) → [`0049f814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md) FUN_0049f814

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 5件 [`0049e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md) [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) · 呼出先 5件 [`004a0a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0a64.md) [`004a0c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.47% / 新版 96.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049f94c",
      "incomplete_value": false,
      "site": "0049f954",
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
            "const:671:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d71c",
      "incomplete_value": false,
      "site": "0049d724",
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
            "const:96d:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049f95c",
      "incomplete_value": true,
      "site": "0049f960",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d72c",
      "incomplete_value": true,
      "site": "0049d730",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049f954",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049f95c",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049f95c",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049f954",
      "DATA",
      [
        "storage",
        "002b3671",
        null,
        "string"
      ]
    ],
    [
      "0049f95c",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "0049f95c",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d730) · [`0049d6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d6ac) · [`0049d6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d6d8)
- 新版 [`0049f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md#insn-0049f960) · [`0049f8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md#insn-0049f8dc) · [`0049f908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md#insn-0049f908)

~~~diff
- 0049d730 ["INT_ADD", "register:40f0:8", ["const:49d730:8", "const:4:8"]]
- 0049d730 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049f960 ["INT_ADD", "register:40f0:8", ["const:49f960:8", "const:4:8"]]
+ 0049f960 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049d730 bytes c4ee1e94
+ 0049f960 bytes 80f41e94
- 0049d6ac ["INT_ADD", "register:40f0:8", ["const:49d6ac:8", "const:4:8"]]
- 0049d6ac ["CALL", null, ["callee:004a0a64:8"]]
+ 0049f8dc ["INT_ADD", "register:40f0:8", ["const:49f8dc:8", "const:4:8"]]
+ 0049f8dc ["CALL", null, ["callee:004a0a64:8"]]
- 0049d6ac bytes 62040094
+ 0049f8dc bytes 62040094
- 0049d6d8 ["INT_ADD", "register:40f0:8", ["const:49d6d8:8", "const:4:8"]]
- 0049d6d8 ["CALL", null, ["callee:004a0c74:8"]]
+ 0049f908 ["INT_ADD", "register:40f0:8", ["const:49f908:8", "const:4:8"]]
+ 0049f908 ["CALL", null, ["callee:004a0c74:8"]]
- 0049d6d8 bytes db040094
+ 0049f908 bytes db040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9183aaff45454d0331943a0e64ead61"></a>

### [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) → [`0049fa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md) FUN_0049fa64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 3件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 2件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) [`0049f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md) · 呼出先 3件 [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.02% / 新版 98.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049fe40",
      "incomplete_value": false,
      "site": "0049fe48",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dc10",
      "incomplete_value": false,
      "site": "0049dc18",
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
            "const:b62:8"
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
      "definition_site": "0049fe50",
      "incomplete_value": true,
      "site": "0049fe54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dc20",
      "incomplete_value": true,
      "site": "0049dc24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0049faa0",
      "DATA",
      [
        "storage",
        "002c2df0",
        null,
        null
      ]
    ],
    [
      "0049fe48",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049fe50",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0049faa0",
      "DATA",
      [
        "storage",
        "002c3aa0",
        null,
        null
      ]
    ],
    [
      "0049fe48",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "0049fe50",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049dc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049dc24) · [`0049d864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049d864) · [`0049d868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049d868)
- 新版 [`0049fe54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md#insn-0049fe54) · [`0049fa94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md#insn-0049fa94) · [`0049fa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md#insn-0049fa98)

~~~diff
- 0049dc24 ["INT_ADD", "register:40f0:8", ["const:49dc24:8", "const:4:8"]]
- 0049dc24 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049fe54 ["INT_ADD", "register:40f0:8", ["const:49fe54:8", "const:4:8"]]
+ 0049fe54 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049dc24 bytes 87ed1e94
+ 0049fe54 bytes 43f31e94
- 0049d864 ["COPY", "register:4050:8", ["const:2c2000:8"]]
+ 0049fa94 ["COPY", "register:4050:8", ["const:2c3000:8"]]
- 0049d864 bytes 2af1ffb0
+ 0049fa94 bytes 2af1ff90
- 0049d868 ["COPY", "tmp:0:8", ["const:df0:8"]]
- 0049d868 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0049d868 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0049d868 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0049fa98 ["COPY", "tmp:0:8", ["const:aa0:8"]]
+ 0049fa98 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0049fa98 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0049fa98 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0049d868 bytes 4ac13791
+ 0049fa98 bytes 4a812a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1afdc0ae630ffd41ec551237e32b4e8e"></a>

### [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md) → [`0049fe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md) FUN_0049fe58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 3件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) · 呼出先 3件 [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049ffa8",
      "incomplete_value": false,
      "site": "0049ffb0",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dd78",
      "incomplete_value": false,
      "site": "0049dd80",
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
            "const:b62:8"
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
      "definition_site": "0049ffb8",
      "incomplete_value": true,
      "site": "0049ffbc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dd88",
      "incomplete_value": true,
      "site": "0049dd8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "0049ffb0",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049ffb8",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049ffb8",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049ffb0",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "0049ffb8",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "0049ffb8",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049dd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd8c) · [`0049dd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd30) · [`0049dd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd44)
- 新版 [`0049ffbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md#insn-0049ffbc) · [`0049ff60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md#insn-0049ff60) · [`0049ff74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md#insn-0049ff74)

~~~diff
- 0049dd8c ["INT_ADD", "register:40f0:8", ["const:49dd8c:8", "const:4:8"]]
- 0049dd8c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0049ffbc ["INT_ADD", "register:40f0:8", ["const:49ffbc:8", "const:4:8"]]
+ 0049ffbc ["CALL", null, ["callee:00c5cb60:8"]]
- 0049dd8c bytes 2ded1e94
+ 0049ffbc bytes e9f21e94
- 0049dd30 ["INT_ADD", "register:40f0:8", ["const:49dd30:8", "const:4:8"]]
- 0049dd30 ["CALL", null, ["callee:0049f738:8"]]
+ 0049ff60 ["INT_ADD", "register:40f0:8", ["const:49ff60:8", "const:4:8"]]
+ 0049ff60 ["CALL", null, ["callee:0049f738:8"]]
- 0049dd30 bytes f6fdff97
+ 0049ff60 bytes f6fdff97
- 0049dd44 ["INT_ADD", "register:40f0:8", ["const:49dd44:8", "const:4:8"]]
- 0049dd44 ["CALL", null, ["callee:0049f738:8"]]
+ 0049ff74 ["INT_ADD", "register:40f0:8", ["const:49ff74:8", "const:4:8"]]
+ 0049ff74 ["CALL", null, ["callee:0049f738:8"]]
- 0049dd44 bytes f1fdff97
+ 0049ff74 bytes f1fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa7e5f342d33ad2b56a5234512d0fa23"></a>

### [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) → [`004a0274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md) FUN_004a0274

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 4件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0049f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md) · 呼出先 4件 [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.06% / 新版 98.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a04c8",
      "incomplete_value": false,
      "site": "004a04d0",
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
            "const:72e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049e298",
      "incomplete_value": false,
      "site": "0049e2a0",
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
            "const:acf:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a04d8",
      "incomplete_value": true,
      "site": "004a04dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049e2a8",
      "incomplete_value": true,
      "site": "0049e2ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "004a04d0",
      "DATA",
      [
        "storage",
        "002a9acf",
        null,
        "string"
      ]
    ],
    [
      "004a04d8",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "004a04d8",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a04d0",
      "DATA",
      [
        "storage",
        "002aa72e",
        null,
        "string"
      ]
    ],
    [
      "004a04d8",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "004a04d8",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049e2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e2ac) · [`0049e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e270) · [`0049e278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e278)
- 新版 [`004a04dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md#insn-004a04dc) · [`004a04a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md#insn-004a04a0) · [`004a04a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md#insn-004a04a8)

~~~diff
- 0049e2ac ["INT_ADD", "register:40f0:8", ["const:49e2ac:8", "const:4:8"]]
- 0049e2ac ["CALL", null, ["callee:00c5cb60:8"]]
+ 004a04dc ["INT_ADD", "register:40f0:8", ["const:4a04dc:8", "const:4:8"]]
+ 004a04dc ["CALL", null, ["callee:00c5cb60:8"]]
- 0049e2ac bytes e5eb1e94
+ 004a04dc bytes a1f11e94
- 0049e270 ["INT_ADD", "register:40f0:8", ["const:49e270:8", "const:4:8"]]
- 0049e270 ["CALL", null, ["callee:004a19a4:8"]]
+ 004a04a0 ["INT_ADD", "register:40f0:8", ["const:4a04a0:8", "const:4:8"]]
+ 004a04a0 ["CALL", null, ["callee:004a19a4:8"]]
- 0049e270 bytes 41050094
+ 004a04a0 bytes 41050094
- 0049e278 ["INT_ADD", "register:40f0:8", ["const:49e278:8", "const:4:8"]]
- 0049e278 ["CALL", null, ["callee:004a19b8:8"]]
+ 004a04a8 ["INT_ADD", "register:40f0:8", ["const:4a04a8:8", "const:4:8"]]
+ 004a04a8 ["CALL", null, ["callee:004a19b8:8"]]
- 0049e278 bytes 44050094
+ 004a04a8 bytes 44050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c4d74a0b8d81fbd221b4e81bf055f6d"></a>

### [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) → [`004a0ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md) FUN_004a0ea4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 8件 [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) · 呼出先 8件 [`004a104c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md) [`004a1e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e80.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a0fdc",
      "incomplete_value": false,
      "site": "004a0fe0",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049edac",
      "incomplete_value": false,
      "site": "0049edb0",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a1000",
      "incomplete_value": false,
      "site": "004a1004",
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
            "const:7d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049edd0",
      "incomplete_value": false,
      "site": "0049edd4",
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
            "const:b72:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a0fec",
      "incomplete_value": true,
      "site": "004a0ff0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049edbc",
      "incomplete_value": true,
      "site": "0049edc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "004a0fe0",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "004a0fec",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "004a0fec",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a0fe0",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "004a0fec",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "004a0fec",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049edc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049edc0) · [`0049ede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049ede4) · [`0049ecb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049ecb0)
- 新版 [`004a0ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md#insn-004a0ff0) · [`004a1014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md#insn-004a1014) · [`004a0ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md#insn-004a0ee0)

~~~diff
- 0049edc0 ["INT_ADD", "register:40f0:8", ["const:49edc0:8", "const:4:8"]]
- 0049edc0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004a0ff0 ["INT_ADD", "register:40f0:8", ["const:4a0ff0:8", "const:4:8"]]
+ 004a0ff0 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049edc0 bytes 20e91e94
+ 004a0ff0 bytes dcee1e94
- 0049ede4 ["INT_ADD", "register:40f0:8", ["const:49ede4:8", "const:4:8"]]
- 0049ede4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004a1014 ["INT_ADD", "register:40f0:8", ["const:4a1014:8", "const:4:8"]]
+ 004a1014 ["CALL", null, ["callee:00c5cb60:8"]]
- 0049ede4 bytes 17e91e94
+ 004a1014 bytes d3ee1e94
- 0049ecb0 ["INT_ADD", "register:40f0:8", ["const:49ecb0:8", "const:4:8"]]
- 0049ecb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a0ee0 ["INT_ADD", "register:40f0:8", ["const:4a0ee0:8", "const:4:8"]]
+ 004a0ee0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ecb0 bytes 44e91e94
+ 004a0ee0 bytes 00ef1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24cd8124c15306f3d494e8294b5066e0"></a>

### [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) → [`004a104c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md) FUN_004a104c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) · 呼出先 2件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 2件 [`0049ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md) [`004a0ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0ea4.md) · 呼出先 2件 [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.08% / 新版 95.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a1128",
      "incomplete_value": false,
      "site": "004a1130",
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
            "const:7c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049eef8",
      "incomplete_value": false,
      "site": "0049ef00",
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
            "const:b62:8"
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
      "definition_site": "004a1138",
      "incomplete_value": true,
      "site": "004a113c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049ef08",
      "incomplete_value": true,
      "site": "0049ef0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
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
      "004a1130",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "004a1138",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "004a1138",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a1130",
      "DATA",
      [
        "storage",
        "002a97c1",
        null,
        "string"
      ]
    ],
    [
      "004a1138",
      "READ",
      [
        "storage",
        "00c9fd58",
        null,
        "pointer"
      ]
    ],
    [
      "004a1138",
      "PARAM",
      [
        "storage",
        "00c9bc90",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049ef0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049ef0c) · [`0049eef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049eef0) · [`0049eef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049eef4)
- 新版 [`004a113c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md#insn-004a113c) · [`004a1120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md#insn-004a1120) · [`004a1124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md#insn-004a1124)

~~~diff
- 0049ef0c ["INT_ADD", "register:40f0:8", ["const:49ef0c:8", "const:4:8"]]
- 0049ef0c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004a113c ["INT_ADD", "register:40f0:8", ["const:4a113c:8", "const:4:8"]]
+ 004a113c ["CALL", null, ["callee:00c5cb60:8"]]
- 0049ef0c bytes cde81e94
+ 004a113c bytes 89ee1e94
- 0049eef0 ["INT_ADD", "register:40f0:8", ["const:49eef0:8", "const:4:8"]]
- 0049eef0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004a1120 ["INT_ADD", "register:40f0:8", ["const:4a1120:8", "const:4:8"]]
+ 004a1120 ["CALL", null, ["callee:00c5cb40:8"]]
- 0049eef0 bytes cce81e94
+ 004a1120 bytes 88ee1e94
- 0049eef4 ["COPY", "register:4040:8", ["const:2a8000:8"]]
+ 004a1124 ["COPY", "register:4040:8", ["const:2a9000:8"]]
- 0049eef4 bytes 48f0ffd0
+ 004a1124 bytes 48f0ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a2a4962c85506b647da5501f6914a97"></a>

### [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) → [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) FUN_004a1990

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 65件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`005b0acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md) [`005ddb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dd/005ddb50.md) [`005e3240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e3/005e3240.md) [`005e7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7904.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 66件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) [`005b2cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b2/005b2cf8.md) [`005dfd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005df/005dfd7c.md) [`005e5460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e5/005e5460.md) [`005e9b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e9/005e9b1c.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "004a199c",
      "incomplete_value": false,
      "site": "004a19a0",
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
      "definition_site": "0049f76c",
      "incomplete_value": false,
      "site": "0049f770",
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
      "004a199c",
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
      "004a199c",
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

- 旧版 [`0049f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f770) · [`0049f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f768) · [`0049f76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f76c)
- 新版 [`004a19a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md#insn-004a19a0) · [`004a1998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md#insn-004a1998) · [`004a199c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md#insn-004a199c)

~~~diff
- 0049f770 ["INT_ADD", "register:40f0:8", ["const:49f770:8", "const:4:8"]]
- 0049f770 ["CALL", null, ["callee:00444ed0:8"]]
+ 004a19a0 ["INT_ADD", "register:40f0:8", ["const:4a19a0:8", "const:4:8"]]
+ 004a19a0 ["CALL", null, ["callee:00444ed0:8"]]
- 0049f770 bytes 4c8dfe97
+ 004a19a0 bytes 4c8dfe97
- 0049f768 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 004a1998 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0049f768 bytes c0f0ff90
+ 004a1998 bytes a0f0fff0
- 0049f76c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0049f76c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f76c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f76c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004a199c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 004a199c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004a199c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004a199c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f76c bytes 001c3f91
+ 004a199c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de09d19e65951323b7e17ea770fc4406"></a>

### [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) → [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) FUN_004a19a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 5件 [`0049f07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md) [`0049f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f6a0.md) [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) [`004a0274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md) [`004a04e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "004a19b0",
      "incomplete_value": false,
      "site": "004a19b4",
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
      "definition_site": "0049f780",
      "incomplete_value": false,
      "site": "0049f784",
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
      "004a19b0",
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
      "004a19b0",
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

- 旧版 [`0049f784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f784) · [`0049f77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f77c) · [`0049f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f780)
- 新版 [`004a19b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md#insn-004a19b4) · [`004a19ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md#insn-004a19ac) · [`004a19b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md#insn-004a19b0)

~~~diff
- 0049f784 ["INT_ADD", "register:40f0:8", ["const:49f784:8", "const:4:8"]]
- 0049f784 ["CALL", null, ["callee:00444ed0:8"]]
+ 004a19b4 ["INT_ADD", "register:40f0:8", ["const:4a19b4:8", "const:4:8"]]
+ 004a19b4 ["CALL", null, ["callee:00444ed0:8"]]
- 0049f784 bytes 478dfe97
+ 004a19b4 bytes 478dfe97
- 0049f77c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 004a19ac ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0049f77c bytes c0f0ff90
+ 004a19ac bytes a0f0fff0
- 0049f780 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0049f780 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f780 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f780 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004a19b0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 004a19b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f780 bytes 001c3f91
+ 004a19b0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ed9234c3adc9943e1fc6c4bc3126432"></a>

### [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) → [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md) FUN_004a19b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 5件 [`0049f07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f07c.md) [`0049f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f6a0.md) [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) [`004a0274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0274.md) [`004a04e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "004a19c4",
      "incomplete_value": false,
      "site": "004a19c8",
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
      "definition_site": "0049f794",
      "incomplete_value": false,
      "site": "0049f798",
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
      "004a19c4",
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
      "004a19c4",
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

- 旧版 [`0049f798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f798) · [`0049f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f790) · [`0049f794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f794)
- 新版 [`004a19c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md#insn-004a19c8) · [`004a19c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md#insn-004a19c0) · [`004a19c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md#insn-004a19c4)

~~~diff
- 0049f798 ["INT_ADD", "register:40f0:8", ["const:49f798:8", "const:4:8"]]
- 0049f798 ["CALL", null, ["callee:00444ed0:8"]]
+ 004a19c8 ["INT_ADD", "register:40f0:8", ["const:4a19c8:8", "const:4:8"]]
+ 004a19c8 ["CALL", null, ["callee:00444ed0:8"]]
- 0049f798 bytes 428dfe97
+ 004a19c8 bytes 428dfe97
- 0049f790 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 004a19c0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0049f790 bytes c0f0ff90
+ 004a19c0 bytes a0f0fff0
- 0049f794 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0049f794 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f794 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f794 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004a19c4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 004a19c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f794 bytes 001c3f91
+ 004a19c4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b218323d42e93e3c165bb8d7d49bb5eb"></a>

### [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) → [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) FUN_004a19cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 77件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) [`004a2518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 77件 [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) [`0049ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md) [`004a19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md) [`004a24f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a24f0.md) [`004a4748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4748.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "004a19d8",
      "incomplete_value": false,
      "site": "004a19dc",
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
      "definition_site": "0049f7a8",
      "incomplete_value": false,
      "site": "0049f7ac",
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
      "004a19d8",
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
      "004a19d8",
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

- 旧版 [`0049f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7ac) · [`0049f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7a4) · [`0049f7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7a8)
- 新版 [`004a19dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md#insn-004a19dc) · [`004a19d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md#insn-004a19d4) · [`004a19d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md#insn-004a19d8)

~~~diff
- 0049f7ac ["INT_ADD", "register:40f0:8", ["const:49f7ac:8", "const:4:8"]]
- 0049f7ac ["CALL", null, ["callee:0043dd18:8"]]
+ 004a19dc ["INT_ADD", "register:40f0:8", ["const:4a19dc:8", "const:4:8"]]
+ 004a19dc ["CALL", null, ["callee:0043dd18:8"]]
- 0049f7ac bytes cf70fe97
+ 004a19dc bytes cf70fe97
- 0049f7a4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 004a19d4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0049f7a4 bytes c0f0ff90
+ 004a19d4 bytes a0f0fff0
- 0049f7a8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0049f7a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f7a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f7a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004a19d8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 004a19d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004a19d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f7a8 bytes 001c3f91
+ 004a19d8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


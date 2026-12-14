# v16.0.4 → v16.1.0 · 最優先の変更候補 (19)

[一覧の目次](README.md)

<a id="compare-3eac706274132b5acf0ce06bf7ab4a90"></a>

### [`0058dd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md) → [`0058ff50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058ff50.md) FUN_0058ff50

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0057e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e3ac.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ffc4",
      "incomplete_value": true,
      "site": "0058ffd0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:241:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058dd94",
      "incomplete_value": true,
      "site": "0058dda0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:52e:8"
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
      "definition_site": "0058ffd4",
      "incomplete_value": true,
      "site": "0058ffd4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058dda4",
      "incomplete_value": true,
      "site": "0058dda4",
      "value": [
        "LOAD",
        "8",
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
      "0058ffc4",
      "READ",
      [
        "storage",
        "002bb52e",
        null,
        "string"
      ]
    ],
    [
      "0058ffc8",
      "READ",
      [
        "storage",
        "002bb53c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058ffc4",
      "READ",
      [
        "storage",
        "002bc241",
        null,
        "string"
      ]
    ],
    [
      "0058ffc8",
      "READ",
      [
        "storage",
        "002bc24f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058dd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd50) · [`0058dd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd5c) · [`0058dd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd8c)
- 新版 [`0058ff80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058ff50.md#insn-0058ff80) · [`0058ff8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058ff50.md#insn-0058ff8c) · [`0058ffbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058ff50.md#insn-0058ffbc)

~~~diff
- 0058dd50 ["INT_ADD", "register:40f0:8", ["const:58dd50:8", "const:4:8"]]
- 0058dd50 ["CALL", null, ["callee:0058bde0:8"]]
+ 0058ff80 ["INT_ADD", "register:40f0:8", ["const:58ff80:8", "const:4:8"]]
+ 0058ff80 ["CALL", null, ["callee:0058bde0:8"]]
- 0058dd50 bytes 98efff97
+ 0058ff80 bytes 98efff97
- 0058dd5c ["INT_ADD", "register:40f0:8", ["const:58dd5c:8", "const:4:8"]]
- 0058dd5c ["CALL", null, ["callee:0058b40c:8"]]
+ 0058ff8c ["INT_ADD", "register:40f0:8", ["const:58ff8c:8", "const:4:8"]]
+ 0058ff8c ["CALL", null, ["callee:0058b40c:8"]]
- 0058dd5c bytes 20edff97
+ 0058ff8c bytes 20edff97
- 0058dd8c ["COPY", "register:4048:8", ["const:2bb000:8"]]
+ 0058ffbc ["COPY", "register:4048:8", ["const:2bc000:8"]]
- 0058dd8c bytes 69e9ffd0
+ 0058ffbc bytes 69e9ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a1b6d46380f357c1e5efa2ae18a3dd9"></a>

### [`0058defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md) → [`0059012c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/0059012c.md) FUN_0059012c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md) [`0058bdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf0.md)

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
      "definition_site": "005901a0",
      "incomplete_value": true,
      "site": "005901a8",
      "value": [
        "LOAD",
        "16",
        [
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
                "const:cb:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058df70",
      "incomplete_value": true,
      "site": "0058df78",
      "value": [
        "LOAD",
        "16",
        [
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
                "const:400:8"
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
      "definition_site": "005901ac",
      "incomplete_value": true,
      "site": "005901ac",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058df7c",
      "incomplete_value": true,
      "site": "0058df7c",
      "value": [
        "LOAD",
        "8",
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
      "005901a0",
      "READ",
      [
        "storage",
        "002a4400",
        null,
        "string"
      ]
    ],
    [
      "005901a4",
      "READ",
      [
        "storage",
        "002a440e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005901a0",
      "READ",
      [
        "storage",
        "002a50cb",
        null,
        "string"
      ]
    ],
    [
      "005901a4",
      "READ",
      [
        "storage",
        "002a50d9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df28) · [`0058df30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df30) · [`0058df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df68)
- 新版 [`00590158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/0059012c.md#insn-00590158) · [`00590160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/0059012c.md#insn-00590160) · [`00590198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/0059012c.md#insn-00590198)

~~~diff
- 0058df28 ["INT_ADD", "register:40f0:8", ["const:58df28:8", "const:4:8"]]
- 0058df28 ["CALL", null, ["callee:0058bde0:8"]]
+ 00590158 ["INT_ADD", "register:40f0:8", ["const:590158:8", "const:4:8"]]
+ 00590158 ["CALL", null, ["callee:0058bde0:8"]]
- 0058df28 bytes 22efff97
+ 00590158 bytes 22efff97
- 0058df30 ["INT_ADD", "register:40f0:8", ["const:58df30:8", "const:4:8"]]
- 0058df30 ["CALL", null, ["callee:0058b40c:8"]]
+ 00590160 ["INT_ADD", "register:40f0:8", ["const:590160:8", "const:4:8"]]
+ 00590160 ["CALL", null, ["callee:0058b40c:8"]]
- 0058df30 bytes abecff97
+ 00590160 bytes abecff97
- 0058df68 ["COPY", "register:4040:8", ["const:2a4000:8"]]
+ 00590198 ["COPY", "register:4040:8", ["const:2a5000:8"]]
- 0058df68 bytes a8e8fff0
+ 00590198 bytes a8e8ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-060749a73494d1a3cc4fcfff28e7c454"></a>

### [`0058e0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md) → [`00590300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590300.md) FUN_00590300

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00590370",
      "incomplete_value": true,
      "site": "00590378",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:68e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e140",
      "incomplete_value": true,
      "site": "0058e148",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:a50:8"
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
      "definition_site": "0059037c",
      "incomplete_value": true,
      "site": "0059037c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058e14c",
      "incomplete_value": true,
      "site": "0058e14c",
      "value": [
        "LOAD",
        "8",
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
      "00590370",
      "READ",
      [
        "storage",
        "002a7a50",
        null,
        "string"
      ]
    ],
    [
      "00590374",
      "READ",
      [
        "storage",
        "002a7a5e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00590370",
      "READ",
      [
        "storage",
        "002a868e",
        null,
        "string"
      ]
    ],
    [
      "00590374",
      "READ",
      [
        "storage",
        "002a869c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e0fc) · [`0058e104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e104) · [`0058e138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e138)
- 新版 [`0059032c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590300.md#insn-0059032c) · [`00590334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590300.md#insn-00590334) · [`00590368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590300.md#insn-00590368)

~~~diff
- 0058e0fc ["INT_ADD", "register:40f0:8", ["const:58e0fc:8", "const:4:8"]]
- 0058e0fc ["CALL", null, ["callee:0058bde0:8"]]
+ 0059032c ["INT_ADD", "register:40f0:8", ["const:59032c:8", "const:4:8"]]
+ 0059032c ["CALL", null, ["callee:0058bde0:8"]]
- 0058e0fc bytes adeeff97
+ 0059032c bytes adeeff97
- 0058e104 ["INT_ADD", "register:40f0:8", ["const:58e104:8", "const:4:8"]]
- 0058e104 ["CALL", null, ["callee:0058b40c:8"]]
+ 00590334 ["INT_ADD", "register:40f0:8", ["const:590334:8", "const:4:8"]]
+ 00590334 ["CALL", null, ["callee:0058b40c:8"]]
- 0058e104 bytes 36ecff97
+ 00590334 bytes 36ecff97
- 0058e138 ["COPY", "register:4040:8", ["const:2a7000:8"]]
+ 00590368 ["COPY", "register:4040:8", ["const:2a8000:8"]]
- 0058e138 bytes c8e8ffb0
+ 00590368 bytes c8e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93c6987e62cd5a3ca6569bc1a8f751d8"></a>

### [`0058e2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md) → [`005904d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/005904d0.md) FUN_005904d0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.43% / 新版 89.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059052c",
      "incomplete_value": true,
      "site": "0059052c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e2fc",
      "incomplete_value": true,
      "site": "0058e2fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a67:8"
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
      "definition_site": "0059054c",
      "incomplete_value": true,
      "site": "00590554",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:8e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e31c",
      "incomplete_value": true,
      "site": "0058e324",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:c30:8"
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
      "definition_site": "00590548",
      "incomplete_value": true,
      "site": "00590558",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:5a9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e318",
      "incomplete_value": true,
      "site": "0058e328",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:929:8"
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
      "0059051c",
      "READ",
      [
        "storage",
        "002a7a67",
        null,
        "string"
      ]
    ],
    [
      "00590548",
      "READ",
      [
        "storage",
        "002ac929",
        null,
        "string"
      ]
    ],
    [
      "00590548",
      "READ",
      [
        "storage",
        "002ac939",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0059051c",
      "READ",
      [
        "storage",
        "002a86a5",
        null,
        "string"
      ]
    ],
    [
      "00590548",
      "READ",
      [
        "storage",
        "002ad5a9",
        null,
        "string"
      ]
    ],
    [
      "00590548",
      "READ",
      [
        "storage",
        "002ad5b9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2d4) · [`0058e2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2dc) · [`0058e2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2e0)
- 新版 [`00590504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/005904d0.md#insn-00590504) · [`0059050c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/005904d0.md#insn-0059050c) · [`00590510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/005904d0.md#insn-00590510)

~~~diff
- 0058e2d4 ["INT_ADD", "register:40f0:8", ["const:58e2d4:8", "const:4:8"]]
- 0058e2d4 ["CALL", null, ["callee:0058bde0:8"]]
+ 00590504 ["INT_ADD", "register:40f0:8", ["const:590504:8", "const:4:8"]]
+ 00590504 ["CALL", null, ["callee:0058bde0:8"]]
- 0058e2d4 bytes 37eeff97
+ 00590504 bytes 37eeff97
- 0058e2dc ["INT_ADD", "register:40f0:8", ["const:58e2dc:8", "const:4:8"]]
- 0058e2dc ["CALL", null, ["callee:0058b40c:8"]]
+ 0059050c ["INT_ADD", "register:40f0:8", ["const:59050c:8", "const:4:8"]]
+ 0059050c ["CALL", null, ["callee:0058b40c:8"]]
- 0058e2dc bytes c0ebff97
+ 0059050c bytes c0ebff97
- 0058e2e0 ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 00590510 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 0058e2e0 bytes c9e8ffb0
+ 00590510 bytes c9e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8ff90a5524593ce2eda4786dfb1237b"></a>

### [`0058e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md) → [`00590730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590730.md) FUN_00590730

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.13% / 新版 87.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00590794",
      "incomplete_value": true,
      "site": "00590794",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:5b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e564",
      "incomplete_value": true,
      "site": "0058e564",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:90f:8"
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
      "definition_site": "005907b0",
      "incomplete_value": true,
      "site": "005907b8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e580",
      "incomplete_value": true,
      "site": "0058e588",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:430:8"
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
      "definition_site": "005907ac",
      "incomplete_value": true,
      "site": "005907bc",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:d11:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e57c",
      "incomplete_value": true,
      "site": "0058e58c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:f52:8"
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
      "00590780",
      "READ",
      [
        "storage",
        "002ad90f",
        null,
        "string"
      ]
    ],
    [
      "005907ac",
      "READ",
      [
        "storage",
        "002b4f52",
        null,
        "string"
      ]
    ],
    [
      "005907ac",
      "READ",
      [
        "storage",
        "002b4f62",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00590780",
      "READ",
      [
        "storage",
        "002ae5b0",
        null,
        "string"
      ]
    ],
    [
      "005907ac",
      "READ",
      [
        "storage",
        "002b5d11",
        null,
        "string"
      ]
    ],
    [
      "005907ac",
      "READ",
      [
        "storage",
        "002b5d21",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e534) · [`0058e53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e53c) · [`0058e544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e544)
- 新版 [`00590764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590730.md#insn-00590764) · [`0059076c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590730.md#insn-0059076c) · [`00590774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590730.md#insn-00590774)

~~~diff
- 0058e534 ["INT_ADD", "register:40f0:8", ["const:58e534:8", "const:4:8"]]
- 0058e534 ["CALL", null, ["callee:0058bde0:8"]]
+ 00590764 ["INT_ADD", "register:40f0:8", ["const:590764:8", "const:4:8"]]
+ 00590764 ["CALL", null, ["callee:0058bde0:8"]]
- 0058e534 bytes 9fedff97
+ 00590764 bytes 9fedff97
- 0058e53c ["INT_ADD", "register:40f0:8", ["const:58e53c:8", "const:4:8"]]
- 0058e53c ["CALL", null, ["callee:0058b40c:8"]]
+ 0059076c ["INT_ADD", "register:40f0:8", ["const:59076c:8", "const:4:8"]]
+ 0059076c ["CALL", null, ["callee:0058b40c:8"]]
- 0058e53c bytes 28ebff97
+ 0059076c bytes 28ebff97
- 0058e544 ["COPY", "register:4048:8", ["const:2ad000:8"]]
+ 00590774 ["COPY", "register:4048:8", ["const:2ae000:8"]]
- 0058e544 bytes e9e8fff0
+ 00590774 bytes e9e8ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c4e2cc8eec0cd7d746a42c58bc565ee"></a>

### [`0058e6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md) → [`00590918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590918.md) FUN_00590918

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.10% / 新版 90.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00590994",
      "incomplete_value": true,
      "site": "0059099c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e764",
      "incomplete_value": true,
      "site": "0058e76c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:430:8"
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
      "definition_site": "00590990",
      "incomplete_value": true,
      "site": "005909a0",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:2b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e760",
      "incomplete_value": true,
      "site": "0058e770",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:630:8"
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
      "definition_site": "00590990",
      "incomplete_value": true,
      "site": "005909a0",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "0058e760",
      "incomplete_value": true,
      "site": "0058e770",
      "value": [
        "LOAD",
        "16",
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
      "00590990",
      "READ",
      [
        "storage",
        "002ab630",
        null,
        "string"
      ]
    ],
    [
      "00590990",
      "READ",
      [
        "storage",
        "002ab640",
        null,
        "string"
      ]
    ],
    [
      "00590994",
      "READ",
      [
        "storage",
        "002c2430",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00590990",
      "READ",
      [
        "storage",
        "002ac2b0",
        null,
        "string"
      ]
    ],
    [
      "00590990",
      "READ",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00590994",
      "READ",
      [
        "storage",
        "002c30e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e71c) · [`0058e724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e724) · [`0058e750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e750)
- 新版 [`0059094c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590918.md#insn-0059094c) · [`00590954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590918.md#insn-00590954) · [`00590980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590918.md#insn-00590980)

~~~diff
- 0058e71c ["INT_ADD", "register:40f0:8", ["const:58e71c:8", "const:4:8"]]
- 0058e71c ["CALL", null, ["callee:0058bde0:8"]]
+ 0059094c ["INT_ADD", "register:40f0:8", ["const:59094c:8", "const:4:8"]]
+ 0059094c ["CALL", null, ["callee:0058bde0:8"]]
- 0058e71c bytes 25edff97
+ 0059094c bytes 25edff97
- 0058e724 ["INT_ADD", "register:40f0:8", ["const:58e724:8", "const:4:8"]]
- 0058e724 ["CALL", null, ["callee:0058b40c:8"]]
+ 00590954 ["INT_ADD", "register:40f0:8", ["const:590954:8", "const:4:8"]]
+ 00590954 ["CALL", null, ["callee:0058b40c:8"]]
- 0058e724 bytes aeeaff97
+ 00590954 bytes aeeaff97
- 0058e750 ["INT_ADD", "register:40f0:8", ["const:58e750:8", "const:4:8"]]
- 0058e750 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00590980 ["INT_ADD", "register:40f0:8", ["const:590980:8", "const:4:8"]]
+ 00590980 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058e750 bytes 9c2a1b94
+ 00590980 bytes 58301b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9136e82bc508e0984d24a175b8c8b271"></a>

### [`0058eab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md) → [`00590ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ce8.md) FUN_00590ce8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00590d64",
      "incomplete_value": true,
      "site": "00590d6c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058eb34",
      "incomplete_value": true,
      "site": "0058eb3c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:430:8"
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
      "definition_site": "00590d60",
      "incomplete_value": true,
      "site": "00590d70",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:d51:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058eb30",
      "incomplete_value": true,
      "site": "0058eb40",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:f92:8"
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
      "definition_site": "00590d60",
      "incomplete_value": true,
      "site": "00590d70",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "0058eb30",
      "incomplete_value": true,
      "site": "0058eb40",
      "value": [
        "LOAD",
        "16",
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
      "00590d60",
      "READ",
      [
        "storage",
        "002b4f92",
        null,
        "string"
      ]
    ],
    [
      "00590d60",
      "READ",
      [
        "storage",
        "002b4fa2",
        null,
        "string"
      ]
    ],
    [
      "00590d64",
      "READ",
      [
        "storage",
        "002c2430",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00590d60",
      "READ",
      [
        "storage",
        "002b5d51",
        null,
        "string"
      ]
    ],
    [
      "00590d60",
      "READ",
      [
        "storage",
        "002b5d61",
        null,
        "string"
      ]
    ],
    [
      "00590d64",
      "READ",
      [
        "storage",
        "002c30e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058eaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eaec) · [`0058eaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eaf4) · [`0058eb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eb20)
- 新版 [`00590d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ce8.md#insn-00590d1c) · [`00590d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ce8.md#insn-00590d24) · [`00590d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ce8.md#insn-00590d50)

~~~diff
- 0058eaec ["INT_ADD", "register:40f0:8", ["const:58eaec:8", "const:4:8"]]
- 0058eaec ["CALL", null, ["callee:0058bde0:8"]]
+ 00590d1c ["INT_ADD", "register:40f0:8", ["const:590d1c:8", "const:4:8"]]
+ 00590d1c ["CALL", null, ["callee:0058bde0:8"]]
- 0058eaec bytes 31ecff97
+ 00590d1c bytes 31ecff97
- 0058eaf4 ["INT_ADD", "register:40f0:8", ["const:58eaf4:8", "const:4:8"]]
- 0058eaf4 ["CALL", null, ["callee:0058b40c:8"]]
+ 00590d24 ["INT_ADD", "register:40f0:8", ["const:590d24:8", "const:4:8"]]
+ 00590d24 ["CALL", null, ["callee:0058b40c:8"]]
- 0058eaf4 bytes bae9ff97
+ 00590d24 bytes bae9ff97
- 0058eb20 ["INT_ADD", "register:40f0:8", ["const:58eb20:8", "const:4:8"]]
- 0058eb20 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00590d50 ["INT_ADD", "register:40f0:8", ["const:590d50:8", "const:4:8"]]
+ 00590d50 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058eb20 bytes a8291b94
+ 00590d50 bytes 642f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a8e80ec857cc43e3ffd378bb3d4f3ab"></a>

### [`0058ec9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md) → [`00590ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ecc.md) FUN_00590ecc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.07% / 新版 88.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00590f28",
      "incomplete_value": true,
      "site": "00590f28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ecf8",
      "incomplete_value": true,
      "site": "0058ecf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:361:8"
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
      "definition_site": "00590f48",
      "incomplete_value": true,
      "site": "00590f50",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ed18",
      "incomplete_value": true,
      "site": "0058ed20",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:eb0:8"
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
      "definition_site": "00590f44",
      "incomplete_value": true,
      "site": "00590f54",
      "value": [
        "LOAD",
        "16",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ed14",
      "incomplete_value": true,
      "site": "0058ed24",
      "value": [
        "LOAD",
        "16",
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
                "const:20:8"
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
      "00590f18",
      "READ",
      [
        "storage",
        "002c1361",
        null,
        "string"
      ]
    ],
    [
      "00590f44",
      "READ",
      [
        "storage",
        "002a4437",
        null,
        "string"
      ]
    ],
    [
      "00590f44",
      "READ",
      [
        "storage",
        "002a4447",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00590f18",
      "READ",
      [
        "storage",
        "002c202d",
        null,
        "string"
      ]
    ],
    [
      "00590f44",
      "READ",
      [
        "storage",
        "002a5102",
        null,
        "string"
      ]
    ],
    [
      "00590f44",
      "READ",
      [
        "storage",
        "002a5112",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ecd0) · [`0058ecd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ecd8) · [`0058ecdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ecdc)
- 新版 [`00590f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ecc.md#insn-00590f00) · [`00590f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ecc.md#insn-00590f08) · [`00590f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00590/00590ecc.md#insn-00590f0c)

~~~diff
- 0058ecd0 ["INT_ADD", "register:40f0:8", ["const:58ecd0:8", "const:4:8"]]
- 0058ecd0 ["CALL", null, ["callee:0058bde0:8"]]
+ 00590f00 ["INT_ADD", "register:40f0:8", ["const:590f00:8", "const:4:8"]]
+ 00590f00 ["CALL", null, ["callee:0058bde0:8"]]
- 0058ecd0 bytes b8ebff97
+ 00590f00 bytes b8ebff97
- 0058ecd8 ["INT_ADD", "register:40f0:8", ["const:58ecd8:8", "const:4:8"]]
- 0058ecd8 ["CALL", null, ["callee:0058b40c:8"]]
+ 00590f08 ["INT_ADD", "register:40f0:8", ["const:590f08:8", "const:4:8"]]
+ 00590f08 ["CALL", null, ["callee:0058b40c:8"]]
- 0058ecd8 bytes 41e9ff97
+ 00590f08 bytes 41e9ff97
- 0058ecdc ["COPY", "register:4048:8", ["const:2c1000:8"]]
+ 00590f0c ["COPY", "register:4048:8", ["const:2c2000:8"]]
- 0058ecdc bytes 89e9fff0
+ 00590f0c bytes 89e9ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1211c141f898309b7cffa86c1324842"></a>

### [`0058f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md) → [`00591260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591260.md) FUN_00591260

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) · 呼出先 2件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0059a45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a45c.md) · 呼出先 2件 [`0058f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00591288",
      "incomplete_value": false,
      "site": "00591294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f058",
      "incomplete_value": false,
      "site": "0058f064",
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
            "const:2f0:8"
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
      "00591294",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00591294",
      "DATA",
      [
        "storage",
        "00c71c10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f04c) · [`0058f054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f054) · [`0058f058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f058)
- 新版 [`0059127c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591260.md#insn-0059127c) · [`00591284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591260.md#insn-00591284) · [`00591288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591260.md#insn-00591288)

~~~diff
- 0058f04c ["INT_ADD", "register:40f0:8", ["const:58f04c:8", "const:4:8"]]
- 0058f04c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059127c ["INT_ADD", "register:40f0:8", ["const:59127c:8", "const:4:8"]]
+ 0059127c ["CALL", null, ["callee:00c5cae0:8"]]
- 0058f04c bytes 5d281b94
+ 0059127c bytes 192e1b94
- 0058f054 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00591284 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058f054 bytes e83600f0
+ 00591284 bytes 08370090
- 0058f058 ["COPY", "tmp:0:8", ["const:2f0:8"]]
- 0058f058 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f058 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f058 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00591288 ["COPY", "tmp:0:8", ["const:c10:8"]]
+ 00591288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00591288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00591288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f058 bytes 08c10b91
+ 00591288 bytes 08413091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-053ad511a4d59192595ad39423ca963e"></a>

### [`0058f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f210.md) → [`00591440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591440.md) FUN_00591440

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598234.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`0059a464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a464.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.57% / 新版 94.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005914ac",
      "incomplete_value": true,
      "site": "005914bc",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0058f27c",
      "incomplete_value": true,
      "site": "0058f28c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "00591488",
      "READ",
      [
        "storage",
        "002b7546",
        null,
        "string"
      ]
    ],
    [
      "005914ac",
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
      "00591488",
      "READ",
      [
        "storage",
        "002b829b",
        null,
        "string"
      ]
    ],
    [
      "005914ac",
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

- 旧版 [`0058f234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f210.md#insn-0058f234) · [`0058f23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f210.md#insn-0058f23c) · [`0058f250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f210.md#insn-0058f250)
- 新版 [`00591464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591440.md#insn-00591464) · [`0059146c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591440.md#insn-0059146c) · [`00591480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591440.md#insn-00591480)

~~~diff
- 0058f234 ["INT_ADD", "register:40f0:8", ["const:58f234:8", "const:4:8"]]
- 0058f234 ["CALL", null, ["callee:0058b40c:8"]]
+ 00591464 ["INT_ADD", "register:40f0:8", ["const:591464:8", "const:4:8"]]
+ 00591464 ["CALL", null, ["callee:0058b40c:8"]]
- 0058f234 bytes eae7ff97
+ 00591464 bytes eae7ff97
- 0058f23c ["INT_ADD", "register:40f0:8", ["const:58f23c:8", "const:4:8"]]
- 0058f23c ["CALL", null, ["callee:0058b6fc:8"]]
+ 0059146c ["INT_ADD", "register:40f0:8", ["const:59146c:8", "const:4:8"]]
+ 0059146c ["CALL", null, ["callee:0058b6fc:8"]]
- 0058f23c bytes a4e8ff97
+ 0059146c bytes a4e8ff97
- 0058f250 ["COPY", "register:4040:8", ["const:2b7000:8"]]
+ 00591480 ["COPY", "register:4040:8", ["const:2b8000:8"]]
- 0058f250 bytes 48e9ff90
+ 00591480 bytes 28e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fa4a6b4d3e6df4a57c55c9211fa3164"></a>

### [`0058f3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f3bc.md) → [`005915ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005915ec.md) FUN_005915ec

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00598238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598238.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`0059a468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a468.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.69% / 新版 96.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00591660",
      "incomplete_value": true,
      "site": "0059166c",
      "value": [
        "LOAD",
        "16",
        [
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
                "const:6c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f430",
      "incomplete_value": true,
      "site": "0058f43c",
      "value": [
        "LOAD",
        "16",
        [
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
                "const:a10:8"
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
      "0059165c",
      "READ",
      [
        "storage",
        "002a2151",
        null,
        "string"
      ]
    ],
    [
      "0059165c",
      "READ",
      [
        "storage",
        "002a2161",
        null,
        "string"
      ]
    ],
    [
      "00591660",
      "READ",
      [
        "storage",
        "002c2a10",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0059165c",
      "READ",
      [
        "storage",
        "002a2dd1",
        null,
        "string"
      ]
    ],
    [
      "0059165c",
      "READ",
      [
        "storage",
        "002a2de1",
        null,
        "string"
      ]
    ],
    [
      "00591660",
      "READ",
      [
        "storage",
        "002c36c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f3bc.md#insn-0058f3e8) · [`0058f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f3bc.md#insn-0058f3f0) · [`0058f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f3bc.md#insn-0058f41c)
- 新版 [`00591618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005915ec.md#insn-00591618) · [`00591620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005915ec.md#insn-00591620) · [`0059164c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005915ec.md#insn-0059164c)

~~~diff
- 0058f3e8 ["INT_ADD", "register:40f0:8", ["const:58f3e8:8", "const:4:8"]]
- 0058f3e8 ["CALL", null, ["callee:0058b40c:8"]]
+ 00591618 ["INT_ADD", "register:40f0:8", ["const:591618:8", "const:4:8"]]
+ 00591618 ["CALL", null, ["callee:0058b40c:8"]]
- 0058f3e8 bytes 7de7ff97
+ 00591618 bytes 7de7ff97
- 0058f3f0 ["INT_ADD", "register:40f0:8", ["const:58f3f0:8", "const:4:8"]]
- 0058f3f0 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00591620 ["INT_ADD", "register:40f0:8", ["const:591620:8", "const:4:8"]]
+ 00591620 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058f3f0 bytes 37e8ff97
+ 00591620 bytes 37e8ff97
- 0058f41c ["INT_ADD", "register:40f0:8", ["const:58f41c:8", "const:4:8"]]
- 0058f41c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059164c ["INT_ADD", "register:40f0:8", ["const:59164c:8", "const:4:8"]]
+ 0059164c ["CALL", null, ["callee:00c5cae0:8"]]
- 0058f41c bytes 69271b94
+ 0059164c bytes 252d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1059d688774fd56e02e157e04ea1e330"></a>

### [`0058f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9a8.md) → [`00591bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591bd8.md) FUN_00591bd8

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
      "definition_site": "00591bdc",
      "incomplete_value": false,
      "site": "00591be0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f9ac",
      "incomplete_value": false,
      "site": "0058f9b0",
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
            "const:2f0:8"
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
      "00591be0",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00591be0",
      "DATA",
      [
        "storage",
        "00c71c10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9a8.md#insn-0058f9a8) · [`0058f9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9a8.md#insn-0058f9ac)
- 新版 [`00591bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591bd8.md#insn-00591bd8) · [`00591bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591bd8.md#insn-00591bdc)

~~~diff
- 0058f9a8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00591bd8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058f9a8 bytes e83600f0
+ 00591bd8 bytes 08370090
- 0058f9ac ["COPY", "tmp:0:8", ["const:2f0:8"]]
- 0058f9ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00591bdc ["COPY", "tmp:0:8", ["const:c10:8"]]
+ 00591bdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00591bdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00591bdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f9ac bytes 08c10b91
+ 00591bdc bytes 08413091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30f9bf5f7ca38188c8b8efc864c26940"></a>

### [`0058f9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md) → [`00591be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591be8.md) FUN_00591be8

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
      "definition_site": "00591bf8",
      "incomplete_value": false,
      "site": "00591c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f9c8",
      "incomplete_value": false,
      "site": "0058f9d0",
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
            "const:2f0:8"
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
      "00591c00",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00591c00",
      "DATA",
      [
        "storage",
        "00c71c10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md#insn-0058f9c4) · [`0058f9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md#insn-0058f9c8) · [`0058f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md#insn-0058f9d4)
- 新版 [`00591bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591be8.md#insn-00591bf4) · [`00591bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591be8.md#insn-00591bf8) · [`00591c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591be8.md#insn-00591c04)

~~~diff
- 0058f9c4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00591bf4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058f9c4 bytes e83600f0
+ 00591bf4 bytes 08370090
- 0058f9c8 ["COPY", "tmp:0:8", ["const:2f0:8"]]
- 0058f9c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00591bf8 ["COPY", "tmp:0:8", ["const:c10:8"]]
+ 00591bf8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00591bf8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00591bf8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f9c8 bytes 08c10b91
+ 00591bf8 bytes 08413091
- 0058f9d4 ["INT_ADD", "register:40f0:8", ["const:58f9d4:8", "const:4:8"]]
- 0058f9d4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00591c04 ["INT_ADD", "register:40f0:8", ["const:591c04:8", "const:4:8"]]
+ 00591c04 ["CALL", null, ["callee:00c5caf0:8"]]
- 0058f9d4 bytes ff251b94
+ 00591c04 bytes bb2b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed770bfccb34b7713822af1b590817c2"></a>

### [`0058f9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md) → [`00591c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c18.md) FUN_00591c18

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md)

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
      "definition_site": "00591c28",
      "incomplete_value": false,
      "site": "00591c30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f9f8",
      "incomplete_value": false,
      "site": "0058fa00",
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
            "const:268:8"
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
      "00591c30",
      "DATA",
      [
        "storage",
        "00c6e268",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00591c30",
      "DATA",
      [
        "storage",
        "00c71b88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058f9f4) · [`0058f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058f9f8) · [`0058fa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058fa08)
- 新版 [`00591c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c18.md#insn-00591c24) · [`00591c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c18.md#insn-00591c28) · [`00591c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c18.md#insn-00591c38)

~~~diff
- 0058f9f4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00591c24 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058f9f4 bytes e83600f0
+ 00591c24 bytes 08370090
- 0058f9f8 ["COPY", "tmp:0:8", ["const:268:8"]]
- 0058f9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00591c28 ["COPY", "tmp:0:8", ["const:b88:8"]]
+ 00591c28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00591c28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00591c28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f9f8 bytes 08a10991
+ 00591c28 bytes 08212e91
- 0058fa08 ["INT_ADD", "register:40f0:8", ["const:58fa08:8", "const:4:8"]]
- 0058fa08 ["CALL", null, ["callee:0058ce5c:8"]]
+ 00591c38 ["INT_ADD", "register:40f0:8", ["const:591c38:8", "const:4:8"]]
+ 00591c38 ["CALL", null, ["callee:0058ce5c:8"]]
- 0058fa08 bytes 89ecff97
+ 00591c38 bytes 89ecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a048a04f1bcab4dec700e5ae80843fc"></a>

### [`0058fa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md) → [`00591c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c50.md) _INIT_34

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057acc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc8.md) [`0058cff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cff0.md) [`00bfb424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057cef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057c/0057cef8.md) [`0058f220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f220.md) [`00bfed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfe/00bfed60.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591c7c",
      "incomplete_value": false,
      "site": "00591c7c",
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
                "const:418:8"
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
      "definition_site": "0058fa4c",
      "incomplete_value": false,
      "site": "0058fa4c",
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
                "const:6d8:8"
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
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591c80",
      "incomplete_value": false,
      "site": "00591c80",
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
                "const:418:8"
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
      "definition_site": "0058fa50",
      "incomplete_value": false,
      "site": "0058fa50",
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
                "const:6d8:8"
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
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591c84",
      "incomplete_value": false,
      "site": "00591c84",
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
            "const:418:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fa54",
      "incomplete_value": false,
      "site": "0058fa54",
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
            "const:6d8:8"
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
      "00591c60",
      "PARAM",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00591c74",
      "PARAM",
      [
        "storage",
        "0057acc8",
        null,
        null
      ]
    ],
    [
      "00591c78",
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
      "00591c60",
      "PARAM",
      [
        "storage",
        "00cab418",
        null,
        "undefined8"
      ]
    ],
    [
      "00591c74",
      "PARAM",
      [
        "storage",
        "0057cef8",
        null,
        null
      ]
    ],
    [
      "00591c78",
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

- 旧版 [`0058fa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa58) · [`0058fa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa70) · [`0058fa2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa2c)
- 新版 [`00591c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c50.md#insn-00591c88) · [`00591ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c50.md#insn-00591ca0) · [`00591c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591c50.md#insn-00591c5c)

~~~diff
- 0058fa58 ["INT_ADD", "register:40f0:8", ["const:58fa58:8", "const:4:8"]]
- 0058fa58 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00591c88 ["INT_ADD", "register:40f0:8", ["const:591c88:8", "const:4:8"]]
+ 00591c88 ["CALL", null, ["callee:00c5ca80:8"]]
- 0058fa58 bytes c2251b94
+ 00591c88 bytes 7e2b1b94
- 0058fa70 ["INT_ADD", "register:40f0:8", ["const:58fa70:8", "const:4:8"]]
- 0058fa70 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00591ca0 ["INT_ADD", "register:40f0:8", ["const:591ca0:8", "const:4:8"]]
+ 00591ca0 ["CALL", null, ["callee:00c5ca80:8"]]
- 0058fa70 bytes bc251b94
+ 00591ca0 bytes 782b1b94
- 0058fa2c ["COPY", "register:4008:8", ["const:ca7000:8"]]
+ 00591c5c ["COPY", "register:4008:8", ["const:cab000:8"]]
- 0058fa2c bytes c1380090
+ 00591c5c bytes c13800d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d73eef3c7f661b32eae6f34680aa8f0d"></a>

### [`0058faf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md) → [`00591d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d28.md) FUN_00591d28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00591fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591d80",
      "incomplete_value": false,
      "site": "00591d80",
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
                "const:4f4:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fb50",
      "incomplete_value": false,
      "site": "0058fb50",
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
                "const:7b4:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591d88",
      "incomplete_value": false,
      "site": "00591d88",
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
                "const:4f4:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fb58",
      "incomplete_value": false,
      "site": "0058fb58",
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
                "const:7b4:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00591e38",
      "incomplete_value": true,
      "site": "00591e38",
      "value": [
        "LOAD",
        "8",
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fc08",
      "incomplete_value": true,
      "site": "0058fc08",
      "value": [
        "LOAD",
        "8",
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00591d74",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ],
    [
      "00591d80",
      "WRITE",
      [
        "storage",
        "00ca77c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00591d88",
      "WRITE",
      [
        "storage",
        "00ca77b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00591d74",
      "READ",
      [
        "storage",
        "00cab590",
        null,
        "undefined8"
      ]
    ],
    [
      "00591d80",
      "WRITE",
      [
        "storage",
        "00cab500",
        null,
        "undefined8"
      ]
    ],
    [
      "00591d88",
      "WRITE",
      [
        "storage",
        "00cab4f8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fc08) · [`0058fc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fc20) · [`0058fb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fb2c)
- 新版 [`00591e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d28.md#insn-00591e38) · [`00591e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d28.md#insn-00591e50) · [`00591d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d28.md#insn-00591d5c)

~~~diff
- 0058fc08 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fc08 ["INT_ADD", "register:40f0:8", ["const:58fc08:8", "const:4:8"]]
- 0058fc08 ["CALLIND", null, ["register:0:8"]]
+ 00591e38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591e38 ["INT_ADD", "register:40f0:8", ["const:591e38:8", "const:4:8"]]
+ 00591e38 ["CALLIND", null, ["register:0:8"]]
- 0058fc08 bytes 00013fd6
+ 00591e38 bytes 00013fd6
- 0058fc20 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fc20 ["INT_ADD", "register:40f0:8", ["const:58fc20:8", "const:4:8"]]
- 0058fc20 ["CALLIND", null, ["register:0:8"]]
+ 00591e50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00591e50 ["INT_ADD", "register:40f0:8", ["const:591e50:8", "const:4:8"]]
+ 00591e50 ["CALLIND", null, ["register:0:8"]]
- 0058fc20 bytes 00013fd6
+ 00591e50 bytes 00013fd6
- 0058fb2c ["COPY", "register:40a8:8", ["const:ca7000:8"]]
+ 00591d5c ["COPY", "register:40a8:8", ["const:cab000:8"]]
- 0058fb2c bytes d5380090
+ 00591d5c bytes d53800d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5097d37ffd2a48d8e46889337d2fbf2"></a>

### [`0058fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md) → [`00591ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591ea0.md) FUN_00591ea0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00591fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md) · 呼出先 3件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 75.61% / 新版 75.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 4件, `store_value` 2件

アドレスに依存する影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591f7c",
      "incomplete_value": false,
      "site": "00591f7c",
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
                "const:598:8"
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
      "definition_site": "0058fd4c",
      "incomplete_value": false,
      "site": "0058fd4c",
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
                "const:858:8"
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591f84",
      "incomplete_value": false,
      "site": "00591f84",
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
                "const:598:8"
              ]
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
      "definition_site": "0058fd54",
      "incomplete_value": false,
      "site": "0058fd54",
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
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00591f84",
      "incomplete_value": false,
      "site": "00591f84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "0058fd54",
      "incomplete_value": false,
      "site": "0058fd54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
    "ordinal": 12,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00591ec0",
      "READ",
      [
        "storage",
        "00ca7770",
        null,
        "undefined8"
      ]
    ],
    [
      "00591ee8",
      "READ",
      [
        "storage",
        "00ca7778",
        null,
        "undefined8"
      ]
    ],
    [
      "00591eec",
      "WRITE",
      [
        "storage",
        "00ca7770",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00591ec0",
      "READ",
      [
        "storage",
        "00cab4b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00591ee8",
      "READ",
      [
        "storage",
        "00cab4b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00591eec",
      "WRITE",
      [
        "storage",
        "00cab4b0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fc8c) · [`0058fc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fc90) · [`0058fcac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fcac)
- 新版 [`00591ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591ea0.md#insn-00591ebc) · [`00591ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591ea0.md#insn-00591ec0) · [`00591edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591ea0.md#insn-00591edc)

~~~diff
- 0058fc8c ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 00591ebc ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0058fc8c bytes c8380090
+ 00591ebc bytes c83800d0
- 0058fc90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:770:8"]]
- 0058fc90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00591ec0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4b0:8"]]
+ 00591ec0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0058fc90 bytes 08b943f9
+ 00591ec0 bytes 085942f9
- 0058fcac ["INT_ADD", "register:40f0:8", ["const:58fcac:8", "const:4:8"]]
- 0058fcac ["CALL", null, ["callee:00c58920:8"]]
+ 00591edc ["INT_ADD", "register:40f0:8", ["const:591edc:8", "const:4:8"]]
+ 00591edc ["CALL", null, ["callee:00c58920:8"]]
- 0058fcac bytes d1141b94
+ 00591edc bytes 911a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9005271a5fd022481c666d303724e00"></a>

### [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) → [`00591fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md) FUN_00591fe8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043b36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b36c.md) [`0043b61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b61c.md) [`004680b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004680b4.md) · 呼出先 5件 [`0058faf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md) [`0058fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0043d59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d59c.md) [`0043d84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d84c.md) [`0046a2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a2e4.md) · 呼出先 5件 [`00591d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591d28.md) [`00591ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591ea0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 81.16% / 新版 81.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 2件

アドレスに依存する影響 `store_destination` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592028",
      "incomplete_value": false,
      "site": "00592028",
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
            "const:4dc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fdf8",
      "incomplete_value": false,
      "site": "0058fdf8",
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
            "const:79c:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592030",
      "incomplete_value": false,
      "site": "00592030",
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
            "const:4e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fe00",
      "incomplete_value": false,
      "site": "0058fe00",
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
            "const:7a0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592038",
      "incomplete_value": false,
      "site": "00592038",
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
            "const:4e4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fe08",
      "incomplete_value": false,
      "site": "0058fe08",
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
            "const:7a4:8"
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
      "00592028",
      "WRITE",
      [
        "storage",
        "00ca779c",
        null,
        "undefined4"
      ]
    ],
    [
      "00592030",
      "WRITE",
      [
        "storage",
        "00ca77a0",
        null,
        "undefined4"
      ]
    ],
    [
      "00592038",
      "WRITE",
      [
        "storage",
        "00ca77a4",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00592028",
      "WRITE",
      [
        "storage",
        "00cab4dc",
        null,
        "undefined4"
      ]
    ],
    [
      "00592030",
      "WRITE",
      [
        "storage",
        "00cab4e0",
        null,
        "undefined4"
      ]
    ],
    [
      "00592038",
      "WRITE",
      [
        "storage",
        "00cab4e4",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fdf8) · [`0058fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fe00) · [`0058fe08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fe08)
- 新版 [`00592028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md#insn-00592028) · [`00592030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md#insn-00592030) · [`00592038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591fe8.md#insn-00592038)

~~~diff
- 0058fdf8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:79c:8"]]
- 0058fdf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4020:4"]]
+ 00592028 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4dc:8"]]
+ 00592028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4020:4"]]
- 0058fdf8 bytes 049d07b9
+ 00592028 bytes 04dd04b9
- 0058fe00 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a0:8"]]
- 0058fe00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:4"]]
+ 00592030 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e0:8"]]
+ 00592030 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:4"]]
- 0058fe00 bytes 05a107b9
+ 00592030 bytes 05e104b9
- 0058fe08 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a4:8"]]
- 0058fe08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
+ 00592038 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e4:8"]]
+ 00592038 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 0058fe08 bytes 00a507b9
+ 00592038 bytes 00e504b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2eff96508a96f6b934c8818655a6076a"></a>

### [`0058fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md) → [`00592120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592120.md) FUN_00592120

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`0061a4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md) [`008acc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ac/008acc54.md) [`008adcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008adcc8.md) [`008da7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da7cc.md) · 呼出先 0件 
- 新版 呼出元 4件 [`0061c518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061c/0061c518.md) [`008af434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af434.md) [`008b04a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b0/008b04a8.md) [`008dcfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dcfb0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0059213c",
      "incomplete_value": false,
      "site": "0059213c",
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
            "const:4e4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff0c",
      "incomplete_value": false,
      "site": "0058ff0c",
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
            "const:7a4:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592144",
      "incomplete_value": false,
      "site": "00592144",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff14",
      "incomplete_value": false,
      "site": "0058ff14",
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
            "const:7a8:8"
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
      "definition_site": "00592150",
      "incomplete_value": false,
      "site": "00592150",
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
            "const:4ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff20",
      "incomplete_value": false,
      "site": "0058ff20",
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
            "const:7ac:8"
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
      "00592130",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ],
    [
      "0059213c",
      "WRITE",
      [
        "storage",
        "00ca77a4",
        null,
        "undefined4"
      ]
    ],
    [
      "00592144",
      "WRITE",
      [
        "storage",
        "00ca77a8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00592130",
      "READ",
      [
        "storage",
        "00cab590",
        null,
        "undefined8"
      ]
    ],
    [
      "0059213c",
      "WRITE",
      [
        "storage",
        "00cab4e4",
        null,
        "undefined4"
      ]
    ],
    [
      "00592144",
      "WRITE",
      [
        "storage",
        "00cab4e8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ff0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff0c) · [`0058ff14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff14) · [`0058ff20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff20)
- 新版 [`0059213c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592120.md#insn-0059213c) · [`00592144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592120.md#insn-00592144) · [`00592150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592120.md#insn-00592150)

~~~diff
- 0058ff0c ["INT_ADD", "tmp:0:8", ["register:4060:8", "const:7a4:8"]]
- 0058ff0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 0059213c ["INT_ADD", "tmp:0:8", ["register:4060:8", "const:4e4:8"]]
+ 0059213c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 0058ff0c bytes 88a507b9
+ 0059213c bytes 88e504b9
- 0058ff14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a8:8"]]
- 0058ff14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00592144 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e8:8"]]
+ 00592144 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0058ff14 bytes 09a907b9
+ 00592144 bytes 09e904b9
- 0058ff20 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:7ac:8"]]
- 0058ff20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:4"]]
+ 00592150 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:4ec:8"]]
+ 00592150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:4"]]
- 0058ff20 bytes 4bad07b9
+ 00592150 bytes 4bed04b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-906d6c887d940a1c0719d443e7b8df9c"></a>

### [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) → [`00592164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md) FUN_00592164

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00591ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md) [`00591f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591f30.md) [`00591fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md) [`00592134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md) · 呼出先 0件 
- 新版 呼出元 4件 [`005940d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940d4.md) [`00594160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594160.md) [`0059421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059421c.md) [`00594364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594364.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 38.71% / 新版 38.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 9件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0059219c",
      "incomplete_value": false,
      "site": "0059219c",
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
                "const:598:8"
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
      "definition_site": "0058ff6c",
      "incomplete_value": false,
      "site": "0058ff6c",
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
                "const:858:8"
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005921a0",
      "incomplete_value": false,
      "site": "005921a0",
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
                "const:598:8"
              ]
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
      "definition_site": "0058ff70",
      "incomplete_value": false,
      "site": "0058ff70",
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
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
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
      "definition_site": "005921a0",
      "incomplete_value": false,
      "site": "005921a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "0058ff70",
      "incomplete_value": false,
      "site": "0058ff70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "00592174",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00592188",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00592188",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592174",
      "READ",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "00592188",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ],
    [
      "00592188",
      "READ",
      [
        "storage",
        "00cab548",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ff9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ff9c) · [`0058ffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ffa0) · [`0058ff40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ff40)
- 新版 [`005921cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md#insn-005921cc) · [`005921d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md#insn-005921d0) · [`00592170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md#insn-00592170)

~~~diff
- 0058ff9c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058ff9c ["INT_ADD", "register:40f0:8", ["const:58ff9c:8", "const:4:8"]]
- 0058ff9c ["CALLIND", null, ["register:0:8"]]
+ 005921cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005921cc ["INT_ADD", "register:40f0:8", ["const:5921cc:8", "const:4:8"]]
+ 005921cc ["CALLIND", null, ["register:0:8"]]
- 0058ff9c bytes 00013fd6
+ 005921cc bytes 00013fd6
- 0058ffa0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 0058ffa0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 0058ffa0 ["INT_ADD", "tmp:2:8", ["register:4098:8", "const:848:8"]]
- 0058ffa0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 005921d0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 005921d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 005921d0 ["INT_ADD", "tmp:2:8", ["register:4098:8", "const:588:8"]]
+ 005921d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 0058ffa0 bytes 7f222139
+ 005921d0 bytes 7f221639
- 0058ff40 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 00592170 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0058ff40 bytes d3380090
+ 00592170 bytes d33800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b75dca14f58e5f9fc5b7b9c93f74e6b3"></a>

### [`00590044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md) → [`00592274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592274.md) FUN_00592274

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_value, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 44.00% / 新版 44.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00592278",
      "READ",
      [
        "storage",
        "00ca7840",
        null,
        "undefined8"
      ]
    ],
    [
      "0059228c",
      "READ",
      [
        "storage",
        "00ca7838",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:0059007c",
      "READ",
      [
        "storage",
        "00ca7820",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592278",
      "READ",
      [
        "storage",
        "00cab580",
        null,
        "undefined8"
      ]
    ],
    [
      "0059228c",
      "READ",
      [
        "storage",
        "00cab578",
        null,
        "undefined8"
      ]
    ],
    [
      "005922ac",
      "READ",
      [
        "storage",
        "00cab560",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005900b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md#insn-005900b0) · [`005900c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md#insn-005900c8) · [`005900cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md#insn-005900cc)

~~~diff
- 005900b0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 005900b0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 005900b0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 005900b0 ["COPY", "tmp:1:8", ["register:4080:8"]]
- 005900b0 bytes eb03909a
- 005900c8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:20:8"]]
- 005900c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4060:8"]]
- 005900c8 bytes 4c1100f9
- 005900cc ["INT_ADD", "tmp:0:8", ["register:4070:8", "const:10:8"]]
- 005900cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4078:8"]]
- 005900cc bytes cf0900f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef604eb120f68fc30caa2d4457d0dfec"></a>

### [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) → [`0059233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md) FUN_0059233c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md)
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 1件 [`00592958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592958.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005923d4",
      "incomplete_value": true,
      "site": "005923dc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005901a4",
      "incomplete_value": true,
      "site": "005901ac",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005923d8",
      "incomplete_value": true,
      "site": "005923e0",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
                "const:540:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005901a8",
      "incomplete_value": true,
      "site": "005901b0",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
                "const:800:8"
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
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005923f0",
      "incomplete_value": false,
      "site": "005923f0",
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
            "const:580:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005901c0",
      "incomplete_value": false,
      "site": "005901c0",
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
            "const:840:8"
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
      "00592354",
      "READ",
      [
        "storage",
        "00ca7820",
        null,
        "undefined8"
      ]
    ],
    [
      "00592374",
      "READ",
      [
        "storage",
        "00ca7838",
        null,
        "undefined8"
      ]
    ],
    [
      "00592374",
      "READ",
      [
        "storage",
        "00ca7840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592354",
      "READ",
      [
        "storage",
        "00cab560",
        null,
        "undefined8"
      ]
    ],
    [
      "00592374",
      "READ",
      [
        "storage",
        "00cab578",
        null,
        "undefined8"
      ]
    ],
    [
      "00592374",
      "READ",
      [
        "storage",
        "00cab580",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-00590164) · [`005901c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-005901c0) · [`00590118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-00590118)
- 新版 [`00592394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md#insn-00592394) · [`005923f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md#insn-005923f0) · [`00592348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/0059233c.md#insn-00592348)

~~~diff
- 00590164 ["INT_ADD", "register:40f0:8", ["const:590164:8", "const:4:8"]]
- 00590164 ["CALL", null, ["callee:00592958:8"]]
+ 00592394 ["INT_ADD", "register:40f0:8", ["const:592394:8", "const:4:8"]]
+ 00592394 ["CALL", null, ["callee:00592958:8"]]
- 00590164 bytes 71010094
+ 00592394 bytes 71010094
- 005901c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:840:8"]]
- 005901c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 005923f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:580:8"]]
+ 005923f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 005901c0 bytes 092104f9
+ 005923f0 bytes 09c102f9
- 00590118 ["COPY", "register:4048:8", ["const:ca7000:8"]]
+ 00592348 ["COPY", "register:4048:8", ["const:cab000:8"]]
- 00590118 bytes a93800f0
+ 00592348 bytes c93800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06ccc9214831948c32e36779775d9bf7"></a>

### [`005901d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md) → [`00592400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592400.md) FUN_00592400

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 1件 [`00c596c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596c0.md)
- 新版 呼出元 1件 [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) · 呼出先 1件 [`00c5cfe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfe0.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592468",
      "incomplete_value": false,
      "site": "00592468",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590238",
      "incomplete_value": false,
      "site": "00590238",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00592420",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00592434",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ],
    [
      "00592434",
      "READ",
      [
        "storage",
        "00ca780c",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592420",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ],
    [
      "00592434",
      "READ",
      [
        "storage",
        "00cab548",
        null,
        "undefined8"
      ]
    ],
    [
      "00592434",
      "READ",
      [
        "storage",
        "00cab54c",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-00590238) · [`005901e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-005901e4) · [`005901e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-005901e8)
- 新版 [`00592468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592400.md#insn-00592468) · [`00592414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592400.md#insn-00592414) · [`00592418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592400.md#insn-00592418)

~~~diff
- 00590238 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00590238 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:848:8"]]
- 00590238 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00592468 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00592468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:588:8"]]
+ 00592468 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590238 bytes 09212139
+ 00592468 bytes 09211639
- 005901e4 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 00592414 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005901e4 bytes b33800f0
+ 00592414 bytes d33800b0
- 005901e8 ["COPY", "tmp:0:8", ["const:800:8"]]
- 005901e8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005901e8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005901e8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00592418 ["COPY", "tmp:0:8", ["const:540:8"]]
+ 00592418 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00592418 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00592418 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005901e8 bytes 73022091
+ 00592418 bytes 73021591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31c1ec47a0843773b96dd0cef209ccb9"></a>

### [`00590250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md) → [`00592480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592480.md) FUN_00592480

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055aa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa18.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0055cc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc48.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592490",
      "incomplete_value": false,
      "site": "00592490",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590260",
      "incomplete_value": false,
      "site": "00590260",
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
            "const:848:8"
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
      "definition_site": "00592498",
      "incomplete_value": true,
      "site": "00592498",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590268",
      "incomplete_value": true,
      "site": "00590268",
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
            "const:800:8"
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
      "0059248c",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00592490",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00592498",
      "WRITE",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0059248c",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ],
    [
      "00592490",
      "WRITE",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "00592498",
      "WRITE",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-00590260) · [`00590268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-00590268) · [`00590250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-00590250)
- 新版 [`00592490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592480.md#insn-00592490) · [`00592498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592480.md#insn-00592498) · [`00592480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592480.md#insn-00592480)

~~~diff
- 00590260 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00590260 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
- 00590260 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00592490 ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 00592490 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:588:8"]]
+ 00592490 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590260 bytes 2a212139
+ 00592490 bytes 2a211639
- 00590268 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
- 00590268 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00592498 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:540:8"]]
+ 00592498 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00590268 bytes 0001823d
+ 00592498 bytes 0051813d
- 00590250 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 00592480 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 00590250 bytes a83800f0
+ 00592480 bytes c83800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e3f73b7958e347b97ef799c6842489c"></a>

### [`00590270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md) → [`005924a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924a0.md) FUN_005924a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0055aa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa1c.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 0件 
- 新版 呼出元 2件 [`0055cc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc4c.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "005924b4",
      "incomplete_value": true,
      "site": "005924b4",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590284",
      "incomplete_value": true,
      "site": "00590284",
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
            "const:848:8"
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
      "definition_site": "005924c0",
      "incomplete_value": true,
      "site": "005924c0",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590290",
      "incomplete_value": true,
      "site": "00590290",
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
            "const:800:8"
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
      "005924b0",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "005924b4",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005924c0",
      "WRITE",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005924b0",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ],
    [
      "005924b4",
      "WRITE",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "005924c0",
      "WRITE",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590284) · [`00590290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590290) · [`00590270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590270)
- 新版 [`005924b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924a0.md#insn-005924b4) · [`005924c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924a0.md#insn-005924c0) · [`005924a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924a0.md#insn-005924a0)

~~~diff
- 00590284 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00590284 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
- 00590284 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 005924b4 ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 005924b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:588:8"]]
+ 005924b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590284 bytes 2a212139
+ 005924b4 bytes 2a211639
- 00590290 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
- 00590290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 005924c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:540:8"]]
+ 005924c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00590290 bytes 0001823d
+ 005924c0 bytes 0051813d
- 00590270 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 005924a0 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 00590270 bytes a83800f0
+ 005924a0 bytes c83800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c530e6d5d23c026c2f10fb1997b8aab"></a>

### [`00590298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md) → [`005924c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924c8.md) FUN_005924c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa20.md) [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc50.md) [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 58.33% / 新版 58.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005924dc",
      "incomplete_value": false,
      "site": "005924dc",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005902ac",
      "incomplete_value": false,
      "site": "005902ac",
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
            "const:848:8"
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
      "005924d4",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "005924d4",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ],
    [
      "005924dc",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "005924d4",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ],
    [
      "005924d4",
      "READ",
      [
        "storage",
        "00cab548",
        null,
        "undefined8"
      ]
    ],
    [
      "005924dc",
      "WRITE",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005902ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md#insn-005902ac) · [`00590298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md#insn-00590298) · [`0059029c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md#insn-0059029c)
- 新版 [`005924dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924c8.md#insn-005924dc) · [`005924cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005924c8.md#insn-005924cc)

~~~diff
- 005902ac ["COPY", "tmp:0:4", ["register:4050:4"]]
- 005902ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
- 005902ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 005924dc ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 005924dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:588:8"]]
+ 005924dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 005902ac bytes 2a212139
+ 005924dc bytes 2a211639
- 00590298 ["COPY", "register:4040:8", ["const:ca7000:8"]]
- 00590298 bytes a83800f0
- 0059029c ["COPY", "tmp:0:8", ["const:800:8"]]
- 0059029c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059029c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059029c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005924cc ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005924cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005924cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005924cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059029c bytes 08012091
+ 005924cc bytes 08011591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07420deb8871396b3ce3f060a9a66057"></a>

### [`00590318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md) → [`00592548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md) FUN_00592548

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 5件 [`00468530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468530.md) [`005557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) [`00559cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md) [`0055a7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md) · 呼出先 0件 
- 新版 呼出元 5件 [`0046a760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a760.md) [`00557a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md) [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) [`0055bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md) [`0055c9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 65.91% / 新版 65.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 5件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592590",
      "incomplete_value": false,
      "site": "00592590",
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
                "const:598:8"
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
      "definition_site": "00590360",
      "incomplete_value": false,
      "site": "00590360",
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
                "const:858:8"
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
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592598",
      "incomplete_value": false,
      "site": "00592598",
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
                "const:598:8"
              ]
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
      "definition_site": "00590368",
      "incomplete_value": false,
      "site": "00590368",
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
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592598",
      "incomplete_value": false,
      "site": "00592598",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "00590368",
      "incomplete_value": false,
      "site": "00590368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "00592568",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00592584",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "00592588",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592568",
      "READ",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "00592584",
      "PARAM",
      [
        "storage",
        "00cab598",
        null,
        "undefined8"
      ]
    ],
    [
      "00592588",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-00590398) · [`0059032c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-0059032c) · [`00590338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-00590338)
- 新版 [`005925c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md#insn-005925c8) · [`0059255c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md#insn-0059255c) · [`00592568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md#insn-00592568)

~~~diff
- 00590398 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00590398 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00590398 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:848:8"]]
- 00590398 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 005925c8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 005925c8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 005925c8 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:588:8"]]
+ 005925c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00590398 bytes df222139
+ 005925c8 bytes df221639
- 0059032c ["COPY", "register:40b0:8", ["const:ca7000:8"]]
+ 0059255c ["COPY", "register:40b0:8", ["const:cab000:8"]]
- 0059032c bytes b63800f0
+ 0059255c bytes d63800b0
- 00590338 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:848:8"]]
- 00590338 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00590338 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00592568 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:588:8"]]
+ 00592568 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00592568 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00590338 bytes c8226139
+ 00592568 bytes c8225639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98914863a3c084bf7575c5e70b84c5c5"></a>

### [`005903c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md) → [`005925f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005925f8.md) FUN_005925f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 13件 [`005517f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005517f8.md) [`0055188c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055188c.md) [`00551920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551920.md) [`00551b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551b6c.md) [`00551cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551cdc.md) · 呼出先 0件 
- 新版 呼出元 13件 [`00553a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553a28.md) [`00553abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553abc.md) [`00553b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553b50.md) [`00553d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553d9c.md) [`00553f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553f0c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592670",
      "incomplete_value": true,
      "site": "00592670",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590440",
      "incomplete_value": true,
      "site": "00590440",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00592614",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "0059262c",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "00592630",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00592614",
      "READ",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "0059262c",
      "PARAM",
      [
        "storage",
        "00cab598",
        null,
        "undefined8"
      ]
    ],
    [
      "00592630",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md#insn-00590440) · [`005903d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md#insn-005903d8) · [`005903e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md#insn-005903e4)
- 新版 [`00592670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005925f8.md#insn-00592670) · [`00592608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005925f8.md#insn-00592608) · [`00592614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/005925f8.md#insn-00592614)

~~~diff
- 00590440 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00590440 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00590440 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:848:8"]]
- 00590440 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00592670 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00592670 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00592670 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:588:8"]]
+ 00592670 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00590440 bytes bf222139
+ 00592670 bytes bf221639
- 005903d8 ["COPY", "register:40a8:8", ["const:ca7000:8"]]
+ 00592608 ["COPY", "register:40a8:8", ["const:cab000:8"]]
- 005903d8 bytes b53800f0
+ 00592608 bytes d53800b0
- 005903e4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:848:8"]]
- 005903e4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 005903e4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00592614 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:588:8"]]
+ 00592614 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00592614 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 005903e4 bytes a8226139
+ 00592614 bytes a8225639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8577f632052a514bb9157bf35341f754"></a>

### [`00590468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md) → [`00592698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592698.md) FUN_00592698

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 62.90% / 新版 62.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00592724",
      "incomplete_value": true,
      "site": "00592724",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005904f4",
      "incomplete_value": true,
      "site": "005904f4",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0059273c",
      "incomplete_value": true,
      "site": "0059273c",
      "value": [
        "LOAD",
        "8",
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
                "const:48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059050c",
      "incomplete_value": true,
      "site": "0059050c",
      "value": [
        "LOAD",
        "8",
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
                "const:48:8"
              ]
            ]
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
      "definition_site": "00592728",
      "incomplete_value": true,
      "site": "0059273c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:590:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005904f8",
      "incomplete_value": true,
      "site": "0059050c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:850:8"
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


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005926bc",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005926e0",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "005926e4",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005926bc",
      "READ",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "005926e0",
      "PARAM",
      [
        "storage",
        "00cab598",
        null,
        "undefined8"
      ]
    ],
    [
      "005926e4",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005904f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-005904f4) · [`0059050c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-0059050c) · [`00590530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-00590530)
- 新版 [`00592724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592698.md#insn-00592724) · [`0059273c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592698.md#insn-0059273c) · [`00592760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592698.md#insn-00592760)

~~~diff
- 005904f4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 005904f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 005904f4 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:848:8"]]
- 005904f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00592724 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00592724 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00592724 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:588:8"]]
+ 00592724 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 005904f4 bytes 3f232139
+ 00592724 bytes 3f231639
- 0059050c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059050c ["INT_ADD", "register:40f0:8", ["const:59050c:8", "const:4:8"]]
- 0059050c ["CALLIND", null, ["register:0:8"]]
+ 0059273c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059273c ["INT_ADD", "register:40f0:8", ["const:59273c:8", "const:4:8"]]
+ 0059273c ["CALLIND", null, ["register:0:8"]]
- 0059050c bytes 00013fd6
+ 0059273c bytes 00013fd6
- 00590530 ["COPY", "register:0:8", ["register:4040:8"]]
- 00590530 ["INT_ADD", "register:40f0:8", ["const:590530:8", "const:4:8"]]
- 00590530 ["CALLIND", null, ["register:0:8"]]
+ 00592760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00592760 ["INT_ADD", "register:40f0:8", ["const:592760:8", "const:4:8"]]
+ 00592760 ["CALLIND", null, ["register:0:8"]]
- 00590530 bytes 00013fd6
+ 00592760 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f976a314c5997ef453543eb6bf05fed"></a>

### [`00590560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md) → [`00592790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592790.md) FUN_00592790

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055fb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fb88.md) [`0055fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fd60.md) [`0055ff3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055ff3c.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 55.77% / 新版 55.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 9件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005927e8",
      "incomplete_value": false,
      "site": "005927e8",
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
                "const:598:8"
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
      "definition_site": "005905b8",
      "incomplete_value": false,
      "site": "005905b8",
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
                "const:858:8"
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005927f0",
      "incomplete_value": false,
      "site": "005927f0",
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
                "const:598:8"
              ]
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
      "definition_site": "005905c0",
      "incomplete_value": false,
      "site": "005905c0",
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
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005927f0",
      "incomplete_value": false,
      "site": "005927f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "005905c0",
      "incomplete_value": false,
      "site": "005905c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
    "ordinal": 12,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005927b4",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005927dc",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "005927e0",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005927b4",
      "READ",
      [
        "storage",
        "00cab588",
        null,
        "undefined1"
      ]
    ],
    [
      "005927dc",
      "PARAM",
      [
        "storage",
        "00cab598",
        null,
        "undefined8"
      ]
    ],
    [
      "005927e0",
      "READ",
      [
        "storage",
        "00cab540",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005905ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-005905ec) · [`005905f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-005905f0) · [`00590578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-00590578)
- 新版 [`0059281c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592790.md#insn-0059281c) · [`00592820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592790.md#insn-00592820) · [`005927a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592790.md#insn-005927a8)

~~~diff
- 005905ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005905ec ["INT_ADD", "register:40f0:8", ["const:5905ec:8", "const:4:8"]]
- 005905ec ["CALLIND", null, ["register:0:8"]]
+ 0059281c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059281c ["INT_ADD", "register:40f0:8", ["const:59281c:8", "const:4:8"]]
+ 0059281c ["CALLIND", null, ["register:0:8"]]
- 005905ec bytes 00013fd6
+ 0059281c bytes 00013fd6
- 005905f0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 005905f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 005905f0 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:848:8"]]
- 005905f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00592820 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00592820 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00592820 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:588:8"]]
+ 00592820 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 005905f0 bytes 3f232139
+ 00592820 bytes 3f231639
- 00590578 ["COPY", "register:40c8:8", ["const:ca7000:8"]]
+ 005927a8 ["COPY", "register:40c8:8", ["const:cab000:8"]]
- 00590578 bytes b93800f0
+ 005927a8 bytes d93800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f586ea2f46fdab1a045f59080f1130b1"></a>

### [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) → [`00593358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md) FUN_00593358

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00592720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md) · 呼出先 17件 [`00550f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f74.md) [`005555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md) [`005915cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md) [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00594950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594950.md) · 呼出先 17件 [`005531a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531a4.md) [`00557814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557814.md) [`005937fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937fc.md) [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.02% / 新版 94.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00593384",
      "incomplete_value": false,
      "site": "00593390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591154",
      "incomplete_value": false,
      "site": "00591160",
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
            "const:340:8"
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
      "definition_site": "005933c4",
      "incomplete_value": true,
      "site": "005933c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ea2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591194",
      "incomplete_value": true,
      "site": "00591194",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:222:8"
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
      "definition_site": "00593404",
      "incomplete_value": true,
      "site": "00593404",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005911d4",
      "incomplete_value": true,
      "site": "005911d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cea:8"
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
      "00593390",
      "DATA",
      [
        "storage",
        "00c6e340",
        null,
        "undefined *"
      ]
    ],
    [
      "005933b4",
      "READ",
      [
        "storage",
        "002a0222",
        null,
        "string"
      ]
    ],
    [
      "005933f4",
      "READ",
      [
        "storage",
        "002b3cea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00593390",
      "DATA",
      [
        "storage",
        "00c71c60",
        null,
        "undefined *"
      ]
    ],
    [
      "005933b4",
      "READ",
      [
        "storage",
        "002a0ea2",
        null,
        "string"
      ]
    ],
    [
      "005933f4",
      "READ",
      [
        "storage",
        "002b4a88",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-00591258) · [`005912ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-005912ec) · [`0059131c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-0059131c)
- 新版 [`00593488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md#insn-00593488) · [`0059351c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md#insn-0059351c) · [`0059354c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md#insn-0059354c)

~~~diff
- 00591258 ["INT_ADD", "register:40f0:8", ["const:591258:8", "const:4:8"]]
- 00591258 ["CALL", null, ["callee:00c5d260:8"]]
+ 00593488 ["INT_ADD", "register:40f0:8", ["const:593488:8", "const:4:8"]]
+ 00593488 ["CALL", null, ["callee:00c5d260:8"]]
- 00591258 bytes ba211b94
+ 00593488 bytes 76271b94
- 005912ec ["INT_ADD", "register:40f0:8", ["const:5912ec:8", "const:4:8"]]
- 005912ec ["CALL", null, ["callee:00594b18:8"]]
+ 0059351c ["INT_ADD", "register:40f0:8", ["const:59351c:8", "const:4:8"]]
+ 0059351c ["CALL", null, ["callee:00594b18:8"]]
- 005912ec bytes 7f050094
+ 0059351c bytes 7f050094
- 0059131c ["INT_ADD", "register:40f0:8", ["const:59131c:8", "const:4:8"]]
- 0059131c ["CALL", null, ["callee:00594b18:8"]]
+ 0059354c ["INT_ADD", "register:40f0:8", ["const:59354c:8", "const:4:8"]]
+ 0059354c ["CALL", null, ["callee:00594b18:8"]]
- 0059131c bytes 73050094
+ 0059354c bytes 73050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c36ecc3f097ae366a08638d86dcf0b80"></a>

### [`00591628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md) → [`00593858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593858.md) FUN_00593858

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b690.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5efb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efb0.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.73% / 新版 88.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00593924",
      "incomplete_value": false,
      "site": "00593924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005916f4",
      "incomplete_value": false,
      "site": "005916f4",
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
            "const:560:8"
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
      "definition_site": "0059393c",
      "incomplete_value": true,
      "site": "00593944",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:450:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059170c",
      "incomplete_value": true,
      "site": "00591714",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:7a0:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005938b4",
      "incomplete_value": true,
      "site": "005938b8",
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
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591684",
      "incomplete_value": true,
      "site": "00591688",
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
              "LOAD"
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
      "005938b0",
      "READ",
      [
        "storage",
        "00c9c5b0",
        null,
        "pointer"
      ]
    ],
    [
      "005938b4",
      "READ",
      [
        "storage",
        "00ca5174",
        null,
        "undefined4"
      ]
    ],
    [
      "005938bc",
      "READ",
      [
        "storage",
        "00ca5178",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "005938b0",
      "READ",
      [
        "storage",
        "00ca02d0",
        null,
        "pointer"
      ]
    ],
    [
      "005938b4",
      "READ",
      [
        "storage",
        "00ca8e94",
        null,
        "undefined8"
      ]
    ],
    [
      "005938bc",
      "READ",
      [
        "storage",
        "00ca8e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591688) · [`00591664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591664) · [`00591670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591670)
- 新版 [`005938b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593858.md#insn-005938b8) · [`00593894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593858.md#insn-00593894) · [`005938a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593858.md#insn-005938a0)

~~~diff
- 00591688 ["INT_ADD", "register:40f0:8", ["const:591688:8", "const:4:8"]]
- 00591688 ["CALL", null, ["callee:00c5efd0:8"]]
+ 005938b8 ["INT_ADD", "register:40f0:8", ["const:5938b8:8", "const:4:8"]]
+ 005938b8 ["CALL", null, ["callee:00c5efd0:8"]]
- 00591688 bytes 0a281b94
+ 005938b8 bytes c62d1b94
- 00591664 ["INT_ADD", "register:40f0:8", ["const:591664:8", "const:4:8"]]
- 00591664 ["CALL", null, ["callee:00c5efb0:8"]]
+ 00593894 ["INT_ADD", "register:40f0:8", ["const:593894:8", "const:4:8"]]
+ 00593894 ["CALL", null, ["callee:00c5efb0:8"]]
- 00591664 bytes 0b281b94
+ 00593894 bytes c72d1b94
- 00591670 ["INT_ADD", "register:40f0:8", ["const:591670:8", "const:4:8"]]
- 00591670 ["CALL", null, ["callee:00c5efc0:8"]]
+ 005938a0 ["INT_ADD", "register:40f0:8", ["const:5938a0:8", "const:4:8"]]
+ 005938a0 ["CALL", null, ["callee:00c5efc0:8"]]
- 00591670 bytes 0c281b94
+ 005938a0 bytes c82d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6acb17e71646517d25225424400f958"></a>

### [`00591770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md) → [`005939a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005939a0.md) FUN_005939a0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b690.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5efb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efb0.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.35% / 新版 84.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00593a7c",
      "incomplete_value": false,
      "site": "00593a84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059184c",
      "incomplete_value": false,
      "site": "00591854",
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
            "const:510:8"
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
      "definition_site": "00593a9c",
      "incomplete_value": false,
      "site": "00593a9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059186c",
      "incomplete_value": false,
      "site": "0059186c",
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
            "const:560:8"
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
      "definition_site": "00593ab4",
      "incomplete_value": true,
      "site": "00593ab8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:450:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591884",
      "incomplete_value": true,
      "site": "00591888",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:7a0:8"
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
      "00593a00",
      "READ",
      [
        "storage",
        "00c9c5b0",
        null,
        "pointer"
      ]
    ],
    [
      "00593a04",
      "READ",
      [
        "storage",
        "00ca5174",
        null,
        "undefined4"
      ]
    ],
    [
      "00593a0c",
      "READ",
      [
        "storage",
        "00ca5178",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00593a00",
      "READ",
      [
        "storage",
        "00ca02d0",
        null,
        "pointer"
      ]
    ],
    [
      "00593a04",
      "READ",
      [
        "storage",
        "00ca8e94",
        null,
        "undefined8"
      ]
    ],
    [
      "00593a0c",
      "READ",
      [
        "storage",
        "00ca8e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005917d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-005917d8) · [`005917b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-005917b4) · [`005917c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-005917c0)
- 新版 [`00593a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005939a0.md#insn-00593a08) · [`005939e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005939a0.md#insn-005939e4) · [`005939f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005939a0.md#insn-005939f0)

~~~diff
- 005917d8 ["INT_ADD", "register:40f0:8", ["const:5917d8:8", "const:4:8"]]
- 005917d8 ["CALL", null, ["callee:00c5efd0:8"]]
+ 00593a08 ["INT_ADD", "register:40f0:8", ["const:593a08:8", "const:4:8"]]
+ 00593a08 ["CALL", null, ["callee:00c5efd0:8"]]
- 005917d8 bytes b6271b94
+ 00593a08 bytes 722d1b94
- 005917b4 ["INT_ADD", "register:40f0:8", ["const:5917b4:8", "const:4:8"]]
- 005917b4 ["CALL", null, ["callee:00c5efb0:8"]]
+ 005939e4 ["INT_ADD", "register:40f0:8", ["const:5939e4:8", "const:4:8"]]
+ 005939e4 ["CALL", null, ["callee:00c5efb0:8"]]
- 005917b4 bytes b7271b94
+ 005939e4 bytes 732d1b94
- 005917c0 ["INT_ADD", "register:40f0:8", ["const:5917c0:8", "const:4:8"]]
- 005917c0 ["CALL", null, ["callee:00c5efc0:8"]]
+ 005939f0 ["INT_ADD", "register:40f0:8", ["const:5939f0:8", "const:4:8"]]
+ 005939f0 ["CALL", null, ["callee:00c5efc0:8"]]
- 005917c0 bytes b8271b94
+ 005939f0 bytes 742d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc03e2726a095ebc63b563640c06a527"></a>

### [`0059196c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md) → [`00593b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593b9c.md) FUN_00593b9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b730.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f050.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.93% / 新版 82.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00593be0",
      "incomplete_value": false,
      "site": "00593be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005919b0",
      "incomplete_value": false,
      "site": "005919b8",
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
            "const:680:8"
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
      "definition_site": "00593c00",
      "incomplete_value": false,
      "site": "00593c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005919d0",
      "incomplete_value": false,
      "site": "005919d0",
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
            "const:6d0:8"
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
      "00593be8",
      "DATA",
      [
        "storage",
        "00c6e680",
        null,
        "undefined *"
      ]
    ],
    [
      "00593c00",
      "DATA",
      [
        "storage",
        "00c6e6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00593be8",
      "DATA",
      [
        "storage",
        "00c71fa0",
        null,
        "undefined *"
      ]
    ],
    [
      "00593c00",
      "DATA",
      [
        "storage",
        "00c71ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005919a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md#insn-005919a0) · [`005919a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md#insn-005919a8) · [`005919ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md#insn-005919ac)
- 新版 [`00593bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593b9c.md#insn-00593bd0) · [`00593bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593b9c.md#insn-00593bd8) · [`00593bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593b9c.md#insn-00593bdc)

~~~diff
- 005919a0 ["INT_ADD", "register:40f0:8", ["const:5919a0:8", "const:4:8"]]
- 005919a0 ["CALL", null, ["callee:00c5f050:8"]]
+ 00593bd0 ["INT_ADD", "register:40f0:8", ["const:593bd0:8", "const:4:8"]]
+ 00593bd0 ["CALL", null, ["callee:00c5f050:8"]]
- 005919a0 bytes 64271b94
+ 00593bd0 bytes 202d1b94
- 005919a8 ["INT_ADD", "register:40f0:8", ["const:5919a8:8", "const:4:8"]]
- 005919a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00593bd8 ["INT_ADD", "register:40f0:8", ["const:593bd8:8", "const:4:8"]]
+ 00593bd8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005919a8 bytes 061e1b94
+ 00593bd8 bytes c2231b94
- 005919ac ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00593bdc ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005919ac bytes e83600b0
+ 00593bdc bytes e83600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-342fd7fc4b30be35519ffbfe484fdfda"></a>

### [`00591af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md) → [`00593d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d28.md) FUN_00593d28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md)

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
      "definition_site": "00593d40",
      "incomplete_value": false,
      "site": "00593d4c",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591b10",
      "incomplete_value": false,
      "site": "00591b1c",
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
            "const:f31:8"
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
      "00593d40",
      "PARAM",
      [
        "storage",
        "002bef31",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00593d40",
      "PARAM",
      [
        "storage",
        "002bfc3f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md#insn-00591b1c) · [`00591b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md#insn-00591b0c) · [`00591b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md#insn-00591b10)
- 新版 [`00593d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d28.md#insn-00593d4c) · [`00593d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d28.md#insn-00593d3c) · [`00593d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593d28.md#insn-00593d40)

~~~diff
- 00591b1c ["INT_ADD", "register:40f0:8", ["const:591b1c:8", "const:4:8"]]
- 00591b1c ["CALL", null, ["callee:00594b18:8"]]
+ 00593d4c ["INT_ADD", "register:40f0:8", ["const:593d4c:8", "const:4:8"]]
+ 00593d4c ["CALL", null, ["callee:00594b18:8"]]
- 00591b1c bytes 73030094
+ 00593d4c bytes 73030094
- 00591b0c ["COPY", "register:4008:8", ["const:2be000:8"]]
+ 00593d3c ["COPY", "register:4008:8", ["const:2bf000:8"]]
- 00591b0c bytes 61e9ffb0
+ 00593d3c bytes 61e9ff90
- 00591b10 ["COPY", "tmp:0:8", ["const:f31:8"]]
- 00591b10 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591b10 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591b10 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00593d40 ["COPY", "tmp:0:8", ["const:c3f:8"]]
+ 00593d40 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00593d40 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00593d40 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591b10 bytes 21c43c91
+ 00593d40 bytes 21fc3091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2a35756944bb5ffe121627f98db7ef3"></a>

### [`00591bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md) → [`00593de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593de0.md) FUN_00593de0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md)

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
      "definition_site": "00593df8",
      "incomplete_value": false,
      "site": "00593e04",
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
            "const:fb6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591bc8",
      "incomplete_value": false,
      "site": "00591bd4",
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
            "const:2ca:8"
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
      "00593df8",
      "PARAM",
      [
        "storage",
        "002a32ca",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00593df8",
      "PARAM",
      [
        "storage",
        "002a3fb6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md#insn-00591bd4) · [`00591bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md#insn-00591bc8)
- 新版 [`00593e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593de0.md#insn-00593e04) · [`00593df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593de0.md#insn-00593df8)

~~~diff
- 00591bd4 ["INT_ADD", "register:40f0:8", ["const:591bd4:8", "const:4:8"]]
- 00591bd4 ["CALL", null, ["callee:00594b18:8"]]
+ 00593e04 ["INT_ADD", "register:40f0:8", ["const:593e04:8", "const:4:8"]]
+ 00593e04 ["CALL", null, ["callee:00594b18:8"]]
- 00591bd4 bytes 45030094
+ 00593e04 bytes 45030094
- 00591bc8 ["COPY", "tmp:0:8", ["const:2ca:8"]]
- 00591bc8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591bc8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591bc8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00593df8 ["COPY", "tmp:0:8", ["const:fb6:8"]]
+ 00593df8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00593df8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00593df8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591bc8 bytes 21280b91
+ 00593df8 bytes 21d83e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d05827f28e4b9762b504b1e675b7439"></a>

### [`00591bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md) → [`00593e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e28.md) FUN_00593e28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00594b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b18.md)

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
      "definition_site": "00593e40",
      "incomplete_value": false,
      "site": "00593e50",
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
            "const:5bb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591c10",
      "incomplete_value": false,
      "site": "00591c20",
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
            "const:91a:8"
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
      "00593e40",
      "PARAM",
      [
        "storage",
        "002ad91a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00593e40",
      "PARAM",
      [
        "storage",
        "002ae5bb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md#insn-00591c20) · [`00591c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md#insn-00591c0c) · [`00591c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md#insn-00591c10)
- 新版 [`00593e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e28.md#insn-00593e50) · [`00593e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e28.md#insn-00593e3c) · [`00593e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593e28.md#insn-00593e40)

~~~diff
- 00591c20 ["INT_ADD", "register:40f0:8", ["const:591c20:8", "const:4:8"]]
- 00591c20 ["CALL", null, ["callee:00594b18:8"]]
+ 00593e50 ["INT_ADD", "register:40f0:8", ["const:593e50:8", "const:4:8"]]
+ 00593e50 ["CALL", null, ["callee:00594b18:8"]]
- 00591c20 bytes 32030094
+ 00593e50 bytes 32030094
- 00591c0c ["COPY", "register:4008:8", ["const:2ad000:8"]]
+ 00593e3c ["COPY", "register:4008:8", ["const:2ae000:8"]]
- 00591c0c bytes e1e8ff90
+ 00593e3c bytes c1e8fff0
- 00591c10 ["COPY", "tmp:0:8", ["const:91a:8"]]
- 00591c10 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591c10 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591c10 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00593e40 ["COPY", "tmp:0:8", ["const:5bb:8"]]
+ 00593e40 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00593e40 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00593e40 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591c10 bytes 21682491
+ 00593e40 bytes 21ec1691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cef8404015ae80d8a163d6a6a15184bf"></a>

### [`00591d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md) → [`00593f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593f58.md) FUN_00593f58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c5f0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00593f80",
      "incomplete_value": false,
      "site": "00593f90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591d50",
      "incomplete_value": false,
      "site": "00591d60",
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
            "const:4f0:8"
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
      "definition_site": "00593f84",
      "incomplete_value": true,
      "site": "00593f90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:330:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591d54",
      "incomplete_value": true,
      "site": "00591d60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:610:8"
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
      "00593f80",
      "PARAM",
      [
        "storage",
        "00c6e4f0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00593f84",
      "READ",
      [
        "storage",
        "00c9c610",
        null,
        "pointer"
      ]
    ],
    [
      "00593f84",
      "PARAM",
      [
        "storage",
        "00c6e810",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00593f80",
      "PARAM",
      [
        "storage",
        "00c71e10",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00593f84",
      "READ",
      [
        "storage",
        "00ca0330",
        null,
        "pointer"
      ]
    ],
    [
      "00593f84",
      "PARAM",
      [
        "storage",
        "00c72130",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d60) · [`00591d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d44) · [`00591d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d4c)
- 新版 [`00593f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593f58.md#insn-00593f90) · [`00593f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593f58.md#insn-00593f74) · [`00593f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593f58.md#insn-00593f7c)

~~~diff
- 00591d60 ["INT_ADD", "register:40f0:8", ["const:591d60:8", "const:4:8"]]
- 00591d60 ["CALL", null, ["callee:00c5d260:8"]]
+ 00593f90 ["INT_ADD", "register:40f0:8", ["const:593f90:8", "const:4:8"]]
+ 00593f90 ["CALL", null, ["callee:00c5d260:8"]]
- 00591d60 bytes f81e1b94
+ 00593f90 bytes b4241b94
- 00591d44 ["COPY", "register:4010:8", ["const:c9c000:8"]]
+ 00593f74 ["COPY", "register:4010:8", ["const:ca0000:8"]]
- 00591d44 bytes 423800f0
+ 00593f74 bytes 623800b0
- 00591d4c ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 00593f7c ["COPY", "register:4008:8", ["const:c71000:8"]]
- 00591d4c bytes e13600b0
+ 00593f7c bytes e13600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-588840d69acd57510b06255a86591b87"></a>

### [`00591fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md) → [`0059421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059421c.md) FUN_0059421c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6d0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00592164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md) [`00c5eff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eff0.md) [`00c5f120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f120.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059425c",
      "incomplete_value": true,
      "site": "00594268",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059202c",
      "incomplete_value": true,
      "site": "00592038",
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
            "const:460:8"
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
      "definition_site": "00594280",
      "incomplete_value": false,
      "site": "00594290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592050",
      "incomplete_value": false,
      "site": "00592060",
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
            "const:478:8"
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
      "definition_site": "00594288",
      "incomplete_value": false,
      "site": "00594290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592058",
      "incomplete_value": false,
      "site": "00592060",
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
            "const:488:8"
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
      "00594254",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059425c",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00594280",
      "PARAM",
      [
        "storage",
        "00c6e478",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00594254",
      "PARAM",
      [
        "storage",
        "00c71d70",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059425c",
      "PARAM",
      [
        "storage",
        "00c71d80",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00594280",
      "PARAM",
      [
        "storage",
        "00c71d98",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592038) · [`00592060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592060) · [`00592020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592020)
- 新版 [`00594268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059421c.md#insn-00594268) · [`00594290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059421c.md#insn-00594290) · [`00594250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/0059421c.md#insn-00594250)

~~~diff
- 00592038 ["INT_ADD", "register:40f0:8", ["const:592038:8", "const:4:8"]]
- 00592038 ["CALL", null, ["callee:00c5d260:8"]]
+ 00594268 ["INT_ADD", "register:40f0:8", ["const:594268:8", "const:4:8"]]
+ 00594268 ["CALL", null, ["callee:00c5d260:8"]]
- 00592038 bytes 421e1b94
+ 00594268 bytes fe231b94
- 00592060 ["INT_ADD", "register:40f0:8", ["const:592060:8", "const:4:8"]]
- 00592060 ["CALL", null, ["callee:00c5d260:8"]]
+ 00594290 ["INT_ADD", "register:40f0:8", ["const:594290:8", "const:4:8"]]
+ 00594290 ["CALL", null, ["callee:00c5d260:8"]]
- 00592060 bytes 381e1b94
+ 00594290 bytes f4231b94
- 00592020 ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 00594250 ["COPY", "register:4008:8", ["const:c71000:8"]]
- 00592020 bytes e1360090
+ 00594250 bytes e13600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4569df80f129b0bef6a5385a38916073"></a>

### [`00592134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md) → [`00594364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594364.md) FUN_00594364

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6d0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00592164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592164.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c5efc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5efc0.md) [`00c5eff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eff0.md) [`00c5f120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f120.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.50% / 新版 94.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005943d4",
      "incomplete_value": false,
      "site": "005943dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005921a4",
      "incomplete_value": false,
      "site": "005921ac",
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
            "const:488:8"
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
      "definition_site": "005943f0",
      "incomplete_value": false,
      "site": "00594400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005921c0",
      "incomplete_value": false,
      "site": "005921d0",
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
            "const:478:8"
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
      "definition_site": "005943f8",
      "incomplete_value": false,
      "site": "00594400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005921c8",
      "incomplete_value": false,
      "site": "005921d0",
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
            "const:488:8"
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
      "005943a4",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005943ac",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005943cc",
      "PARAM",
      [
        "storage",
        "00c6e478",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005943a4",
      "PARAM",
      [
        "storage",
        "00c71d70",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005943ac",
      "PARAM",
      [
        "storage",
        "00c71d80",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005943cc",
      "PARAM",
      [
        "storage",
        "00c71d98",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005921ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-005921ac) · [`005921d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-005921d0) · [`00592170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-00592170)
- 新版 [`005943dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594364.md#insn-005943dc) · [`00594400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594364.md#insn-00594400) · [`005943a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594364.md#insn-005943a0)

~~~diff
- 005921ac ["INT_ADD", "register:40f0:8", ["const:5921ac:8", "const:4:8"]]
- 005921ac ["CALL", null, ["callee:00c5d260:8"]]
+ 005943dc ["INT_ADD", "register:40f0:8", ["const:5943dc:8", "const:4:8"]]
+ 005943dc ["CALL", null, ["callee:00c5d260:8"]]
- 005921ac bytes e51d1b94
+ 005943dc bytes a1231b94
- 005921d0 ["INT_ADD", "register:40f0:8", ["const:5921d0:8", "const:4:8"]]
- 005921d0 ["CALL", null, ["callee:00c5d260:8"]]
+ 00594400 ["INT_ADD", "register:40f0:8", ["const:594400:8", "const:4:8"]]
+ 00594400 ["CALL", null, ["callee:00c5d260:8"]]
- 005921d0 bytes dc1d1b94
+ 00594400 bytes 98231b94
- 00592170 ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 005943a0 ["COPY", "register:4008:8", ["const:c71000:8"]]
- 00592170 bytes e1360090
+ 005943a0 bytes e13600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec47f34bb080a6a8ca4c8bf451658e4c"></a>

### [`00592430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md) → [`00594660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594660.md) FUN_00594660

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005924b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005946e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005946e8.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00594688",
      "incomplete_value": false,
      "site": "005946a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592458",
      "incomplete_value": false,
      "site": "00592474",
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
            "const:4a0:8"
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
      "definition_site": "00594690",
      "incomplete_value": false,
      "site": "005946a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592460",
      "incomplete_value": false,
      "site": "00592474",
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
            "const:4b0:8"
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
      "00594688",
      "PARAM",
      [
        "storage",
        "00c6e4a0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00594690",
      "PARAM",
      [
        "storage",
        "00c6e4b0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00594688",
      "PARAM",
      [
        "storage",
        "00c71dc0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00594690",
      "PARAM",
      [
        "storage",
        "00c71dd0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592474) · [`00592454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592454) · [`00592458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592458)
- 新版 [`005946a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594660.md#insn-005946a4) · [`00594684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594660.md#insn-00594684) · [`00594688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594660.md#insn-00594688)

~~~diff
- 00592474 ["INT_ADD", "register:40f0:8", ["const:592474:8", "const:4:8"]]
- 00592474 ["CALL", null, ["callee:00c5d260:8"]]
+ 005946a4 ["INT_ADD", "register:40f0:8", ["const:5946a4:8", "const:4:8"]]
+ 005946a4 ["CALL", null, ["callee:00c5d260:8"]]
- 00592474 bytes 331d1b94
+ 005946a4 bytes ef221b94
- 00592454 ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 00594684 ["COPY", "register:4008:8", ["const:c71000:8"]]
- 00592454 bytes e1360090
+ 00594684 bytes e13600b0
- 00592458 ["COPY", "tmp:0:8", ["const:4a0:8"]]
- 00592458 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00592458 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00592458 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00594688 ["COPY", "tmp:0:8", ["const:dc0:8"]]
+ 00594688 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00594688 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00594688 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00592458 bytes 21801291
+ 00594688 bytes 21003791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-673e4220cd0acf004455c2503f8e44bf"></a>

### [`00592720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md) → [`00594950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594950.md) FUN_00594950

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0043b458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b458.md) · 呼出先 2件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0043d688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d688.md) · 呼出先 2件 [`00593358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00594974",
      "incomplete_value": false,
      "site": "00594980",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592744",
      "incomplete_value": false,
      "site": "00592750",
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
            "const:790:8"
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
      "00594980",
      "DATA",
      [
        "storage",
        "00c6e790",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594980",
      "DATA",
      [
        "storage",
        "00c720b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592738) · [`00592740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592740) · [`00592744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592744)
- 新版 [`00594968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594950.md#insn-00594968) · [`00594970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594950.md#insn-00594970) · [`00594974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594950.md#insn-00594974)

~~~diff
- 00592738 ["INT_ADD", "register:40f0:8", ["const:592738:8", "const:4:8"]]
- 00592738 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00594968 ["INT_ADD", "register:40f0:8", ["const:594968:8", "const:4:8"]]
+ 00594968 ["CALL", null, ["callee:00c5cae0:8"]]
- 00592738 bytes a21a1b94
+ 00594968 bytes 5e201b94
- 00592740 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594970 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00592740 bytes e8360090
+ 00594970 bytes e83600d0
- 00592744 ["COPY", "tmp:0:8", ["const:790:8"]]
- 00592744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594974 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 00594974 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594974 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594974 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592744 bytes 08411e91
+ 00594974 bytes 08c10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd68e1b54ea9f2df68876f85a7b55937"></a>

### [`0059278c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md) → [`005949bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005949bc.md) FUN_005949bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005949d4",
      "incomplete_value": false,
      "site": "005949d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005927a4",
      "incomplete_value": false,
      "site": "005927a8",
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
            "const:340:8"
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
      "005949d8",
      "DATA",
      [
        "storage",
        "00c6e340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005949d8",
      "DATA",
      [
        "storage",
        "00c71c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005927a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927a0) · [`005927a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927a4) · [`005927b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927b8)
- 新版 [`005949d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005949bc.md#insn-005949d0) · [`005949d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005949bc.md#insn-005949d4) · [`005949e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005949bc.md#insn-005949e8)

~~~diff
- 005927a0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005949d0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005927a0 bytes e8360090
+ 005949d0 bytes e83600b0
- 005927a4 ["COPY", "tmp:0:8", ["const:340:8"]]
- 005927a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005927a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005927a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005949d4 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 005949d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005949d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005949d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005927a4 bytes 08010d91
+ 005949d4 bytes 08813191
- 005927b8 ["INT_ADD", "register:40f0:8", ["const:5927b8:8", "const:4:8"]]
- 005927b8 ["CALL", null, ["callee:00c58950:8"]]
+ 005949e8 ["INT_ADD", "register:40f0:8", ["const:5949e8:8", "const:4:8"]]
+ 005949e8 ["CALL", null, ["callee:00c58950:8"]]
- 005927b8 bytes 1a0a1b94
+ 005949e8 bytes da0f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e11cc967a7a397168d47a16f3a991c5f"></a>

### [`00592828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592828.md) → [`00594a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594a58.md) FUN_00594a58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00594a70",
      "incomplete_value": false,
      "site": "00594a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592840",
      "incomplete_value": false,
      "site": "00592844",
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
            "const:340:8"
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
      "00594a74",
      "DATA",
      [
        "storage",
        "00c6e340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594a74",
      "DATA",
      [
        "storage",
        "00c71c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059283c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592828.md#insn-0059283c) · [`00592840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592828.md#insn-00592840) · [`00592854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592828.md#insn-00592854)
- 新版 [`00594a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594a58.md#insn-00594a6c) · [`00594a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594a58.md#insn-00594a70) · [`00594a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594a58.md#insn-00594a84)

~~~diff
- 0059283c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594a6c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0059283c bytes e8360090
+ 00594a6c bytes e83600b0
- 00592840 ["COPY", "tmp:0:8", ["const:340:8"]]
- 00592840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594a70 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 00594a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592840 bytes 08010d91
+ 00594a70 bytes 08813191
- 00592854 ["INT_ADD", "register:40f0:8", ["const:592854:8", "const:4:8"]]
- 00592854 ["CALL", null, ["callee:00c58950:8"]]
+ 00594a84 ["INT_ADD", "register:40f0:8", ["const:594a84:8", "const:4:8"]]
+ 00594a84 ["CALL", null, ["callee:00c58950:8"]]
- 00592854 bytes f3091b94
+ 00594a84 bytes b30f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2485e416ec3dc42bfeee7281dd5137ee"></a>

### [`00592934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592934.md) → [`00594b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b64.md) FUN_00594b64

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
      "definition_site": "00594b68",
      "incomplete_value": false,
      "site": "00594b6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592938",
      "incomplete_value": false,
      "site": "0059293c",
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
            "const:510:8"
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
      "00594b6c",
      "DATA",
      [
        "storage",
        "00c6e510",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594b6c",
      "DATA",
      [
        "storage",
        "00c71e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592934.md#insn-00592934) · [`00592938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592934.md#insn-00592938)
- 新版 [`00594b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b64.md#insn-00594b64) · [`00594b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b64.md#insn-00594b68)

~~~diff
- 00592934 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594b64 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592934 bytes e8360090
+ 00594b64 bytes e83600b0
- 00592938 ["COPY", "tmp:0:8", ["const:510:8"]]
- 00592938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594b68 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 00594b68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594b68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594b68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592938 bytes 08411491
+ 00594b68 bytes 08c13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62730de9de979388f17640844161525e"></a>

### [`00592944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592944.md) → [`00594b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b74.md) FUN_00594b74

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
      "definition_site": "00594b84",
      "incomplete_value": false,
      "site": "00594b8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592954",
      "incomplete_value": false,
      "site": "0059295c",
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
            "const:510:8"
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
      "00594b8c",
      "DATA",
      [
        "storage",
        "00c6e510",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594b8c",
      "DATA",
      [
        "storage",
        "00c71e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592944.md#insn-00592950) · [`00592954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592944.md#insn-00592954) · [`00592960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592944.md#insn-00592960)
- 新版 [`00594b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b74.md#insn-00594b80) · [`00594b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b74.md#insn-00594b84) · [`00594b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594b74.md#insn-00594b90)

~~~diff
- 00592950 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594b80 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592950 bytes e8360090
+ 00594b80 bytes e83600b0
- 00592954 ["COPY", "tmp:0:8", ["const:510:8"]]
- 00592954 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592954 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592954 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594b84 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 00594b84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594b84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594b84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592954 bytes 08411491
+ 00594b84 bytes 08c13891
- 00592960 ["INT_ADD", "register:40f0:8", ["const:592960:8", "const:4:8"]]
- 00592960 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00594b90 ["INT_ADD", "register:40f0:8", ["const:594b90:8", "const:4:8"]]
+ 00594b90 ["CALL", null, ["callee:00c5caf0:8"]]
- 00592960 bytes 1c1a1b94
+ 00594b90 bytes d81f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e385f062e36b817bc9884990261aeca7"></a>

### [`00592984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592984.md) → [`00594bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bb4.md) FUN_00594bb4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c5b880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b880.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5f1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1a0.md)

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
      "definition_site": "00594bcc",
      "incomplete_value": false,
      "site": "00594bd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059299c",
      "incomplete_value": false,
      "site": "005929a0",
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
            "const:560:8"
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
      "00594bd0",
      "DATA",
      [
        "storage",
        "00c6e560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594bd0",
      "DATA",
      [
        "storage",
        "00c71e80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592984.md#insn-00592998) · [`0059299c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592984.md#insn-0059299c) · [`005929a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592984.md#insn-005929a4)
- 新版 [`00594bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bb4.md#insn-00594bc8) · [`00594bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bb4.md#insn-00594bcc) · [`00594bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bb4.md#insn-00594bd4)

~~~diff
- 00592998 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594bc8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592998 bytes e8360090
+ 00594bc8 bytes e83600b0
- 0059299c ["COPY", "tmp:0:8", ["const:560:8"]]
- 0059299c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059299c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059299c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594bcc ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 00594bcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594bcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594bcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059299c bytes 08811591
+ 00594bcc bytes 08013a91
- 005929a4 ["INT_ADD", "register:40f0:8", ["const:5929a4:8", "const:4:8"]]
- 005929a4 ["CALL", null, ["callee:00557828:8"]]
+ 00594bd4 ["INT_ADD", "register:40f0:8", ["const:594bd4:8", "const:4:8"]]
+ 00594bd4 ["CALL", null, ["callee:00557828:8"]]
- 005929a4 bytes 150bff97
+ 00594bd4 bytes 150bff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7eb4a30537ac63b1b43e8a70adbe9407"></a>

### [`005929cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005929cc.md) → [`00594bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bfc.md) FUN_00594bfc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b880.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1a0.md)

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
      "definition_site": "00594c14",
      "incomplete_value": false,
      "site": "00594c18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005929e4",
      "incomplete_value": false,
      "site": "005929e8",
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
            "const:560:8"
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
      "00594c18",
      "DATA",
      [
        "storage",
        "00c6e560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594c18",
      "DATA",
      [
        "storage",
        "00c71e80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005929e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005929cc.md#insn-005929e0) · [`005929e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005929cc.md#insn-005929e4) · [`005929ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005929cc.md#insn-005929ec)
- 新版 [`00594c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bfc.md#insn-00594c10) · [`00594c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bfc.md#insn-00594c14) · [`00594c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594bfc.md#insn-00594c1c)

~~~diff
- 005929e0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594c10 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005929e0 bytes e8360090
+ 00594c10 bytes e83600b0
- 005929e4 ["COPY", "tmp:0:8", ["const:560:8"]]
- 005929e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005929e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005929e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594c14 ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 00594c14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594c14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594c14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005929e4 bytes 08811591
+ 00594c14 bytes 08013a91
- 005929ec ["INT_ADD", "register:40f0:8", ["const:5929ec:8", "const:4:8"]]
- 005929ec ["CALL", null, ["callee:00557828:8"]]
+ 00594c1c ["INT_ADD", "register:40f0:8", ["const:594c1c:8", "const:4:8"]]
+ 00594c1c ["CALL", null, ["callee:00557828:8"]]
- 005929ec bytes 030bff97
+ 00594c1c bytes 030bff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d62821cb6f6443e13bc9cf72b9a3bc3"></a>

### [`00592bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bbc.md) → [`00594dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dec.md) FUN_00594dec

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
      "definition_site": "00594df0",
      "incomplete_value": false,
      "site": "00594df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592bc0",
      "incomplete_value": false,
      "site": "00592bc4",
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
            "const:5c8:8"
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
      "00594df4",
      "DATA",
      [
        "storage",
        "00c6e5c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594df4",
      "DATA",
      [
        "storage",
        "00c71ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bbc.md#insn-00592bbc) · [`00592bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bbc.md#insn-00592bc0)
- 新版 [`00594dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dec.md#insn-00594dec) · [`00594df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dec.md#insn-00594df0)

~~~diff
- 00592bbc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594dec ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592bbc bytes e8360090
+ 00594dec bytes e83600b0
- 00592bc0 ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 00592bc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592bc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592bc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594df0 ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 00594df0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594df0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594df0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592bc0 bytes 08211791
+ 00594df0 bytes 08a13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03cae26c547ac5d4672bd1f46d11d9c7"></a>

### [`00592bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bcc.md) → [`00594dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dfc.md) FUN_00594dfc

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
      "definition_site": "00594e0c",
      "incomplete_value": false,
      "site": "00594e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592bdc",
      "incomplete_value": false,
      "site": "00592be4",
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
            "const:5c8:8"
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
      "00594e14",
      "DATA",
      [
        "storage",
        "00c6e5c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594e14",
      "DATA",
      [
        "storage",
        "00c71ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bcc.md#insn-00592bd8) · [`00592bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bcc.md#insn-00592bdc) · [`00592be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592bcc.md#insn-00592be8)
- 新版 [`00594e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dfc.md#insn-00594e08) · [`00594e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dfc.md#insn-00594e0c) · [`00594e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594dfc.md#insn-00594e18)

~~~diff
- 00592bd8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594e08 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592bd8 bytes e8360090
+ 00594e08 bytes e83600b0
- 00592bdc ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 00592bdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592bdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592bdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594e0c ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 00594e0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592bdc bytes 08211791
+ 00594e0c bytes 08a13b91
- 00592be8 ["INT_ADD", "register:40f0:8", ["const:592be8:8", "const:4:8"]]
- 00592be8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00594e18 ["INT_ADD", "register:40f0:8", ["const:594e18:8", "const:4:8"]]
+ 00594e18 ["CALL", null, ["callee:00c5caf0:8"]]
- 00592be8 bytes 7a191b94
+ 00594e18 bytes 361f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaa3664522b68e567863bd613a8099f1"></a>

### [`00592c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c0c.md) → [`00594e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e3c.md) FUN_00594e3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c5b890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b890.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5f1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1b0.md)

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
      "definition_site": "00594e54",
      "incomplete_value": false,
      "site": "00594e58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:f38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592c24",
      "incomplete_value": false,
      "site": "00592c28",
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
            "const:618:8"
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
      "00594e58",
      "DATA",
      [
        "storage",
        "00c6e618",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594e58",
      "DATA",
      [
        "storage",
        "00c71f38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c0c.md#insn-00592c20) · [`00592c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c0c.md#insn-00592c24) · [`00592c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c0c.md#insn-00592c2c)
- 新版 [`00594e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e3c.md#insn-00594e50) · [`00594e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e3c.md#insn-00594e54) · [`00594e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e3c.md#insn-00594e5c)

~~~diff
- 00592c20 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594e50 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592c20 bytes e8360090
+ 00594e50 bytes e83600b0
- 00592c24 ["COPY", "tmp:0:8", ["const:618:8"]]
- 00592c24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592c24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592c24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594e54 ["COPY", "tmp:0:8", ["const:f38:8"]]
+ 00594e54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592c24 bytes 08611891
+ 00594e54 bytes 08e13c91
- 00592c2c ["INT_ADD", "register:40f0:8", ["const:592c2c:8", "const:4:8"]]
- 00592c2c ["CALL", null, ["callee:00557828:8"]]
+ 00594e5c ["INT_ADD", "register:40f0:8", ["const:594e5c:8", "const:4:8"]]
+ 00594e5c ["CALL", null, ["callee:00557828:8"]]
- 00592c2c bytes 730aff97
+ 00594e5c bytes 730aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3229b19dd17f27920ff196199c470bca"></a>

### [`00592c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c54.md) → [`00594e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e84.md) FUN_00594e84

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b890.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1b0.md)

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
      "definition_site": "00594e9c",
      "incomplete_value": false,
      "site": "00594ea0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:f38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592c6c",
      "incomplete_value": false,
      "site": "00592c70",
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
            "const:618:8"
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
      "00594ea0",
      "DATA",
      [
        "storage",
        "00c6e618",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594ea0",
      "DATA",
      [
        "storage",
        "00c71f38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c54.md#insn-00592c68) · [`00592c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c54.md#insn-00592c6c) · [`00592c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592c54.md#insn-00592c74)
- 新版 [`00594e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e84.md#insn-00594e98) · [`00594e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e84.md#insn-00594e9c) · [`00594ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594e84.md#insn-00594ea4)

~~~diff
- 00592c68 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594e98 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592c68 bytes e8360090
+ 00594e98 bytes e83600b0
- 00592c6c ["COPY", "tmp:0:8", ["const:618:8"]]
- 00592c6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592c6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592c6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594e9c ["COPY", "tmp:0:8", ["const:f38:8"]]
+ 00594e9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594e9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592c6c bytes 08611891
+ 00594e9c bytes 08e13c91
- 00592c74 ["INT_ADD", "register:40f0:8", ["const:592c74:8", "const:4:8"]]
- 00592c74 ["CALL", null, ["callee:00557828:8"]]
+ 00594ea4 ["INT_ADD", "register:40f0:8", ["const:594ea4:8", "const:4:8"]]
+ 00594ea4 ["CALL", null, ["callee:00557828:8"]]
- 00592c74 bytes 610aff97
+ 00594ea4 bytes 610aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a5a79b45e7ab5df3220915afa09f252"></a>

### [`00592ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ce8.md) → [`00594f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f18.md) FUN_00594f18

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
      "definition_site": "00594f1c",
      "incomplete_value": false,
      "site": "00594f20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592cec",
      "incomplete_value": false,
      "site": "00592cf0",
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
            "const:680:8"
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
      "00594f20",
      "DATA",
      [
        "storage",
        "00c6e680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594f20",
      "DATA",
      [
        "storage",
        "00c71fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ce8.md#insn-00592ce8) · [`00592cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ce8.md#insn-00592cec)
- 新版 [`00594f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f18.md#insn-00594f18) · [`00594f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f18.md#insn-00594f1c)

~~~diff
- 00592ce8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594f18 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592ce8 bytes e8360090
+ 00594f18 bytes e83600b0
- 00592cec ["COPY", "tmp:0:8", ["const:680:8"]]
- 00592cec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592cec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592cec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594f1c ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 00594f1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592cec bytes 08011a91
+ 00594f1c bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f2f4fce1183dbbd88b3c1da3657df24"></a>

### [`00592cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592cf8.md) → [`00594f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f28.md) FUN_00594f28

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
      "definition_site": "00594f38",
      "incomplete_value": false,
      "site": "00594f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592d08",
      "incomplete_value": false,
      "site": "00592d10",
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
            "const:680:8"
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
      "00594f40",
      "DATA",
      [
        "storage",
        "00c6e680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594f40",
      "DATA",
      [
        "storage",
        "00c71fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592cf8.md#insn-00592d04) · [`00592d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592cf8.md#insn-00592d08) · [`00592d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592cf8.md#insn-00592d14)
- 新版 [`00594f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f28.md#insn-00594f34) · [`00594f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f28.md#insn-00594f38) · [`00594f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f28.md#insn-00594f44)

~~~diff
- 00592d04 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594f34 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592d04 bytes e8360090
+ 00594f34 bytes e83600b0
- 00592d08 ["COPY", "tmp:0:8", ["const:680:8"]]
- 00592d08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592d08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592d08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594f38 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 00594f38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592d08 bytes 08011a91
+ 00594f38 bytes 08813e91
- 00592d14 ["INT_ADD", "register:40f0:8", ["const:592d14:8", "const:4:8"]]
- 00592d14 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00594f44 ["INT_ADD", "register:40f0:8", ["const:594f44:8", "const:4:8"]]
+ 00594f44 ["CALL", null, ["callee:00c5caf0:8"]]
- 00592d14 bytes 2f191b94
+ 00594f44 bytes eb1e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bdcd7d5d8cbabb11ac9b7df211f30a1"></a>

### [`00592d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d38.md) → [`00594f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f68.md) FUN_00594f68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c5b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5f1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1c0.md)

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
      "definition_site": "00594f80",
      "incomplete_value": false,
      "site": "00594f84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592d50",
      "incomplete_value": false,
      "site": "00592d54",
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
            "const:6d0:8"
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
      "00594f84",
      "DATA",
      [
        "storage",
        "00c6e6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594f84",
      "DATA",
      [
        "storage",
        "00c71ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d38.md#insn-00592d4c) · [`00592d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d38.md#insn-00592d50) · [`00592d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d38.md#insn-00592d58)
- 新版 [`00594f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f68.md#insn-00594f7c) · [`00594f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f68.md#insn-00594f80) · [`00594f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594f68.md#insn-00594f88)

~~~diff
- 00592d4c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594f7c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592d4c bytes e8360090
+ 00594f7c bytes e83600b0
- 00592d50 ["COPY", "tmp:0:8", ["const:6d0:8"]]
- 00592d50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592d50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592d50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594f80 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 00594f80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594f80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592d50 bytes 08411b91
+ 00594f80 bytes 08c13f91
- 00592d58 ["INT_ADD", "register:40f0:8", ["const:592d58:8", "const:4:8"]]
- 00592d58 ["CALL", null, ["callee:00557828:8"]]
+ 00594f88 ["INT_ADD", "register:40f0:8", ["const:594f88:8", "const:4:8"]]
+ 00594f88 ["CALL", null, ["callee:00557828:8"]]
- 00592d58 bytes 280aff97
+ 00594f88 bytes 280aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e86790d98bad7973e4b284af8101d9b7"></a>

### [`00592d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d80.md) → [`00594fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594fb0.md) FUN_00594fb0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f1c0.md)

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
      "definition_site": "00594fc8",
      "incomplete_value": false,
      "site": "00594fcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592d98",
      "incomplete_value": false,
      "site": "00592d9c",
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
            "const:6d0:8"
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
      "00594fcc",
      "DATA",
      [
        "storage",
        "00c6e6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00594fcc",
      "DATA",
      [
        "storage",
        "00c71ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d80.md#insn-00592d94) · [`00592d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d80.md#insn-00592d98) · [`00592da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592d80.md#insn-00592da0)
- 新版 [`00594fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594fb0.md#insn-00594fc4) · [`00594fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594fb0.md#insn-00594fc8) · [`00594fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/00594fb0.md#insn-00594fd0)

~~~diff
- 00592d94 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00594fc4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00592d94 bytes e8360090
+ 00594fc4 bytes e83600b0
- 00592d98 ["COPY", "tmp:0:8", ["const:6d0:8"]]
- 00592d98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592d98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592d98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00594fc8 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 00594fc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00594fc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00594fc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592d98 bytes 08411b91
+ 00594fc8 bytes 08c13f91
- 00592da0 ["INT_ADD", "register:40f0:8", ["const:592da0:8", "const:4:8"]]
- 00592da0 ["CALL", null, ["callee:00557828:8"]]
+ 00594fd0 ["INT_ADD", "register:40f0:8", ["const:594fd0:8", "const:4:8"]]
+ 00594fd0 ["CALL", null, ["callee:00557828:8"]]
- 00592da0 bytes 160aff97
+ 00594fd0 bytes 160aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32cf2d26d47078a022d477789d9f1eda"></a>

### [`00592edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md) → [`0059510c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/0059510c.md) FUN_0059510c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00591a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5b8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8e0.md)
- 新版 呼出元 1件 [`00593c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593c6c.md) · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f200.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.76% / 新版 82.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00595134",
      "incomplete_value": false,
      "site": "0059514c",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592f04",
      "incomplete_value": false,
      "site": "00592f1c",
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
            "const:708:8"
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
      "definition_site": "00595150",
      "incomplete_value": false,
      "site": "00595150",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592f20",
      "incomplete_value": false,
      "site": "00592f20",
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
            "const:758:8"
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
      "0059514c",
      "DATA",
      [
        "storage",
        "00c6e708",
        null,
        "undefined *"
      ]
    ],
    [
      "00595150",
      "DATA",
      [
        "storage",
        "00c6e758",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059514c",
      "DATA",
      [
        "storage",
        "00c72028",
        null,
        "undefined *"
      ]
    ],
    [
      "00595150",
      "DATA",
      [
        "storage",
        "00c72078",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md#insn-00592ef4) · [`00592f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md#insn-00592f00) · [`00592f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md#insn-00592f04)
- 新版 [`00595124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/0059510c.md#insn-00595124) · [`00595130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/0059510c.md#insn-00595130) · [`00595134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/0059510c.md#insn-00595134)

~~~diff
- 00592ef4 ["INT_ADD", "register:40f0:8", ["const:592ef4:8", "const:4:8"]]
- 00592ef4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00595124 ["INT_ADD", "register:40f0:8", ["const:595124:8", "const:4:8"]]
+ 00595124 ["CALL", null, ["callee:00c5cae0:8"]]
- 00592ef4 bytes b3181b94
+ 00595124 bytes 6f1e1b94
- 00592f00 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00595130 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00592f00 bytes e8360090
+ 00595130 bytes e83600b0
- 00592f04 ["COPY", "tmp:0:8", ["const:708:8"]]
- 00592f04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592f04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592f04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00595134 ["COPY", "tmp:0:8", ["const:28:8"]]
+ 00595134 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00595134 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00595134 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592f04 bytes 08211c91
+ 00595134 bytes 08a10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fa3cb24cfae84d5ded6e53181fd8d00"></a>

### [`00592f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f84.md) → [`005951b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951b4.md) FUN_005951b4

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
      "definition_site": "005951b8",
      "incomplete_value": false,
      "site": "005951bc",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592f88",
      "incomplete_value": false,
      "site": "00592f8c",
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
            "const:708:8"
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
      "005951bc",
      "DATA",
      [
        "storage",
        "00c6e708",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005951bc",
      "DATA",
      [
        "storage",
        "00c72028",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f84.md#insn-00592f84) · [`00592f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f84.md#insn-00592f88)
- 新版 [`005951b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951b4.md#insn-005951b4) · [`005951b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951b4.md#insn-005951b8)

~~~diff
- 00592f84 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005951b4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00592f84 bytes e8360090
+ 005951b4 bytes e83600b0
- 00592f88 ["COPY", "tmp:0:8", ["const:708:8"]]
- 00592f88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592f88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592f88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005951b8 ["COPY", "tmp:0:8", ["const:28:8"]]
+ 005951b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005951b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005951b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592f88 bytes 08211c91
+ 005951b8 bytes 08a10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48c9259e84192faca1feeb3559c52ac1"></a>

### [`00592f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f94.md) → [`005951c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951c4.md) FUN_005951c4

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
      "definition_site": "005951d4",
      "incomplete_value": false,
      "site": "005951dc",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592fa4",
      "incomplete_value": false,
      "site": "00592fac",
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
            "const:708:8"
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
      "005951dc",
      "DATA",
      [
        "storage",
        "00c6e708",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005951dc",
      "DATA",
      [
        "storage",
        "00c72028",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f94.md#insn-00592fa0) · [`00592fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f94.md#insn-00592fa4) · [`00592fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592f94.md#insn-00592fb0)
- 新版 [`005951d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951c4.md#insn-005951d0) · [`005951d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951c4.md#insn-005951d4) · [`005951e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005951c4.md#insn-005951e0)

~~~diff
- 00592fa0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005951d0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00592fa0 bytes e8360090
+ 005951d0 bytes e83600b0
- 00592fa4 ["COPY", "tmp:0:8", ["const:708:8"]]
- 00592fa4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592fa4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592fa4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005951d4 ["COPY", "tmp:0:8", ["const:28:8"]]
+ 005951d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005951d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005951d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592fa4 bytes 08211c91
+ 005951d4 bytes 08a10091
- 00592fb0 ["INT_ADD", "register:40f0:8", ["const:592fb0:8", "const:4:8"]]
- 00592fb0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005951e0 ["INT_ADD", "register:40f0:8", ["const:5951e0:8", "const:4:8"]]
+ 005951e0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00592fb0 bytes 88181b94
+ 005951e0 bytes 441e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-606a8e8ea82caa70caf16cdd840bdebd"></a>

### [`00593024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593024.md) → [`00595254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595254.md) FUN_00595254

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059526c",
      "incomplete_value": false,
      "site": "00595270",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059303c",
      "incomplete_value": false,
      "site": "00593040",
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
            "const:758:8"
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
      "00595270",
      "DATA",
      [
        "storage",
        "00c6e758",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00595270",
      "DATA",
      [
        "storage",
        "00c72078",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00593038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593024.md#insn-00593038) · [`0059303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593024.md#insn-0059303c) · [`00593050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593024.md#insn-00593050)
- 新版 [`00595268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595254.md#insn-00595268) · [`0059526c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595254.md#insn-0059526c) · [`00595280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595254.md#insn-00595280)

~~~diff
- 00593038 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00595268 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00593038 bytes c83600f0
+ 00595268 bytes e83600b0
- 0059303c ["COPY", "tmp:0:8", ["const:758:8"]]
- 0059303c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059303c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059303c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059526c ["COPY", "tmp:0:8", ["const:78:8"]]
+ 0059526c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059526c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059526c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059303c bytes 08611d91
+ 0059526c bytes 08e10191
- 00593050 ["INT_ADD", "register:40f0:8", ["const:593050:8", "const:4:8"]]
- 00593050 ["CALL", null, ["callee:00c58950:8"]]
+ 00595280 ["INT_ADD", "register:40f0:8", ["const:595280:8", "const:4:8"]]
+ 00595280 ["CALL", null, ["callee:00c58950:8"]]
- 00593050 bytes f4071b94
+ 00595280 bytes b40d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aae65cb300ba475fd36a5d896f2f09f1"></a>

### [`005930f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005930f0.md) → [`00595320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595320.md) FUN_00595320

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00595338",
      "incomplete_value": false,
      "site": "0059533c",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00593108",
      "incomplete_value": false,
      "site": "0059310c",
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
            "const:758:8"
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
      "0059533c",
      "DATA",
      [
        "storage",
        "00c6e758",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059533c",
      "DATA",
      [
        "storage",
        "00c72078",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00593104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005930f0.md#insn-00593104) · [`00593108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005930f0.md#insn-00593108) · [`0059311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005930f0.md#insn-0059311c)
- 新版 [`00595334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595320.md#insn-00595334) · [`00595338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595320.md#insn-00595338) · [`0059534c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595320.md#insn-0059534c)

~~~diff
- 00593104 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00595334 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00593104 bytes c83600f0
+ 00595334 bytes e83600b0
- 00593108 ["COPY", "tmp:0:8", ["const:758:8"]]
- 00593108 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00593108 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00593108 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00595338 ["COPY", "tmp:0:8", ["const:78:8"]]
+ 00595338 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00595338 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00595338 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00593108 bytes 08611d91
+ 00595338 bytes 08e10191
- 0059311c ["INT_ADD", "register:40f0:8", ["const:59311c:8", "const:4:8"]]
- 0059311c ["CALL", null, ["callee:00c58950:8"]]
+ 0059534c ["INT_ADD", "register:40f0:8", ["const:59534c:8", "const:4:8"]]
+ 0059534c ["CALL", null, ["callee:00c58950:8"]]
- 0059311c bytes c1071b94
+ 0059534c bytes 810d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-496ad89686749a11bde4fd9e6dd0b5f8"></a>

### [`00593328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593328.md) → [`00595558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595558.md) FUN_00595558

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.02% / 新版 98.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00595590",
      "incomplete_value": false,
      "site": "005955a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00593360",
      "incomplete_value": false,
      "site": "00593374",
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
            "const:450:8"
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
      "definition_site": "00595598",
      "incomplete_value": false,
      "site": "005955a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00593368",
      "incomplete_value": false,
      "site": "00593374",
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
            "const:460:8"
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
      "00595590",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00595598",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00595590",
      "PARAM",
      [
        "storage",
        "00c71d70",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00595598",
      "PARAM",
      [
        "storage",
        "00c71d80",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00593374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593328.md#insn-00593374) · [`0059335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593328.md#insn-0059335c) · [`00593360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593328.md#insn-00593360)
- 新版 [`005955a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595558.md#insn-005955a4) · [`0059558c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595558.md#insn-0059558c) · [`00595590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595558.md#insn-00595590)

~~~diff
- 00593374 ["INT_ADD", "register:40f0:8", ["const:593374:8", "const:4:8"]]
- 00593374 ["CALL", null, ["callee:00c5d260:8"]]
+ 005955a4 ["INT_ADD", "register:40f0:8", ["const:5955a4:8", "const:4:8"]]
+ 005955a4 ["CALL", null, ["callee:00c5d260:8"]]
- 00593374 bytes 73191b94
+ 005955a4 bytes 2f1f1b94
- 0059335c ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 0059558c ["COPY", "register:4008:8", ["const:c71000:8"]]
- 0059335c bytes c13600f0
+ 0059558c bytes e1360090
- 00593360 ["COPY", "tmp:0:8", ["const:450:8"]]
- 00593360 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00593360 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00593360 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00595590 ["COPY", "tmp:0:8", ["const:d70:8"]]
+ 00595590 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00595590 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00595590 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00593360 bytes 21401191
+ 00595590 bytes 21c03591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd8fb7c896958ab0fee258f00b8c9c9f"></a>

### [`005934e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005934e4.md) → [`00595714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595714.md) FUN_00595714

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.02% / 新版 98.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00595754",
      "incomplete_value": true,
      "site": "00595760",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00593524",
      "incomplete_value": true,
      "site": "00593530",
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
            "const:460:8"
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
      "0059574c",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00595754",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0059574c",
      "PARAM",
      [
        "storage",
        "00c71d70",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00595754",
      "PARAM",
      [
        "storage",
        "00c71d80",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00593530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005934e4.md#insn-00593530) · [`00593518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005934e4.md#insn-00593518) · [`0059351c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005934e4.md#insn-0059351c)
- 新版 [`00595760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595714.md#insn-00595760) · [`00595748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595714.md#insn-00595748) · [`0059574c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595714.md#insn-0059574c)

~~~diff
- 00593530 ["INT_ADD", "register:40f0:8", ["const:593530:8", "const:4:8"]]
- 00593530 ["CALL", null, ["callee:00c5d260:8"]]
+ 00595760 ["INT_ADD", "register:40f0:8", ["const:595760:8", "const:4:8"]]
+ 00595760 ["CALL", null, ["callee:00c5d260:8"]]
- 00593530 bytes 04191b94
+ 00595760 bytes c01e1b94
- 00593518 ["COPY", "register:4008:8", ["const:c6e000:8"]]
+ 00595748 ["COPY", "register:4008:8", ["const:c71000:8"]]
- 00593518 bytes c13600f0
+ 00595748 bytes e1360090
- 0059351c ["COPY", "tmp:0:8", ["const:450:8"]]
- 0059351c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0059351c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0059351c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0059574c ["COPY", "tmp:0:8", ["const:d70:8"]]
+ 0059574c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0059574c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0059574c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0059351c bytes 21401191
+ 0059574c bytes 21c03591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3f439f3bfe5d213b84ee7a7d10225e8"></a>

### [`005936a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936a0.md) → [`005958d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958d0.md) FUN_005958d0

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
      "definition_site": "005958d4",
      "incomplete_value": false,
      "site": "005958d8",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005936a4",
      "incomplete_value": false,
      "site": "005936a8",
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
            "const:790:8"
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
      "005958d8",
      "DATA",
      [
        "storage",
        "00c6e790",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005958d8",
      "DATA",
      [
        "storage",
        "00c720b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005936a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936a0.md#insn-005936a0) · [`005936a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936a0.md#insn-005936a4)
- 新版 [`005958d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958d0.md#insn-005958d0) · [`005958d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958d0.md#insn-005958d4)

~~~diff
- 005936a0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005958d0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005936a0 bytes c83600f0
+ 005958d0 bytes e83600b0
- 005936a4 ["COPY", "tmp:0:8", ["const:790:8"]]
- 005936a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005936a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005936a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005958d4 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 005958d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005958d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005958d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005936a4 bytes 08411e91
+ 005958d4 bytes 08c10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2976dd517a71e9ff6a0c319d75103902"></a>

### [`005936b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936b0.md) → [`005958e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958e0.md) FUN_005958e0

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
      "definition_site": "005958f0",
      "incomplete_value": false,
      "site": "005958f8",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005936c0",
      "incomplete_value": false,
      "site": "005936c8",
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
            "const:790:8"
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
      "005958f8",
      "DATA",
      [
        "storage",
        "00c6e790",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005958f8",
      "DATA",
      [
        "storage",
        "00c720b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005936bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936b0.md#insn-005936bc) · [`005936c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936b0.md#insn-005936c0) · [`005936cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936b0.md#insn-005936cc)
- 新版 [`005958ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958e0.md#insn-005958ec) · [`005958f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958e0.md#insn-005958f0) · [`005958fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/005958e0.md#insn-005958fc)

~~~diff
- 005936bc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005958ec ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005936bc bytes c83600f0
+ 005958ec bytes e83600b0
- 005936c0 ["COPY", "tmp:0:8", ["const:790:8"]]
- 005936c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005936c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005936c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005958f0 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 005958f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005958f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005958f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005936c0 bytes 08411e91
+ 005958f0 bytes 08c10291
- 005936cc ["INT_ADD", "register:40f0:8", ["const:5936cc:8", "const:4:8"]]
- 005936cc ["CALL", null, ["callee:00c5caf0:8"]]
+ 005958fc ["INT_ADD", "register:40f0:8", ["const:5958fc:8", "const:4:8"]]
+ 005958fc ["CALL", null, ["callee:00c5caf0:8"]]
- 005936cc bytes c1161b94
+ 005958fc bytes 7d1c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbcb3439244a4808939999e821f1e7f4"></a>

### [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) → [`00595920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md) FUN_00595920

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00594014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md) · 呼出先 14件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004470e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md) [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00593b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593b34.md)
- 新版 呼出元 1件 [`00596244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md) · 呼出先 14件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00449310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00449/00449310.md) [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`00595d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595d64.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.09% / 新版 99.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00595960",
      "incomplete_value": false,
      "site": "00595964",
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
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00593730",
      "incomplete_value": false,
      "site": "00593734",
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
            "const:7e0:8"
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
      "00595964",
      "DATA",
      [
        "storage",
        "00c6e7e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00595964",
      "DATA",
      [
        "storage",
        "00c72100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md#insn-0059372c) · [`00593730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md#insn-00593730) · [`00593738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md#insn-00593738)
- 新版 [`0059595c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md#insn-0059595c) · [`00595960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md#insn-00595960) · [`00595968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md#insn-00595968)

~~~diff
- 0059372c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059595c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059372c bytes c83600f0
+ 0059595c bytes e83600b0
- 00593730 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 00593730 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00593730 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00593730 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00595960 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 00595960 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00595960 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00595960 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00593730 bytes 08811f91
+ 00595960 bytes 08010491
- 00593738 ["INT_ADD", "register:40f0:8", ["const:593738:8", "const:4:8"]]
- 00593738 ["CALL", null, ["callee:00557828:8"]]
+ 00595968 ["INT_ADD", "register:40f0:8", ["const:595968:8", "const:4:8"]]
+ 00595968 ["CALL", null, ["callee:00557828:8"]]
- 00593738 bytes b007ff97
+ 00595968 bytes b007ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3116687ec274d36533eaf7a6f53536ac"></a>

### [`00594014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md) → [`00596244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md) FUN_00596244

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005915cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md) · 呼出先 21件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`005937fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/005937fc.md) · 呼出先 21件 [`00595920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00595/00595920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00596730",
      "incomplete_value": false,
      "site": "0059673c",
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
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594500",
      "incomplete_value": false,
      "site": "0059450c",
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
            "const:838:8"
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00596330",
      "incomplete_value": false,
      "site": "0059633c",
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
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594100",
      "incomplete_value": false,
      "site": "0059410c",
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
            "const:218:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059635c",
      "incomplete_value": false,
      "site": "00596364",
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
            "const:98f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059412c",
      "incomplete_value": false,
      "site": "00594134",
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
            "const:bd0:8"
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
      "00596330",
      "PARAM",
      [
        "storage",
        "002b6218",
        null,
        "string"
      ]
    ],
    [
      "0059635c",
      "PARAM",
      [
        "storage",
        "002b4bd0",
        null,
        null
      ]
    ],
    [
      "00596474",
      "PARAM",
      [
        "storage",
        "002a022d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00596330",
      "PARAM",
      [
        "storage",
        "002b6ff8",
        null,
        "string"
      ]
    ],
    [
      "0059635c",
      "PARAM",
      [
        "storage",
        "002b598f",
        null,
        null
      ]
    ],
    [
      "00596474",
      "PARAM",
      [
        "storage",
        "002a0ead",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md#insn-0059410c) · [`00594134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md#insn-00594134) · [`00594250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md#insn-00594250)
- 新版 [`0059633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md#insn-0059633c) · [`00596364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md#insn-00596364) · [`00596480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596244.md#insn-00596480)

~~~diff
- 0059410c ["INT_ADD", "register:40f0:8", ["const:59410c:8", "const:4:8"]]
- 0059410c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 0059633c ["INT_ADD", "register:40f0:8", ["const:59633c:8", "const:4:8"]]
+ 0059633c ["CALL", null, ["callee:00c5cbb0:8"]]
- 0059410c bytes 61141b94
+ 0059633c bytes 1d1a1b94
- 00594134 ["INT_ADD", "register:40f0:8", ["const:594134:8", "const:4:8"]]
- 00594134 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00596364 ["INT_ADD", "register:40f0:8", ["const:596364:8", "const:4:8"]]
+ 00596364 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00594134 bytes 5b141b94
+ 00596364 bytes 171a1b94
- 00594250 ["INT_ADD", "register:40f0:8", ["const:594250:8", "const:4:8"]]
- 00594250 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00596480 ["INT_ADD", "register:40f0:8", ["const:596480:8", "const:4:8"]]
+ 00596480 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00594250 bytes 10141b94
+ 00596480 bytes cc191b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ce8b2c51e3cab08e6b76eb9c5d23f37"></a>

### [`00594c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c10.md) → [`00596e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e40.md) FUN_00596e40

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
      "definition_site": "00596e44",
      "incomplete_value": false,
      "site": "00596e48",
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
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594c14",
      "incomplete_value": false,
      "site": "00594c18",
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
            "const:838:8"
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
      "00596e48",
      "DATA",
      [
        "storage",
        "00c6e838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00596e48",
      "DATA",
      [
        "storage",
        "00c72158",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00594c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c10.md#insn-00594c10) · [`00594c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c10.md#insn-00594c14)
- 新版 [`00596e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e40.md#insn-00596e40) · [`00596e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e40.md#insn-00596e44)

~~~diff
- 00594c10 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00596e40 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00594c10 bytes c83600d0
+ 00596e40 bytes e8360090
- 00594c14 ["COPY", "tmp:0:8", ["const:838:8"]]
- 00594c14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00594c14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00594c14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00596e44 ["COPY", "tmp:0:8", ["const:158:8"]]
+ 00596e44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00594c14 bytes 08e12091
+ 00596e44 bytes 08610591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fc64a32962978ee5429e4ead6ba71aa"></a>

### [`00594c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c20.md) → [`00596e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e50.md) FUN_00596e50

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
      "definition_site": "00596e60",
      "incomplete_value": false,
      "site": "00596e68",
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
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594c30",
      "incomplete_value": false,
      "site": "00594c38",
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
            "const:838:8"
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
      "00596e68",
      "DATA",
      [
        "storage",
        "00c6e838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00596e68",
      "DATA",
      [
        "storage",
        "00c72158",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00594c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c20.md#insn-00594c2c) · [`00594c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c20.md#insn-00594c30) · [`00594c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c20.md#insn-00594c3c)
- 新版 [`00596e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e50.md#insn-00596e5c) · [`00596e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e50.md#insn-00596e60) · [`00596e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e50.md#insn-00596e6c)

~~~diff
- 00594c2c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00596e5c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00594c2c bytes c83600d0
+ 00596e5c bytes e8360090
- 00594c30 ["COPY", "tmp:0:8", ["const:838:8"]]
- 00594c30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00594c30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00594c30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00596e60 ["COPY", "tmp:0:8", ["const:158:8"]]
+ 00596e60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00594c30 bytes 08e12091
+ 00596e60 bytes 08610591
- 00594c3c ["INT_ADD", "register:40f0:8", ["const:594c3c:8", "const:4:8"]]
- 00594c3c ["CALL", null, ["callee:00c5caf0:8"]]
+ 00596e6c ["INT_ADD", "register:40f0:8", ["const:596e6c:8", "const:4:8"]]
+ 00596e6c ["CALL", null, ["callee:00c5caf0:8"]]
- 00594c3c bytes 65111b94
+ 00596e6c bytes 21171b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e326a8e734fe4d785fdb7b1ca441c655"></a>

### [`00594c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md) → [`00596e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e80.md) FUN_00596e80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b970.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00557828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557828.md) [`005968e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/005968e0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f290.md)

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
      "definition_site": "00596e94",
      "incomplete_value": false,
      "site": "00596e98",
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
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594c64",
      "incomplete_value": false,
      "site": "00594c68",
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
            "const:7e0:8"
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
      "00596e98",
      "DATA",
      [
        "storage",
        "00c6e7e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00596e98",
      "DATA",
      [
        "storage",
        "00c72100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00594c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md#insn-00594c60) · [`00594c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md#insn-00594c64) · [`00594c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md#insn-00594c6c)
- 新版 [`00596e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e80.md#insn-00596e90) · [`00596e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e80.md#insn-00596e94) · [`00596e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596e80.md#insn-00596e9c)

~~~diff
- 00594c60 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00596e90 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00594c60 bytes c83600d0
+ 00596e90 bytes e8360090
- 00594c64 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 00594c64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00594c64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00594c64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00596e94 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 00596e94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00596e94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00594c64 bytes 08811f91
+ 00596e94 bytes 08010491
- 00594c6c ["INT_ADD", "register:40f0:8", ["const:594c6c:8", "const:4:8"]]
- 00594c6c ["CALL", null, ["callee:00557828:8"]]
+ 00596e9c ["INT_ADD", "register:40f0:8", ["const:596e9c:8", "const:4:8"]]
+ 00596e9c ["CALL", null, ["callee:00557828:8"]]
- 00594c6c bytes 6302ff97
+ 00596e9c bytes 6302ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d7aa4b2a660e6777080554be3b649de"></a>

### [`00594ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md) → [`00596ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md) FUN_00596ed8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00588838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md) · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0058aa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aa68.md) · 呼出先 7件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0059710c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.69% / 新版 96.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00596f0c",
      "incomplete_value": false,
      "site": "00596f1c",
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
            "const:1a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594cdc",
      "incomplete_value": false,
      "site": "00594cec",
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
            "const:888:8"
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
      "definition_site": "00597040",
      "incomplete_value": true,
      "site": "0059704c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00594e10",
      "incomplete_value": true,
      "site": "00594e1c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:dc8:8"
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
      "00596f1c",
      "DATA",
      [
        "storage",
        "00c6e888",
        null,
        "undefined *"
      ]
    ],
    [
      "00597040",
      "READ",
      [
        "storage",
        "002c3dc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00596f1c",
      "DATA",
      [
        "storage",
        "00c721a8",
        null,
        "undefined *"
      ]
    ],
    [
      "00597040",
      "READ",
      [
        "storage",
        "002c4a70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00594cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md#insn-00594cd8) · [`00594cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md#insn-00594cdc) · [`00594d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md#insn-00594d10)
- 新版 [`00596f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md#insn-00596f08) · [`00596f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md#insn-00596f0c) · [`00596f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md#insn-00596f40)

~~~diff
- 00594cd8 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 00596f08 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 00594cd8 bytes c93600d0
+ 00596f08 bytes e9360090
- 00594cdc ["COPY", "tmp:0:8", ["const:888:8"]]
- 00594cdc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00594cdc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00594cdc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00596f0c ["COPY", "tmp:0:8", ["const:1a8:8"]]
+ 00596f0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00596f0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00596f0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00594cdc bytes 29212291
+ 00596f0c bytes 29a10691
- 00594d10 ["INT_ADD", "register:40f0:8", ["const:594d10:8", "const:4:8"]]
- 00594d10 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00596f40 ["INT_ADD", "register:40f0:8", ["const:596f40:8", "const:4:8"]]
+ 00596f40 ["CALL", null, ["callee:00c5cae0:8"]]
- 00594d10 bytes 2c111b94
+ 00596f40 bytes e8161b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fde72b95d73fc9ed9f72923fe8ce2c5"></a>

### [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) → [`0059710c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md) FUN_0059710c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00594ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md) · 呼出先 12件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f89c.md) [`0055f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b0.md) [`0055f8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8d0.md) [`00595500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595500.md)
- 新版 呼出元 1件 [`00596ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md) · 呼出先 12件 [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) [`00561acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561acc.md) [`00561ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561ae0.md) [`00561b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b00.md) [`00597730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597730.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 97.23% / 新版 97.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00597294",
      "incomplete_value": true,
      "site": "005972a4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:806:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00595064",
      "incomplete_value": true,
      "site": "00595074",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b4f:8"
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
      "00597294",
      "READ",
      [
        "storage",
        "002afb4f",
        null,
        "string"
      ]
    ],
    [
      "00597298",
      "READ",
      [
        "storage",
        "002afb5a",
        null,
        "string"
      ]
    ],
    [
      "0059729c",
      "READ",
      [
        "storage",
        "002c2710",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00597294",
      "READ",
      [
        "storage",
        "002b0806",
        null,
        "string"
      ]
    ],
    [
      "00597298",
      "READ",
      [
        "storage",
        "002b0811",
        null,
        "string"
      ]
    ],
    [
      "0059729c",
      "READ",
      [
        "storage",
        "002c33c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00594f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md#insn-00594f30) · [`00594f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md#insn-00594f4c) · [`00594f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md#insn-00594f6c)
- 新版 [`00597160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md#insn-00597160) · [`0059717c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md#insn-0059717c) · [`0059719c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059710c.md#insn-0059719c)

~~~diff
- 00594f30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00594f30 ["INT_ADD", "register:40f0:8", ["const:594f30:8", "const:4:8"]]
- 00594f30 ["CALLIND", null, ["register:0:8"]]
+ 00597160 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00597160 ["INT_ADD", "register:40f0:8", ["const:597160:8", "const:4:8"]]
+ 00597160 ["CALLIND", null, ["register:0:8"]]
- 00594f30 bytes 00013fd6
+ 00597160 bytes 00013fd6
- 00594f4c ["COPY", "register:0:8", ["register:4048:8"]]
- 00594f4c ["INT_ADD", "register:40f0:8", ["const:594f4c:8", "const:4:8"]]
- 00594f4c ["CALLIND", null, ["register:0:8"]]
+ 0059717c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059717c ["INT_ADD", "register:40f0:8", ["const:59717c:8", "const:4:8"]]
+ 0059717c ["CALLIND", null, ["register:0:8"]]
- 00594f4c bytes 20013fd6
+ 0059717c bytes 20013fd6
- 00594f6c ["INT_ADD", "register:40f0:8", ["const:594f6c:8", "const:4:8"]]
- 00594f6c ["CALL", null, ["callee:00561a64:8"]]
+ 0059719c ["INT_ADD", "register:40f0:8", ["const:59719c:8", "const:4:8"]]
+ 0059719c ["CALL", null, ["callee:00561a64:8"]]
- 00594f6c bytes 322aff97
+ 0059719c bytes 322aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf8a2875893baa15450d0d6c7765dfb6"></a>

### [`00595328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595328.md) → [`00597558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597558.md) FUN_00597558

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058890c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058890c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0058ab3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab3c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00597570",
      "incomplete_value": false,
      "site": "00597574",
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
            "const:1a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00595340",
      "incomplete_value": false,
      "site": "00595344",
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
            "const:888:8"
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
      "00597574",
      "DATA",
      [
        "storage",
        "00c6e888",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00597574",
      "DATA",
      [
        "storage",
        "00c721a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059533c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595328.md#insn-0059533c) · [`00595340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595328.md#insn-00595340) · [`00595350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595328.md#insn-00595350)
- 新版 [`0059756c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597558.md#insn-0059756c) · [`00597570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597558.md#insn-00597570) · [`00597580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597558.md#insn-00597580)

~~~diff
- 0059533c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059756c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059533c bytes c83600b0
+ 0059756c bytes c83600f0
- 00595340 ["COPY", "tmp:0:8", ["const:888:8"]]
- 00595340 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00595340 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00595340 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00597570 ["COPY", "tmp:0:8", ["const:1a8:8"]]
+ 00597570 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00597570 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00597570 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00595340 bytes 08212291
+ 00597570 bytes 08a10691
- 00595350 ["INT_ADD", "register:40f0:8", ["const:595350:8", "const:4:8"]]
- 00595350 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00597580 ["INT_ADD", "register:40f0:8", ["const:597580:8", "const:4:8"]]
+ 00597580 ["CALL", null, ["callee:00c5cb00:8"]]
- 00595350 bytes a40f1b94
+ 00597580 bytes 60151b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-875c0e546ae33e7e87ffa701483b9bfb"></a>

### [`005956dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005956dc.md) → [`0059790c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059790c.md) FUN_0059790c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005979e4",
      "incomplete_value": false,
      "site": "005979e8",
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
            "const:32d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005957b4",
      "incomplete_value": false,
      "site": "005957b8",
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
            "const:662:8"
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
      "definition_site": "00597a14",
      "incomplete_value": false,
      "site": "00597a18",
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
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005957e4",
      "incomplete_value": false,
      "site": "005957e8",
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
            "const:3ce:8"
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
      "00597984",
      "PARAM",
      [
        "storage",
        "002ae6e0",
        null,
        null
      ]
    ],
    [
      "00597984",
      "PARAM",
      [
        "storage",
        "0029ee20",
        null,
        "string"
      ]
    ],
    [
      "005979e4",
      "PARAM",
      [
        "storage",
        "002a7662",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00597984",
      "PARAM",
      [
        "storage",
        "002af397",
        null,
        null
      ]
    ],
    [
      "00597984",
      "PARAM",
      [
        "storage",
        "0029faa0",
        null,
        "string"
      ]
    ],
    [
      "005979e4",
      "PARAM",
      [
        "storage",
        "002a832d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005957b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005956dc.md#insn-005957b8) · [`005957e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005956dc.md#insn-005957e8) · [`0059573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005956dc.md#insn-0059573c)
- 新版 [`005979e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059790c.md#insn-005979e8) · [`00597a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059790c.md#insn-00597a18) · [`0059796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/0059790c.md#insn-0059796c)

~~~diff
- 005957b8 ["INT_ADD", "register:40f0:8", ["const:5957b8:8", "const:4:8"]]
- 005957b8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 005979e8 ["INT_ADD", "register:40f0:8", ["const:5979e8:8", "const:4:8"]]
+ 005979e8 ["CALL", null, ["callee:00c5cc30:8"]]
- 005957b8 bytes d60e1b94
+ 005979e8 bytes 92141b94
- 005957e8 ["INT_ADD", "register:40f0:8", ["const:5957e8:8", "const:4:8"]]
- 005957e8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00597a18 ["INT_ADD", "register:40f0:8", ["const:597a18:8", "const:4:8"]]
+ 00597a18 ["CALL", null, ["callee:00c5cc30:8"]]
- 005957e8 bytes ca0e1b94
+ 00597a18 bytes 86141b94
- 0059573c ["COPY", "register:4048:8", ["const:2ae000:8"]]
+ 0059796c ["COPY", "register:4048:8", ["const:2af000:8"]]
- 0059573c bytes c9e8ffb0
+ 0059796c bytes c9e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b49b1870f9849d4591f9b1b5c9163b5"></a>

### [`005958f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md) → [`00597b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md) FUN_00597b20

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) · 呼出先 2件 [`005959fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) · 呼出先 2件 [`00597c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00597b34",
      "incomplete_value": false,
      "site": "00597b3c",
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
            "const:238:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00595904",
      "incomplete_value": false,
      "site": "0059590c",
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
            "const:918:8"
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
      "00597b3c",
      "DATA",
      [
        "storage",
        "00c6e918",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00597b3c",
      "DATA",
      [
        "storage",
        "00c72238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00595900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md#insn-00595900) · [`00595904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md#insn-00595904) · [`00595934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md#insn-00595934)
- 新版 [`00597b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md#insn-00597b30) · [`00597b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md#insn-00597b34) · [`00597b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md#insn-00597b64)

~~~diff
- 00595900 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00597b30 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00595900 bytes c83600b0
+ 00597b30 bytes c83600f0
- 00595904 ["COPY", "tmp:0:8", ["const:918:8"]]
- 00595904 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00595904 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00595904 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00597b34 ["COPY", "tmp:0:8", ["const:238:8"]]
+ 00597b34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00597b34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00597b34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00595904 bytes 08612491
+ 00597b34 bytes 08e10891
- 00595934 ["INT_ADD", "register:40f0:8", ["const:595934:8", "const:4:8"]]
- 00595934 ["CALL", null, ["callee:00c58920:8"]]
+ 00597b64 ["INT_ADD", "register:40f0:8", ["const:597b64:8", "const:4:8"]]
+ 00597b64 ["CALL", null, ["callee:00c58920:8"]]
- 00595934 bytes affd1a94
+ 00597b64 bytes 6f031b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-432004ab093ef97bc97303f5ef1c2d28"></a>

### [`005959fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md) → [`00597c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md) FUN_00597c2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005958f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md) · 呼出先 4件 [`00595be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595be0.md) [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00597b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md) · 呼出先 4件 [`00597e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597e10.md) [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.94% / 新版 91.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00597c80",
      "incomplete_value": false,
      "site": "00597c84",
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
      "definition_site": "00595a50",
      "incomplete_value": false,
      "site": "00595a54",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00597cd4",
      "incomplete_value": false,
      "site": "00597cd8",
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
      "definition_site": "00595aa4",
      "incomplete_value": false,
      "site": "00595aa8",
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
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00597c48",
      "value": [
        "leaf",
        "ram:597e10:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00595a18",
      "value": [
        "leaf",
        "ram:595be0:8"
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
      "00597c48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00595be0"
      ]
    ],
    [
      "00597c84",
      "DATA",
      [
        "storage",
        "00c6e9a8",
        null,
        "pointer"
      ]
    ],
    [
      "00597cd8",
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
      "00597c48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00597e10"
      ]
    ],
    [
      "00597c84",
      "DATA",
      [
        "storage",
        "00c722c8",
        null,
        "pointer"
      ]
    ],
    [
      "00597cd8",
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

- 旧版 [`00595a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md#insn-00595a18) · [`00595a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md#insn-00595a38) · [`00595a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md#insn-00595a4c)
- 新版 [`00597c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md#insn-00597c48) · [`00597c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md#insn-00597c68) · [`00597c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md#insn-00597c7c)

~~~diff
- 00595a18 ["INT_ADD", "register:40f0:8", ["const:595a18:8", "const:4:8"]]
- 00595a18 ["CALL", null, ["ram:595be0:8"]]
+ 00597c48 ["INT_ADD", "register:40f0:8", ["const:597c48:8", "const:4:8"]]
+ 00597c48 ["CALL", null, ["ram:597e10:8"]]
- 00595a18 bytes 72000094
+ 00597c48 bytes 72000094
- 00595a38 ["INT_ADD", "register:40f0:8", ["const:595a38:8", "const:4:8"]]
- 00595a38 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00597c68 ["INT_ADD", "register:40f0:8", ["const:597c68:8", "const:4:8"]]
+ 00597c68 ["CALL", null, ["callee:00c5cae0:8"]]
- 00595a38 bytes e20d1b94
+ 00597c68 bytes 9e131b94
- 00595a4c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00597c7c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00595a4c bytes c83600b0
+ 00597c7c bytes c83600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3120da6c5698ee174a6bc51e000ec31f"></a>

### [`00595af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595af4.md) → [`00597d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d24.md) FUN_00597d24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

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
      "definition_site": "00597d3c",
      "incomplete_value": false,
      "site": "00597d44",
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
            "const:238:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00595b0c",
      "incomplete_value": false,
      "site": "00595b14",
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
            "const:918:8"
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
      "00597d44",
      "DATA",
      [
        "storage",
        "00c6e918",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00597d44",
      "DATA",
      [
        "storage",
        "00c72238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00595b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595af4.md#insn-00595b08) · [`00595b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595af4.md#insn-00595b0c) · [`00595b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595af4.md#insn-00595b24)
- 新版 [`00597d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d24.md#insn-00597d38) · [`00597d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d24.md#insn-00597d3c) · [`00597d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d24.md#insn-00597d54)

~~~diff
- 00595b08 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00597d38 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00595b08 bytes c83600b0
+ 00597d38 bytes c83600f0
- 00595b0c ["COPY", "tmp:0:8", ["const:918:8"]]
- 00595b0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00595b0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00595b0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00597d3c ["COPY", "tmp:0:8", ["const:238:8"]]
+ 00597d3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00597d3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00597d3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00595b0c bytes 08612491
+ 00597d3c bytes 08e10891
- 00595b24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00595b24 ["INT_ADD", "register:40f0:8", ["const:595b24:8", "const:4:8"]]
- 00595b24 ["CALLIND", null, ["register:0:8"]]
+ 00597d54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00597d54 ["INT_ADD", "register:40f0:8", ["const:597d54:8", "const:4:8"]]
+ 00597d54 ["CALLIND", null, ["register:0:8"]]
- 00595b24 bytes 00013fd6
+ 00597d54 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ebf745a1548291db2995b0c5dd43c98"></a>

### [`00595b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595b6c.md) → [`00597d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d9c.md) FUN_00597d9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00597db4",
      "incomplete_value": false,
      "site": "00597dbc",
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
            "const:238:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00595b84",
      "incomplete_value": false,
      "site": "00595b8c",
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
            "const:918:8"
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
      "00597dbc",
      "DATA",
      [
        "storage",
        "00c6e918",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00597dbc",
      "DATA",
      [
        "storage",
        "00c72238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00595b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595b6c.md#insn-00595b80) · [`00595b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595b6c.md#insn-00595b84) · [`00595b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595b6c.md#insn-00595b9c)
- 新版 [`00597db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d9c.md#insn-00597db0) · [`00597db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d9c.md#insn-00597db4) · [`00597dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597d9c.md#insn-00597dcc)

~~~diff
- 00595b80 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00597db0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00595b80 bytes c83600b0
+ 00597db0 bytes c83600f0
- 00595b84 ["COPY", "tmp:0:8", ["const:918:8"]]
- 00595b84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00595b84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00595b84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00597db4 ["COPY", "tmp:0:8", ["const:238:8"]]
+ 00597db4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00597db4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00597db4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00595b84 bytes 08612491
+ 00597db4 bytes 08e10891
- 00595b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00595b9c ["INT_ADD", "register:40f0:8", ["const:595b9c:8", "const:4:8"]]
- 00595b9c ["CALLIND", null, ["register:0:8"]]
+ 00597dcc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00597dcc ["INT_ADD", "register:40f0:8", ["const:597dcc:8", "const:4:8"]]
+ 00597dcc ["CALLIND", null, ["register:0:8"]]
- 00595b9c bytes 00013fd6
+ 00597dcc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b363fa38f2248b3bc5b69a31e25638e"></a>

### [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) → [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) FUN_00597f7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005959fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md) [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 13件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) [`00595be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595be0.md) [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md)
- 新版 呼出元 3件 [`00597c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md) [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) · 呼出先 13件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0045e398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md) [`00597e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597e10.md) [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00598014",
      "incomplete_value": false,
      "site": "00598018",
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
      "definition_site": "00595de4",
      "incomplete_value": false,
      "site": "00595de8",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005980a8",
      "incomplete_value": false,
      "site": "005980ac",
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
      "definition_site": "00595e78",
      "incomplete_value": false,
      "site": "00595e7c",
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
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00597fa0",
      "value": [
        "leaf",
        "ram:597e10:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00595d70",
      "value": [
        "leaf",
        "ram:595be0:8"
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
      "00597fa0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00595be0"
      ]
    ],
    [
      "00597fc0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00595be0"
      ]
    ],
    [
      "00598018",
      "DATA",
      [
        "storage",
        "00c6e9a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00597fa0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00597e10"
      ]
    ],
    [
      "00597fc0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00597e10"
      ]
    ],
    [
      "00598018",
      "DATA",
      [
        "storage",
        "00c722c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00595d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md#insn-00595d70) · [`00595d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md#insn-00595d90) · [`0059600c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md#insn-0059600c)
- 新版 [`00597fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md#insn-00597fa0) · [`00597fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md#insn-00597fc0) · [`0059823c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md#insn-0059823c)

~~~diff
- 00595d70 ["INT_ADD", "register:40f0:8", ["const:595d70:8", "const:4:8"]]
- 00595d70 ["CALL", null, ["ram:595be0:8"]]
+ 00597fa0 ["INT_ADD", "register:40f0:8", ["const:597fa0:8", "const:4:8"]]
+ 00597fa0 ["CALL", null, ["ram:597e10:8"]]
- 00595d70 bytes 9cffff97
+ 00597fa0 bytes 9cffff97
- 00595d90 ["INT_ADD", "register:40f0:8", ["const:595d90:8", "const:4:8"]]
- 00595d90 ["CALL", null, ["ram:595be0:8"]]
+ 00597fc0 ["INT_ADD", "register:40f0:8", ["const:597fc0:8", "const:4:8"]]
+ 00597fc0 ["CALL", null, ["ram:597e10:8"]]
- 00595d90 bytes 94ffff97
+ 00597fc0 bytes 94ffff97
- 0059600c ["INT_ADD", "register:40f0:8", ["const:59600c:8", "const:4:8"]]
- 0059600c ["CALL", null, ["callee:0045ba70:8"]]
+ 0059823c ["INT_ADD", "register:40f0:8", ["const:59823c:8", "const:4:8"]]
+ 0059823c ["CALL", null, ["callee:0045ba70:8"]]
- 0059600c bytes 0d0efb97
+ 0059823c bytes 0d0efb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e534b7a5437b9aefd74091306c9a785"></a>

### [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) → [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) FUN_005982bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`005959fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005959fc.md) [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 15件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) [`00595be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595be0.md) [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md)
- 新版 呼出元 3件 [`00597c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597c2c.md) [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) · 呼出先 15件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md) [`0045e398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md) [`00597e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597e10.md) [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005982f0",
      "value": [
        "leaf",
        "ram:597e10:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005960c0",
      "value": [
        "leaf",
        "ram:595be0:8"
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
      "site": "00598348",
      "value": [
        "leaf",
        "ram:597e10:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00596118",
      "value": [
        "leaf",
        "ram:595be0:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00598584",
      "incomplete_value": true,
      "site": "00598588",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:338:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00596354",
      "incomplete_value": true,
      "site": "00596358",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:618:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005982f0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00595be0"
      ]
    ],
    [
      "00598348",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00595be0"
      ]
    ],
    [
      "0059839c",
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
      "005982f0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00597e10"
      ]
    ],
    [
      "00598348",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00597e10"
      ]
    ],
    [
      "0059839c",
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

- 旧版 [`005960c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md#insn-005960c0) · [`00596118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md#insn-00596118) · [`00596358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md#insn-00596358)
- 新版 [`005982f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md#insn-005982f0) · [`00598348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md#insn-00598348) · [`00598588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md#insn-00598588)

~~~diff
- 005960c0 ["INT_ADD", "register:40f0:8", ["const:5960c0:8", "const:4:8"]]
- 005960c0 ["CALL", null, ["ram:595be0:8"]]
+ 005982f0 ["INT_ADD", "register:40f0:8", ["const:5982f0:8", "const:4:8"]]
+ 005982f0 ["CALL", null, ["ram:597e10:8"]]
- 005960c0 bytes c8feff97
+ 005982f0 bytes c8feff97
- 00596118 ["INT_ADD", "register:40f0:8", ["const:596118:8", "const:4:8"]]
- 00596118 ["CALL", null, ["ram:595be0:8"]]
+ 00598348 ["INT_ADD", "register:40f0:8", ["const:598348:8", "const:4:8"]]
+ 00598348 ["CALL", null, ["ram:597e10:8"]]
- 00596118 bytes b2feff97
+ 00598348 bytes b2feff97
- 00596358 ["INT_ADD", "register:40f0:8", ["const:596358:8", "const:4:8"]]
- 00596358 ["CALL", null, ["callee:0045ba70:8"]]
+ 00598588 ["INT_ADD", "register:40f0:8", ["const:598588:8", "const:4:8"]]
+ 00598588 ["CALL", null, ["callee:0045ba70:8"]]
- 00596358 bytes 3a0dfb97
+ 00598588 bytes 3a0dfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5a56c25d0b12dcc0975abab5a40c97a"></a>

### [`00596464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md) → [`00598694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md) FUN_00598694

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 3件 [`00596814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596814.md) [`00596ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596ba8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) · 呼出先 3件 [`00598a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598a44.md) [`00598dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598dd8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.07% / 新版 91.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005986f8",
      "incomplete_value": false,
      "site": "00598700",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005964c8",
      "incomplete_value": false,
      "site": "005964d0",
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
            "const:938:8"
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
      "definition_site": "00598720",
      "incomplete_value": false,
      "site": "00598728",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005964f0",
      "incomplete_value": false,
      "site": "005964f8",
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
            "const:938:8"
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
      "00598700",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00598728",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00598754",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00598700",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "00598728",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "00598754",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005964c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md#insn-005964c0) · [`005964c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md#insn-005964c4) · [`005964c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md#insn-005964c8)
- 新版 [`005986f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md#insn-005986f0) · [`005986f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md#insn-005986f4) · [`005986f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md#insn-005986f8)

~~~diff
- 005964c0 ["INT_ADD", "register:40f0:8", ["const:5964c0:8", "const:4:8"]]
- 005964c0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005986f0 ["INT_ADD", "register:40f0:8", ["const:5986f0:8", "const:4:8"]]
+ 005986f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005964c0 bytes 400b1b94
+ 005986f0 bytes fc101b94
- 005964c4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005986f4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005964c4 bytes c8360090
+ 005986f4 bytes c83600d0
- 005964c8 ["COPY", "tmp:0:8", ["const:938:8"]]
- 005964c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005964c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005964c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005986f8 ["COPY", "tmp:0:8", ["const:258:8"]]
+ 005986f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005986f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005986f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005964c8 bytes 08e12491
+ 005986f8 bytes 08610991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e11b9584e19b2168f58210a32ded1114"></a>

### [`00596814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596814.md) → [`00598a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598a44.md) FUN_00598a44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00596464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md) · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00598694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md) · 呼出先 12件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.73% / 新版 95.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00598b94",
      "incomplete_value": false,
      "site": "00598b98",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00596964",
      "incomplete_value": false,
      "site": "00596968",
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
            "const:938:8"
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
      "definition_site": "00598c34",
      "incomplete_value": false,
      "site": "00598c38",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00596a04",
      "incomplete_value": false,
      "site": "00596a08",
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
            "const:938:8"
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
      "definition_site": "00598d34",
      "incomplete_value": false,
      "site": "00598d3c",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00596b04",
      "incomplete_value": false,
      "site": "00596b0c",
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
            "const:938:8"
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
      "00598b28",
      "PARAM",
      [
        "storage",
        "002b8f46",
        null,
        null
      ]
    ],
    [
      "00598b54",
      "PARAM",
      [
        "storage",
        "002b8f46",
        null,
        null
      ]
    ],
    [
      "00598b98",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00598b28",
      "PARAM",
      [
        "storage",
        "002b9c59",
        null,
        null
      ]
    ],
    [
      "00598b54",
      "PARAM",
      [
        "storage",
        "002b9c59",
        null,
        null
      ]
    ],
    [
      "00598b98",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005968fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596814.md#insn-005968fc) · [`005968b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596814.md#insn-005968b4) · [`005968d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596814.md#insn-005968d4)
- 新版 [`00598b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598a44.md#insn-00598b2c) · [`00598ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598a44.md#insn-00598ae4) · [`00598b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598a44.md#insn-00598b04)

~~~diff
- 005968fc ["INT_ADD", "register:40f0:8", ["const:5968fc:8", "const:4:8"]]
- 005968fc ["CALL", null, ["callee:00c5cc30:8"]]
+ 00598b2c ["INT_ADD", "register:40f0:8", ["const:598b2c:8", "const:4:8"]]
+ 00598b2c ["CALL", null, ["callee:00c5cc30:8"]]
- 005968fc bytes 850a1b94
+ 00598b2c bytes 41101b94
- 005968b4 ["INT_ADD", "register:40f0:8", ["const:5968b4:8", "const:4:8"]]
- 005968b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00598ae4 ["INT_ADD", "register:40f0:8", ["const:598ae4:8", "const:4:8"]]
+ 00598ae4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005968b4 bytes 430a1b94
+ 00598ae4 bytes ff0f1b94
- 005968d4 ["INT_ADD", "register:40f0:8", ["const:5968d4:8", "const:4:8"]]
- 005968d4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00598b04 ["INT_ADD", "register:40f0:8", ["const:598b04:8", "const:4:8"]]
+ 00598b04 ["CALL", null, ["callee:00c5cb90:8"]]
- 005968d4 bytes 670a1b94
+ 00598b04 bytes 23101b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8230c3ab27a7f202a7b4715d4935faf8"></a>

### [`00596ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596ba8.md) → [`00598dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598dd8.md) FUN_00598dd8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00596464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596464.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00598694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598694.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 97.15% / 新版 97.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00599194",
      "incomplete_value": false,
      "site": "00599198",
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
      "definition_site": "00596f64",
      "incomplete_value": false,
      "site": "00596f68",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00598f4c",
      "incomplete_value": false,
      "site": "00598f58",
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
            "const:74e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00596d1c",
      "incomplete_value": false,
      "site": "00596d28",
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
            "const:a97:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00598e2c",
      "READ",
      [
        "storage",
        "00c9c618",
        null,
        "pointer"
      ]
    ],
    [
      "00598ea8",
      "PARAM",
      [
        "storage",
        "002aea97",
        null,
        null
      ]
    ],
    [
      "00598f18",
      "PARAM",
      [
        "storage",
        "002a32de",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00598e2c",
      "READ",
      [
        "storage",
        "00ca0338",
        null,
        "pointer"
      ]
    ],
    [
      "00598ea8",
      "PARAM",
      [
        "storage",
        "002af74e",
        null,
        null
      ]
    ],
    [
      "00598f18",
      "PARAM",
      [
        "storage",
        "002a3fca",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00596d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596ba8.md#insn-00596d28) · [`00596bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596ba8.md#insn-00596bf0) · [`00596bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596ba8.md#insn-00596bf8)
- 新版 [`00598f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598dd8.md#insn-00598f58) · [`00598e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598dd8.md#insn-00598e20) · [`00598e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/00598dd8.md#insn-00598e28)

~~~diff
- 00596d28 ["INT_ADD", "register:40f0:8", ["const:596d28:8", "const:4:8"]]
- 00596d28 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00598f58 ["INT_ADD", "register:40f0:8", ["const:598f58:8", "const:4:8"]]
+ 00598f58 ["CALL", null, ["callee:00c5cc30:8"]]
- 00596d28 bytes 7a091b94
+ 00598f58 bytes 360f1b94
- 00596bf0 ["COPY", "register:40a8:8", ["const:c9c000:8"]]
+ 00598e20 ["COPY", "register:40a8:8", ["const:ca0000:8"]]
- 00596bf0 bytes 353800d0
+ 00598e20 bytes 55380090
- 00596bf8 ["COPY", "tmp:0:8", ["const:2de:8"]]
- 00596bf8 ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
- 00596bf8 ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
- 00596bf8 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
+ 00598e28 ["COPY", "tmp:0:8", ["const:fca:8"]]
+ 00598e28 ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
+ 00598e28 ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
+ 00598e28 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
- 00596bf8 bytes 947a0b91
+ 00598e28 bytes 942a3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7b0738d45a0b1bde6cee386782c697b"></a>

### [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) → [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) FUN_005992b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 14件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`0045a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md) [`0045aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md) [`0046047c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md) · 呼出先 5件 [`005958f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/005958f0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 14件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`00441ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441ebc.md) [`0045c590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c590.md) [`0045cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cd10.md) [`004626ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626ac.md) · 呼出先 5件 [`00597b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597b20.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00599308",
      "incomplete_value": false,
      "site": "00599308",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005970d8",
      "incomplete_value": false,
      "site": "005970d8",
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
            "const:a08:8"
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
      "definition_site": "00599338",
      "incomplete_value": false,
      "site": "00599340",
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
            "const:238:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00597108",
      "incomplete_value": false,
      "site": "00597110",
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
            "const:918:8"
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
      "00599308",
      "DATA",
      [
        "storage",
        "00c6ea08",
        null,
        "undefined *"
      ]
    ],
    [
      "00599340",
      "DATA",
      [
        "storage",
        "00c6e918",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00599308",
      "DATA",
      [
        "storage",
        "00c72328",
        null,
        "undefined *"
      ]
    ],
    [
      "00599340",
      "DATA",
      [
        "storage",
        "00c72238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005970b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md#insn-005970b4) · [`005970c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md#insn-005970c8) · [`005970cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md#insn-005970cc)
- 新版 [`005992e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md#insn-005992e4) · [`005992f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md#insn-005992f8) · [`005992fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md#insn-005992fc)

~~~diff
- 005970b4 ["INT_ADD", "register:40f0:8", ["const:5970b4:8", "const:4:8"]]
- 005970b4 ["CALL", null, ["callee:00597b20:8"]]
+ 005992e4 ["INT_ADD", "register:40f0:8", ["const:5992e4:8", "const:4:8"]]
+ 005992e4 ["CALL", null, ["callee:00597b20:8"]]
- 005970b4 bytes 0ffaff97
+ 005992e4 bytes 0ffaff97
- 005970c8 ["INT_ADD", "register:40f0:8", ["const:5970c8:8", "const:4:8"]]
- 005970c8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005992f8 ["INT_ADD", "register:40f0:8", ["const:5992f8:8", "const:4:8"]]
+ 005992f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005970c8 bytes 3e081b94
+ 005992f8 bytes fa0d1b94
- 005970cc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005992fc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005970cc bytes a83600f0
+ 005992fc bytes c83600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2646a5c3524020b4d473ef34dd5e634"></a>

### [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) → [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) FUN_005994cc

採用 · 移動量 `+0x2230` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 42件 [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) [`00476ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476ec0.md) [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) · 呼出先 6件 [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 42件 [`004528fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004528fc.md) [`004790f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/004790f0.md) [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) [`00587c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md) · 呼出先 6件 [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059950c",
      "incomplete_value": false,
      "site": "0059951c",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005972dc",
      "incomplete_value": false,
      "site": "005972ec",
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
            "const:ac8:8"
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
      "definition_site": "00599514",
      "incomplete_value": false,
      "site": "0059951c",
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
            "const:768:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005972e4",
      "incomplete_value": false,
      "site": "005972ec",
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
            "const:e48:8"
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
      "0059950c",
      "PARAM",
      [
        "storage",
        "00c64ac8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00599514",
      "PARAM",
      [
        "storage",
        "00c64e48",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0059950c",
      "PARAM",
      [
        "storage",
        "00c683e8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00599514",
      "PARAM",
      [
        "storage",
        "00c68768",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005972ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md#insn-005972ec) · [`005972c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md#insn-005972c0) · [`005972d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md#insn-005972d8)
- 新版 [`0059951c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md#insn-0059951c) · [`005994f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md#insn-005994f0) · [`00599508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md#insn-00599508)

~~~diff
- 005972ec ["INT_ADD", "register:40f0:8", ["const:5972ec:8", "const:4:8"]]
- 005972ec ["CALL", null, ["callee:00c5d260:8"]]
+ 0059951c ["INT_ADD", "register:40f0:8", ["const:59951c:8", "const:4:8"]]
+ 0059951c ["CALL", null, ["callee:00c5d260:8"]]
- 005972ec bytes 95091b94
+ 0059951c bytes 510f1b94
- 005972c0 ["INT_ADD", "register:40f0:8", ["const:5972c0:8", "const:4:8"]]
- 005972c0 ["CALL", null, ["callee:005992b0:8"]]
+ 005994f0 ["INT_ADD", "register:40f0:8", ["const:5994f0:8", "const:4:8"]]
+ 005994f0 ["CALL", null, ["callee:005992b0:8"]]
- 005972c0 bytes 70ffff97
+ 005994f0 bytes 70ffff97
- 005972d8 ["COPY", "register:4008:8", ["const:c64000:8"]]
+ 00599508 ["COPY", "register:4008:8", ["const:c68000:8"]]
- 005972d8 bytes 613600b0
+ 00599508 bytes 613600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-738c5a6047cee04130293ccbe7fafe3c"></a>

### [`0059738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md) → [`005995bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md) FUN_005995bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00496dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md) [`0076625c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076625c.md) · 呼出先 6件 [`0059718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00498ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ffc.md) [`00768308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768308.md) · 呼出先 6件 [`005993bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005993bc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005995fc",
      "incomplete_value": false,
      "site": "0059960c",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005973cc",
      "incomplete_value": false,
      "site": "005973dc",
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
            "const:ac8:8"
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
      "definition_site": "00599604",
      "incomplete_value": false,
      "site": "0059960c",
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
            "const:768:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005973d4",
      "incomplete_value": false,
      "site": "005973dc",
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
            "const:e48:8"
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
      "005995fc",
      "PARAM",
      [
        "storage",
        "00c64ac8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00599604",
      "PARAM",
      [
        "storage",
        "00c64e48",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005995fc",
      "PARAM",
      [
        "storage",
        "00c683e8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00599604",
      "PARAM",
      [
        "storage",
        "00c68768",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005973dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md#insn-005973dc) · [`005973b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md#insn-005973b0) · [`005973c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md#insn-005973c8)
- 新版 [`0059960c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md#insn-0059960c) · [`005995e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md#insn-005995e0) · [`005995f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005995bc.md#insn-005995f8)

~~~diff
- 005973dc ["INT_ADD", "register:40f0:8", ["const:5973dc:8", "const:4:8"]]
- 005973dc ["CALL", null, ["callee:00c5d260:8"]]
+ 0059960c ["INT_ADD", "register:40f0:8", ["const:59960c:8", "const:4:8"]]
+ 0059960c ["CALL", null, ["callee:00c5d260:8"]]
- 005973dc bytes 59091b94
+ 0059960c bytes 150f1b94
- 005973b0 ["INT_ADD", "register:40f0:8", ["const:5973b0:8", "const:4:8"]]
- 005973b0 ["CALL", null, ["callee:005993bc:8"]]
+ 005995e0 ["INT_ADD", "register:40f0:8", ["const:5995e0:8", "const:4:8"]]
+ 005995e0 ["CALL", null, ["callee:005993bc:8"]]
- 005973b0 bytes 77ffff97
+ 005995e0 bytes 77ffff97
- 005973c8 ["COPY", "register:4008:8", ["const:c64000:8"]]
+ 005995f8 ["COPY", "register:4008:8", ["const:c68000:8"]]
- 005973c8 bytes 613600b0
+ 005995f8 bytes 613600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-739d4cf004ef3dfd39c30a406d3430d0"></a>

### [`00597484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597484.md) → [`005996b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b4.md) FUN_005996b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005996cc",
      "incomplete_value": false,
      "site": "005996d0",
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
      "definition_site": "0059749c",
      "incomplete_value": false,
      "site": "005974a0",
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
      "005996d0",
      "DATA",
      [
        "storage",
        "00c6e9a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005996d0",
      "DATA",
      [
        "storage",
        "00c722c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00597498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597484.md#insn-00597498) · [`0059749c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597484.md#insn-0059749c) · [`005974dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597484.md#insn-005974dc)
- 新版 [`005996c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b4.md#insn-005996c8) · [`005996cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b4.md#insn-005996cc) · [`0059970c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b4.md#insn-0059970c)

~~~diff
- 00597498 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005996c8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00597498 bytes a83600f0
+ 005996c8 bytes c83600b0
- 0059749c ["COPY", "tmp:0:8", ["const:9a8:8"]]
- 0059749c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059749c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059749c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005996cc ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 005996cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005996cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005996cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059749c bytes 08a12691
+ 005996cc bytes 08210b91
- 005974dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005974dc ["INT_ADD", "register:40f0:8", ["const:5974dc:8", "const:4:8"]]
- 005974dc ["CALLIND", null, ["register:0:8"]]
+ 0059970c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059970c ["INT_ADD", "register:40f0:8", ["const:59970c:8", "const:4:8"]]
+ 0059970c ["CALLIND", null, ["register:0:8"]]
- 005974dc bytes 00013fd6
+ 0059970c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df2a5979cf40d82f5aff1215051d6892"></a>

### [`0059750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059750c.md) → [`0059973c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059973c.md) FUN_0059973c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) [`005a17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md) [`0076625c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076625c.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) [`005a3a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3a10.md) [`00768308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00768/00768308.md) [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00599758",
      "incomplete_value": false,
      "site": "0059975c",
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
      "definition_site": "00597528",
      "incomplete_value": false,
      "site": "0059752c",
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
      "0059975c",
      "DATA",
      [
        "storage",
        "00c6e9a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0059975c",
      "DATA",
      [
        "storage",
        "00c722c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00597524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059750c.md#insn-00597524) · [`00597528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059750c.md#insn-00597528) · [`00597564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059750c.md#insn-00597564)
- 新版 [`00599754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059973c.md#insn-00599754) · [`00599758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059973c.md#insn-00599758) · [`00599794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/0059973c.md#insn-00599794)

~~~diff
- 00597524 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 00599754 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00597524 bytes a83600f0
+ 00599754 bytes c83600b0
- 00597528 ["COPY", "tmp:0:8", ["const:9a8:8"]]
- 00597528 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00597528 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00597528 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00599758 ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 00599758 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00599758 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00599758 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00597528 bytes 08a12691
+ 00599758 bytes 08210b91
- 00597564 ["COPY", "register:0:8", ["register:4040:8"]]
- 00597564 ["INT_ADD", "register:40f0:8", ["const:597564:8", "const:4:8"]]
- 00597564 ["CALLIND", null, ["register:0:8"]]
+ 00599794 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00599794 ["INT_ADD", "register:40f0:8", ["const:599794:8", "const:4:8"]]
+ 00599794 ["CALLIND", null, ["register:0:8"]]
- 00597564 bytes 00013fd6
+ 00599794 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dce6ea88297863fd3b9452c0b3a1becb"></a>

### [`0059758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md) → [`005997bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997bc.md) FUN_005997bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`00597874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md) [`0076745c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/0076745c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`00599aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599aa4.md) [`00769508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/00769508.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005997c8",
      "incomplete_value": false,
      "site": "005997cc",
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
      "definition_site": "00597598",
      "incomplete_value": false,
      "site": "0059759c",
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
      "005997c8",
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
      "005997c8",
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

- 旧版 [`0059759c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md#insn-0059759c) · [`00597594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md#insn-00597594) · [`00597598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md#insn-00597598)
- 新版 [`005997cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997bc.md#insn-005997cc) · [`005997c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997bc.md#insn-005997c4) · [`005997c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005997bc.md#insn-005997c8)

~~~diff
- 0059759c ["INT_ADD", "register:40f0:8", ["const:59759c:8", "const:4:8"]]
- 0059759c ["CALL", null, ["callee:0043dd18:8"]]
+ 005997cc ["INT_ADD", "register:40f0:8", ["const:5997cc:8", "const:4:8"]]
+ 005997cc ["CALL", null, ["callee:0043dd18:8"]]
- 0059759c bytes 5391fa97
+ 005997cc bytes 5391fa97
- 00597594 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005997c4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00597594 bytes 00e9ff90
+ 005997c4 bytes e0e8fff0
- 00597598 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00597598 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00597598 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00597598 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005997c8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005997c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005997c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005997c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00597598 bytes 001c3f91
+ 005997c8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5402b5af21e9414eb12c43825433c81"></a>

### [`00597c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597c50.md) → [`00599e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599e80.md) FUN_00599e80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00597b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597b2c.md) · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 1件 [`00599d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d5c.md) · 呼出先 8件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00599ee8",
      "incomplete_value": true,
      "site": "00599eec",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:340:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00597cb8",
      "incomplete_value": true,
      "site": "00597cbc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:620:8"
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
      "00599ee8",
      "READ",
      [
        "storage",
        "00c9c620",
        null,
        "pointer"
      ]
    ],
    [
      "00599ee8",
      "PARAM",
      [
        "storage",
        "01128ef8",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00599ee8",
      "READ",
      [
        "storage",
        "00ca0340",
        null,
        "pointer"
      ]
    ],
    [
      "00599ee8",
      "PARAM",
      [
        "storage",
        "01157d68",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00597cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597c50.md#insn-00597cbc) · [`00597c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597c50.md#insn-00597c8c) · [`00597cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597c50.md#insn-00597cac)
- 新版 [`00599eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599e80.md#insn-00599eec) · [`00599ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599e80.md#insn-00599ebc) · [`00599edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599e80.md#insn-00599edc)

~~~diff
- 00597cbc ["INT_ADD", "register:40f0:8", ["const:597cbc:8", "const:4:8"]]
- 00597cbc ["CALL", null, ["callee:00c5ced0:8"]]
+ 00599eec ["INT_ADD", "register:40f0:8", ["const:599eec:8", "const:4:8"]]
+ 00599eec ["CALL", null, ["callee:00c5ced0:8"]]
- 00597cbc bytes 3d061b94
+ 00599eec bytes f90b1b94
- 00597c8c ["INT_ADD", "register:40f0:8", ["const:597c8c:8", "const:4:8"]]
- 00597c8c ["CALL", null, ["callee:00c5ea20:8"]]
+ 00599ebc ["INT_ADD", "register:40f0:8", ["const:599ebc:8", "const:4:8"]]
+ 00599ebc ["CALL", null, ["callee:00c5ea20:8"]]
- 00597c8c bytes 1d0d1b94
+ 00599ebc bytes d9121b94
- 00597cac ["INT_ADD", "register:40f0:8", ["const:597cac:8", "const:4:8"]]
- 00597cac ["CALL", null, ["callee:00c5cec0:8"]]
+ 00599edc ["INT_ADD", "register:40f0:8", ["const:599edc:8", "const:4:8"]]
+ 00599edc ["CALL", null, ["callee:00c5cec0:8"]]
- 00597cac bytes 3d061b94
+ 00599edc bytes f90b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-582d5e40f890a12d3e500e398a472960"></a>

### [`00597e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md) → [`0059a034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a034.md) FUN_0059a034

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00579894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md) [`009bc068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bc/009bc068.md) · 呼出先 9件 [`00597fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597fb0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)
- 新版 呼出元 2件 [`0057bac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057b/0057bac4.md) [`009bf1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bf/009bf1b0.md) · 呼出先 9件 [`0059a1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a1e0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc00.md)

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
      "definition_site": "0059a0ec",
      "incomplete_value": true,
      "site": "0059a0f0",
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
      "definition_site": "00597ebc",
      "incomplete_value": true,
      "site": "00597ec0",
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
      "0059a068",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "0059a06c",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "0059a084",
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
      "0059a068",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "0059a06c",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "0059a084",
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

- 旧版 [`00597e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md#insn-00597e28) · [`00597e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md#insn-00597e2c) · [`00597e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md#insn-00597e38)
- 新版 [`0059a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a034.md#insn-0059a058) · [`0059a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a034.md#insn-0059a05c) · [`0059a068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a034.md#insn-0059a068)

~~~diff
- 00597e28 ["COPY", "register:40d0:8", ["const:c9b000:8"]]
+ 0059a058 ["COPY", "register:40d0:8", ["const:c9f000:8"]]
- 00597e28 bytes 3a380090
+ 0059a058 bytes 3a3800b0
- 00597e2c ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 0059a05c ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 00597e2c bytes 39380090
+ 0059a05c bytes 393800b0
- 00597e38 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:fb8:8"]]
- 00597e38 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 0059a068 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cd8:8"]]
+ 0059a068 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00597e38 bytes 5adf47f9
+ 0059a068 bytes 5a6f46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d08d68c74e990856cf6141e910e1798"></a>

### [`00597fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597fb0.md) → [`0059a1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a1e0.md) FUN_0059a1e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md) · 呼出先 9件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md)
- 新版 呼出元 1件 [`0059a034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a034.md) · 呼出先 9件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059a240",
      "incomplete_value": true,
      "site": "0059a244",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:348:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00598010",
      "incomplete_value": true,
      "site": "00598014",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:628:8"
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
      "definition_site": "0059a284",
      "incomplete_value": true,
      "site": "0059a288",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00598054",
      "incomplete_value": true,
      "site": "00598058",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "0059a240",
      "READ",
      [
        "storage",
        "00c9c628",
        null,
        "pointer"
      ]
    ],
    [
      "0059a240",
      "PARAM",
      [
        "storage",
        "01128f18",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "0059a284",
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
      "0059a240",
      "READ",
      [
        "storage",
        "00ca0348",
        null,
        "pointer"
      ]
    ],
    [
      "0059a240",
      "PARAM",
      [
        "storage",
        "01157d88",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "0059a284",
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

- 旧版 [`00598014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597fb0.md#insn-00598014) · [`00598058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597fb0.md#insn-00598058) · [`00597fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597fb0.md#insn-00597fe8)
- 新版 [`0059a244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a1e0.md#insn-0059a244) · [`0059a288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a1e0.md#insn-0059a288) · [`0059a218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a1e0.md#insn-0059a218)

~~~diff
- 00598014 ["INT_ADD", "register:40f0:8", ["const:598014:8", "const:4:8"]]
- 00598014 ["CALL", null, ["callee:00c5ced0:8"]]
+ 0059a244 ["INT_ADD", "register:40f0:8", ["const:59a244:8", "const:4:8"]]
+ 0059a244 ["CALL", null, ["callee:00c5ced0:8"]]
- 00598014 bytes 67051b94
+ 0059a244 bytes 230b1b94
- 00598058 ["INT_ADD", "register:40f0:8", ["const:598058:8", "const:4:8"]]
- 00598058 ["CALL", null, ["callee:00c5ced0:8"]]
+ 0059a288 ["INT_ADD", "register:40f0:8", ["const:59a288:8", "const:4:8"]]
+ 0059a288 ["CALL", null, ["callee:00c5ced0:8"]]
- 00598058 bytes 56051b94
+ 0059a288 bytes 120b1b94
- 00597fe8 ["INT_ADD", "register:40f0:8", ["const:597fe8:8", "const:4:8"]]
- 00597fe8 ["CALL", null, ["callee:00c5ceb0:8"]]
+ 0059a218 ["INT_ADD", "register:40f0:8", ["const:59a218:8", "const:4:8"]]
+ 0059a218 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00597fe8 bytes 6a051b94
+ 0059a218 bytes 260b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1156a6c80477aa1639e03a1a5a4af4d6"></a>

### [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) → [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) FUN_0059a470

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 18件 [`005ace10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace10.md) [`005b7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md) [`005b7bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md) [`005b80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md) [`005b84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md) · 呼出先 0件 
- 新版 呼出元 18件 [`005af040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af040.md) [`005b97b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b97b0.md) [`005b9dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md) [`005ba324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md) [`005ba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba708.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059a478",
      "incomplete_value": false,
      "site": "0059a47c",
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
            "const:378:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00598248",
      "incomplete_value": false,
      "site": "0059824c",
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
            "const:a58:8"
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
      "0059a47c",
      "DATA",
      [
        "storage",
        "00c6ea58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059a47c",
      "DATA",
      [
        "storage",
        "00c72378",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00598244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md#insn-00598244) · [`00598248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md#insn-00598248)
- 新版 [`0059a474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md#insn-0059a474) · [`0059a478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md#insn-0059a478)

~~~diff
- 00598244 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059a474 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 00598244 bytes a83600d0
+ 0059a474 bytes c8360090
- 00598248 ["COPY", "tmp:0:8", ["const:a58:8"]]
- 00598248 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00598248 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00598248 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059a478 ["COPY", "tmp:0:8", ["const:378:8"]]
+ 0059a478 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059a478 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059a478 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00598248 bytes 08612991
+ 0059a478 bytes 08e10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bc1948f4b7f3418a8b36f7ad05d0e5a"></a>

### [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) → [`0059a49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md) FUN_0059a49c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) [`005995cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md) [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) [`005ad2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md) · 呼出先 24件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`004502cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md)
- 新版 呼出元 4件 [`0059b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md) [`0059b7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md) [`005af074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md) [`005af4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md) · 呼出先 24件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`004524fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/004524fc.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 92.96% / 新版 92.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `store_destination` 1件, `store_value` 8件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059a944",
      "incomplete_value": true,
      "site": "0059a94c",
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
      "definition_site": "00598714",
      "incomplete_value": true,
      "site": "0059871c",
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
    "ordinal": 44,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0059a954",
      "incomplete_value": true,
      "site": "0059a954",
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
                "const:f0:8"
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
      "definition_site": "00598724",
      "incomplete_value": true,
      "site": "00598724",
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
                "const:f0:8"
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
    "ordinal": 45,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059a954",
      "incomplete_value": true,
      "site": "0059a954",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00598724",
      "incomplete_value": true,
      "site": "00598724",
      "value": [
        "LOAD",
        "8",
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
      "0059a53c",
      "READ",
      [
        "storage",
        "00c9c630",
        null,
        "pointer"
      ]
    ],
    [
      "0059a54c",
      "READ",
      [
        "storage",
        "00ca7910",
        null,
        "undefined1"
      ]
    ],
    [
      "0059a558",
      "READ",
      [
        "storage",
        "00ca7918",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0059a53c",
      "READ",
      [
        "storage",
        "00ca0350",
        null,
        "pointer"
      ]
    ],
    [
      "0059a54c",
      "READ",
      [
        "storage",
        "00cab650",
        null,
        "undefined1"
      ]
    ],
    [
      "0059a558",
      "READ",
      [
        "storage",
        "00cab658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005983a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md#insn-005983a8) · [`005983b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md#insn-005983b8) · [`005988f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md#insn-005988f0)
- 新版 [`0059a5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md#insn-0059a5d8) · [`0059a5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md#insn-0059a5e8) · [`0059ab20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md#insn-0059ab20)

~~~diff
- 005983a8 ["INT_ADD", "register:40f0:8", ["const:5983a8:8", "const:4:8"]]
- 005983a8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 0059a5d8 ["INT_ADD", "register:40f0:8", ["const:59a5d8:8", "const:4:8"]]
+ 0059a5d8 ["CALL", null, ["callee:00c5cd00:8"]]
- 005983a8 bytes 0e041b94
+ 0059a5d8 bytes ca091b94
- 005983b8 ["INT_ADD", "register:40f0:8", ["const:5983b8:8", "const:4:8"]]
- 005983b8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 0059a5e8 ["INT_ADD", "register:40f0:8", ["const:59a5e8:8", "const:4:8"]]
+ 0059a5e8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005983b8 bytes ba031b94
+ 0059a5e8 bytes 76091b94
- 005988f0 ["INT_ADD", "register:40f0:8", ["const:5988f0:8", "const:4:8"]]
- 005988f0 ["CALL", null, ["ram:7647c4:8"]]
+ 0059ab20 ["INT_ADD", "register:40f0:8", ["const:59ab20:8", "const:4:8"]]
+ 0059ab20 ["CALL", null, ["ram:766870:8"]]
- 005988f0 bytes b52f0794
+ 0059ab20 bytes 542f0794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b866f9dd7de200c74456e04a49cd4850"></a>

### [`00598eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md) → [`0059b0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0dc.md) FUN_0059b0dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) · 呼出先 3件 [`0059a538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) · 呼出先 3件 [`0059c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c768.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.85% / 新版 97.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059b17c",
      "incomplete_value": false,
      "site": "0059b180",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00598f4c",
      "incomplete_value": false,
      "site": "00598f50",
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
            "const:ac0:8"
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
      "0059b180",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059b180",
      "DATA",
      [
        "storage",
        "00c723e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00598eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md#insn-00598eec) · [`00598f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md#insn-00598f28) · [`00598f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md#insn-00598f3c)
- 新版 [`0059b11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0dc.md#insn-0059b11c) · [`0059b158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0dc.md#insn-0059b158) · [`0059b16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0dc.md#insn-0059b16c)

~~~diff
- 00598eec ["COPY", "register:0:8", ["register:4048:8"]]
- 00598eec ["INT_ADD", "register:40f0:8", ["const:598eec:8", "const:4:8"]]
- 00598eec ["CALLIND", null, ["register:0:8"]]
+ 0059b11c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059b11c ["INT_ADD", "register:40f0:8", ["const:59b11c:8", "const:4:8"]]
+ 0059b11c ["CALLIND", null, ["register:0:8"]]
- 00598eec bytes 20013fd6
+ 0059b11c bytes 20013fd6
- 00598f28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00598f28 ["INT_ADD", "register:40f0:8", ["const:598f28:8", "const:4:8"]]
- 00598f28 ["CALLIND", null, ["register:0:8"]]
+ 0059b158 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b158 ["INT_ADD", "register:40f0:8", ["const:59b158:8", "const:4:8"]]
+ 0059b158 ["CALLIND", null, ["register:0:8"]]
- 00598f28 bytes 00013fd6
+ 0059b158 bytes 00013fd6
- 00598f3c ["INT_ADD", "register:40f0:8", ["const:598f3c:8", "const:4:8"]]
- 00598f3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059b16c ["INT_ADD", "register:40f0:8", ["const:59b16c:8", "const:4:8"]]
+ 0059b16c ["CALL", null, ["callee:00c5cae0:8"]]
- 00598f3c bytes a1001b94
+ 0059b16c bytes 5d061b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a635d8310c4e4d6cbf59daa8e622e99"></a>

### [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) → [`0059b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md) FUN_0059b360

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`0059958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059958c.md) [`0059a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059a49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md) [`0059b7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7bc.md) [`0059ca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059b580",
      "incomplete_value": false,
      "site": "0059b580",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599350",
      "incomplete_value": false,
      "site": "00599350",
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
            "const:bb0:8"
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
      "0059b464",
      "PARAM",
      [
        "storage",
        "00ca78c8",
        null,
        "undefined1"
      ]
    ],
    [
      "0059b580",
      "DATA",
      [
        "storage",
        "00c6ebb0",
        null,
        "undefined *"
      ]
    ],
    [
      "0059b5f0",
      "READ",
      [
        "storage",
        "00c6ebd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059b464",
      "PARAM",
      [
        "storage",
        "00cab608",
        null,
        "undefined1"
      ]
    ],
    [
      "0059b580",
      "DATA",
      [
        "storage",
        "00c724d0",
        null,
        "undefined *"
      ]
    ],
    [
      "0059b5f0",
      "READ",
      [
        "storage",
        "00c724f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059915c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md#insn-0059915c) · [`0059917c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md#insn-0059917c) · [`00599190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md#insn-00599190)
- 新版 [`0059b38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md#insn-0059b38c) · [`0059b3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md#insn-0059b3ac) · [`0059b3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md#insn-0059b3c0)

~~~diff
- 0059915c ["INT_ADD", "register:40f0:8", ["const:59915c:8", "const:4:8"]]
- 0059915c ["CALL", null, ["callee:0059a49c:8"]]
+ 0059b38c ["INT_ADD", "register:40f0:8", ["const:59b38c:8", "const:4:8"]]
+ 0059b38c ["CALL", null, ["callee:0059a49c:8"]]
- 0059915c bytes 44fcff97
+ 0059b38c bytes 44fcff97
- 0059917c ["INT_ADD", "register:40f0:8", ["const:59917c:8", "const:4:8"]]
- 0059917c ["CALL", null, ["callee:00c58950:8"]]
+ 0059b3ac ["INT_ADD", "register:40f0:8", ["const:59b3ac:8", "const:4:8"]]
+ 0059b3ac ["CALL", null, ["callee:00c58950:8"]]
- 0059917c bytes a9ef1a94
+ 0059b3ac bytes 69f51a94
- 00599190 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599190 ["INT_ADD", "register:40f0:8", ["const:599190:8", "const:4:8"]]
- 00599190 ["CALLIND", null, ["register:0:8"]]
+ 0059b3c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b3c0 ["INT_ADD", "register:40f0:8", ["const:59b3c0:8", "const:4:8"]]
+ 0059b3c0 ["CALLIND", null, ["register:0:8"]]
- 00599190 bytes 00013fd6
+ 0059b3c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c29a1e5e6b0bfc3cbee3df1b3dfe53ec"></a>

### [`005995cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md) → [`0059b7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md) FUN_0059b7fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`0059b128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059a49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md) [`0059d358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d358.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "0059b9c4",
      "incomplete_value": false,
      "site": "0059b9cc",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599794",
      "incomplete_value": false,
      "site": "0059979c",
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
            "const:c30:8"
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
      "definition_site": "0059b8b8",
      "incomplete_value": false,
      "site": "0059b8c0",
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
            "const:608:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599688",
      "incomplete_value": false,
      "site": "00599690",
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
            "const:8c8:8"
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
      "0059b8b8",
      "PARAM",
      [
        "storage",
        "00ca78c8",
        null,
        "undefined1"
      ]
    ],
    [
      "0059b9cc",
      "DATA",
      [
        "storage",
        "00c6ec30",
        null,
        "undefined *"
      ]
    ],
    [
      "0059ba58",
      "READ",
      [
        "storage",
        "00c6ec58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059b8b8",
      "PARAM",
      [
        "storage",
        "00cab608",
        null,
        "undefined1"
      ]
    ],
    [
      "0059b9cc",
      "DATA",
      [
        "storage",
        "00c72550",
        null,
        "undefined *"
      ]
    ],
    [
      "0059ba58",
      "READ",
      [
        "storage",
        "00c72578",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00599690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md#insn-00599690) · [`005995fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md#insn-005995fc) · [`0059961c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md#insn-0059961c)
- 新版 [`0059b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md#insn-0059b8c0) · [`0059b82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md#insn-0059b82c) · [`0059b84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md#insn-0059b84c)

~~~diff
- 00599690 ["INT_ADD", "register:40f0:8", ["const:599690:8", "const:4:8"]]
- 00599690 ["CALL", null, ["callee:0044362c:8"]]
+ 0059b8c0 ["INT_ADD", "register:40f0:8", ["const:59b8c0:8", "const:4:8"]]
+ 0059b8c0 ["CALL", null, ["callee:0044362c:8"]]
- 00599690 bytes 5b9ffa97
+ 0059b8c0 bytes 5b9ffa97
- 005995fc ["INT_ADD", "register:40f0:8", ["const:5995fc:8", "const:4:8"]]
- 005995fc ["CALL", null, ["callee:0059a49c:8"]]
+ 0059b82c ["INT_ADD", "register:40f0:8", ["const:59b82c:8", "const:4:8"]]
+ 0059b82c ["CALL", null, ["callee:0059a49c:8"]]
- 005995fc bytes 1cfbff97
+ 0059b82c bytes 1cfbff97
- 0059961c ["INT_ADD", "register:40f0:8", ["const:59961c:8", "const:4:8"]]
- 0059961c ["CALL", null, ["callee:00c58950:8"]]
+ 0059b84c ["INT_ADD", "register:40f0:8", ["const:59b84c:8", "const:4:8"]]
+ 0059b84c ["CALL", null, ["callee:00c58950:8"]]
- 0059961c bytes 81ee1a94
+ 0059b84c bytes 41f41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d5def63fa6ad346258913ad5b714d2a"></a>

### [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) → [`0059bc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md) FUN_0059bc54

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) [`00769504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769504.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 2件 [`0059cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md) [`0059d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md) · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) [`0076b5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b5b0.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 call, call_argument_candidate, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0059bce8",
      "incomplete_value": true,
      "site": "0059bce8",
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
              "INT_ZEXT",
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
      "definition_site": "00599ab8",
      "incomplete_value": true,
      "site": "00599ab8",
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
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059bc7c",
      "incomplete_value": false,
      "site": "0059bc8c",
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
            "const:5f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599a4c",
      "incomplete_value": false,
      "site": "00599a5c",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0059bcd4",
      "value": [
        "leaf",
        "ram:76b5b0:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00599aa4",
      "value": [
        "leaf",
        "ram:769504:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059bc7c",
      "PARAM",
      [
        "storage",
        "00ca78b0",
        null,
        "undefined1"
      ]
    ],
    [
      "0059bcd4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00769504"
      ]
    ],
    [
      "unmatched:00599aa8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "0059bc7c",
      "PARAM",
      [
        "storage",
        "00cab5f0",
        null,
        "undefined1"
      ]
    ],
    [
      "0059bcd4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b5b0"
      ]
    ],
    [
      "0059bcd8",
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

- 旧版 [`00599a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md#insn-00599a5c) · [`00599aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md#insn-00599aa4) · [`00599aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md#insn-00599aa8)
- 新版 [`0059bc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md#insn-0059bc8c) · [`0059bcd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md#insn-0059bcd4)

~~~diff
- 00599a5c ["INT_ADD", "register:40f0:8", ["const:599a5c:8", "const:4:8"]]
- 00599a5c ["CALL", null, ["callee:0044362c:8"]]
+ 0059bc8c ["INT_ADD", "register:40f0:8", ["const:59bc8c:8", "const:4:8"]]
+ 0059bc8c ["CALL", null, ["callee:0044362c:8"]]
- 00599a5c bytes 689efa97
+ 0059bc8c bytes 689efa97
- 00599aa4 ["INT_ADD", "register:40f0:8", ["const:599aa4:8", "const:4:8"]]
- 00599aa4 ["CALL", null, ["ram:769504:8"]]
+ 0059bcd4 ["INT_ADD", "register:40f0:8", ["const:59bcd4:8", "const:4:8"]]
+ 0059bcd4 ["CALL", null, ["ram:76b5b0:8"]]
- 00599aa4 bytes 983e0794
+ 0059bcd4 bytes 373e0794
- 00599aa8 ["INT_ADD", "register:40f0:8", ["const:599aa8:8", "const:4:8"]]
- 00599aa8 ["CALL", null, ["callee:00854db4:8"]]
- 00599aa8 bytes ebe20a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d25c62501c2a5a0379cf20d4765db09b"></a>

### [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) → [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) FUN_0059bda4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) · 呼出先 12件 [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`0059b6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md) [`0059b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md)
- 新版 呼出元 1件 [`0059bc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md) · 呼出先 12件 [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`0059d8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8e0.md) [`0059d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d930.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md)

変更の種類 call, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 95.05% / 新版 95.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059be44",
      "incomplete_value": false,
      "site": "0059be44",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599c14",
      "incomplete_value": false,
      "site": "00599c14",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0059bdd0",
      "value": [
        "leaf",
        "ram:766870:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00599ba0",
      "value": [
        "leaf",
        "ram:7647c4:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00599ba4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059bdd0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ],
    [
      "unmatched:00599ba4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0059bddc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007689e4"
      ]
    ]
  ],
  "added": [
    [
      "0059bdd0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00766870"
      ]
    ],
    [
      "0059bdd4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0059bddc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076aa90"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00599ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md#insn-00599ba0) · [`00599ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md#insn-00599ba4) · [`00599bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md#insn-00599bac)
- 新版 [`0059bdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md#insn-0059bdd0) · [`0059bddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md#insn-0059bddc)

~~~diff
- 00599ba0 ["INT_ADD", "register:40f0:8", ["const:599ba0:8", "const:4:8"]]
- 00599ba0 ["CALL", null, ["ram:7647c4:8"]]
+ 0059bdd0 ["INT_ADD", "register:40f0:8", ["const:59bdd0:8", "const:4:8"]]
+ 0059bdd0 ["CALL", null, ["ram:766870:8"]]
- 00599ba0 bytes 092b0794
+ 0059bdd0 bytes a82a0794
- 00599ba4 ["INT_ADD", "register:40f0:8", ["const:599ba4:8", "const:4:8"]]
- 00599ba4 ["CALL", null, ["callee:00854db4:8"]]
- 00599ba4 bytes ace20a94
- 00599bac ["INT_ADD", "register:40f0:8", ["const:599bac:8", "const:4:8"]]
- 00599bac ["CALL", null, ["ram:7689e4:8"]]
+ 0059bddc ["INT_ADD", "register:40f0:8", ["const:59bddc:8", "const:4:8"]]
+ 0059bddc ["CALL", null, ["ram:76aa90:8"]]
- 00599bac bytes 8e3b0794
+ 0059bddc bytes 2d3b0794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61294ecbaa75e50346b03e6250dfb97d"></a>

### [`00599de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md) → [`0059c014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md) FUN_0059c014

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) · 呼出先 4件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`0059cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md) [`0059d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md) · 呼出先 4件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.28% / 新版 98.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059c048",
      "incomplete_value": false,
      "site": "0059c058",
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
            "const:608:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599e18",
      "incomplete_value": false,
      "site": "00599e28",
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
            "const:8c8:8"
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
      "definition_site": "0059c0bc",
      "incomplete_value": false,
      "site": "0059c0c4",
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
            "const:5f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00599e8c",
      "incomplete_value": false,
      "site": "00599e94",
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
            "const:8b0:8"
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
      "0059c048",
      "PARAM",
      [
        "storage",
        "00ca78c8",
        null,
        "undefined1"
      ]
    ],
    [
      "0059c0bc",
      "PARAM",
      [
        "storage",
        "00ca78b0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "0059c048",
      "PARAM",
      [
        "storage",
        "00cab608",
        null,
        "undefined1"
      ]
    ],
    [
      "0059c0bc",
      "PARAM",
      [
        "storage",
        "00cab5f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00599e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md#insn-00599e28) · [`00599e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md#insn-00599e94) · [`00599e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md#insn-00599e14)
- 新版 [`0059c058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md#insn-0059c058) · [`0059c0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md#insn-0059c0c4) · [`0059c044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md#insn-0059c044)

~~~diff
- 00599e28 ["INT_ADD", "register:40f0:8", ["const:599e28:8", "const:4:8"]]
- 00599e28 ["CALL", null, ["callee:0044362c:8"]]
+ 0059c058 ["INT_ADD", "register:40f0:8", ["const:59c058:8", "const:4:8"]]
+ 0059c058 ["CALL", null, ["callee:0044362c:8"]]
- 00599e28 bytes 759dfa97
+ 0059c058 bytes 759dfa97
- 00599e94 ["INT_ADD", "register:40f0:8", ["const:599e94:8", "const:4:8"]]
- 00599e94 ["CALL", null, ["callee:0044362c:8"]]
+ 0059c0c4 ["INT_ADD", "register:40f0:8", ["const:59c0c4:8", "const:4:8"]]
+ 0059c0c4 ["CALL", null, ["callee:0044362c:8"]]
- 00599e94 bytes 5a9dfa97
+ 0059c0c4 bytes 5a9dfa97
- 00599e14 ["COPY", "register:4008:8", ["const:ca7000:8"]]
+ 0059c044 ["COPY", "register:4008:8", ["const:cab000:8"]]
- 00599e14 bytes 613800d0
+ 0059c044 bytes 613800f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

